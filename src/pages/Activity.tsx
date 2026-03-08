import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/card';
import { useActivityLog } from '@/hooks/use-data';
import type { ActivityType } from '@/types';
import { Check, FileText, FolderKanban, Upload, UserPlus, RefreshCw, Eye } from 'lucide-react';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const typeIcons: Record<ActivityType, React.ElementType> = {
  proposal_approved: Check,
  project_created: FolderKanban,
  status_change: RefreshCw,
  file_uploaded: Upload,
  team_added: UserPlus,
  client_viewed: Eye,
};

const typeColors: Record<ActivityType, string> = {
  proposal_approved: 'bg-status-approved/15 text-status-approved',
  project_created: 'bg-status-progress/15 text-status-progress',
  status_change: 'bg-status-approval/15 text-status-approval',
  file_uploaded: 'bg-muted text-muted-foreground',
  team_added: 'bg-muted text-muted-foreground',
  client_viewed: 'bg-muted text-muted-foreground',
};

const groupByDate = (entries: { date: string }[]) => {
  const groups: Record<string, typeof entries> = {};
  entries.forEach((e) => {
    if (!groups[e.date]) groups[e.date] = [];
    groups[e.date].push(e);
  });
  return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (dateStr === today.toISOString().split('T')[0]) return 'Today';
  if (dateStr === yesterday.toISOString().split('T')[0]) return 'Yesterday';
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
};

const Activity = () => {
  const { data: activityLog, isLoading, error, refetch } = useActivityLog();

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;

  const grouped = groupByDate(activityLog ?? []);

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Activity</h1>
          <p className="text-sm text-muted-foreground">Recent updates across all projects and proposals</p>
        </div>

        <div className="space-y-8">
          {grouped.map(([date, entries]) => (
            <section key={date} className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{formatDate(date)}</h2>
              <div className="space-y-2">
                {(entries as (typeof activityLog extends (infer T)[] | undefined ? T : never)[]).map((entry) => {
                  const Icon = typeIcons[entry.type];
                  const colorClass = typeColors[entry.type];
                  return (
                    <Link key={entry.id} to={entry.linkTo}>
                      <Card className="flex items-start gap-3 p-4 transition-colors hover:bg-accent/50 cursor-pointer">
                        <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${colorClass}`}>
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-foreground">{entry.description}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{entry.time}</p>
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export default Activity;
