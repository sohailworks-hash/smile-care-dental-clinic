import { useEffect, useRef } from 'react';

/**
 * Fixed full-page animated background: soft floating blobs + drifting
 * tooth/bubble particles. Pure CSS + canvas, very lightweight.
 */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Particle = {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      alpha: number;
      hue: number;
    };

    let particles: Particle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(28, Math.floor((width * height) / 60000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 6 + Math.random() * 16,
        vy: -0.15 - Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.2,
        alpha: 0.08 + Math.random() * 0.14,
        hue: Math.random() > 0.5 ? 174 : 199,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y + p.r < -20) {
          p.y = height + p.r;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 55%, ${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    resize();
    draw();
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 h-screen overflow-hidden bg-gradient-soft sm:fixed sm:h-auto">
      {/* Soft gradient blobs */}
      <div className="bg-blob animate-pulse-glow left-[-10%] top-[-5%] h-[40rem] w-[40rem] bg-teal-200/60" />
      <div
        className="bg-blob animate-pulse-glow right-[-12%] top-[20%] h-[36rem] w-[36rem] bg-sky-200/55"
        style={{ animationDelay: '1.5s' }}
      />
      <div
        className="bg-blob animate-pulse-glow bottom-[-10%] left-[25%] h-[34rem] w-[34rem] bg-aqua-400/30"
        style={{ animationDelay: '2.6s' }}
      />
      {/* Drifting particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #0f766e 1px, transparent 1px), linear-gradient(to bottom, #0f766e 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
}
