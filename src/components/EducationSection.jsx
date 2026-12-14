import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import CursorGlowCard from './CursorGlowCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function EducationSection() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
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
              05 / Education
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F6F2EA] sm:text-4xl">
              Academics
            </h2>
            <div className="mt-4 h-[1px] w-14 bg-[#D6B980]" />
          </div>

          <div className="col-span-12 lg:col-span-8">
            <CursorGlowCard className="p-7 sm:p-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6B980]/35 bg-[#07050B] text-[#D6B980]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#F6F2EA] sm:text-2xl">
                      {education.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#CDBDFF]">
                      {education.institution}
                    </p>
                  </div>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#CDBDFF]/20 bg-[#07050B]/70 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#F6F2EA]/85">
                  <Calendar className="h-3.5 w-3.5 text-[#D6B980]" />
                  <span>{education.expected}</span>
                </div>
              </div>
            </CursorGlowCard>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
