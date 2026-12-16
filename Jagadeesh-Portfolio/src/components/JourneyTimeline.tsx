import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Layers } from 'lucide-react';
import { journeyEpisodes, sectionNavigation, type JourneyEpisode } from '../data/portfolioData';
import SectionShell, { CINEMA_EASE } from './SectionShell';

type PhaseFilter = 'All' | JourneyEpisode['phase'];
const FILTERS: PhaseFilter[] = ['All', 'Education', 'Development', 'Campus Leadership'];

export default function JourneyTimeline() {
  const meta = sectionNavigation.journey;
  const [filter, setFilter] = useState<PhaseFilter>('All');

  const visibleEpisodes =
    filter === 'All'
      ? journeyEpisodes
      : journeyEpisodes.filter((episode) => episode.phase === filter);

  return (
    <SectionShell id="journey" kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle}>
      {/* Phase filter pills */}
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter journey phases">
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                active ? 'text-white' : 'border border-white/10 text-silver hover:text-ivory'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="journey-filter-pill"
                  className="absolute inset-0 rounded-full bg-crimson shadow-[0_0_24px_rgba(220,20,60,0.45)]"
                  transition={{ duration: 0.35, ease: CINEMA_EASE }}
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-10">
        {/* Crimson spine */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-crimson via-ember/50 to-white/10 sm:left-3.5"
        />

        <AnimatePresence mode="popLayout">
          <div className="space-y-6">
            {visibleEpisodes.map((ep, idx) => (
              <motion.article
                key={ep.code}
                layout
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: CINEMA_EASE }}
                className="glass-panel group relative rounded-2xl p-5 transition duration-300 hover:border-ember/50 sm:p-7"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-ember bg-void shadow-[0_0_12px_rgba(255,46,76,0.75)] sm:-left-[33px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded bg-crimson/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-ember">
                      {ep.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
                      <Layers className="h-3.5 w-3.5 text-crimson" />
                      {ep.phase}
                    </span>
                    {ep.isPlaceholder && (
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                        Placeholder Details
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ash">
                    <Calendar className="h-3.5 w-3.5 text-ember" />
                    {ep.timeframe}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-ivory sm:text-3xl">
                  {ep.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-silver">
                  {ep.organization}
                </p>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-silver/90 sm:text-[15px]">
                  {ep.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {ep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-silver"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}
