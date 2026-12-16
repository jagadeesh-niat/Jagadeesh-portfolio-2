import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Film, FolderGit2, Sparkles } from 'lucide-react';
import { profile, projectOriginals, type PerspectiveId } from '../data/portfolioData';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useFinePointer } from '../hooks/useViewport';
import AmbientCanvas from './AmbientCanvas';
import PortraitFrame from './PortraitFrame';
import { CINEMA_EASE } from './SectionShell';

interface HeroBillboardProps {
  perspectiveId: PerspectiveId;
  onOpenResume: () => void;
  onPlayShowreel: () => void;
}

export default function HeroBillboard({
  perspectiveId,
  onOpenResume,
  onPlayShowreel,
}: HeroBillboardProps) {
  const heroRef = useRef<HTMLElement>(null);
  const finePointer = useFinePointer();
  const { scrollToTarget } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });
  const cardShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const cardShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const featuredProject = projectOriginals[0];

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={(event) => {
        if (!finePointer) return;
        mouseX.set((event.clientX / window.innerWidth) * 2 - 1);
        mouseY.set((event.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 sm:pt-28"
    >
      <AmbientCanvas density={40} />

      {/* Crimson + obsidian atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[75vh] w-[75vw] rounded-full bg-[radial-gradient(closest-side,rgba(220,20,60,0.32),rgba(122,9,31,0.1)_55%,transparent)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[55vh] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(122,9,31,0.22),transparent)] blur-3xl"
      />

      <div className="container-cinema relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        {/* Left column: Identity & CTAs */}
        <motion.div
          style={{ y: copyY, opacity: heroOpacity }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: CINEMA_EASE }}
          className="order-2 lg:order-1"
        >
          <div className="mb-4 inline-flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/50 bg-crimson/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
              <Sparkles className="h-3 w-3" />
              {profile.seriesTitle}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver">
              Viewing as {perspectiveId}
            </span>
          </div>

          <h1
            className="font-display font-bold uppercase leading-[0.88] tracking-[0.02em] text-ivory"
            style={{ fontSize: 'clamp(3rem, 7vw, 6.2rem)' }}
          >
            {profile.firstName}{' '}
            <span className="text-stroke-ivory">{profile.lastName}</span>
            <span className="mt-1.5 block font-sans text-lg font-bold tracking-[0.28em] text-silver sm:text-xl">
              {profile.nameSuffix}
            </span>
          </h1>

          <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-ember sm:text-sm">
            {profile.headline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
            {profile.shortBio}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs text-silver">
            {profile.heroBadges.map((badge) => (
              <span
                key={badge}
                className="glass-panel rounded-full px-3 py-1.5 font-medium text-ivory"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              data-spotlight="Explore"
              onClick={() => scrollToTarget('#projects', -72)}
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-crimson px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_0_35px_rgba(220,20,60,0.42)] transition hover:bg-ember"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="glass-panel inline-flex min-h-12 items-center gap-2.5 rounded-lg px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-ivory transition hover:border-ember/60 hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-ember" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={onPlayShowreel}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-silver transition hover:border-white/40 hover:text-ivory"
            >
              <Film className="h-4 w-4 text-ember" />
              <span>Showreel</span>
            </button>
          </div>
        </motion.div>

        {/* Right column: Portrait Poster Card */}
        <motion.div
          style={{ y: portraitY, opacity: heroOpacity }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: CINEMA_EASE }}
          className="order-1 mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:order-2 lg:max-w-none"
        >
          <motion.div style={{ x: cardShiftX, y: cardShiftY }} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-crimson/25 via-transparent to-ember/20 blur-xl"
            />
            <PortraitFrame className="aspect-[4/5] w-full" />

            <div className="glass-crimson absolute -left-3 top-6 z-10 hidden rounded-xl px-3.5 py-2 shadow-xl sm:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                {featuredProject.status}
              </p>
              <p className="font-display text-lg font-semibold uppercase tracking-wide text-ivory">
                {featuredProject.title}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
