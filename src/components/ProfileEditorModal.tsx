import { RotateCcw, Save, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DEFAULT_PROFILE, ProfileData } from '../data/portfolioData';

interface ProfileEditorModalProps {
  isOpen: boolean;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
  onClose: () => void;
}

export function ProfileEditorModal({
  isOpen,
  profile,
  onSave,
  onReset,
  onClose,
}: ProfileEditorModalProps) {
  const [draft, setDraft] = useState<ProfileData>(profile);

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSave(draft);
    onClose();
  };

  const updateField = (key: keyof ProfileData, value: string) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#080D1B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-800 bg-[#080D1B]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="text-xs font-medium text-blue-400">Personal Details & Placeholders</p>
            <h3 id="profile-editor-title" className="font-display text-xl font-semibold text-white">
              Edit Portfolio Information
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <p className="text-xs leading-relaxed text-slate-400">
            Changes update every section and your downloadable PDF resume immediately in this browser.
            For permanent deployment updates, edit <code className="font-mono text-slate-200">src/data/portfolioData.ts</code>.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="edit-name" className="block text-xs font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="edit-name"
                type="text"
                required
                value={draft.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-role" className="block text-xs font-medium text-slate-300">
                Title / Role
              </label>
              <input
                id="edit-role"
                type="text"
                required
                value={draft.role}
                onChange={(e) => updateField('role', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-university" className="block text-xs font-medium text-slate-300">
                University
              </label>
              <input
                id="edit-university"
                type="text"
                required
                value={draft.university}
                onChange={(e) => updateField('university', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-semester" className="block text-xs font-medium text-slate-300">
                Current Semester
              </label>
              <input
                id="edit-semester"
                type="text"
                required
                value={draft.semester}
                onChange={(e) => updateField('semester', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="edit-degree" className="block text-xs font-medium text-slate-300">
                Degree Program
              </label>
              <input
                id="edit-degree"
                type="text"
                required
                value={draft.degree}
                onChange={(e) => updateField('degree', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-email" className="block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <input
                id="edit-email"
                type="email"
                required
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-phone" className="block text-xs font-medium text-slate-300">
                Phone
              </label>
              <input
                id="edit-phone"
                type="text"
                value={draft.phonePlaceholder}
                onChange={(e) => updateField('phonePlaceholder', e.target.value)}
                placeholder={DEFAULT_PROFILE.phonePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-location" className="block text-xs font-medium text-slate-300">
                Location
              </label>
              <input
                id="edit-location"
                type="text"
                value={draft.locationPlaceholder}
                onChange={(e) => updateField('locationPlaceholder', e.target.value)}
                placeholder={DEFAULT_PROFILE.locationPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-cgpa" className="block text-xs font-medium text-slate-300">
                CGPA / Score
              </label>
              <input
                id="edit-cgpa"
                type="text"
                value={draft.cgpaPlaceholder}
                onChange={(e) => updateField('cgpaPlaceholder', e.target.value)}
                placeholder={DEFAULT_PROFILE.cgpaPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="edit-graduation" className="block text-xs font-medium text-slate-300">
                Expected Graduation Year
              </label>
              <input
                id="edit-graduation"
                type="text"
                value={draft.graduationPlaceholder}
                onChange={(e) => updateField('graduationPlaceholder', e.target.value)}
                placeholder={DEFAULT_PROFILE.graduationPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-linkedin" className="block text-xs font-medium text-slate-300">
                LinkedIn URL
              </label>
              <input
                id="edit-linkedin"
                type="text"
                value={draft.linkedinPlaceholder}
                onChange={(e) => updateField('linkedinPlaceholder', e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="edit-github" className="block text-xs font-medium text-slate-300">
                GitHub URL
              </label>
              <input
                id="edit-github"
                type="text"
                value={draft.githubPlaceholder}
                onChange={(e) => updateField('githubPlaceholder', e.target.value)}
                placeholder="https://github.com/..."
                className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold text-white accent-gradient-bg accent-gradient-bg-hover whitespace-nowrap shrink-0"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
