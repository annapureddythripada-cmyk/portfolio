import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, requireSupabase, supabase } from '../lib/supabase';

interface SignUpResult {
  needsEmailConfirmation: boolean;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isConfigured: boolean;
  isPasswordRecovery: boolean;
  authCallbackError: string | null;
  clearPasswordRecovery: () => void;
  clearAuthCallbackError: () => void;
  signUp: (email: string, password: string, fullName?: string) => Promise<SignUpResult>;
  signIn: (email: string, password: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function mapAuthError(message: string): Error {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return new Error('Incorrect email or password. Please check your credentials and try again.');
  }
  if (lower.includes('email not confirmed')) {
    return new Error('Please verify your email address using the confirmation link sent to your inbox before signing in.');
  }
  if (lower.includes('user already registered')) {
    return new Error('An account with this email already exists. Try signing in instead.');
  }
  if (lower.includes('new password should be different')) {
    return new Error('Please choose a new password that is different from your current password.');
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return new Error('Too many attempts. Please wait a moment and try again.');
  }
  return new Error(message);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState<boolean>(false);
  const [authCallbackError, setAuthCallbackError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;

    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const searchParams = new URLSearchParams(window.location.search);
    const isResetRouteWithCode =
      window.location.pathname === '/reset-password' && searchParams.has('code');
    if (
      hashParams.get('type') === 'recovery' ||
      searchParams.get('type') === 'recovery' ||
      isResetRouteWithCode
    ) {
      setIsPasswordRecovery(true);
    }

    const callbackErrorDescription =
      hashParams.get('error_description') || searchParams.get('error_description');
    const callbackError = hashParams.get('error') || searchParams.get('error');
    if (callbackErrorDescription || callbackError) {
      setAuthCallbackError(
        callbackErrorDescription || 'Email verification failed or expired. Please try again.'
      );
    }

    const hasAuthCallbackParams =
      hashParams.has('access_token') ||
      hashParams.has('refresh_token') ||
      hashParams.has('error') ||
      searchParams.has('code') ||
      searchParams.has('error');

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setAuthCallbackError(mapAuthError(error.message).message);
        } else {
          setSession(data.session);
          setUser(data.session?.user ?? null);
        }
        if (hasAuthCallbackParams) {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setLoading(false);

      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true);
      } else if (event === 'SIGNED_IN') {
        setAuthCallbackError(null);
      }
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signUp = useCallback(
    async (email: string, password: string, fullName?: string): Promise<SignUpResult> => {
      const client = requireSupabase();
      const trimmedEmail = email.trim().toLowerCase();
      const trimmedName = fullName?.trim();

      const { data, error } = await client.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: trimmedName ? { full_name: trimmedName } : undefined,
        },
      });

      if (error) {
        throw mapAuthError(error.message);
      }

      const needsEmailConfirmation = !data.session;
      return { needsEmailConfirmation };
    },
    []
  );

  const signIn = useCallback(async (email: string, password: string): Promise<void> => {
    const client = requireSupabase();
    const { error } = await client.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) {
      throw mapAuthError(error.message);
    }
  }, []);

  const sendPasswordReset = useCallback(async (email: string): Promise<void> => {
    const client = requireSupabase();
    const { error } = await client.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      throw mapAuthError(error.message);
    }
  }, []);

  const updatePassword = useCallback(async (newPassword: string): Promise<void> => {
    const client = requireSupabase();
    const { error } = await client.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw mapAuthError(error.message);
    }

    setIsPasswordRecovery(false);
  }, []);

  const signOut = useCallback(async (): Promise<void> => {
    const client = requireSupabase();
    const { error } = await client.auth.signOut();
    if (error) {
      throw mapAuthError(error.message);
    }
    setIsPasswordRecovery(false);
  }, []);

  const clearPasswordRecovery = useCallback(() => {
    setIsPasswordRecovery(false);
  }, []);

  const clearAuthCallbackError = useCallback(() => {
    setAuthCallbackError(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      loading,
      isConfigured: isSupabaseConfigured,
      isPasswordRecovery,
      authCallbackError,
      clearPasswordRecovery,
      clearAuthCallbackError,
      signUp,
      signIn,
      sendPasswordReset,
      updatePassword,
      signOut,
    }),
    [
      user,
      session,
      loading,
      isPasswordRecovery,
      authCallbackError,
      clearPasswordRecovery,
      clearAuthCallbackError,
      signUp,
      signIn,
      sendPasswordReset,
      updatePassword,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
