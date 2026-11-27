import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  variant?: 'studio' | 'paper';
  className?: string;
}

const PARTICLE_COLORS = {
  studio: { center: '96, 165, 250', outer: '226, 232, 240' },
  paper: { center: '29, 78, 216', outer: '15, 23, 42' },
} as const;

export default function ParticleField({ variant = 'studio', className = '' }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = PARTICLE_COLORS[variant];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    interface Point {
      x: number;
      y: number;
      r: number;
      a: number;
      p: number;
    }

    let points: Point[] = [];

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(220, Math.max(48, Math.floor((width * height) / 4600)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 0.4,
        a: Math.random() * 0.28 + 0.05,
        p: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t = 0) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.51;
      const cy = height * 0.52;
      const radiusThreshold = Math.min(width, height) * 0.24;

      for (const q of points) {
        const dx = q.x - cx;
        const dy = q.y - cy;
        const dist = Math.hypot(dx, dy);
        const nearCenter = dist < radiusThreshold;
        const pulse = 0.78 + 0.22 * Math.sin(t * 0.001 + q.p);

        ctx.beginPath();
        ctx.fillStyle = nearCenter
          ? `rgba(${colors.center}, ${q.a * 1.15 * pulse})`
          : `rgba(${colors.outer}, ${q.a * 0.85 * pulse})`;
        ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
        ctx.fill();

        if (!reduced) {
          q.x += Math.cos(q.p + t * 0.00008) * 0.14;
          q.y += Math.sin(q.p + t * 0.00009) * 0.14;
          if (q.x < 0) q.x = width;
          if (q.x > width) q.x = 0;
          if (q.y < 0) q.y = height;
          if (q.y > height) q.y = 0;
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    size();
    draw();

    const onResize = () => {
      cancelAnimationFrame(rafId);
      size();
      draw();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
