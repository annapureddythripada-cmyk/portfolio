import { Check, Copy, ExternalLink, Github, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProfileData, ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  profile: ProfileData;
  onClose: () => void;
}

export function ProjectModal({ project, profile, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedRepo, setCopiedRepo] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setNotice(null);
    setCopiedRepo(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasCustomGithub =
    profile.githubPlaceholder.startsWith('https://') ||
    profile.githubPlaceholder.startsWith('http://');

  const repoUrl = hasCustomGithub
    ? `${profile.githubPlaceholder.replace(/\/+$/, '')}/${project.repositorySlug}`
    : `https://github.com/<your-username>/${project.repositorySlug}`;

  const handleCopyRepo = async () => {
    try {
      await navigator.clipboard.writeText(repoUrl);
      setCopiedRepo(true);
      setNotice(
        hasCustomGithub
          ? `Copied repository link: ${repoUrl}`
          : 'Placeholder repository path copied. Update your GitHub URL in Edit Info to link directly.'
      );
      setTimeout(() => setCopiedRepo(false), 2200);
    } catch {
      setNotice(`Repository path: ${repoUrl}`);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#080D1B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-800 bg-[#080D1B]/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="text-xs font-medium text-blue-400">
              {project.category} · {project.subtitle}
            </p>
            <h3
              id="project-modal-title"
              className="truncate font-display text-xl font-semibold text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0C1326]">
            {!imageFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D152B] to-[#15122F] p-6 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  {project.title}
                </p>
                <p className="mt-1 text-xs text-slate-400">{project.subtitle}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-white">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-white">
              Key Technical Highlights
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
              {project.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-800/80 pt-5">
            <p className="text-xs font-medium text-slate-400">Technologies</p>
            <p className="mt-1.5 text-sm font-medium text-slate-200">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {hasCustomGithub ? (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Github className="h-4 w-4 text-blue-400" />
                <span>View GitHub Repo</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyRepo}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copiedRepo ? (
                  <Check className="h-4 w-4 text-blue-400" />
                ) : (
                  <Github className="h-4 w-4 text-blue-400" />
                )}
                <span>{copiedRepo ? 'Copied Repo Path' : 'Copy Repo Placeholder'}</span>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                setNotice(
                  `Demo link status for ${project.title}: ${project.liveDemoPlaceholder}.`
                )
              }
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white accent-gradient-bg accent-gradient-bg-hover transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Demo Link Info</span>
            </button>
          </div>

          {notice && (
            <p className="rounded-lg border border-blue-500/30 bg-blue-950/30 px-4 py-3 text-xs leading-relaxed text-blue-200">
              {notice}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
