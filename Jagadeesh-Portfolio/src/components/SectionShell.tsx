import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface SectionShellProps {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export default function SectionShell({
  id,
  kicker,
  title,
  subtitle,
  children,
  className = '',
}: SectionShellProps) {
  return (
    <section id={id} className={`relative scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="container-cinema">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: CINEMA_EASE }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-2.5 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-ember">
              <span className="inline-block h-px w-8 bg-crimson" />
              {kicker}
            </p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-wide text-ivory sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="max-w-md text-sm leading-relaxed text-silver sm:text-[15px]">{subtitle}</p>
          )}
        </motion.header>

        {children}
      </div>
    </section>
  );
}
