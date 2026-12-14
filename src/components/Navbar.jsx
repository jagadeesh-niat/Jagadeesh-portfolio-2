import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const NAV_OFFSET = 76;

export default function Navbar({ activeSection, onSelectSection }) {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { personal, navigation } = PORTFOLIO_DATA;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onSelectSection?.(id);

    if (id === 'home') {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-[100] border-b border-[#7C4DFF]/45 bg-[#07050B]/82 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-[#D6B980] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07050B]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-3 text-sm font-medium text-[#F6F2EA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D6B980]/45 bg-[#120D1C] font-serif text-sm font-semibold text-[#F6F2EA] transition-colors group-hover:border-[#7C4DFF]">
            {personal.initials}
          </span>
          <span className="font-serif text-base font-medium tracking-tight text-[#F6F2EA]">
            Jagadeesh
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 md:flex lg:gap-7">
          {navigation.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                    active ? 'text-[#F6F2EA]' : 'text-[#F6F2EA]/70 hover:text-[#F6F2EA]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#7C4DFF]" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#7C4DFF]/45 bg-[#120D1C] text-[#F6F2EA] transition-colors hover:border-[#CDBDFF]/60 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {open && (
        <ul className="space-y-1 border-t border-[#7C4DFF]/35 bg-[#07050B]/95 px-5 py-4 backdrop-blur-md md:hidden">
          {navigation.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-l-2 border-[#7C4DFF] bg-[#120D1C] text-[#F6F2EA]'
                      : 'text-[#F6F2EA]/80 hover:bg-[#120D1C]/60 hover:text-[#F6F2EA]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}
