import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { AuthUser, AuthSession, AuthStatus, LoginInput, SignupInput } from '@/types/auth';
import * as authService from '@/services/auth';
import { Loader2 } from 'lucide-react';

interface AuthContextValue {
  user: AuthUser | null;
  session: AuthSession | null;
  status: AuthStatus;
  signIn: (input: LoginInput) => Promise<void>;
  signUp: (input: SignupInput) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  const user = session?.user ?? null;

  // Resolve session on mount
  useEffect(() => {
    let cancelled = false;
    authService.getSession().then((s) => {
      if (cancelled) return;
      setSession(s);
      setStatus(s ? 'authenticated' : 'unauthenticated');
    });
    return () => { cancelled = true; };
  }, []);

  const signIn = useCallback(async (input: LoginInput) => {
    const s = await authService.signIn(input);
    setSession(s);
    setStatus('authenticated');
  }, []);

  const signUp = useCallback(async (input: SignupInput) => {
    const s = await authService.signUp(input);
    setSession(s);
    setStatus('authenticated');
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const s = await authService.signInWithGoogle();
    setSession(s);
    setStatus('authenticated');
  }, []);

  const signOut = useCallback(async () => {
    await authService.signOut();
    setSession(null);
    setStatus('unauthenticated');
  }, []);

  // Full-screen loader while resolving initial session
  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, session, status, signIn, signUp, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
