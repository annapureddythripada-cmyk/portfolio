import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MailCheck } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { SupabaseSetupNotice } from '../components/SupabaseSetupNotice';
import { useAuth } from '../context/AuthContext';

export function ForgotPasswordPage() {
  const { sendPasswordReset, isConfigured } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await sendPasswordReset(trimmedEmail);
      setSentTo(trimmedEmail);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to send reset link. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your account email and we will send you a secure reset link."
    >
      {!isConfigured && <SupabaseSetupNotice />}

      {sentTo ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#DDD4F7] bg-[#F5F1FD] p-5">
            <div className="flex items-start gap-3">
              <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#6D4AFF]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-sm font-semibold text-[#1E1633]">
                  Check your inbox
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#544A6E]">
                  If an account exists for <span className="font-semibold text-[#1E1633]">{sentTo}</span>,
                  a password reset link is on its way. Click the link in the email to choose a new password.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSentTo(null);
              setError(null);
            }}
            className="w-full rounded-xl border border-[#DDD4F0] bg-white px-4 py-2.5 text-sm font-medium text-[#4A3F66] hover:bg-[#F8F6FC] transition-colors cursor-pointer"
          >
            Send to a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="forgot-email" className="block text-sm font-medium text-[#2D2248]">
              Email address
            </label>
            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              disabled={submitting || !isConfigured}
              required
              className="mt-1.5 w-full rounded-xl border border-[#DDD4F0] bg-white px-3.5 py-2.5 text-sm text-[#1E1633] placeholder:text-[#988EB2] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !isConfigured}
            className="w-full rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Sending reset link...' : 'Send Reset Link'}
          </button>
        </form>
      )}

      <div className="mt-6 border-t border-[#EFEAF8] pt-5">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E5475] hover:text-[#6D4AFF] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
