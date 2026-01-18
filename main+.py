import asyncio
import json
import cv2
from aiohttp import web
from av import VideoFrame
from aiortc import (
    RTCPeerConnection,
    RTCSessionDescription,
    VideoStreamTrack,
)
from aiortc.contrib.media import MediaPlayer

from middleware import cors_middleware

# ================= CONFIG =================

RTSP_URL = "rtsp://192.168.1.109:7000/h264.sdp"
HTTP_PORT = 3000

pcs = set()
data_channels = set()

# ================= VIDEO TRACK =================

class RTSPVideoTrack(VideoStreamTrack):
    """
    Wraps aiortc MediaPlayer for RTSP streaming with hardware decode.
    """
    def __init__(self, rtsp_url: str):
        super().__init__()

        # Create MediaPlayer with HW decode options
        self.player = MediaPlayer(
            rtsp_url,
            format="rtsp",
            options={
                # RTSP transport
                "rtsp_transport": "tcp",

                # Low latency
                "fflags": "nobuffer+genpts",
                "flags": "low_delay",
                "analyzeduration": "500000",
                "probesize": "2048",

                # VAAPI hardware decode
                "hwaccel": "vaapi",
                "hwaccel_device": "/dev/dri/renderD128",
                "hwaccel_output_format": "vaapi",
            },
        )

        # Access the video track from the MediaPlayer
        self.video = self.player.video

    async def recv(self):
        """
        Receives the next video frame from the MediaPlayer.
        """
        if self.video is None:
            raise RuntimeError("Video track not available")

        frame = await self.video.recv()

        # Optional: convert to RGB if needed
        # This creates a CPU copy, required for OpenCV or processing
        # img = frame.to_ndarray(format="bgr24")

        # new_frame = VideoFrame.from_ndarray(img, format="bgr24")
        # new_frame.pts = frame.pts
        # new_frame.time_base = frame.time_base

        # return new_frame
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

    # Add RTSP video track
    pc.addTrack(RTSPVideoTrack(RTSP_URL))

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
