import { motion } from 'framer-motion';
import { Award, CalendarClock, Camera, Megaphone, Users } from 'lucide-react';
import { campusAchievements, sectionNavigation } from '../data/portfolioData';
import SectionShell, { CINEMA_EASE } from './SectionShell';

export default function AchievementsSection() {
  const meta = sectionNavigation.achievements;
  const icons = [Megaphone, Award, Users, Camera, CalendarClock];

  return (
    <SectionShell
      id="achievements"
      kicker={meta.kicker}
      title={meta.title}
      subtitle={meta.subtitle}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {campusAchievements.map((item, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: CINEMA_EASE }}
              className="glass-panel group relative flex flex-col overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-ember/50"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/70 to-transparent"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-crimson/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ember">
                  <Icon className="h-3.5 w-3.5" />
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-ivory">
                {item.title}
              </h3>

              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-silver">
                {item.organization}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-ash">{item.timeframe}</p>

              <p className="mt-4 text-sm leading-relaxed text-silver/90">{item.description}</p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
