

# Auth Readiness + Google Login Preparation

## Summary
7 new files, 4 modified. Mock auth defaults to **unauthenticated**. All existing routes included (all pages verified present). Clear TODO for Google redirect logic.

## New Files

### 1. `src/types/auth.ts`
- `AuthUser` { id, email, name, avatarUrl? }
- `AuthSession` { user, accessToken, expiresAt }
- `AuthStatus` = `'loading' | 'authenticated' | 'unauthenticated'`
- `LoginInput` { email, password }
- `SignupInput` { name, email, password }

### 2. `src/services/auth.ts`
Mock async service with ~200ms delay:
- `getSession()` → returns `null` (unauthenticated by default)
- `signIn(input)` / `signUp(input)` → return mock `AuthSession`
- `signInWithGoogle()` → returns mock `AuthSession` with TODO comment:
  ```
  // TODO (Cursor): After real Google OAuth, redirect:
  //   - New user (no workspace) → /create-workspace
  //   - Existing user → /dashboard
  ```
- `signOut()` → void
- `getCurrentUser()` → null

### 3. `src/contexts/AuthContext.tsx`
- `AuthProvider` wraps app, provides context
- On mount: calls `getSession()` → resolves null → status becomes `'unauthenticated'`
- Exposes: `user`, `session`, `status`, `signIn`, `signUp`, `signInWithGoogle`, `signOut`
- While `status === 'loading'`: full-screen spinner with Trackify logo

### 4. `src/components/auth/ProtectedRoute.tsx`
- `loading` → spinner, `unauthenticated` → redirect `/login`, `authenticated` → `<Outlet />`

### 5. `src/components/auth/PublicRoute.tsx`
- `authenticated` → redirect `/dashboard`, otherwise → `<Outlet />`

### 6. `src/components/auth/GoogleAuthButton.tsx`
- Props: `mode: 'login' | 'signup'`
- Calls `signInWithGoogle()`, shows loading state, surfaces errors
- Google SVG icon + "Continue with Google" label

### 7. `src/components/auth/AuthFormError.tsx`
- Props: `message?: string` — renders red alert when present

## Modified Files

### 8. `src/App.tsx`
- Wrap in `<AuthProvider>`
- **Public** (PublicRoute): `/login`, `/signup`
- **Protected** (ProtectedRoute): `/dashboard`, `/create-workspace`, `/onboarding`, `/add-client`, `/clients`, `/clients/:id`, `/clients/:clientId/actions`, `/proposals`, `/proposals/new`, `/proposals/:id`, `/projects`, `/projects/:id`, `/files`, `/waiting`, `/activity`, `/notifications`, `/billing`, `/settings`, `/settings/team`
- **Unprotected**: `/` (Landing), `/proposals/:id/review`, `/projects/:id/client-view`, `/projects/:id/client-files`
- Catch-all: `*` → NotFound

### 9. `src/pages/Login.tsx`
- Typed `LoginInput` state, `useAuth().signIn()` on submit
- Loading/disabled button state, `<AuthFormError>` for errors
- Replace inline Google button with `<GoogleAuthButton mode="login" />`
- Navigate to `/dashboard` on success

### 10. `src/pages/Signup.tsx`
- Typed `SignupInput` state, `useAuth().signUp()` on submit
- Same loading/error pattern
- `<GoogleAuthButton mode="signup" />`
- Navigate to `/create-workspace` on success

### 11. `src/components/layout/AppSidebar.tsx`
- Import `useAuth()`, replace hardcoded "Sarah Chen" / "SC" with `user?.name` / computed initials
- Add LogOut icon button in footer, calls `signOut()`

**Total: 7 created, 4 modified. No new dependencies.**

