import { ArrowDownRight, Download, Upload, User } from 'lucide-react';
import { motion } from 'motion/react';
import { ChangeEvent, useRef, useState } from 'react';
import { ProfileData } from '../data/portfolioData';

interface HeroProps {
  profile: ProfileData;
  onDownloadResume: () => void;
}

export function Hero({ profile, onDownloadResume }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [customPortraitUrl, setCustomPortraitUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activePortrait = customPortraitUrl ?? profile.portraitImage;

  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomPortraitUrl(objectUrl);
    setImageFailed(false);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#05070E] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle architectural radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-gradient-to-br from-blue-600/15 via-purple-600/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[340px] w-[420px] rounded-full bg-gradient-to-tr from-indigo-900/15 via-blue-900/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                <span className="text-blue-400">{profile.role}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.semester}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.university}</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
                {profile.name}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {profile.degree} student at{' '}
                <span className="text-white font-medium">{profile.university}</span>.
                Focused on computer vision, clean software engineering, and building
                practical intelligent systems from foundational algorithms to
                responsive web interfaces.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white accent-gradient-bg accent-gradient-bg-hover transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1020] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#10172D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4 text-blue-400" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Profile Image Placeholder Container */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-[380px] sm:h-[440px] lg:h-full lg:min-h-[420px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0A0F1E]">
              <div className="relative flex-1 overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={activePortrait}
                    alt={`${profile.name} profile portrait placeholder`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1226] via-[#0E1530] to-[#17112E] p-8 text-center">
                    <User className="h-14 w-14 text-blue-400/70" />
                    <p className="mt-4 font-display text-base font-medium text-slate-200">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Profile Image Placeholder
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070E]/90 via-transparent to-transparent"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-800/80 bg-[#080C19] px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-200">
                    {customPortraitUrl ? 'Custom Portrait Preview' : 'Profile Portrait Placeholder'}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    BTech AIML · {profile.university}
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  aria-label="Upload custom profile photo"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Upload className="h-3.5 w-3.5 text-blue-400" />
                  <span>Replace Photo</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Academic & Engineering Snapshot Row */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-400">Program</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">
              BTech AIML
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Institution</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">
              {profile.university}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Academic Standing</p>
            <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
              {profile.semester}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Featured Projects</p>
            <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
              04 Builds
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
