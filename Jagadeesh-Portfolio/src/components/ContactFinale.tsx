import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy, ExternalLink, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { contactLinks, profile, sectionNavigation } from '../data/portfolioData';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import AmbientCanvas from './AmbientCanvas';
import { CINEMA_EASE } from './SectionShell';

interface ContactFinaleProps {
  onReplayOpening: () => void;
}

export default function ContactFinale({ onReplayOpening }: ContactFinaleProps) {
  const meta = sectionNavigation.contact;
  const { scrollToTarget } = useSmoothScroll();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      /* Clipboard unavailable — link click still works */
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden border-t border-white/10 pb-10 pt-24"
    >
      <AmbientCanvas density={30} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_65%,rgba(220,20,60,0.2),transparent_72%)]"
      />

      <div className="container-cinema relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="font-mono text-[11px] uppercase tracking-[0.36em] text-ember"
        >
          {meta.kicker}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, letterSpacing: '0.2em', filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, letterSpacing: '0.04em', filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="mt-4 font-display font-bold uppercase leading-[0.88] text-ivory"
          style={{ fontSize: 'clamp(3.1rem, 10vw, 8.2rem)' }}
        >
          TO BE CONTINUED…
        </motion.h2>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-silver sm:text-base">
          {meta.subtitle}
        </p>

        {/* Contact Channel Cards */}
        <div className="mt-10 grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          {contactLinks.map((item, idx) => {
            const Icon =
              item.id === 'github' ? Github : item.id === 'linkedin' ? Linkedin : Mail;
            const isCopied = copiedId === item.id;

            const isLinkedIn = item.id === 'linkedin';
            const openLinkedIn = () => {
              window.open(item.href, '_blank', 'noopener,noreferrer');
            };

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: CINEMA_EASE }}
                onClick={isLinkedIn ? openLinkedIn : undefined}
                onKeyDown={
                  isLinkedIn
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          openLinkedIn();
                        }
                      }
                    : undefined
                }
                role={isLinkedIn ? 'link' : undefined}
                tabIndex={isLinkedIn ? 0 : undefined}
                aria-label={isLinkedIn ? 'Open LinkedIn profile in a new tab' : undefined}
                className={`glass-panel flex flex-col justify-between rounded-2xl p-5 text-left transition hover:border-ember/55 ${
                  isLinkedIn ? 'cursor-pointer' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-crimson/20 text-ember">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.isPlaceholder && (
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-200">
                        Placeholder
                      </span>
                    )}
                  </div>

                  <p className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-ivory">
                    {item.label}
                  </p>
                  <p className="mt-1 truncate font-mono text-[11px] text-silver">
                    {item.displayValue}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-2 text-xs font-semibold text-ivory transition hover:bg-crimson hover:text-white"
                  >
                    <span>Open</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleCopy(item.id, item.displayValue);
                    }}
                    aria-label={`Copy ${item.label}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-silver transition hover:border-ember/60 hover:text-ivory"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Utility Actions */}
        <div className="no-print mt-12 flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-silver">
          <button
            type="button"
            onClick={() => scrollToTarget(0, 0)}
            className="inline-flex items-center gap-2 transition hover:text-ivory"
          >
            <ArrowUp className="h-3.5 w-3.5 text-ember" />
            Back to Top
          </button>
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 transition hover:text-ivory"
          >
            <RotateCcw className="h-3.5 w-3.5 text-ember" />
            Replay Opening
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="container-cinema relative z-10 mt-16 border-t border-white/10 pt-6 text-center">
        <p className="font-mono text-[11px] text-ash">
          © {new Date().getFullYear()} {profile.fullName} · {profile.firstName}{' '}
          {profile.seriesTitle}. Built with React, TypeScript, Vite, Tailwind CSS &amp; Framer
          Motion.
        </p>
      </footer>
    </section>
  );
}
