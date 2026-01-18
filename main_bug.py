import asyncio
import json
import time
from aiohttp import web
from aiortc import RTCPeerConnection, RTCSessionDescription

from ffmpeg_reader import FFmpegVAAPIReader
from frame_hub import FrameHub
from video_track import VideoTrack

from middleware import cors_middleware

import logging
logging.basicConfig(level=logging.DEBUG)

# ================= CONFIG =================

RTSP_URL = "rtsp://192.168.1.107:7000/h264.sdp"
WIDTH = 1280
HEIGHT = 720
VAAPI_DEVICE = "/dev/dri/renderD128"

HTTP_PORT = 3000

pcs = set()
data_channels = set()

# ================= SHARED HUB =================

hub = FrameHub()
reader = FFmpegVAAPIReader(width=WIDTH, height=HEIGHT, 
                           rtsp_url=RTSP_URL, 
                           vaapi_device=VAAPI_DEVICE)
reader.start()

# Thread to continuously update FrameHub with latest frame
def hub_updater():
    count = 0
    while True:
        frame = reader.get_latest()
        if frame is not None:
            hub.update(frame)
            count += 1
            if count % 30 == 0:
                logging.info("hub_updater: received %d frames", count)
            # dump occasional frame to disk for debugging (PPM format)
            if count % 300 == 0:
                try:
                    # convert BGR -> RGB
                    rgb = frame[:, :, ::-1]
                    path = f"/tmp/frame_{count}.ppm"
                    with open(path, "wb") as f:
                        f.write(f"P6 {WIDTH} {HEIGHT} 255\n".encode())
                        f.write(rgb.tobytes())
                    logging.info("hub_updater: dumped frame to %s", path)
                except Exception:
                    logging.exception("hub_updater: failed to dump frame")
        else:
            logging.debug("hub_updater: no frame available, sleeping")
            time.sleep(0.005)

import threading
threading.Thread(target=hub_updater, daemon=True).start()

# Monitor thread to detect stalls in the FFmpeg reader
def reader_monitor():
    while True:
        last = getattr(reader, "last_frame_time", None)
        if last is None:
            logging.warning("reader_monitor: no frames received yet")
        else:
            age = time.time() - last
            if age > 1.0:
                logging.warning("reader_monitor: last frame %.2fs ago", age)
            else:
                logging.debug("reader_monitor: last frame %.2fs ago", age)
        time.sleep(0.5)

threading.Thread(target=reader_monitor, daemon=True).start()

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

    # Add our VideoTrack (non-blocking, latest frame)
    pc.addTrack(VideoTrack(hub))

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
    reader.stop()

# ================= APP =================

app = web.Application(middlewares=[cors_middleware])
app.router.add_post("/offer", offer)
app.on_shutdown.append(on_shutdown)

if __name__ == "__main__":
    web.run_app(app, port=HTTP_PORT)

