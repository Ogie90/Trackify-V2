import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/card';
import { Check, FileText, FolderKanban, Upload, UserPlus, RefreshCw, Eye } from 'lucide-react';

interface ActivityEntry {
  id: string;
  type: 'proposal_approved' | 'project_created' | 'status_change' | 'file_uploaded' | 'team_added' | 'client_viewed';
  description: string;
  date: string;
  time: string;
  linkTo: string;
}

const activityLog: ActivityEntry[] = [
  { id: '1', type: 'file_uploaded', description: 'Elena Rossi uploaded "seo-report-draft.pdf" to SEO Audit', date: '2025-03-08', time: '3:30 PM', linkTo: '/projects/3' },
  { id: '2', type: 'status_change', description: 'Translation Package status changed to "Waiting on Client"', date: '2025-03-08', time: '11:00 AM', linkTo: '/projects/4' },
  { id: '3', type: 'client_viewed', description: 'David Keller viewed Brand Guidelines proposal', date: '2025-03-07', time: '4:15 PM', linkTo: '/proposals/2' },
  { id: '4', type: 'file_uploaded', description: 'Marcus Webb uploaded "homepage-mockup.fig" to Website Redesign', date: '2025-03-06', time: '11:15 AM', linkTo: '/projects/1' },
  { id: '5', type: 'team_added', description: 'Elena Rossi added to Website Redesign team', date: '2025-03-07', time: '8:45 AM', linkTo: '/projects/1' },
  { id: '6', type: 'proposal_approved', description: 'Atelier Forma approved Interior Concept proposal ($15,000)', date: '2025-03-05', time: '2:00 PM', linkTo: '/proposals/5' },
  { id: '7', type: 'project_created', description: 'New project created: SEO Audit for Elevate Dental', date: '2025-03-02', time: '10:30 AM', linkTo: '/projects/3' },
  { id: '8', type: 'status_change', description: 'Website Redesign moved to "In Progress"', date: '2025-03-05', time: '9:30 AM', linkTo: '/projects/1' },
  { id: '9', type: 'file_uploaded', description: 'Sarah Chen uploaded "brand-guidelines-v2.pdf" to Website Redesign', date: '2025-03-05', time: '2:00 PM', linkTo: '/projects/1' },
  { id: '10', type: 'project_created', description: 'New project created: Brand Guidelines for Northlane', date: '2025-03-01', time: '9:00 AM', linkTo: '/projects/2' },
];

const typeIcons: Record<ActivityEntry['type'], React.ElementType> = {
  proposal_approved: Check,
  project_created: FolderKanban,
  status_change: RefreshCw,
  file_uploaded: Upload,
  team_added: UserPlus,
  client_viewed: Eye,
};

const typeColors: Record<ActivityEntry['type'], string> = {
  proposal_approved: 'bg-status-approved/15 text-status-approved',
  project_created: 'bg-status-progress/15 text-status-progress',
  status_change: 'bg-status-approval/15 text-status-approval',
  file_uploaded: 'bg-muted text-muted-foreground',
  team_added: 'bg-muted text-muted-foreground',
  client_viewed: 'bg-muted text-muted-foreground',
};

// Group by date
const groupByDate = (entries: ActivityEntry[]) => {
  const groups: Record<string, ActivityEntry[]> = {};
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
  const grouped = groupByDate(activityLog);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Activity</h1>
          <p className="text-sm text-muted-foreground">Recent updates across all projects and proposals</p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {grouped.map(([date, entries]) => (
            <section key={date} className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{formatDate(date)}</h2>
              <div className="space-y-2">
                {entries.map((entry) => {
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
