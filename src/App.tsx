/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { DEFAULT_PROFILE, ProfileData } from './data/portfolioData';
import { triggerResumePdfDownload } from './utils/generateResumePdf';

const PROFILE_STORAGE_KEY = 'thripada_portfolio_profile_v1';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    return DEFAULT_PROFILE;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [profile]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handleDownloadResume = () => {
    const filename = triggerResumePdfDownload(profile);
    showToast(`Downloaded ${filename}`);
  };

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    showToast('Updated portfolio details.');
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('Restored default portfolio details.');
  };

  return (
    <div className="min-h-screen bg-[#05070E] text-slate-100">
      <Navbar profile={profile} />

      <main>
        <Hero profile={profile} onDownloadResume={handleDownloadResume} />
        <AboutSection profile={profile} />
        <EducationSection profile={profile} />
        <SkillsSection />
        <ProjectsSection profile={profile} />
        <ResumeSection
          profile={profile}
          onDownloadResume={handleDownloadResume}
          onEditProfile={() => setEditorOpen(true)}
        />
        <ContactSection
          profile={profile}
          onEditProfile={() => setEditorOpen(true)}
        />
      </main>

      <Footer profile={profile} />

      <ProfileEditorModal
        isOpen={editorOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
        onClose={() => setEditorOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-xl border border-blue-500/40 bg-[#0A1124] px-4 py-3 text-xs font-medium text-slate-100 shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
