import { motion } from 'framer-motion';
import CursorGlowCard from './CursorGlowCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function LeadershipSection() {
  const { involvement } = PORTFOLIO_DATA;

  return (
    <section
      id="leadership"
      className="scroll-mt-20 border-t border-[#CDBDFF]/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 grid grid-cols-12 gap-6"
        >
          <div className="col-span-12 lg:col-span-6">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#CDBDFF]/75">
              04 / Leadership &amp; Volunteering
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F6F2EA] sm:text-4xl">
              Campus Contributions
            </h2>
            <div className="mt-4 h-[1px] w-14 bg-[#D6B980]" />
          </div>
        </motion.div>

        {/* Consistent 12-column grid: 1 col mobile, 2x2 tablet, 4 equal cards desktop */}
        <div className="grid grid-cols-12 gap-6">
          {involvement.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="col-span-12 md:col-span-6 lg:col-span-3"
            >
              <CursorGlowCard as="article" className="h-full p-6">
                <div className="flex h-full flex-col items-start justify-start text-left">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D6B980]">
                    {item.category}
                  </span>

                  <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-[#F6F2EA]">
                    {item.role}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-[#CDBDFF]">
                    {item.organization}
                  </p>

                  <p className="mt-4 w-full border-t border-[#CDBDFF]/12 pt-4 text-sm leading-relaxed text-[#F6F2EA]/80">
                    {item.detail}
                  </p>
                </div>
              </CursorGlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
