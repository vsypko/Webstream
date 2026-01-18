import { useEffect, useRef, useState, type WheelEvent } from 'react';
import { MinusIcon, PlusIcon } from './Icons';

type RectType = {
  area: number;
  h: number;
  w: number;
  x: number;
  y: number;
};

export default function VideoFrame() {
  const [scale, setScale] = useState('1');

  const handleScaling = (e?: WheelEvent<HTMLDivElement>, scaling?: number) => {
    let delta = 0;
    if (e) {
      delta = Math.sign(e.deltaY) / 10;
    } else if (scaling) {
      delta = scaling;
    }
    const currentScale = Number(scale);
    const newScale = (currentScale - delta < 0.5 ? 0.5 : currentScale - delta > 3 ? 3 : currentScale - delta).toFixed(
      2
    );
    setScale(newScale);
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const objectsRef = useRef<RectType[]>([]);

  useEffect(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const pc = new RTCPeerConnection();

    const dataChannel = pc.createDataChannel('objects');
    dataChannel.onopen = () => {
      console.log('Data channel opened.');
    };

    dataChannel.onmessage = (event) => {
      const data = JSON.parse(event.data);
      objectsRef.current = data.objects;
    };

    pc.ontrack = (event) => {
      videoRef.current!.srcObject = event.streams[0];
    };

    async function start() {
      const offer = await pc.createOffer({ offerToReceiveVideo: true });
      await pc.setLocalDescription(offer);

      const res = await fetch('http://localhost:3000/offer', {
        method: 'POST',
        body: JSON.stringify(pc.localDescription),
        headers: { 'Content-Type': 'application/json' },
      });

      const answer = await res.json();
      await pc.setRemoteDescription(answer);
    }

    start();

    const canvas = canvasRef.current;
    const video = videoRef.current;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    video.onloadedmetadata = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    };

    let rafId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      objectsRef.current.forEach((obj) => {
        ctx.strokeStyle = 'lime';
        ctx.lineWidth = 2;
        ctx.strokeRect(obj.x, obj.y, obj.w, obj.h);
      });

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      pc.close();
    };
  }, []);

  return (
    <div className="flex flex-col">
      <div
        className="flex relative items-center justify-center overflow-hidden rounded-2xl border border-slate-400 dark:border-slate-200 shadow-inner shadow-slate-600"
        onWheel={handleScaling}
        style={{
          width: '1280px',
          height: '720px',
          overflow: 'hidden',
          scale,
        }}
      >
        <video ref={videoRef} preload="auto" autoPlay playsInline muted width="1280px" height="720px" />

        <canvas ref={canvasRef} className="w-full h-full absolute top-0 left-0" />
      </div>

      <div className="flex w-full z-10 justify-around">
        <div className="flex justify-between items-center w-28 font-thin opacity-80 hover:opacity-100">
          <button onClick={() => handleScaling(undefined, 0.1)} className="w-1/4 active:scale-80">
            <MinusIcon size={24} />
          </button>
          <span className="w-1/2 text-md justify-center flex">{`${Math.floor(Number(scale) * 100)}%`}</span>
          <button onClick={() => handleScaling(undefined, -0.1)} className="w-1/4 active:scale-80">
            <PlusIcon size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
