import { motion } from 'framer-motion';
import CursorGlowCard from './CursorGlowCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function AboutSection() {
  const { personal, about, education } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#CDBDFF]/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl"
      >
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#CDBDFF]/75">
              01 / About
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F6F2EA] sm:text-4xl">
              Background
            </h2>
            <div className="mt-4 h-[1px] w-14 bg-[#D6B980]" />
          </div>

          <div className="col-span-12 space-y-6 lg:col-span-8">
            <CursorGlowCard className="p-7 sm:p-9">
              <p className="text-base leading-relaxed text-[#F6F2EA]/90 sm:text-lg">{about}</p>
            </CursorGlowCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <CursorGlowCard className="p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#CDBDFF]/70">
                  Role
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#F6F2EA]">{personal.title}</p>
              </CursorGlowCard>

              <CursorGlowCard className="p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#CDBDFF]/70">
                  Location
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#F6F2EA]">{personal.location}</p>
              </CursorGlowCard>

              <CursorGlowCard className="p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#CDBDFF]/70">
                  Education
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#F6F2EA]">
                  {education.degree}, {education.institution} ({education.expected})
                </p>
              </CursorGlowCard>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
