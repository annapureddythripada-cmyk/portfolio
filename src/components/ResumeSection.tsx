import { Download, FileText, Pencil, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileData, PROJECTS, SKILLS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface ResumeSectionProps {
  profile: ProfileData;
  onDownloadResume: () => void;
  onEditProfile: () => void;
}

export function ResumeSection({
  profile,
  onDownloadResume,
  onEditProfile,
}: ResumeSectionProps) {
  const handlePrint = () => {
    window.print();
  };

  const pdfFilename = `${profile.name.trim().replace(/\s+/g, '_') || 'Portfolio'}_Resume.pdf`;

  return (
    <section id="resume" className="border-b border-slate-800/70 bg-[#060913] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05. RESUME"
            title="Curriculum Vitae"
            subtitle="Download a clean PDF version or edit your placeholders before exporting."
            className="mb-0"
          />

          <div className="no-print flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white accent-gradient-bg accent-gradient-bg-hover transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF Resume</span>
            </button>

            <button
              type="button"
              onClick={onEditProfile}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1020] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Pencil className="h-4 w-4 text-blue-400" />
              <span>Edit Info</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1020] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Printer className="h-4 w-4 text-slate-400" />
              <span>Print View</span>
            </button>
          </div>
        </div>

        {/* Clean Resume Document Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-800 bg-[#090E1D] p-6 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-400">
                <FileText className="h-3.5 w-3.5" />
                <span>{pdfFilename}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {profile.name}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {profile.role} · {profile.degree} ({profile.semester})
              </p>
            </div>

            <div className="text-xs leading-relaxed text-slate-400 sm:text-right">
              <p className="text-slate-200">{profile.email}</p>
              <p className="mt-1">{profile.locationPlaceholder}</p>
              <p className="mt-0.5">{profile.phonePlaceholder}</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h4 className="font-mono text-xs font-medium tracking-wider text-blue-400">
                  EDUCATION
                </h4>
                <div className="mt-3 space-y-1">
                  <p className="font-display text-base font-semibold text-white">
                    {profile.university}
                  </p>
                  <p className="text-sm text-slate-300">{profile.degree}</p>
                  <p className="text-xs text-slate-400">
                    {profile.semester} · {profile.cgpaPlaceholder}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-6">
                <h4 className="font-mono text-xs font-medium tracking-wider text-blue-400">
                  TECHNICAL SKILLS
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {SKILLS.map((skill) => skill.name).join(' · ')}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-6">
                <h4 className="font-mono text-xs font-medium tracking-wider text-blue-400">
                  INTERESTS
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Artificial Intelligence & Machine Learning · Technology · Dancing
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:border-slate-800/80 lg:pt-0 lg:pl-8">
              <h4 className="font-mono text-xs font-medium tracking-wider text-blue-400">
                PROJECTS
              </h4>
              <div className="mt-4 space-y-5">
                {PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="border-b border-slate-800/60 pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-base font-semibold text-white">
                        {project.title} — {project.subtitle}
                      </p>
                      <span className="text-xs text-slate-400">{project.category}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>
                    <p className="mt-1.5 text-xs text-blue-300/90">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
