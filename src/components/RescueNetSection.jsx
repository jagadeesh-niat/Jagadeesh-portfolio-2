import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import CursorGlowCard from './CursorGlowCard';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function RescueNetSection() {
  const { rescuenet } = PORTFOLIO_DATA;
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="rescuenet"
      className="scroll-mt-20 border-t border-[#CDBDFF]/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl"
      >
        {/* Case Study Header */}
        <div className="mb-10 grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 lg:col-span-8">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#CDBDFF]/75">
              03 / Case Study
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F6F2EA] sm:text-5xl">
              {rescuenet.title}
            </h2>
            <p className="mt-2 text-base font-medium text-[#D6B980]">{rescuenet.subtitle}</p>
          </div>

          <div className="col-span-12 flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href={rescuenet.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#7C4DFF] bg-[#7C4DFF] px-5 py-2.5 text-sm font-medium text-[#F6F2EA] transition-colors duration-200 hover:bg-[#6A3CEB]"
            >
              <span>Live deployment</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={rescuenet.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#CDBDFF]/25 bg-[#120D1C] px-5 py-2.5 text-sm font-medium text-[#F6F2EA] transition-colors duration-200 hover:border-[#D6B980]/70"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* 12-Column Case Study Grid: Overview + My Work */}
        <div className="grid grid-cols-12 gap-6">
          <CursorGlowCard className="col-span-12 p-7 lg:col-span-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B980]">
              Overview
            </span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#F6F2EA]">
              Disaster Relief &amp; Supply Coordination
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#F6F2EA]/85 sm:text-base">
              {rescuenet.overview}
            </p>
          </CursorGlowCard>

          <CursorGlowCard className="col-span-12 p-7 lg:col-span-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B980]">
              My Work
            </span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#F6F2EA]">
              End-to-End Engineering
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F6F2EA]/85 sm:text-base">
              {rescuenet.myWork.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B980]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CursorGlowCard>

          {/* Architecture Diagram with Drawing Line */}
          <CursorGlowCard className="col-span-12 p-7 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B980]">
                  Architecture Diagram
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#F6F2EA]">
                  Multi-Agent Data Flow
                </h3>
              </div>
              <span className="text-xs text-[#CDBDFF]/75">
                Weather • Supply • Vehicle • Route
              </span>
            </div>

            {/* Drawing Flow Line (Desktop horizontal SVG) */}
            <div className="mb-6 hidden md:block" aria-hidden="true">
              <svg viewBox="0 0 960 44" className="h-11 w-full">
                <line
                  x1="120"
                  y1="22"
                  x2="840"
                  y2="22"
                  stroke="rgba(205, 189, 255, 0.16)"
                  strokeWidth="1.5"
                />
                <motion.line
                  x1="120"
                  y1="22"
                  x2="840"
                  y2="22"
                  stroke="#7C4DFF"
                  strokeWidth="2"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
                {[120, 360, 600, 840].map((cx) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy="22"
                    r="5"
                    fill="#120D1C"
                    stroke="#D6B980"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {rescuenet.architectureNodes.map((node, idx) => (
                <div
                  key={node.id}
                  className="rounded-xl border border-[#CDBDFF]/14 bg-[#07050B]/70 p-4"
                >
                  <span className="text-[11px] font-medium text-[#D6B980]">0{idx + 1}</span>
                  <h4 className="mt-1 font-serif text-base font-semibold text-[#F6F2EA]">
                    {node.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#CDBDFF]/80">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </CursorGlowCard>

          {/* Technologies */}
          <CursorGlowCard className="col-span-12 p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B980]">
                  Technologies
                </span>
                <p className="mt-1 text-sm text-[#CDBDFF]/85">
                  Core stack powering RescueNet AI
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {rescuenet.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#CDBDFF]/20 bg-[#07050B]/75 px-3.5 py-1.5 text-xs font-medium text-[#F6F2EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </CursorGlowCard>
        </div>
      </motion.div>
    </section>
  );
}
