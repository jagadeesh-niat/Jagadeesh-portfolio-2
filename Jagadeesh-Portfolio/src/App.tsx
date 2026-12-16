import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  viewerPerspectives,
  type PerspectiveId,
  type ProjectEntry,
  type SectionKey,
} from './data/portfolioData';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/useSmoothScroll';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import ContactFinale from './components/ContactFinale';
import HeroBillboard from './components/HeroBillboard';
import IntroSequence from './components/IntroSequence';
import JourneyTimeline from './components/JourneyTimeline';
import ProfileGate from './components/ProfileGate';
import ProjectsShowcase from './components/ProjectsShowcase';
import ResumeSection from './components/ResumeSection';
import { CINEMA_EASE } from './components/SectionShell';
import SkillsMatrix from './components/SkillsMatrix';
import SpotlightCursor from './components/SpotlightCursor';
import TopBar from './components/TopBar';

const ProjectDetailModal = lazy(() => import('./components/ProjectDetailModal'));
const ResumePreviewModal = lazy(() => import('./components/ResumePreviewModal'));
const ShowreelModal = lazy(() => import('./components/ShowreelModal'));

type AppStage = 'intro' | 'profiles' | 'portfolio';

const PERSPECTIVE_STORAGE_KEY = 'jagadeesh-portfolio-perspective';

function loadSavedPerspective(): PerspectiveId | null {
  try {
    const saved = sessionStorage.getItem(PERSPECTIVE_STORAGE_KEY);
    return viewerPerspectives.some((item) => item.id === saved)
      ? (saved as PerspectiveId)
      : null;
  } catch {
    return null;
  }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <PortfolioExperience />
    </SmoothScrollProvider>
  );
}

function PortfolioExperience() {
  const initialPerspective = loadSavedPerspective();
  const [stage, setStage] = useState<AppStage>(initialPerspective ? 'portfolio' : 'intro');
  const [perspectiveId, setPerspectiveId] = useState<PerspectiveId>(
    initialPerspective ?? 'jagadeesh',
  );
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const { lockScroll, unlockScroll, scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    if (stage === 'portfolio') return;
    lockScroll();
    return unlockScroll;
  }, [stage, lockScroll, unlockScroll]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleSelectPerspective = useCallback(
    (nextId: PerspectiveId) => {
      setPerspectiveId(nextId);
      try {
        sessionStorage.setItem(PERSPECTIVE_STORAGE_KEY, nextId);
      } catch {
        /* Ignore storage errors in restricted environments */
      }

      if (stage !== 'portfolio') {
        window.scrollTo(0, 0);
        setStage('portfolio');
      } else {
        const chosen = viewerPerspectives.find((p) => p.id === nextId);
        if (chosen) {
          setNotice(`Switched to ${chosen.label} view — ${chosen.tagline}`);
        }
        scrollToTarget(0, 0);
      }
    },
    [stage, scrollToTarget],
  );

  const activePerspective =
    viewerPerspectives.find((item) => item.id === perspectiveId) ?? viewerPerspectives[0];

  const sectionOrder = activePerspective.sectionOrder;

  const sectionComponents: Record<SectionKey, ReactNode> = {
    about: <AboutSection />,
    journey: <JourneyTimeline />,
    projects: <ProjectsShowcase onSelectProject={setActiveProject} />,
    skills: <SkillsMatrix />,
    achievements: <AchievementsSection />,
    resume: <ResumeSection onOpenModal={() => setResumeModalOpen(true)} />,
    contact: (
      <ContactFinale
        onReplayOpening={() => {
          window.scrollTo(0, 0);
          setStage('intro');
        }}
      />
    ),
  };

  return (
    <LayoutGroup>
      <div className="cinema-vignette no-print" aria-hidden="true" />
      <SpotlightCursor />

      <AnimatePresence>
        {stage === 'intro' && (
          <IntroSequence key="intro-stage" onEnter={() => setStage('profiles')} />
        )}
        {stage === 'profiles' && (
          <ProfileGate key="profiles-stage" onSelect={handleSelectPerspective} />
        )}
      </AnimatePresence>

      {stage === 'portfolio' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: CINEMA_EASE }}
        >
          <TopBar
            order={sectionOrder}
            perspectiveId={perspectiveId}
            onSwitchPerspective={handleSelectPerspective}
            onOpenResume={() => setResumeModalOpen(true)}
          />

          <main>
            <HeroBillboard
              perspectiveId={perspectiveId}
              onOpenResume={() => setResumeModalOpen(true)}
              onPlayShowreel={() => setShowreelOpen(true)}
            />

            {sectionOrder.map((key) => (
              <div key={key}>{sectionComponents[key]}</div>
            ))}
          </main>
        </motion.div>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>
          {activeProject && (
            <ProjectDetailModal
              key="project-detail-modal"
              project={activeProject}
              onClose={() => setActiveProject(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {resumeModalOpen && (
            <ResumePreviewModal
              key="resume-preview-modal"
              onClose={() => setResumeModalOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showreelOpen && (
            <ShowreelModal key="showreel-modal" onClose={() => setShowreelOpen(false)} />
          )}
        </AnimatePresence>
      </Suspense>

      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="glass-crimson fixed bottom-6 left-1/2 z-[160] w-[min(92vw,420px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-xs font-medium text-ivory shadow-2xl"
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
