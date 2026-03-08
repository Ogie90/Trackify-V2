

# Batch A Implementation Plan

## Summary
Implement 5 screens: Proposal Detail, Client Proposal View, Projects List, Project Detail (with Change Status modal). Plus make proposal/project rows clickable.

## Status Naming
The user wants proposal statuses to show **Draft**, **Awaiting Approval**, **Approved**. Currently "approved" proposals use `status: 'completed'`. I'll add `'approved'` to the `Status` type so proposals can use it distinctly from project `'completed'`.

## Changes (8 files: 4 create, 4 modify)

### Modify `src/data/dummy-data.ts`
- Add `'approved'` to `Status` type
- Extend `Proposal` with `description`, `terms`, `deadline`
- Extend `Project` with `proposalId`, `startDate`
- Update proposal #5 status from `'completed'` to `'approved'`
- Add dummy values for new fields

### Modify `src/index.css`
- Add `--status-approved` CSS variable (green, distinct from completed)

### Modify `src/components/shared/StatusBadge.tsx`
- Add `approved` entry: label "Approved", green styling

### Create `src/pages/ProposalDetail.tsx`
- Route: `/proposals/:id`
- AppShell, back link to `/proposals`
- Header with title, proposal ID, client, status badge
- Sections: Description, Price + Deadline, Terms
- Conditional actions: Edit/Send (draft), Resend/Share link (approval), Convert to Project (approved)
- Hardcoded activity timeline

### Create `src/pages/ClientProposalView.tsx`
- Route: `/proposals/:id/review`
- Minimal layout, no AppShell -- Trackify logo only
- Shows proposal content: title, description, price, deadline, terms
- "Approve Proposal" and "Request Changes" buttons
- Optional note textarea on Request Changes
- Toast feedback on action

### Create `src/pages/Projects.tsx`
- Route: `/projects`
- AppShell, search + status filters (All, In Progress, Waiting, Completed)
- Card grid with title, client, linked proposal, status badge, dates, team avatars

### Create `src/pages/ProjectDetail.tsx`
- Route: `/projects/:id`
- AppShell, back link
- Header: title, client, status, linked proposal
- Tabs: Overview (dates, status timeline), Files (dummy list + upload zone), Activity (hardcoded log)
- "Change Status" Dialog modal with RadioGroup for statuses, optional note, toast on confirm

### Modify `src/pages/Proposals.tsx`
- Wrap each table row in `<Link to={/proposals/${p.id}}>` (use `useNavigate` + `onClick` on `<tr>`)
- Update filter labels: "Sent" → "Awaiting Approval", "Approved" filter uses `'approved'` status

### Modify `src/pages/ClientDetail.tsx`
- Make proposal items link to `/proposals/:id`
- Make project items link to `/projects/:id`

### Modify `src/App.tsx`
- Add 4 routes: `/proposals/:id`, `/proposals/:id/review`, `/projects`, `/projects/:id`
- Import 4 new components

