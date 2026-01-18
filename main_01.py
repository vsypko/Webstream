import asyncio
import json
from aiohttp import web
from aiortc import RTCPeerConnection, RTCSessionDescription, VideoStreamTrack
import av
import cv2
import numpy as np
from middleware import cors_middleware

pcs = set()
data_channels = set()  # Global set of data channels for multi-client support

def process_frame(frame):
    img = frame.to_ndarray(format='bgr24')
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    v = hsv[:, :, 2]

    thresh = cv2.adaptiveThreshold(
        v,
        255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        15,
        -3
    )

    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
    thresh = cv2.morphologyEx(thresh, cv2.MORPH_OPEN, kernel)
    thresh = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel, iterations=2)

    contours, _ = cv2.findContours(
        thresh,
        cv2.RETR_EXTERNAL,
        cv2.CHAIN_APPROX_SIMPLE
    )

    objects = []
    for cnt in contours:
        area = cv2.contourArea(cnt)
        if area > 200:
            x, y, w, h = cv2.boundingRect(cnt)
            objects.append({
                'x': int(x),
                'y': int(y),
                'w': int(w),
                'h': int(h),
                'area': int(area)
            })

    return objects

TARGET_CV_FPS = 10
last_ts = 0

async def frame_processor(app):
    global data_channels
    global last_ts
    try:
        frame_index = 0
        while True:
            frame = await app['cv_queue'].get()
            frame_index += 1
            if frame_index % 3 != 0:
                continue

            objects = process_frame(frame)
            
            for dc in list(data_channels):
                if dc.readyState == "open":
                    message = json.dumps({"objects": objects})
                    dc.send(message)
            await asyncio.sleep(0)
    except asyncio.CancelledError:
        print("Frame processor cancelled")

async def rtsp_decoder(rtsp_url, video_queue: asyncio.Queue, cv_queue: asyncio.Queue):
    def decode():
        container = av.open(
            rtsp_url,
            options={
                "rtsp_transport": "tcp",
                "buffer_size": "1024000",
                "max_delay": "50000",
            }
        )
        stream = container.streams.video[0]
        stream.thread_type = "AUTO"

        for packet in container.demux(stream):
            for frame in packet.decode():
                if not video_queue.full():
                    video_queue.put_nowait(frame)
                if not cv_queue.full():
                    cv_queue.put_nowait(frame)
    
    await asyncio.to_thread(decode)



class RTSPVideoTrack(VideoStreamTrack):
    def __init__(self, video_queue: asyncio.Queue):
        super().__init__()
        self.video_queue = video_queue

    async def recv(self):
        frame = await self.video_queue.get()

        pts, time_base = await self.next_timestamp()

        frame = frame.reformat(format="yuv420p")
        frame.pts = pts
        frame.time_base = time_base

        return frame

async def offer(request):
    params = await request.json()
    pc = RTCPeerConnection()

    @pc.on("datachannel")
    def on_datachannel(channel):
        global data_channels
        print("Data channel opened with label: ", channel.label)
        data_channels.add(channel)
        
        @channel.on("close")
        def on_close():
            print("Data channel closed")
            data_channels.discard(channel)

    await pc.setRemoteDescription(
        RTCSessionDescription(sdp=params["sdp"], type=params["type"])
    )

    
    track = RTSPVideoTrack(request.app['video_queue'])
    pc.addTrack(track)

    pcs.add(pc)

    answer = await pc.createAnswer()
    await pc.setLocalDescription(answer)

    return web.Response(
        content_type="application/json",
        text=json.dumps({
            "sdp": pc.localDescription.sdp,
            "type": pc.localDescription.type
        })
    )

async def on_shutdown(app):
    global data_channels
    coros = [pc.close() for pc in pcs]
    await asyncio.gather(*coros)
    pcs.clear()

    task = app.get('frame_task')

    if task:
        task.cancel()
        try:
            await task
        except asyncio.CancelledError:
            pass
        
    decoder_task = app.get('decoder_task')

    if decoder_task:
        decoder_task.cancel()
        try:
            await decoder_task
        except asyncio.CancelledError:
            pass

    data_channels.clear()

app = web.Application(middlewares=[cors_middleware])


async def start_frame_task(app):
    app['video_queue'] = asyncio.Queue(maxsize=3)
    app['cv_queue'] = asyncio.Queue(maxsize=1)

    app['decoder_task'] = asyncio.create_task(
        rtsp_decoder(
            "rtsp://100.65.212.17:7000/h264.sdp",
            app['video_queue'], app['cv_queue']
        )
    )
    app['frame_task'] = asyncio.create_task(frame_processor(app))

app.on_startup.append(start_frame_task)
app.on_shutdown.append(on_shutdown)
app.router.add_post("/offer", offer)

if __name__ == "__main__":
    web.run_app(app, port=3000)
