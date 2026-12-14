import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function CursorGlowCard({ children, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handleMouseMove = (e) => {
    if (!canHover || prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`product-glass group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-[#CDBDFF]/30 ${className}`}
    >
      {canHover && !prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(240px circle at var(--mx, -999px) var(--my, -999px), rgba(124, 77, 255, 0.14), rgba(205, 189, 255, 0.04) 50%, transparent 75%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
