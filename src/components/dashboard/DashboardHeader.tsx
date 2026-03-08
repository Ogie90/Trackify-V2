import { AvatarStack } from '@/components/shared/AvatarStack';
import { useTeamMembers, useAnalytics } from '@/hooks/use-data';

export function DashboardHeader() {
  const { data: teamMembers } = useTeamMembers();
  const { data: analytics } = useAnalytics();

  const stats = analytics?.summaryStats ?? { awaitingApproval: 0, waitingOnClient: 0, completedThisWeek: 0 };

  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Client Work Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track proposals, approvals, active projects, and items waiting on client response.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-status-approval/15 px-2.5 py-1 text-[11px] font-medium text-status-approval">
            <span className="h-1.5 w-1.5 rounded-full bg-status-approval" />
            {stats.awaitingApproval} awaiting approval
          </span>
          <span className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-status-waiting/15 px-2.5 py-1 text-[11px] font-medium text-status-waiting">
            <span className="h-1.5 w-1.5 rounded-full bg-status-waiting" />
            {stats.waitingOnClient} waiting on client
          </span>
          <span className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-status-completed/15 px-2.5 py-1 text-[11px] font-medium text-status-completed">
            <span className="h-1.5 w-1.5 rounded-full bg-status-completed" />
            {stats.completedThisWeek} completed this week
          </span>
        </div>
      </div>
      <AvatarStack members={teamMembers ?? []} max={4} size="md" className="mt-3 sm:mt-0" />
    </div>
  );
}
