import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { aboutPillars, profile, sectionNavigation, type AboutPillar } from '../data/portfolioData';
import SectionShell, { CINEMA_EASE } from './SectionShell';

const PILLAR_ICONS: Record<AboutPillar['iconKey'], typeof GraduationCap> = {
  education: GraduationCap,
  fullstack: Code2,
  ai: Cpu,
  location: MapPin,
};

export default function AboutSection() {
  const meta = sectionNavigation.about;

  return (
    <SectionShell id="about" kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle}>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        {/* Left: Editorial Narrative & Interests */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: CINEMA_EASE }}
        >
          <blockquote className="font-serif text-3xl italic leading-snug text-ivory sm:text-4xl">
            &ldquo;{profile.aboutQuote}&rdquo;
          </blockquote>

          <p className="mt-5 text-sm leading-relaxed text-silver sm:text-base">
            {profile.aboutDetail}
          </p>

          <div className="mt-8">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.26em] text-ash">
              Engineering Interests
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/10 bg-elevated px-3.5 py-1.5 text-xs font-medium text-ivory"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: 2x2 Pillar Grid */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.08, ease: CINEMA_EASE }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {aboutPillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconKey];
            return (
              <div
                key={pillar.label}
                className="glass-panel rounded-xl p-5 transition duration-300 hover:border-ember/40"
              >
                <div className="flex items-center gap-2.5 text-ember">
                  <Icon className="h-4 w-4 shrink-0" />
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-silver">
                    {pillar.label}
                  </dt>
                </div>
                <dd className="mt-2.5 text-sm font-semibold text-ivory">{pillar.value}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-ash">{pillar.detail}</dd>
              </div>
            );
          })}
        </motion.dl>
      </div>
    </SectionShell>
  );
}
