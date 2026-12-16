import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, UserCheck } from 'lucide-react';
import { profile, viewerPerspectives, type PerspectiveId } from '../data/portfolioData';
import { CINEMA_EASE } from './SectionShell';

interface ProfileGateProps {
  onSelect: (id: PerspectiveId) => void;
}

export function PerspectiveAvatar({
  id,
  size = 'lg',
}: {
  id: PerspectiveId;
  size?: 'sm' | 'lg';
}) {
  const perspective = viewerPerspectives.find((p) => p.id === id) ?? viewerPerspectives[0];
  const dimensions = size === 'lg' ? 'h-24 w-24 sm:h-32 sm:w-32 rounded-2xl' : 'h-8 w-8 rounded-lg';
  const iconSize = size === 'lg' ? 'h-9 w-9 sm:h-11 sm:w-11' : 'h-4 w-4';

  const Icon =
    id === 'recruiter' ? Briefcase : id === 'developer' ? Code2 : UserCheck;

  return (
    <span
      className={`relative flex items-center justify-center overflow-hidden border border-white/15 text-ivory transition duration-300 ${dimensions}`}
      style={{
        background: `radial-gradient(circle at 30% 25%, ${perspective.accentHex}55, #111118 75%)`,
      }}
    >
      <Icon className={iconSize} />
    </span>
  );
}

export default function ProfileGate({ onSelect }: ProfileGateProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelect('jagadeesh');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSelect]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Choose Viewing Profile"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 0.6, ease: CINEMA_EASE }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-y-auto bg-void px-6 py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_10%,rgba(220,20,60,0.16),transparent_70%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: CINEMA_EASE }}
        className="relative text-center"
      >
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ember">
          {profile.firstName} {profile.seriesTitle}
        </p>
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide text-ivory sm:text-5xl">
          Who&apos;s Watching?
        </h2>
        <p className="mt-3 text-sm text-silver">
          Select a viewing profile to tailor section priority — you can switch anytime.
        </p>
      </motion.div>

      <motion.ul
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
        }}
        className="relative mt-10 grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3"
      >
        {viewerPerspectives.map((item) => (
          <motion.li
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: CINEMA_EASE } },
            }}
          >
            <button
              type="button"
              data-spotlight="Enter"
              onClick={() => onSelect(item.id)}
              className="glass-panel group flex h-full w-full flex-col items-center rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-1.5 hover:border-ember/60 hover:shadow-[0_20px_50px_rgba(220,20,60,0.22)]"
            >
              <div className="relative">
                <PerspectiveAvatar id={item.id} size="lg" />
                <span className="absolute -right-2 -top-2 rounded-full border border-ember/40 bg-void px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-ember">
                  {item.badgeText}
                </span>
              </div>

              <span className="mt-5 font-display text-2xl font-semibold uppercase tracking-wider text-ivory transition group-hover:text-ember">
                {item.label}
              </span>
              <span className="mt-1.5 text-xs leading-relaxed text-silver">{item.tagline}</span>
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
