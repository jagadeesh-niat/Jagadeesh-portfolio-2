import { motion } from 'framer-motion';
import CursorGlowCard from './CursorGlowCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function SkillsSection() {
  const { skillGroups } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[#CDBDFF]/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl"
      >
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#CDBDFF]/75">
              02 / Skills
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F6F2EA] sm:text-4xl">
              Technical &amp; Core Capabilities
            </h2>
            <div className="mt-4 h-[1px] w-14 bg-[#D6B980]" />
          </div>

          <div className="col-span-12 lg:col-span-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <CursorGlowCard
                  key={group.id}
                  className={`p-6 ${group.id === 'soft' ? 'sm:col-span-2' : ''}`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-serif text-lg font-semibold text-[#F6F2EA]">
                      {group.label}
                    </h3>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D6B980]" aria-hidden="true" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#CDBDFF]/15 bg-[#07050B]/70 px-3 py-1.5 text-xs font-medium text-[#F6F2EA]/90 sm:text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </CursorGlowCard>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
