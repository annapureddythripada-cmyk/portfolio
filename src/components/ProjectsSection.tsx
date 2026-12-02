import { ArrowUpRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ProfileData, PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';

const PROJECT_FILTERS: ProjectCategory[] = ['All', 'AI & Vision', 'Web Apps'];

interface ProjectsSectionProps {
  profile: ProfileData;
}

export function ProjectsSection({ profile }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="border-b border-slate-800/70 bg-[#05070E] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04. PROJECTS"
            title="Selected Engineering Builds"
            subtitle="Applied computer vision concepts and responsive web applications."
            className="mb-0"
          />

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0A0F1F] p-1 self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    active
                      ? 'accent-gradient-bg text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const hasFailed = Boolean(failedImages[project.id]);
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090E1D] transition-colors duration-150 hover:border-blue-500/40"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1326] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                >
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D152C] via-[#101836] to-[#1A1334] p-6 text-center">
                      <Layers className="h-10 w-10 text-blue-400/70" />
                      <p className="mt-3 font-display text-lg font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090E1D] via-transparent to-transparent opacity-70"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-medium text-blue-400">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-left transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                    <p className="text-xs text-slate-400">
                      {project.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0D1429] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-blue-500/60 hover:bg-[#131C38] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        profile={profile}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
