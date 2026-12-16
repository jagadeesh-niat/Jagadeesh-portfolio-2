import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { useBodyScrollLock } from '../hooks/useSmoothScroll';
import { ResumeDocument } from './ResumeSection';
import { CINEMA_EASE } from './SectionShell';

interface ResumePreviewModalProps {
  onClose: () => void;
}

export default function ResumePreviewModal({ onClose }: ResumePreviewModalProps) {
  useBodyScrollLock(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Digital Resume Dossier"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[150] flex flex-col bg-black/90 backdrop-blur-md"
    >
      {/* Top Bar */}
      <div className="no-print border-b border-white/10 bg-void/90">
        <div className="container-cinema flex h-16 items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ember">
              Interactive Resume Dossier
            </p>
            <p className="font-display text-xl font-bold uppercase tracking-wide text-ivory">
              {profile.fullName}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume dossier"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-ember hover:text-ember"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Interactive Dossier Viewport */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CINEMA_EASE }}
        data-lenis-prevent
        className="flex-1 overflow-y-auto py-8"
      >
        <div className="container-cinema max-w-4xl">
          <ResumeDocument />
        </div>
      </motion.div>
    </motion.div>
  );
}
