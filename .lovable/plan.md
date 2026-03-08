

# Trackify Dashboard Foundation — Implementation Plan

## Summary
Build the complete dashboard foundation: design system, app shell with sidebar, top bar, 4 chart-driven analytics cards, view controls, and a 5-column kanban board with realistic service-business data. Single screen only.

## Files to Create/Modify (18 files)

### Modify Existing
1. **`index.html`** — Add Google Fonts Inter link
2. **`src/index.css`** — Rewrite CSS variables for Trackify palette, add status color vars, light theme only
3. **`src/pages/Index.tsx`** — Render AppShell with dashboard content

### Create New — Data
4. **`src/data/dummy-data.ts`** — Proposals, projects, analytics arrays, team members with initials-based avatars

### Create New — Shared (3)
5. **`src/components/shared/StatusBadge.tsx`** — Status-to-color Badge wrapper (draft=gray, approval=orange, progress=purple, waiting=red, completed=green)
6. **`src/components/shared/AvatarStack.tsx`** — Overlapping Avatar components with +N overflow counter
7. **`src/components/shared/DueDateChip.tsx`** — Calendar icon + date-fns formatted date

### Create New — Layout (3)
8. **`src/components/layout/AppShell.tsx`** — Outer `bg-[#F5F6F8] min-h-screen p-3 md:p-4`, inner `rounded-[24px] bg-white shadow-sm`, wraps SidebarProvider internally, sidebar + main content area
9. **`src/components/layout/AppSidebar.tsx`** — shadcn Sidebar `collapsible="icon"`, Trackify logo, 9 nav items (Dashboard through Settings), bottom: Help Center, Invite Team, user profile card, active state via NavLink
10. **`src/components/layout/TopBar.tsx`** — Breadcrumb left, search Input center with Search icon, right: Manage/Share ghost buttons, "Create Proposal" primary black button, AvatarStack

### Create New — Dashboard (8)
11. **`src/components/dashboard/DashboardHeader.tsx`** — "Client Work Overview" h1, description paragraph, AvatarStack right
12. **`src/components/dashboard/MetricCard.tsx`** — Reusable Card (rounded-[16px], subtle shadow) with title prop + children slot for chart content
13. **`src/components/dashboard/AnalyticsSection.tsx`** — 4-card responsive grid:
    - Proposal Pipeline: custom CSS segmented bar (gray/orange/green segments)
    - Active Projects: Recharts AreaChart, 7 points, 3 smooth area series (purple/red/green)
    - Pending Client Actions: Recharts horizontal BarChart, 3 bars
    - Weekly Activity: compact Recharts LineChart sparkline, 2-3 trend lines
14. **`src/components/dashboard/ViewControls.tsx`** — shadcn Tabs (Board/List/Calendar/Timeline), Filter button right
15. **`src/components/dashboard/KanbanBoard.tsx`** — CSS grid `grid-cols-5 lg:grid-cols-3 md:grid-cols-1`, renders 5 KanbanColumns
16. **`src/components/dashboard/KanbanColumn.tsx`** — Colored dot + title + count badge header, ScrollArea, renders ProposalCard or ProjectCard
17. **`src/components/dashboard/ProposalCard.tsx`** — Card with proposal ID, client, title, price, sent date, StatusBadge, hover lift
18. **`src/components/dashboard/ProjectCard.tsx`** — Card with title, client, stage badge, due date, file count, last update, AvatarStack, hover lift

## Key Technical Decisions
- Recharts (installed) for AreaChart, LineChart, BarChart
- CSS grid for kanban: 5→3→1 columns
- Cards: `rounded-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.04)]`
- Hover: `hover:-translate-y-0.5 hover:shadow-md transition-all duration-150`
- SidebarProvider lives inside AppShell — no route changes needed
- Sidebar uses Sheet on mobile via shadcn's built-in behavior
- Initials-based avatars (no external URLs)

