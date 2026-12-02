import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Pencil,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { ProfileData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  profile: ProfileData;
  onEditProfile: () => void;
}

function isExternalUrl(value: string): boolean {
  return value.startsWith('https://') || value.startsWith('http://');
}

export function ContactSection({ profile, onEditProfile }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setSubmittedNotice(`${label}: ${value}`);
    }
  };

  const handleCopyDraft = async () => {
    if (!name.trim() && !message.trim()) {
      setSubmittedNotice('Write a message first to copy your draft.');
      return;
    }
    const draftText = `To: ${profile.email}\nSubject: ${subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`}\nFrom: ${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setSubmittedNotice('Message draft copied to clipboard.');
    } catch {
      setSubmittedNotice('Unable to access clipboard in this browser.');
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setSubmittedNotice('Please complete your name, email address, and message.');
      return;
    }

    const encodedSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setSubmittedNotice(
      `Prepared an email draft to ${profile.email}. You can also copy the draft below if needed.`
    );
  };

  const hasLinkedInUrl = isExternalUrl(profile.linkedinPlaceholder);
  const hasGitHubUrl = isExternalUrl(profile.githubPlaceholder);

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#05070E] py-20 sm:py-24"
    >
      {/* Subtle electric blue & purple ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-[380px] w-[480px] rounded-full bg-gradient-to-bl from-purple-600/12 via-blue-600/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[420px] rounded-full bg-gradient-to-tr from-blue-600/10 via-indigo-900/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="06. CONTACT"
            title="Connect & Collaborate"
            subtitle="Open to AI/ML learning collaborations, student builds, and internship opportunities."
            className="mb-0"
          />

          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-slate-800 bg-[#0A1021] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0 sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Pencil className="h-3.5 w-3.5 text-blue-400" />
            <span>Update Social Links</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Email Channel */}
              <div className="group rounded-2xl border border-slate-800/90 bg-[#090E1D] p-5 transition-colors duration-150 hover:border-blue-500/45 hover:bg-[#0C1226]">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-blue-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">Direct Email</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-white transition-colors hover:text-blue-300"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label="Send email"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', profile.email)}
                      aria-label="Copy email address"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-blue-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* LinkedIn Channel */}
              <div className="group rounded-2xl border border-slate-800/90 bg-[#090E1D] p-5 transition-colors duration-150 hover:border-blue-500/45 hover:bg-[#0C1226]">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 text-blue-400">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        LinkedIn {!hasLinkedInUrl && '· Placeholder'}
                      </p>
                      {hasLinkedInUrl ? (
                        <a
                          href={profile.linkedinPlaceholder}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 block truncate text-sm font-semibold text-white transition-colors hover:text-blue-300"
                        >
                          {profile.linkedinPlaceholder}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-sm font-medium text-slate-300">
                          {profile.linkedinPlaceholder}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {hasLinkedInUrl ? (
                      <a
                        href={profile.linkedinPlaceholder}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open LinkedIn profile"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onEditProfile}
                        aria-label="Set LinkedIn URL"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopy('linkedin', profile.linkedinPlaceholder)}
                      aria-label="Copy LinkedIn value"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {copiedField === 'linkedin' ? (
                        <Check className="h-4 w-4 text-blue-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* GitHub Channel */}
              <div className="group rounded-2xl border border-slate-800/90 bg-[#090E1D] p-5 transition-colors duration-150 hover:border-purple-500/45 hover:bg-[#0C1226]">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 text-purple-400">
                      <Github className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        GitHub {!hasGitHubUrl && '· Placeholder'}
                      </p>
                      {hasGitHubUrl ? (
                        <a
                          href={profile.githubPlaceholder}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 block truncate text-sm font-semibold text-white transition-colors hover:text-purple-300"
                        >
                          {profile.githubPlaceholder}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-sm font-medium text-slate-300">
                          {profile.githubPlaceholder}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {hasGitHubUrl ? (
                      <a
                        href={profile.githubPlaceholder}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open GitHub profile"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-purple-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onEditProfile}
                        aria-label="Set GitHub URL"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-purple-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopy('github', profile.githubPlaceholder)}
                      aria-label="Copy GitHub value"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#060A15] text-slate-300 transition-colors hover:border-purple-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {copiedField === 'github' ? (
                        <Check className="h-4 w-4 text-blue-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Context Card */}
            <div className="rounded-2xl border border-slate-800/80 bg-[#080C18] p-5">
              <p className="text-xs font-medium text-blue-400">Academic Base</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Currently studying in {profile.semester} ({profile.degree}) at{' '}
                <span className="font-medium text-white">{profile.university}</span>.
                Interested in AI/ML research, computer vision projects, and software engineering teams.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Composer */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#090E1D] p-6 sm:p-8 lg:col-span-7"
          >
            {/* Subtle top hairline gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-blue-500/70 via-purple-500/70 to-transparent"
            />

            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Compose a note directly to {profile.email}.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050811] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050811] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, internship, or inquiry"
                  className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050811] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-800 bg-[#050811] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white accent-gradient-bg accent-gradient-bg-hover transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via Email App</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1020] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Copy className="h-4 w-4 text-slate-400" />
                  <span>Copy Draft</span>
                </button>
              </div>

              {submittedNotice && (
                <p className="text-xs leading-relaxed text-blue-300">
                  {submittedNotice}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
