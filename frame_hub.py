import threading

class FrameHub:
    def __init__(self):
        self._frame = None
        self._lock = threading.Lock()

    def update(self, frame):
        with self._lock:
            self._frame = frame

    def get(self):
        with self._lock:
            return None if self._frame is None else self._frame.copy()
