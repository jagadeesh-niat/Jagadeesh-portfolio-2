import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useViewport';

interface SmoothScrollContextValue {
  scrollToTarget: (target: string | HTMLElement | number, offset?: number) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });

    lenisRef.current = lenis;

    let frameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToTarget = useCallback(
    (target: string | HTMLElement | number, offset = -76) => {
      const resolved =
        typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;

      if (resolved === null) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(resolved, { offset, duration: 1.25 });
      } else {
        const y =
          typeof resolved === 'number'
            ? resolved
            : resolved.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = 'hidden';
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
      document.documentElement.style.overflow = '';
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTarget, lockScroll, unlockScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used inside SmoothScrollProvider');
  }
  return ctx;
}

export function useBodyScrollLock(active: boolean): void {
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (!active) return;
    lockScroll();
    return unlockScroll;
  }, [active, lockScroll, unlockScroll]);
}
