import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import RescueNetSection from './components/RescueNetSection';
import LeadershipSection from './components/LeadershipSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'rescuenet',
  'leadership',
  'education',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const updateActiveOnScroll = () => {
      const scrollPosition = window.scrollY + 130;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    window.addEventListener('resize', updateActiveOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll);
      window.removeEventListener('resize', updateActiveOnScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07050B] text-[#F6F2EA]">
        <div className="faint-grain fixed inset-0 z-30" aria-hidden="true" />
        <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />

        <main id="main-content" className="relative z-10 pt-16">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <RescueNetSection />
          <LeadershipSection />
          <EducationSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
