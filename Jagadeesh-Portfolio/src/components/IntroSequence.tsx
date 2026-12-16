import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, SkipForward } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useViewport';
import AmbientCanvas from './AmbientCanvas';
import { CINEMA_EASE } from './SectionShell';

interface IntroSequenceProps {
  onEnter: () => void;
}

export default function IntroSequence({ onEnter }: IntroSequenceProps) {
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<number>(reducedMotion ? 4 : 0);

  useEffect(() => {
    if (reducedMotion) return;

    const schedule = [
      window.setTimeout(() => setStage(1), 250),
      window.setTimeout(() => setStage(2), 1450),
      window.setTimeout(() => setStage(3), 2350),
      window.setTimeout(() => setStage(4), 3200),
    ];

    return () => schedule.forEach(clearTimeout);
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === 'Escape') {
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onEnter]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Portfolio Opening"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }}
      transition={{ duration: 0.75, ease: CINEMA_EASE }}
      className="fixed inset-0 z-[130] flex flex-col items-center justify-center overflow-hidden bg-void px-6 text-center"
    >
      <AmbientCanvas density={34} />

      {/* Cinematic letterbox bars */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 h-[6vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: stage >= 4 ? '-100%' : 0 }}
        transition={{ duration: 0.9, ease: CINEMA_EASE }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-[6vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: stage >= 4 ? '100%' : 0 }}
        transition={{ duration: 0.9, ease: CINEMA_EASE }}
      />

      {/* Crimson theatrical spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 48% at 50% 50%, rgba(220, 20, 60, 0.24) 0%, rgba(122, 9, 31, 0.08) 45%, transparent 75%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 2 ? 1 : 0.25 }}
        transition={{ duration: 1.2 }}
      />

      {/* Horizontal crimson light streak */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="crimson-beam left-[15%] top-[36%] w-[70vw]" />
        <span
          className="crimson-beam left-[22%] top-[64%] w-[56vw]"
          style={{ animationDelay: '2.4s' }}
        />
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-[calc(6vh+14px)] z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-silver backdrop-blur transition hover:border-ember/70 hover:text-ivory"
      >
        Skip Intro <SkipForward className="h-3.5 w-3.5" />
      </button>

      {/* Main title stack */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <AnimatePresence mode="wait">
          {stage === 1 && (
            <motion.p
              key="studio-card"
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              animate={{ opacity: 1, letterSpacing: '0.52em' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.7, ease: CINEMA_EASE }}
              className="font-mono text-xs font-medium uppercase text-silver sm:text-sm"
            >
              {profile.studioLabel}
            </motion.p>
          )}
        </AnimatePresence>

        {stage >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 1.12, filter: 'blur(14px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: CINEMA_EASE }}
            className="flex flex-col items-center"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-ember">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              Season Premiere
            </span>

            <h1
              className="font-display font-bold uppercase leading-[0.86] tracking-[0.04em] text-ivory drop-shadow-[0_14px_45px_rgba(220,20,60,0.28)]"
              style={{ fontSize: 'clamp(3.6rem, 13vw, 9.5rem)' }}
            >
              {profile.firstName}
            </h1>

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.9em' }}
              animate={stage >= 3 ? { opacity: 1, letterSpacing: '0.55em' } : { opacity: 0 }}
              transition={{ duration: 0.9, ease: CINEMA_EASE }}
              className="mt-2 font-sans text-xs font-bold uppercase text-ember sm:text-base"
            >
              {profile.seriesTitle}
            </motion.p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={stage >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, ease: CINEMA_EASE }}
          className="mt-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-silver sm:text-xs">
            {profile.headline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={stage >= 4 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="mt-10"
        >
          <button
            type="button"
            data-spotlight="Play"
            onClick={onEnter}
            tabIndex={stage >= 4 ? 0 : -1}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-crimson px-9 py-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_45px_rgba(220,20,60,0.5)] transition hover:bg-ember hover:shadow-[0_0_60px_rgba(255,46,76,0.65)]"
          >
            <Play className="h-4 w-4 fill-current transition-transform duration-300 group-hover:scale-110" />
            <span>Play</span>
          </button>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-ash">
            Press Enter or click Play to continue
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
