import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import {
  profile,
  projectOriginals,
  sectionNavigation,
  type ProjectEntry,
} from '../data/portfolioData';
import ProjectArtwork from './ProjectArtwork';
import SectionShell, { CINEMA_EASE } from './SectionShell';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export default function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const meta = sectionNavigation.projects;

  return (
    <SectionShell id="projects" kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle}>
      <div className="grid gap-6 lg:grid-cols-3">
        {projectOriginals.map((project, idx) => {
          const isFeatured = idx === 0;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: CINEMA_EASE }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-stage transition duration-300 hover:-translate-y-1.5 hover:border-ember/55 hover:shadow-[0_24px_70px_rgba(220,20,60,0.2)] ${
                isFeatured ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Artwork Header */}
              <div
                role="button"
                tabIndex={0}
                data-spotlight="Inspect"
                onClick={() => onSelectProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`View details for ${project.title}`}
                className={`relative cursor-pointer overflow-hidden ${
                  isFeatured ? 'h-64 sm:h-72' : 'h-52 sm:h-60'
                }`}
              >
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ProjectArtwork theme={project.artworkTheme} accentColor={project.accentColor} />
                </div>

                {/* Top Badges */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur">
                    <span className="text-ember">{profile.monogram}</span> {project.code}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur ${
                      project.isPlaceholderEntry
                        ? 'border border-amber-400/35 bg-amber-400/10 text-amber-200'
                        : 'border border-ember/50 bg-crimson/25 text-ivory'
                    }`}
                  >
                    {!project.isPlaceholderEntry && <Sparkles className="h-3 w-3 text-ember" />}
                    {project.status}
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute inset-x-5 bottom-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
                    {project.category}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-ivory sm:text-4xl">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="mt-0.5 text-xs font-medium text-ember sm:text-sm">
                      {project.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm leading-relaxed text-silver">{project.summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ivory"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-ivory px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-void transition hover:bg-white"
                  >
                    Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-ivory transition hover:border-ember/60 hover:text-ember"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-ivory transition hover:border-ember/60 hover:text-ember"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
