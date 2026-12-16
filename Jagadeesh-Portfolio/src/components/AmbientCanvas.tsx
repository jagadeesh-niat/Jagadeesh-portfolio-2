import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useViewport';

interface EmberParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export default function AmbientCanvas({
  density = 38,
  className = '',
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const updateSize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    const embers: EmberParticle[] = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.4 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.00008,
      vy: -(0.00005 + Math.random() * 0.0002),
      alpha: 0.14 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
    }));

    let animId = 0;
    let isVisible = false;
    let prevTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(48, now - prevTime);
      prevTime = now;

      context.clearRect(0, 0, width, height);

      for (const p of embers) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.phase += dt * 0.0018;

        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        const opacity = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        context.beginPath();
        context.fillStyle = `rgba(255, 46, 76, ${opacity.toFixed(3)})`;
        context.arc(p.x * width, p.y * height, p.radius, 0, Math.PI * 2);
        context.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isVisible) {
        isVisible = true;
        prevTime = performance.now();
        animId = requestAnimationFrame(draw);
      } else if (!entry.isIntersecting && isVisible) {
        isVisible = false;
        cancelAnimationFrame(animId);
      }
    });

    observer.observe(canvas);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(animId);
    };
  }, [density, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
