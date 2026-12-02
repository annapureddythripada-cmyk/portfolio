import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { SupabaseSetupNotice } from '../components/SupabaseSetupNotice';
import { useAuth } from '../context/AuthContext';

export function SignupPage() {
  const { signUp, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const { needsEmailConfirmation } = await signUp(trimmedEmail, password, fullName);
      if (needsEmailConfirmation) {
        setConfirmationEmail(trimmedEmail);
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmationEmail) {
    return (
      <AuthLayout
        title="Verify your email"
        subtitle="One quick step before opening your workspace."
      >
        <div className="rounded-xl border border-[#DDD4F7] bg-[#F5F1FD] p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6D4AFF]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-semibold text-[#1E1633]">
                Confirmation email sent
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#544A6E]">
                We sent a verification link to{' '}
                <span className="font-semibold text-[#1E1633]">{confirmationEmail}</span>. Open
                that link to activate your account, then sign in below.
              </p>
            </div>
          </div>
        </div>

        <Link
          to="/login"
          className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors"
        >
          Go to Sign In
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organizing classes, assignments, and deadlines."
    >
      {!isConfigured && <SupabaseSetupNotice />}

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
          <label htmlFor="signup-name" className="block text-sm font-medium text-[#2D2248]">
            Full name <span className="text-xs font-normal text-[#7C7199]">(optional)</span>
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Rivera"
            disabled={submitting || !isConfigured}
            className="mt-1.5 w-full rounded-xl border border-[#DDD4F0] bg-white px-3.5 py-2.5 text-sm text-[#1E1633] placeholder:text-[#988EB2] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium text-[#2D2248]">
            Email address
          </label>
          <input
            id="signup-email"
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

        <div>
          <label htmlFor="signup-password" className="block text-sm font-medium text-[#2D2248]">
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="signup-password"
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
          <label htmlFor="signup-confirm" className="block text-sm font-medium text-[#2D2248]">
            Confirm password
          </label>
          <input
            id="signup-confirm"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password"
            disabled={submitting || !isConfigured}
            required
            className="mt-1.5 w-full rounded-xl border border-[#DDD4F0] bg-white px-3.5 py-2.5 text-sm text-[#1E1633] placeholder:text-[#988EB2] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || !isConfigured}
          className="mt-2 w-full rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 border-t border-[#EFEAF8] pt-5 text-center text-sm text-[#5E5475]">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[#6D4AFF] hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
