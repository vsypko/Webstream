import asyncio
import json
import subprocess
import av
import numpy as np
from aiohttp import web
from av import VideoFrame
from aiortc import (
    RTCPeerConnection,
    RTCSessionDescription,
    VideoStreamTrack,
)

from middleware import cors_middleware

# ================= CONFIG =================

RTSP_URL = "rtsp://192.168.1.106:7000/h264.sdp"
HTTP_PORT = 3000

VIDEO_WIDTH = 1280
VIDEO_HEIGHT = 720

pcs = set()
data_channels = set()
FRAME_SIZE = VIDEO_WIDTH * VIDEO_HEIGHT * 3//2

# ================= VIDEO TRACK =================

class VideoTrack(VideoStreamTrack):
    def __init__(self, rtsp_url: str):
        super().__init__()
        self.rtsp_url = rtsp_url
        
        cmd=[
            "ffmpeg",
            "-rtsp_transport", "tcp",
            "-fflags", "nobuffer",
            "-flags", "low_delay",
            "-i", self.rtsp_url,
            "-an",
            "-pix_fmt", "yuv420p",
            "-f", "rawvideo",
            "pipe:1",
        ]
         
        self.proc = subprocess.Popen(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            bufsize=FRAME_SIZE
        )
       
    async def recv(self):
        pts, time_base = await self.next_timestamp()
        loop = asyncio.get_running_loop()

        frame_data = await loop.run_in_executor(
            None, self.proc.stdout.read, FRAME_SIZE
        )

        if not frame_data:
            await asyncio.sleep(0.005)
            return await self.recv()

        yuv = np.frombuffer(frame_data, dtype=np.uint8).reshape((VIDEO_HEIGHT * 3 // 2, VIDEO_WIDTH))

        frame = VideoFrame.from_ndarray(yuv, format="yuv420p")
        frame.pts = pts
        frame.time_base = time_base
        return frame


# ================= WEBRTC OFFER =================

async def offer(request: web.Request):
    params = await request.json()
    offer = RTCSessionDescription(
        sdp=params["sdp"],
        type=params["type"]
    )

    pc = RTCPeerConnection()
    pcs.add(pc)

    print("[WebRTC] New PeerConnection")

    @pc.on("connectionstatechange")
    async def on_connectionstatechange():
        print("[WebRTC] Connection state:", pc.connectionState)
        if pc.connectionState in ("failed", "closed"):
            await pc.close()
            pcs.discard(pc)

    @pc.on("iceconnectionstatechange")
    async def on_ice_state():
        print("[WebRTC] ICE state:", pc.iceConnectionState)

    @pc.on("datachannel")
    def on_datachannel(channel):
        print("[WebRTC] Data channel opened:", channel.label)
        data_channels.add(channel)

        @channel.on("close")
        def on_close():
            print("[WebRTC] Data channel closed:", channel.label)
            data_channels.discard(channel)

    # ▶ Add FFmpeg RTSP track
    pc.addTrack(VideoTrack(RTSP_URL))

    await pc.setRemoteDescription(offer)
    answer = await pc.createAnswer()
    await pc.setLocalDescription(answer)

    return web.Response(
        content_type="application/json",
        text=json.dumps(
            {
                "sdp": pc.localDescription.sdp,
                "type": pc.localDescription.type,
            }
        ),
    )

# ================= SHUTDOWN =================

async def on_shutdown(app):
    print("[Server] Shutting down...")
    coros = [pc.close() for pc in pcs]
    await asyncio.gather(*coros)
    pcs.clear()
    data_channels.clear()

# ================= APP =================

app = web.Application(middlewares=[cors_middleware])
app.router.add_post("/offer", offer)
app.on_shutdown.append(on_shutdown)

if __name__ == "__main__":
    web.run_app(app, port=HTTP_PORT)
