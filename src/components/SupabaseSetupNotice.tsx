import { useState } from 'react';
import { Check, Copy, Database } from 'lucide-react';

const SCHEMA_SNIPPET = `create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null check (char_length(trim(title)) > 0 and char_length(title) <= 200),
  description text not null default '' check (char_length(description) <= 2000),
  due_date date,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.tasks enable row level security;

create policy "Users manage their own tasks"
  on public.tasks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);`;

export function SupabaseSetupNotice() {
  const [copied, setCopied] = useState(false);

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SCHEMA_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mb-6 rounded-xl border border-[#DDD4F7] bg-[#F5F1FD] p-5 text-[#2D2248]">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#6D4AFF] text-white">
          <Database className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-sm font-semibold text-[#1E1633]">
            Connect your Supabase project
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#5E5475]">
            Set <code className="font-mono text-[#4B29D6]">VITE_SUPABASE_URL</code> and{' '}
            <code className="font-mono text-[#4B29D6]">VITE_SUPABASE_ANON_KEY</code> in your
            environment variables to enable live authentication and PostgreSQL task storage.
          </p>

          <div className="mt-3">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-medium text-[#4A3F66]">
                Database setup SQL (supabase/schema.sql)
              </span>
              <button
                type="button"
                onClick={handleCopySql}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4C7F7] bg-white px-2.5 py-1 text-xs font-medium text-[#4B29D6] hover:bg-[#FAF8FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied SQL
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy SQL
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-36 overflow-auto rounded-lg border border-[#E3DAF8] bg-white p-3 font-mono text-[11px] leading-relaxed text-[#342952]">
              {SCHEMA_SNIPPET}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
