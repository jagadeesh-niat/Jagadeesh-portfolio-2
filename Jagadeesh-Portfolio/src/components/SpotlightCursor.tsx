import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotion } from '../hooks/useViewport';

export default function SpotlightCursor() {
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 520, damping: 38, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 520, damping: 38, mass: 0.35 });

  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('custom-cursor-active');

    const handleMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const customEl = target?.closest<HTMLElement>('[data-spotlight]');
      const label = customEl?.dataset.spotlight ?? null;
      setCursorText(label);
      setInteractive(Boolean(label) || Boolean(target?.closest('a, button, [role="button"]')));
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const diameter = cursorText ? 58 : interactive ? 34 : 10;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: diameter,
        height: diameter,
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.84 : 1,
        backgroundColor: cursorText
          ? 'rgba(220, 20, 60, 0.92)'
          : interactive
            ? 'rgba(255, 46, 76, 0.14)'
            : 'rgba(245, 242, 235, 0.95)',
        borderColor: interactive && !cursorText ? 'rgba(255, 46, 76, 0.75)' : 'rgba(255,255,255,0)',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
    >
      <span className="absolute inset-0 rounded-full border" style={{ borderColor: 'inherit' }} />
      {cursorText && (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
