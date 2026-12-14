import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function HeroSection() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden bg-[#07050B] px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28"
    >
      {/* Slow violet silk-like light behind */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="silk-light-a absolute -left-24 -top-20 h-[440px] w-[620px] rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(ellipse at 40% 45%, rgba(124, 77, 255, 0.24) 0%, rgba(18, 13, 28, 0.35) 55%, transparent 80%)',
          }}
        />
        <div
          className="silk-light-b absolute -right-28 top-1/4 h-[380px] w-[540px] rounded-full blur-[140px]"
          style={{
            background:
              'radial-gradient(ellipse at 60% 50%, rgba(205, 189, 255, 0.14) 0%, rgba(124, 77, 255, 0.12) 48%, transparent 80%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#CDBDFF] uppercase"
            >
              <span>{personal.title}</span>
              <span className="h-3 w-[1px] bg-[#D6B980]/60" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-[#F6F2EA]/80">
                <MapPin className="h-3.5 w-3.5 text-[#D6B980]" />
                {personal.location}
              </span>
            </motion.div>

            {/* Large, Elegant Fraunces Name */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-[#F6F2EA] sm:text-6xl lg:text-7xl"
            >
              {personal.name}
            </motion.h1>

            {/* Thin champagne accent rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="my-7 h-[1px] w-24 origin-left bg-[#D6B980]"
            />

            {/* Clean One-Line Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl text-base leading-relaxed text-[#CDBDFF]/90 sm:text-lg"
            >
              {personal.heroOneLiner}
            </motion.p>

            {/* Refined Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#rescuenet"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-[#7C4DFF] bg-[#7C4DFF] px-6 py-3.5 text-sm font-medium text-[#F6F2EA] shadow-[0_10px_30px_rgba(124,77,255,0.28)] transition-all duration-200 hover:bg-[#6A3CEB] hover:shadow-[0_14px_36px_rgba(124,77,255,0.38)]"
              >
                <span>View project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CDBDFF]/25 bg-[#120D1C]/80 px-6 py-3.5 text-sm font-medium text-[#F6F2EA] transition-all duration-200 hover:border-[#D6B980]/70 hover:bg-[#120D1C]"
              >
                <span>Contact me</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
