import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectEntry } from '../data/portfolioData';
import { useBodyScrollLock } from '../hooks/useSmoothScroll';
import ProjectArtwork from './ProjectArtwork';
import { CINEMA_EASE } from './SectionShell';

interface ProjectDetailModalProps {
  project: ProjectEntry;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useBodyScrollLock(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto bg-black/85 p-0 backdrop-blur-md sm:p-6 md:p-10"
      data-lenis-prevent
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease: CINEMA_EASE }}
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto w-full max-w-4xl overflow-hidden border border-white/10 bg-stage shadow-2xl sm:rounded-2xl"
      >
        <div className="relative h-64 sm:h-80">
          <ProjectArtwork theme={project.artworkTheme} accentColor={project.accentColor} />
          <div className="absolute inset-0 bg-gradient-to-t from-stage via-stage/35 to-transparent" />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-ivory backdrop-blur transition hover:border-ember hover:text-ember"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-6 bottom-6 sm:inset-x-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-ember">
              {project.code} · {project.category}
            </p>
            <h2
              id={`modal-title-${project.id}`}
              className="mt-1 font-display text-4xl font-bold uppercase tracking-wide text-ivory sm:text-5xl"
            >
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="mt-1 text-sm font-medium text-silver">{project.subtitle}</p>
            )}
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-10">
          <p className="text-base leading-relaxed text-ivory/90 sm:text-lg">{project.summary}</p>

          {(project.githubUrl || project.liveDemoUrl || project.isPlaceholderEntry) && (
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-ember"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory transition hover:border-ember/60 hover:text-ember"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
              {project.isPlaceholderEntry && (
                <span className="font-mono text-[11px] text-amber-200/80">
                  Placeholder slot — add your project details &amp; links in src/data/portfolioData.ts
                </span>
              )}
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-6">
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-ember">
                  Overview &amp; Purpose
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-silver">
                  {project.problemStatement}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-ember">
                  Architecture &amp; Key Implementation
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-silver"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-ember">
                Technologies
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="glass-panel rounded-lg px-3 py-2 font-mono text-xs font-medium text-ivory"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
