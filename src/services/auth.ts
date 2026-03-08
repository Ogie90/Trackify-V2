import type { AuthSession, AuthUser, LoginInput, SignupInput } from '@/types/auth';

// --- Helpers ---
const delay = <T>(value: T, ms = 200): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

const mockUser: AuthUser = {
  id: 'usr_mock_001',
  email: 'jane@agency.com',
  name: 'Jane Smith',
};

const mockSession = (user: AuthUser): AuthSession => ({
  user,
  accessToken: 'mock_access_token',
  expiresAt: Date.now() + 3600 * 1000,
});

// --- Auth Service ---
// TODO (Cursor): Replace every function below with real auth provider calls (e.g. Supabase).

/** Resolve the current session. Returns null when no user is signed in. */
export async function getSession(): Promise<AuthSession | null> {
  // Default: unauthenticated
  return delay(null, 300);
}

/** Get the current user, or null if not signed in. */
export async function getCurrentUser(): Promise<AuthUser | null> {
  return delay(null, 200);
}

/** Sign in with email + password. */
export async function signIn(input: LoginInput): Promise<AuthSession> {
  // TODO (Cursor): Replace with real signIn call
  console.log('[auth] signIn', input.email);
  return delay(mockSession(mockUser), 400);
}

/** Create a new account. */
export async function signUp(input: SignupInput): Promise<AuthSession> {
  // TODO (Cursor): Replace with real signUp call
  console.log('[auth] signUp', input.email);
  return delay(
    mockSession({ ...mockUser, name: input.name, email: input.email }),
    400,
  );
}

/**
 * Sign in with Google OAuth.
 *
 * TODO (Cursor): After real Google OAuth, redirect:
 *   - New user (no workspace) → /create-workspace
 *   - Existing user → /dashboard
 */
export async function signInWithGoogle(): Promise<AuthSession> {
  console.log('[auth] signInWithGoogle');
  return delay(mockSession(mockUser), 600);
}

/** Sign out the current user. */
export async function signOut(): Promise<void> {
  // TODO (Cursor): Replace with real signOut call
  console.log('[auth] signOut');
  return delay(undefined, 200);
}
