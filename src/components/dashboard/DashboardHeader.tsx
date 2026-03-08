import { AvatarStack } from '@/components/shared/AvatarStack';
import { teamMembers } from '@/data/dummy-data';

export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Client Work Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track proposals, approvals, active projects, and items waiting on client response.
        </p>
      </div>
      <AvatarStack members={teamMembers} max={4} size="md" className="mt-3 sm:mt-0" />
    </div>
  );
}
