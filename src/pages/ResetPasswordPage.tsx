import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { SupabaseSetupNotice } from '../components/SupabaseSetupNotice';
import { useAuth } from '../context/AuthContext';

export function ResetPasswordPage() {
  const { user, loading, updatePassword, clearPasswordRecovery, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await updatePassword(password);
      setUpdated(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to update password. Please request a new reset link.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AuthLayout title="Set a new password" subtitle="Verifying your password reset link...">
        <p className="text-sm text-[#5E5475]">Please wait while we validate your recovery session.</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a strong password for your LavenderTask account."
    >
      {!isConfigured && <SupabaseSetupNotice />}

      {updated ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#DDD4F7] bg-[#F5F1FD] p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6D4AFF]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-sm font-semibold text-[#1E1633]">
                  Password updated
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#544A6E]">
                  Your password has been changed successfully. You can now continue to your dashboard.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              clearPasswordRecovery();
              navigate('/dashboard', { replace: true });
            }}
            className="w-full rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors cursor-pointer"
          >
            Open Dashboard
          </button>
        </div>
      ) : !user && isConfigured ? (
        <div className="space-y-5">
          <div
            role="alert"
            className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
          >
            This password reset session is missing or has expired. Please request a fresh password reset email.
          </div>
          <Link
            to="/forgot-password"
            className="flex w-full items-center justify-center rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors"
          >
            Request New Reset Link
          </Link>
          <p className="text-center text-sm text-[#5E5475]">
            <Link to="/login" className="font-medium text-[#6D4AFF] hover:underline">
              Back to sign in
            </Link>
          </p>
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
            <label htmlFor="reset-password" className="block text-sm font-medium text-[#2D2248]">
              New password
            </label>
            <div className="relative mt-1.5">
              <input
                id="reset-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                disabled={submitting || !isConfigured}
                required
                className="w-full rounded-xl border border-[#DDD4F0] bg-white py-2.5 pl-3.5 pr-11 text-sm text-[#1E1633] placeholder:text-[#988EB2] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#6B6185] hover:bg-[#F5F1FD] hover:text-[#1E1633] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="reset-confirm" className="block text-sm font-medium text-[#2D2248]">
              Confirm new password
            </label>
            <input
              id="reset-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your new password"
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
            {submitting ? 'Updating password...' : 'Update Password'}
          </button>

          <p className="pt-2 text-center text-sm text-[#5E5475]">
            <Link
              to="/login"
              onClick={() => clearPasswordRecovery()}
              className="font-medium text-[#6D4AFF] hover:underline"
            >
              Cancel and return to sign in
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
