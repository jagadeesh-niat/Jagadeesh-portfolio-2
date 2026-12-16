import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ChevronDown, FileText, Menu, X } from 'lucide-react';
import {
  profile,
  sectionNavigation,
  viewerPerspectives,
  type PerspectiveId,
  type SectionKey,
} from '../data/portfolioData';
import { useSectionSpy } from '../hooks/useSectionSpy';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { PerspectiveAvatar } from './ProfileGate';
import { CINEMA_EASE } from './SectionShell';

interface TopBarProps {
  order: SectionKey[];
  perspectiveId: PerspectiveId;
  onSwitchPerspective: (id: PerspectiveId) => void;
  onOpenResume: () => void;
}

export default function TopBar({
  order,
  perspectiveId,
  onSwitchPerspective,
  onOpenResume,
}: TopBarProps) {
  const { scrollY } = useScroll();
  const { scrollToTarget } = useSmoothScroll();
  const activeSection = useSectionSpy(order);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 36);
    setHidden(latest > 380 && latest > previous && !profileMenuOpen && !mobileMenuOpen);
  });

  useEffect(() => {
    if (!profileMenuOpen) return;
    const handleOutside = (event: PointerEvent) => {
      if (!menuContainerRef.current?.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    return () => window.removeEventListener('pointerdown', handleOutside);
  }, [profileMenuOpen]);

  const navigateTo = (id: string) => {
    setMobileMenuOpen(false);
    scrollToTarget(`#${id}`, id === 'hero' ? 0 : -68);
  };

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.4, ease: CINEMA_EASE }}
      className="no-print fixed inset-x-0 top-0 z-[70]"
    >
      <div
        className={`border-b transition duration-500 ${
          scrolled || mobileMenuOpen
            ? 'border-white/10 bg-void/85 backdrop-blur-xl'
            : 'border-transparent bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="container-cinema flex h-16 items-center justify-between gap-4 md:h-[74px]">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigateTo('hero')}
            className="flex items-center gap-2.5 text-left"
            aria-label="Scroll to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-crimson font-display text-xl font-bold text-white shadow-[0_0_20px_rgba(220,20,60,0.45)]">
              {profile.monogram}
            </span>
            <span className="hidden items-baseline gap-2 sm:inline-flex">
              <span className="font-display text-lg font-bold tracking-[0.12em] text-ivory">
                {profile.firstName}
              </span>
              <span className="font-mono text-[10px] tracking-[0.28em] text-ember">
                {profile.seriesTitle}
              </span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary sections" className="hidden items-center gap-5 lg:flex">
            <NavTab
              label="Home"
              active={activeSection === 'hero'}
              onClick={() => navigateTo('hero')}
            />
            {order.map((key) => (
              <NavTab
                key={key}
                label={sectionNavigation[key].navLabel}
                active={activeSection === key}
                onClick={() => navigateTo(key)}
              />
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-ivory transition hover:border-ember/70 hover:text-ember sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>

            {/* Perspective Switcher */}
            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={profileMenuOpen}
                aria-label="Switch viewer profile"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1 pr-2 transition hover:border-white/25"
              >
                <PerspectiveAvatar id={perspectiveId} size="sm" />
                <ChevronDown
                  className={`h-3.5 w-3.5 text-silver transition-transform duration-200 ${
                    profileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {profileMenuOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: CINEMA_EASE }}
                    className="glass-panel absolute right-0 top-12 w-64 origin-top-right rounded-2xl bg-stage/95 p-2 shadow-2xl"
                  >
                    <p className="px-3 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-ash">
                      Viewing Profile
                    </p>
                    {viewerPerspectives.map((p) => (
                      <button
                        key={p.id}
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          onSwitchPerspective(p.id);
                          setProfileMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-white/[0.06] ${
                          p.id === perspectiveId ? 'bg-crimson/15 ring-1 ring-crimson/40' : ''
                        }`}
                      >
                        <PerspectiveAvatar id={p.id} size="sm" />
                        <span>
                          <span className="block text-sm font-semibold text-ivory">{p.label}</span>
                          <span className="block text-[11px] text-silver">{p.tagline}</span>
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-ivory lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile sections"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: CINEMA_EASE }}
            className="overflow-hidden border-b border-white/10 bg-void/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-cinema flex flex-col gap-1 py-4">
              <button
                type="button"
                onClick={() => navigateTo('hero')}
                className={`rounded-lg px-3 py-2.5 text-left font-display text-2xl uppercase tracking-wide ${
                  activeSection === 'hero' ? 'text-ember' : 'text-ivory'
                }`}
              >
                Home
              </button>
              {order.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => navigateTo(key)}
                  className={`rounded-lg px-3 py-2.5 text-left font-display text-2xl uppercase tracking-wide ${
                    activeSection === key ? 'text-ember' : 'text-ivory'
                  }`}
                >
                  {sectionNavigation[key].navLabel}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative py-1 text-[13px] font-medium transition ${
        active ? 'text-ivory' : 'text-silver hover:text-ivory'
      }`}
    >
      {label}
      {active && (
        <motion.span
          layoutId="topbar-active-pill"
          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-crimson"
          transition={{ duration: 0.35, ease: CINEMA_EASE }}
        />
      )}
    </button>
  );
}
