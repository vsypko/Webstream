import subprocess
import threading
import time
import numpy as np

import shutil
import logging
logger = logging.getLogger(__name__)

class FFmpegVAAPIReader:
    def __init__(self, width, height, rtsp_url, vaapi_device):
        self.width = width
        self.height = height
        # frame size in bytes for bgr24
        self.frame_size = width * height * 3
        self.rtsp_url = rtsp_url
        self.vaapi_device = vaapi_device

        self.cmd = [
            "ffmpeg",
            "-hide_banner",
            "-loglevel", "error",
            "-y",  # overwrite
            # RTSP low latency
            "-rtsp_transport", "tcp",
            "-fflags", "nobuffer",
            "-flags", "low_delay",
            "-probesize", "32",
            "-analyzeduration", "0",
            # Remove VAAPI for CPU decoding
            "-i", rtsp_url,
            # Format to bgr24
            "-vf", "format=bgr24",
            # raw frames
            "-an", "-sn", "-dn",
            "-f", "rawvideo",
            "pipe:1",
        ]

        self.process = None
        self.running = False
        self.frame = None
        self.lock = threading.Lock()

        if not shutil.which("ffmpeg"):
            logger.error("FFmpeg not found in PATH")
            raise RuntimeError("FFmpeg not installed")
        logger.info("FFmpeg found, initializing reader")

    def start(self):
        self.running = True
        threading.Thread(target=self._run, daemon=True).start()

    def stop(self):
        self.running = False
        if self.process:
            self.process.kill()
            self.process = None

    def _spawn(self):
        logger.info("Spawning FFmpeg subprocess")
        self.process = subprocess.Popen(
            self.cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            bufsize=self.frame_size * 4,
        )
        logger.info(f"Subprocess PID: {self.process.pid}, poll: {self.process.poll()}")
        if self.process.poll() is not None:
            logger.error(f"Subprocess exited immediately with code {self.process.poll()}")
        threading.Thread(target=self._read_stderr, daemon=True).start()

        # timestamp of last received frame
        self.last_frame_time = None

    def _read_stderr(self):
        if self.process and self.process.stderr:
            for line in iter(self.process.stderr.readline, b''):
                logger.error(f"FFmpeg stderr: {line.decode().strip()}")

    def _run(self):
        while self.running:
            try:
                self._spawn()
                while self.running:
                    # if process died, break to respawn
                    if self.process is None or self.process.poll() is not None:
                        logger.warning("FFmpeg process died, respawning")
                        break

                    raw = self.process.stdout.read(self.frame_size)

                    # EOF -> respawn
                    if not raw:
                        logger.warning("FFmpeg stdout returned EOF or empty, respawning")
                        break

                    if len(raw) != self.frame_size:
                        logger.debug(f"Incomplete frame read ({len(raw)}/{self.frame_size}), skipping")
                        time.sleep(0.005)
                        continue

                    try:
                        # CRITICAL: use .copy() to avoid memory aliasing issues
                        frame = np.frombuffer(raw, np.uint8).reshape(
                            self.height, self.width, 3
                        ).copy()
                    except Exception as exc:
                        logger.error(f"Failed to reshape frame: {exc}")
                        time.sleep(0.005)
                        continue

                    with self.lock:
                        self.frame = frame
                        self.last_frame_time = time.time()

                    logger.debug("FFmpeg: new frame stored")

            except Exception as e:
                print(f"[FFmpeg] restart due to exception: {e}")
                if self.process:
                    self.process.kill()
                    self.process = None
                time.sleep(1)

    def get_latest(self):
        with self.lock:
            return None if self.frame is None else self.frame.copy()
