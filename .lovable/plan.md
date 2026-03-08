

# Trackify Dashboard Refinement — Implementation Plan

## 9 Files to Modify

### 1. `src/data/dummy-data.ts`
- Add `waitingReason?: string` to Project interface
- Add reasons to waiting projects: "Waiting for brand review" (Northlane), "Client response overdue" (GlobalText)
- Add export: `summaryStats = { awaitingApproval: 7, waitingOnClient: 3, completedThisWeek: 2 }`

### 2. `src/components/dashboard/DashboardHeader.tsx`
- Import `summaryStats` from dummy-data
- Add compact row of 3 muted inline stat pills below description
- Pills: "7 awaiting approval" (orange/15 bg), "3 waiting on client" (red/15 bg), "2 completed this week" (green/15 bg)
- Separated by dot separators, `text-[11px] font-medium`

### 3. `src/components/dashboard/MetricCard.tsx`
- Add optional `value?: string | number` prop
- When present, render as `text-2xl font-bold` between header and children
- Keep existing title/subtitle hierarchy

### 4. `src/components/dashboard/AnalyticsSection.tsx`
- **Proposal Pipeline**: Pass `value={23}` to MetricCard, increase legend `gap-5`
- **Active Projects**: Pass `value={18}`, remove CartesianGrid, use `type="natural"` on Area curves
- **Pending Actions**: Pass `value={10}`, make Overdue bar use stronger red fill
- **Weekly Activity**: Pass `value={42}`, remove CartesianGrid for cleaner sparkline, add compact legend below chart

### 5. `src/components/dashboard/ViewControls.tsx`
- TabsList: `bg-muted/60 p-1 rounded-lg`
- TabsTrigger: stronger active state with `data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md px-4`
- Better spacing between tabs and filter button

### 6. `src/components/dashboard/ProposalCard.tsx`
- Price: bump to `text-base font-bold`
- Add 2px left border accent matching status color via inline style
- StatusBadge: add slight padding boost for emphasis

### 7. `src/components/dashboard/ProjectCard.tsx`
- When `stage === 'waiting'` and `waitingReason` exists, render a subtle red-tinted inline row below metadata: clock icon + reason text in `text-status-waiting text-[11px]`
- Add 2px left border accent for waiting-state cards

### 8. `src/components/dashboard/KanbanColumn.tsx`
- Add 2px top border accent line using column color above header
- Refine count badge: `text-[10px]` with tighter padding
- Increase card gap to `gap-3.5`

### 9. `src/components/layout/TopBar.tsx`
- Search bar: `w-72` (from `w-64`)
- Right-side buttons: `gap-2.5` (from `gap-2`)
- Add `Separator orientation="vertical" className="h-5"` before AvatarStack

