import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { SupabaseSetupNotice } from '../components/SupabaseSetupNotice';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { signIn, isConfigured, authCallbackError, clearAuthCallbackError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const displayError = error ?? authCallbackError;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    clearAuthCallbackError();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      await signIn(trimmedEmail, password);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in with your email and password to view your tasks."
    >
      {!isConfigured && <SupabaseSetupNotice />}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {displayError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {displayError}
          </div>
        )}

        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-[#2D2248]">
            Email address
          </label>
          <input
            id="login-email"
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
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-sm font-medium text-[#2D2248]">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-[#6D4AFF] hover:text-[#5230D9] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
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

        <button
          type="submit"
          disabled={submitting || !isConfigured}
          className="mt-2 w-full rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="mt-6 border-t border-[#EFEAF8] pt-5 text-center text-sm text-[#5E5475]">
        New to LavenderTask?{' '}
        <Link to="/signup" className="font-semibold text-[#6D4AFF] hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
