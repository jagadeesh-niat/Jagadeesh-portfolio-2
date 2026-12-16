import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  Download,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  campusAchievements,
  contactLinks,
  journeyEpisodes,
  profile,
  projectOriginals,
  sectionNavigation,
  skillGroups,
} from '../data/portfolioData';
import SectionShell, { CINEMA_EASE } from './SectionShell';

interface ResumeSectionProps {
  onOpenModal: () => void;
}

export default function ResumeSection({ onOpenModal }: ResumeSectionProps) {
  const meta = sectionNavigation.resume;

  return (
    <SectionShell id="resume" kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
        {/* Interactive Digital Resume Dossier */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: CINEMA_EASE }}
        >
          <ResumeDocument />
        </motion.div>

        {/* Action Sidebar */}
        <aside className="no-print glass-panel rounded-2xl p-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-3 text-ember">
            <FileText className="h-5 w-5" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em]">
              Interactive Dossier
            </span>
          </div>

          <h3 className="mt-3 font-serif text-3xl italic leading-tight text-ivory">
            {profile.fullName}
          </h3>

          <p className="mt-3 text-xs leading-relaxed text-silver">
            {profile.degree} · {profile.institution} ({profile.expectedGraduation}). Explore the
            interactive digital dossier in full screen or download a copy directly.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(220,20,60,0.4)] transition hover:bg-ember"
            >
              <Eye className="h-4 w-4" />
              Fullscreen Preview
            </button>

            <a
              href={profile.resumePdfUrl}
              download={profile.resumeDownloadFilename}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ivory transition hover:border-ember/60 hover:text-ember"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

type DossierSectionId = 'summary' | 'education' | 'projects' | 'skills' | 'leadership' | 'timeline';

