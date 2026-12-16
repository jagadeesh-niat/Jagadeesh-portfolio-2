import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { profile, showreelChapters } from '../data/portfolioData';
import { useBodyScrollLock } from '../hooks/useSmoothScroll';
import { CINEMA_EASE } from './SectionShell';

interface ShowreelModalProps {
  onClose: () => void;
}

export default function ShowreelModal({ onClose }: ShowreelModalProps) {
  useBodyScrollLock(true);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goNext = useCallback(() => {
    setIndex((current) => {
      if (current >= showreelChapters.length - 1) {
        onClose();
        return current;
      }
      return current + 1;
    });
  }, [onClose]);

  const goPrev = useCallback(() => {
    setIndex((current) => Math.max(0, current - 1));
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(goNext, 4200);
    return () => clearTimeout(timer);
  }, [index, paused, goNext]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') goNext();
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === ' ') {
        event.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, goNext, goPrev]);

  const chapter = showreelChapters[index];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Showreel"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[140] flex flex-col justify-between bg-void/95 p-6 backdrop-blur-xl sm:p-10"
    >
      {/* Top progress indicators */}
      <div className="mx-auto flex w-full max-w-4xl items-center gap-2">
        {showreelChapters.map((item, idx) => (
          <div key={item.episode} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
            <motion.div
              key={`${idx}-${index}-${paused}`}
              className="h-full origin-left bg-crimson"
              initial={{ scaleX: idx < index ? 1 : 0 }}
              animate={{ scaleX: idx <= index ? 1 : 0 }}
              transition={{
                duration: idx === index && !paused ? 4.2 : 0.25,
                ease: 'linear',
              }}
            />
          </div>
        ))}
      </div>

      {/* Center slide */}
      <div className="mx-auto flex max-w-3xl flex-1 items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={chapter.episode}
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: CINEMA_EASE }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-ember">
              {chapter.episode}
            </p>
            <h3 className="mt-4 font-display text-5xl font-bold uppercase tracking-wide text-ivory sm:text-7xl">
              {chapter.headline}
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-xl">
              {chapter.body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={index === 0}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-white/40 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume showreel' : 'Pause showreel'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-white/40"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-white/40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ash sm:inline">
          {profile.fullName}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-void transition hover:bg-white"
        >
          Close <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
