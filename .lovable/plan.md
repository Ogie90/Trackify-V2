

# Backend-Readiness Refactor

## Current State
- All types + data live together in `src/data/dummy-data.ts`
- ~24 files import directly from it (static arrays, no async)
- Inline dummy data scattered in `ProjectDetail`, `Activity`, `Notifications`, `FilesManager`, `ClientFilesView`
- No loading/error states on data pages
- `@tanstack/react-query` is installed but unused
- Forms use raw `useState` with no validation

## Approach
Lightweight structural cleanup. No fake persistence, no auth, no complex state. Just clean separation so Cursor can swap in real API calls with minimal friction.

## Changes

### 1. Extract types — `src/types/index.ts`
Move all entity interfaces and type aliases (`Status`, `CollaborationStatus`, `Client`, `Proposal`, `Project`, `TeamMember`, `Notification`, `FileItem`, `ActivityEntry`) into a dedicated types file. This becomes the single source of truth for shapes.

### 2. Create service layer — `src/services/api.ts`
Async mock functions that return `Promise<T>`. Each wraps the static data with `Promise.resolve()`:
- `getClients()`, `getClient(id)`
- `getProposals()`, `getProposal(id)`
- `getProjects()`, `getProject(id)`
- `getTeamMembers()`
- `getNotifications()`, `getFiles()`, `getActivityLog()`
- Mutation stubs: `createClient(data)`, `createProposal(data)`, `updateProjectStatus(id, status)`, `deleteTeamMember(id)`, `inviteTeamMember(email, role)`

Each mutation returns a success response. No actual persistence — just the contract.

### 3. Keep `src/data/dummy-data.ts` as pure data store
Strip types out (re-export from `src/types` for backward compat). Move inline dummy data from `ProjectDetail`, `Activity`, `Notifications`, `FilesManager`, `ClientFilesView` into this file so all mock data lives in one place.

### 4. Create data hooks — `src/hooks/use-data.ts`
Thin `useQuery` / `useMutation` wrappers around the service functions:
- `useClients()`, `useClient(id)`, `useCreateClient()`
- `useProposals()`, `useProposal(id)`, `useCreateProposal()`
- `useProjects()`, `useProject(id)`, `useUpdateProjectStatus()`
- `useTeamMembers()`, `useDeleteTeamMember()`, `useInviteTeamMember()`
- `useNotifications()`, `useFiles()`, `useActivityLog()`

Each returns `{ data, isLoading, error }`. This gives loading/error states for free.

### 5. Migrate key pages to use hooks
Update these pages to use the new hooks + show loading skeletons and error states:
- `Clients.tsx`, `ClientDetail.tsx`
- `Proposals.tsx`, `ProposalDetail.tsx`
- `Projects.tsx`, `ProjectDetail.tsx`
- `WaitingOnClient.tsx`
- `FilesManager.tsx`
- `Notifications.tsx`
- `Activity.tsx`
- `TeamMembers.tsx`
- `CreateProposal.tsx`, `AddClient.tsx` (use mutation hooks)
- `Settings.tsx`
- Dashboard components (`KanbanBoard.tsx`, `AnalyticsSection.tsx`, `DashboardHeader.tsx`)
- Client-facing pages (`ClientProposalView.tsx`, `ClientProjectView.tsx`, `ClientFilesView.tsx`, `ClientPendingActions.tsx`)

### 6. Create loading skeleton component — `src/components/shared/PageSkeleton.tsx`
Reusable loading placeholder: a few Skeleton bars in a card layout. Used by all list pages during `isLoading` state.

### 7. Create error state component — `src/components/shared/ErrorState.tsx`
Reusable error display: icon + message + "Try again" button. Used when `error` is truthy.

## File Summary

| Action | File |
|--------|------|
| Create | `src/types/index.ts` |
| Create | `src/services/api.ts` |
| Create | `src/hooks/use-data.ts` |
| Create | `src/components/shared/PageSkeleton.tsx` |
| Create | `src/components/shared/ErrorState.tsx` |
| Modify | `src/data/dummy-data.ts` (consolidate all mock data, re-export types) |
| Modify | ~20 page/component files (swap imports to hooks) |

**Total: 5 created, ~21 modified. No new dependencies. No behavioral changes.**

## What this enables for Cursor
- Replace `src/services/api.ts` functions with real Supabase/fetch calls — everything else stays the same
- `useQuery` cache invalidation and refetching works automatically
- Mutation hooks already have the right shape for `useMutation` + `onSuccess` patterns
- Types are centralized and can be generated from a database schema later
- Loading and error states are already wired in

