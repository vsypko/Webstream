import asyncio
from aiortc import VideoStreamTrack
from av import VideoFrame
from frame_hub import FrameHub
import logging

logger = logging.getLogger(__name__)

class VideoTrack(VideoStreamTrack):
    def __init__(self, hub: FrameHub):
        super().__init__()
        self.hub = hub
        self._sent = 0

    async def recv(self):
        while True:
            frame = self.hub.get()
            if frame is not None:
                logger.debug("VideoTrack: retrieved frame from hub")
                video_frame = VideoFrame.from_ndarray(frame, format="bgr24")
                # Reformat to yuv420p for WebRTC compatibility
                try:
                    video_frame = video_frame.reformat(format="yuv420p")
                except Exception:
                    logger.exception("VideoTrack: failed to reformat frame; sending raw frame")

                pts, time_base = await self.next_timestamp()
                video_frame.pts = pts
                video_frame.time_base = time_base
                self._sent += 1
                if self._sent % 30 == 0:
                    logger.info("VideoTrack: sent %d frames", self._sent)
                return video_frame

            logger.debug("VideoTrack: no frame available, sleeping")
            await asyncio.sleep(0.005)