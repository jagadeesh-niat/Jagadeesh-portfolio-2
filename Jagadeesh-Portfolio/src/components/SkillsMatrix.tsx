import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { profile, sectionNavigation, skillGroups } from '../data/portfolioData';
import SectionShell, { CINEMA_EASE } from './SectionShell';

export default function SkillsMatrix() {
  const meta = sectionNavigation.skills;
  const [selectedGroupId, setSelectedGroupId] = useState(skillGroups[0].id);

  const activeGroup =
    skillGroups.find((group) => group.id === selectedGroupId) ?? skillGroups[0];

  return (
    <SectionShell id="skills" kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle}>
      <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-12">
        {/* Category Selector */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="shelf-scroll flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {skillGroups.map((group) => {
            const isSelected = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedGroupId(group.id)}
                className={`relative shrink-0 rounded-xl px-4 py-3 text-left transition lg:w-full ${
                  isSelected
                    ? 'text-ivory'
                    : 'border border-white/5 text-silver hover:border-white/15 hover:text-ivory'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-active-tab"
                    className="glass-crimson absolute inset-0 rounded-xl"
                    transition={{ duration: 0.35, ease: CINEMA_EASE }}
                  />
                )}
                <span className="relative z-10 block font-display text-xl font-bold uppercase tracking-wide">
                  {group.label}
                </span>
                <span className="relative z-10 hidden text-xs text-silver/80 lg:block">
                  {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Cards */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: CINEMA_EASE }}
            >
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-ivory">
                  {activeGroup.label}
                </h3>
                <p className="text-xs text-silver">{activeGroup.caption}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {activeGroup.items.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: CINEMA_EASE }}
                    className="glass-panel group relative overflow-hidden rounded-xl p-5 transition duration-300 hover:-translate-y-1 hover:border-ember/50 hover:shadow-[0_14px_40px_rgba(220,20,60,0.18)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-crimson/20 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-ember/40 bg-crimson/15 font-mono text-sm font-bold text-ember">
                        {skill.code}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-crimson/60 transition group-hover:bg-ember" />
                    </div>
                    <h4 className="mt-4 text-base font-bold text-ivory">{skill.name}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-silver">{skill.context}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Soft Skills Band */}
          <div className="glass-panel mt-10 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-ember">
                <Sparkles className="h-3.5 w-3.5" />
                Soft Skills
              </p>
              <span className="font-mono text-[11px] text-ash">
                Collaboration &amp; Leadership
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.softSkills.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-ivory"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
