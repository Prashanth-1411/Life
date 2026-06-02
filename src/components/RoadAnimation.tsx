import { useEffect, useRef } from 'react';

export default function RoadAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const buildings: { x: number; w: number; h: number; color: string }[] = [];
    const colors = ['#1a2a4a', '#15223d', '#101b30', '#0b1323', '#1e3456', '#253d6a'];

    for (let x = 0; x < 20; x++) {
      buildings.push({
        x: x * 80,
        w: 40 + Math.random() * 60,
        h: 80 + Math.random() * 200,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawRoad = () => {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.6);
      skyGrad.addColorStop(0, '#0a1628');
      skyGrad.addColorStop(1, '#1a2a4a');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h * 0.6);

      // Stars
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      for (let i = 0; i < 50; i++) {
        const sx = (i * 137.5 + 42) % w;
        const sy = (i * 97.3 + 13) % (h * 0.4);
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }

      // Buildings
      buildings.forEach((b) => {
        const screenX = ((b.x - (offset * 0.3) % (20 * 80)) + 20 * 80) % (20 * 80) - 100;
        ctx.fillStyle = b.color;
        ctx.fillRect(screenX, h * 0.6 - b.h, b.w, b.h);
        // Windows
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        for (let wy = 0; wy < b.h - 20; wy += 25) {
          for (let wx = 5; wx < b.w - 5; wx += 20) {
            ctx.fillRect(screenX + wx, h * 0.6 - b.h + 10 + wy, 10, 12);
          }
        }
      });

      // Road
      const roadY = h * 0.6;
      ctx.fillStyle = '#0d1b2a';
      ctx.fillRect(0, roadY, w, h * 0.4);

      // Road line
      ctx.fillStyle = '#2a3f5f';
      ctx.fillRect(0, roadY, w, 3);

      // Road dashes
      ctx.fillStyle = '#e63946';
      const dashLen = 40;
      const gapLen = 30;
      const totalDash = dashLen + gapLen;
      for (let x = -(offset % totalDash); x < w; x += totalDash) {
        ctx.fillRect(x, roadY + 20, dashLen, 2);
      }

      // Road surface texture
      ctx.fillStyle = 'rgba(255,255,255,0.02)';
      for (let i = 0; i < 30; i++) {
        const rx = (i * 73 + offset * 1.5) % w;
        const ry = roadY + 30 + (i % 5) * 20;
        ctx.fillRect(rx, ry, 2, 1);
      }

      offset += 0.5;
      animId = requestAnimationFrame(drawRoad);
    };

    drawRoad();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
