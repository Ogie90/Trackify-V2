

# Batch C Implementation Plan

## Summary
4 new pages + 2 file modifications. All presentational with dummy data. Human-readable labels throughout. Billing limits match the Landing page's Free vs Pro model exactly.

## Files

### 1. Create `src/pages/ClientFilesView.tsx`
- Route: `/projects/:id/client-files`
- Minimal layout (Trackify logo header, no AppShell)
- File list with: name, version indicator, date added, linked project name
- Download button per file, "Latest" badge on most recent entry
- Inline dummy data with version info

### 2. Create `src/pages/ClientPendingActions.tsx`
- Route: `/clients/:clientId/actions`
- Minimal layout, no AppShell
- Three sections: "Awaiting Approval" (proposals), "Needs Review" (projects), "Pending Response" (files)
- Each item shows description + "Your review is needed" message + action button linking to relevant client view
- Filters from dummy proposals (status `approval`) and projects (stage `waiting`)

### 3. Create `src/pages/Notifications.tsx`
- Route: `/notifications`
- AppShell layout
- Trackify-specific notification types:
  - Proposal approved (FileText, green)
  - Proposal needs review (FileText, orange)
  - Waiting on Client (Clock, yellow)
  - File uploaded for review (Upload, blue)
  - Client response overdue (AlertCircle, red)
- Read/unread state with left border accent for unread
- "Mark as read" per item, "Mark all as read" at top
- Click navigates to relevant page

### 4. Create `src/pages/Billing.tsx`
- Route: `/billing`
- AppShell layout
- Current plan: "Free" card with usage Progress bars matching Landing page limits:
  - Proposals: 3/5 active
  - Projects: 2/2 active (at limit -- highlighted)
  - Storage: 120 MB / 500 MB
- No clients limit (Landing page doesn't list one) -- use proposals, projects, storage
- "Upgrade to Pro" button opens Dialog with comparison table:
  - Free column: 5 proposals, 2 projects, 500 MB, Basic kanban, Email notifications
  - Pro column ($19/mo): Unlimited proposals, Unlimited projects, 10 GB, Waiting on Client tracking, Team collaboration, Priority support
- "Upgrade Now" (toast), "Stay on Free" closes modal
- Pro benefits summary below usage section

### 5. Modify `src/App.tsx`
- Add 4 routes + imports for the new pages

### 6. Modify `src/pages/ClientProjectView.tsx`
- Add "View All Files" button linking to `/projects/:id/client-files`
- Add "View Pending Actions" link in header area

## Label Standards
All UI labels use human-readable text: "Draft", "Awaiting Approval", "Approved", "In Progress", "Waiting on Client", "Needs Review", "Completed". No raw status codes shown to users.

