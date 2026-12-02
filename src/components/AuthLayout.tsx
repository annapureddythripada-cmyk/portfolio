import type { ReactNode } from 'react';
import { BookOpenCheck, CalendarClock, CheckCircle2 } from 'lucide-react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8F6FC] flex flex-col">
      <header className="w-full border-b border-[#EAE3F7] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="/"
            className="font-display text-lg font-bold tracking-tight text-[#1E1633] whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6D4AFF] text-white">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            LavenderTask
          </a>
          <p className="hidden sm:block text-xs font-medium text-[#6B6185] whitespace-nowrap">
            Academic task &amp; deadline planner
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-10 lg:py-14">
        <div className="grid w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial & Product Value Panel */}
          <section className="flex flex-col justify-between rounded-2xl border border-[#E6DDF7] bg-[#F1ECFD] p-8 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#5B35E5]">
                Built for college schedules
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1E1633] sm:text-4xl [text-wrap:balance]">
                Keep every assignment, lab, and exam on track.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#544A6E] sm:text-base">
                Organize your semester coursework by priority and due date in a calm, distraction-free workspace synced directly to your private account.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-[#E2D7F6] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#F1ECF9] pb-3">
                <span className="font-display text-sm font-semibold text-[#1E1633]">
                  This Week&apos;s Study Queue
                </span>
                <span className="font-mono text-xs tabular-nums text-[#6B6185]">
                  3 active items
                </span>
              </div>
              <ul className="divide-y divide-[#F3EFFB]">
                <li className="flex items-center justify-between gap-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-4 w-4 shrink-0 rounded border border-[#C6B8EE]" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#1E1633]">
                        Organic Chemistry Lab Report
                      </p>
                      <p className="text-xs text-[#6B6185]">
                        <span className="font-medium text-[#DC2626]">High priority</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">Due Tomorrow</span>
                      </p>
                    </div>
                  </div>
                  <CalendarClock className="h-4 w-4 shrink-0 text-[#8B7EB0]" aria-hidden="true" />
                </li>
                <li className="flex items-center justify-between gap-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-4 w-4 shrink-0 rounded border border-[#C6B8EE]" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#1E1633]">
                        Linear Algebra Problem Set 6
                      </p>
                      <p className="text-xs text-[#6B6185]">
                        <span className="font-medium text-[#D97706]">Medium priority</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">Due Friday</span>
                      </p>
                    </div>
                  </div>
                  <CalendarClock className="h-4 w-4 shrink-0 text-[#8B7EB0]" aria-hidden="true" />
                </li>
                <li className="flex items-center justify-between gap-4 pt-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6D4AFF]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#7C7199] line-through">
                        Read History Seminar Chapter 4
                      </p>
                      <p className="text-xs text-[#7C7199]">
                        <span>Low priority</span>
                        <span aria-hidden="true"> · </span>
                        <span>Completed</span>
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Auth Card */}
          <section className="flex flex-col justify-center lg:col-span-6">
            <div className="rounded-2xl border border-[#E8E2F4] bg-white p-7 shadow-sm sm:p-10">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1633]">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm text-[#5E5475]">{subtitle}</p>
              </div>
              {children}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
