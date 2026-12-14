import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Github, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ContactSection() {
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#CDBDFF]/10 px-5 pb-16 pt-20 sm:px-8 sm:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl"
      >
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#CDBDFF]/75">
              06 / Contact
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#F6F2EA] sm:text-5xl">
              Open to software engineering roles and meaningful collaborations.
            </h2>
            <div className="mt-6 h-[1px] w-20 bg-[#D6B980]" />

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#7C4DFF] bg-[#7C4DFF] px-6 py-3.5 text-sm font-medium text-[#F6F2EA] shadow-[0_10px_28px_rgba(124,77,255,0.25)] transition-colors duration-200 hover:bg-[#6A3CEB]"
              >
                <Mail className="h-4 w-4" />
                <span>{personal.email}</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#CDBDFF]/25 bg-[#120D1C] px-6 py-3.5 text-sm font-medium text-[#F6F2EA] transition-colors duration-200 hover:border-[#D6B980]/70"
              >
                <Github className="h-4 w-4 text-[#CDBDFF]" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CDBDFF]/20 px-4 py-3.5 text-xs font-medium uppercase tracking-wider text-[#CDBDFF] transition-colors duration-200 hover:border-[#CDBDFF]/45 hover:text-[#F6F2EA]"
              >
                {copied ? <Check className="h-4 w-4 text-[#D6B980]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#CDBDFF]/12 pt-8 text-xs text-[#CDBDFF]/75 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-[#F6F2EA]">{personal.name}</span>
            <span className="text-[#D6B980]">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#D6B980]" />
              {personal.location}
            </span>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CDBDFF]/20 px-3.5 py-2 font-medium text-[#F6F2EA] transition-colors hover:border-[#D6B980]/70"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </footer>
      </motion.div>
    </section>
  );
}