export function ResumeDocument() {
  const email = contactLinks.find((c) => c.id === 'email');
  const github = contactLinks.find((c) => c.id === 'github');
  const realProjects = projectOriginals.filter((p) => !p.isPlaceholderEntry);

  const [openSections, setOpenSections] = useState<Record<DossierSectionId, boolean>>({
    summary: true,
    education: true,
    projects: true,
    skills: true,
    leadership: true,
    timeline: false,
  });

  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    realProjects[0]?.id ?? null,
  );
  const [expandedAchievementId, setExpandedAchievementId] = useState<string | null>(
    campusAchievements[0]?.id ?? null,
  );

  const toggleSection = (key: DossierSectionId) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allExpanded = Object.values(openSections).every(Boolean);
  const setAllSections = (expanded: boolean) => {
    setOpenSections({
      summary: expanded,
      education: expanded,
      projects: expanded,
      skills: expanded,
      leadership: expanded,
      timeline: expanded,
    });
  };

  const visibleSkillGroups =
    selectedSkillGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedSkillGroup);

  return (
    <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-stage p-5 shadow-2xl sm:p-8 lg:p-10 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none">
      <div
        aria-hidden="true"
        className="no-print absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson to-transparent"
      />

      {/* Dossier Header */}
      <header className="border-b border-white/10 pb-6 print:border-neutral-300">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember print:text-neutral-600">
              Digital Curriculum Vitae
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-ivory sm:text-4xl print:text-black">
              {profile.fullName}
            </h3>
            <p className="mt-1 text-sm font-medium text-silver print:text-neutral-700">
              {profile.headline}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAllSections(!allExpanded)}
            className="no-print rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-silver transition hover:border-ember/60 hover:text-ivory"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        {/* Contact Metadata Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-silver">
            <MapPin className="h-3 w-3 text-ember" />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-silver">
            <Phone className="h-3 w-3 text-ember" />
            {profile.phone}
          </span>
          {email && (
            <a
              href={email.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-silver transition hover:border-ember/50 hover:text-ivory"
            >
              <Mail className="h-3 w-3 text-ember" />
              {email.displayValue}
            </a>
          )}
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-silver transition hover:border-ember/50 hover:text-ivory"
            >
              <FolderGit2 className="h-3 w-3 text-ember" />
              {github.displayValue}
            </a>
          )}
        </div>
      </header>

      {/* Interactive Expandable Dossier Sections */}
      <div className="mt-6 space-y-4">
        {/* 1. Professional Summary */}
        <DossierAccordion
          icon={Sparkles}
          title="Professional Summary"
          badge="Profile"
          isOpen={openSections.summary}
          onToggle={() => toggleSection('summary')}
        >
          <p className="text-sm leading-relaxed text-silver print:text-neutral-800">
            {profile.shortBio}
          </p>
        </DossierAccordion>

        {/* 2. Education */}
        <DossierAccordion
          icon={GraduationCap}
          title="Education"
          badge="BSc · 2027"
          isOpen={openSections.education}
          onToggle={() => toggleSection('education')}
        >
          <div className="rounded-xl border border-white/10 bg-void/60 p-4 transition hover:border-ember/40">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-ivory print:text-black">
                {profile.degree} | {profile.institution}
              </p>
              <span className="rounded-full border border-ember/35 bg-crimson/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ember">
                {profile.expectedGraduation}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-silver">
              Undergraduate studies focused on Data Structures and Algorithms, Problem Solving,
              Database Management, and full-stack software engineering.
            </p>
          </div>
        </DossierAccordion>

        {/* 3. Projects */}
        <DossierAccordion
          icon={FolderGit2}
          title="Projects"
          badge={`${realProjects.length} Featured`}
          isOpen={openSections.projects}
          onToggle={() => toggleSection('projects')}
        >
          <div className="space-y-3">
            {realProjects.map((proj) => {
              const isExpanded = expandedProjectId === proj.id;
              return (
                <div
                  key={proj.id}
                  className="overflow-hidden rounded-xl border border-white/10 bg-void/60 transition hover:border-ember/45"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedProjectId(isExpanded ? null : proj.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ivory print:text-black">
                        {proj.title}
                        {proj.subtitle ? ` – ${proj.subtitle}` : ''}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-ember">
                        {proj.technologies.join(' · ')}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-silver transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-ember' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: CINEMA_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-4 pb-4 pt-3">
                          <p className="text-xs leading-relaxed text-silver">{proj.summary}</p>
                          <ul className="mt-3 space-y-1.5">
                            {proj.architectureHighlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-xs leading-relaxed text-silver/90"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                          {(proj.githubUrl || proj.liveDemoUrl) && (
                            <div className="mt-3 flex flex-wrap gap-3 font-mono text-[11px]">
                              {proj.githubUrl && (
                                <a
                                  href={proj.githubUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-ember underline decoration-ember/40 underline-offset-4 hover:text-ivory"
                                >
                                  GitHub Repository ↗
                                </a>
                              )}
                              {proj.liveDemoUrl && (
                                <a
                                  href={proj.liveDemoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-ivory underline decoration-white/30 underline-offset-4 hover:text-ember"
                                >
                                  Live Demo ↗
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </DossierAccordion>

        {/* 4. Technical & Soft Skills */}
        <DossierAccordion
          icon={Code2}
          title="Technical & Soft Skills"
          badge={`${skillGroups.length} Groups`}
          isOpen={openSections.skills}
          onToggle={() => toggleSection('skills')}
        >
          <div className="space-y-4">
            {/* Filter Pills */}
            <div className="no-print flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedSkillGroup('all')}
                className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
                  selectedSkillGroup === 'all'
                    ? 'bg-crimson text-white'
                    : 'border border-white/10 text-silver hover:border-ember/40 hover:text-ivory'
                }`}
              >
                All
              </button>
              {skillGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedSkillGroup(group.id)}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
                    selectedSkillGroup === group.id
                      ? 'bg-crimson text-white'
                      : 'border border-white/10 text-silver hover:border-ember/40 hover:text-ivory'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {visibleSkillGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-white/10 bg-void/60 p-3.5 transition hover:border-ember/40"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ember">
                    {group.label}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item.name}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-ivory transition hover:border-ember/50"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Soft Skills Strip */}
            <div className="rounded-xl border border-white/10 bg-void/60 p-3.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ember">
                Soft Skills
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {profile.softSkills.map((soft) => (
                  <span
                    key={soft}
                    className="rounded-full border border-ember/25 bg-crimson/10 px-3 py-1 text-xs font-medium text-ivory"
                  >
                    {soft}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </DossierAccordion>

        {/* 5. Leadership & Volunteer Experience */}
        <DossierAccordion
          icon={Award}
          title="Leadership & Volunteer Experience"
          badge={`${campusAchievements.length} Roles`}
          isOpen={openSections.leadership}
          onToggle={() => toggleSection('leadership')}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {campusAchievements.map((ach) => {
              const isExpanded = expandedAchievementId === ach.id;
              return (
                <div
                  key={ach.id}
                  className="overflow-hidden rounded-xl border border-white/10 bg-void/60 transition hover:border-ember/45"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedAchievementId(isExpanded ? null : ach.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-2 p-3.5 text-left"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                        {ach.badge}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-ivory">{ach.title}</p>
                      <p className="text-xs text-silver">{ach.organization}</p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-silver transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-ember' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: CINEMA_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/10 px-3.5 pb-3.5 pt-2.5 text-xs leading-relaxed text-silver/90">
                          {ach.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </DossierAccordion>

        {/* 6. Career & Campus Timeline */}
        <DossierAccordion
          icon={Briefcase}
          title="Milestones Overview"
          badge={`${journeyEpisodes.length} Episodes`}
          isOpen={openSections.timeline}
          onToggle={() => toggleSection('timeline')}
        >
          <div className="space-y-3">
            {journeyEpisodes.map((ep) => (
              <div
                key={ep.code}
                className="rounded-xl border border-white/10 bg-void/60 p-3.5 transition hover:border-ember/40"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-ivory">{ep.title}</p>
                  <span className="font-mono text-[10px] text-ember">{ep.timeframe}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-silver">{ep.organization}</p>
              </div>
            ))}
          </div>
        </DossierAccordion>
      </div>
    </article>
  );
}

interface DossierAccordionProps {
  icon: typeof FileText;
  title: string;
  badge: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function DossierAccordion({
  icon: Icon,
  title,
  badge,
  isOpen,
  onToggle,
  children,
}: DossierAccordionProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-white/10 bg-elevated/60 transition duration-300 hover:border-ember/40">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/[0.02]"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-crimson/15 text-ember">
            <Icon className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-lg font-bold uppercase tracking-wide text-ivory">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-silver sm:inline-block">
            {badge}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-silver transition-transform duration-300 ${
              isOpen ? 'rotate-180 text-ember' : ''
            }`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: CINEMA_EASE }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/10 p-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
