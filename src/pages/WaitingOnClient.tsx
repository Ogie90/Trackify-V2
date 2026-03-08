import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useProposals, useProjects } from '@/hooks/use-data';
import { FileText, FolderKanban, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const WaitingOnClient = () => {
  const { data: proposals, isLoading: lp, error: ep, refetch: rp } = useProposals();
  const { data: projects, isLoading: lj, error: ej, refetch: rj } = useProjects();

  if (lp || lj) return <AppShell><PageSkeleton /></AppShell>;
  if (ep || ej) return <AppShell><ErrorState onRetry={() => { rp(); rj(); }} /></AppShell>;

  const waitingProposals = (proposals ?? []).filter((p) => p.status === 'approval');
  const waitingProjects = (projects ?? []).filter((p) => p.stage === 'waiting');

  const getDaysWaiting = (dateStr: string) => {
    const sent = new Date(dateStr);
    const now = new Date();
    return Math.floor((now.getTime() - sent.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Waiting on Client</h1>
          <p className="text-sm text-muted-foreground">{waitingProposals.length + waitingProjects.length} items waiting for client action</p>
        </div>

        {waitingProposals.length === 0 && waitingProjects.length === 0 ? (
          <EmptyState icon={CheckCircle} title="All caught up" description="No items are waiting on client action right now." />
        ) : (
          <>
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-status-approval" />
                <h2 className="text-sm font-semibold text-foreground">Proposals Awaiting Approval ({waitingProposals.length})</h2>
              </div>
              {waitingProposals.length === 0 ? (
                <p className="text-sm text-muted-foreground pl-6">No proposals waiting for approval.</p>
              ) : (
                <div className="space-y-2">
                  {waitingProposals.map((p) => {
                    const days = getDaysWaiting(p.sentDate);
                    return (
                      <Link key={p.id} to={`/proposals/${p.id}`}>
                        <Card className="flex items-center justify-between p-4 transition-colors hover:bg-accent/50 cursor-pointer">
                          <div>
                            <p className="text-sm font-medium text-foreground">{p.title}</p>
                            <p className="text-xs text-muted-foreground">{p.client} · {p.proposalId} · ${p.price.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" /><span>{days} days</span>
                              {days > 5 && <AlertTriangle className="h-3 w-3 text-status-waiting" />}
                            </div>
                            <StatusBadge status={p.status} />
                          </div>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <FolderKanban className="h-4 w-4 text-status-waiting" />
                <h2 className="text-sm font-semibold text-foreground">Projects Waiting on Feedback ({waitingProjects.length})</h2>
              </div>
              {waitingProjects.length === 0 ? (
                <p className="text-sm text-muted-foreground pl-6">No projects waiting on client.</p>
              ) : (
                <div className="space-y-2">
                  {waitingProjects.map((p) => (
                    <Link key={p.id} to={`/projects/${p.id}`}>
                      <Card className="flex items-center justify-between p-4 transition-colors hover:bg-accent/50 cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-foreground">{p.title}</p>
                          <p className="text-xs text-muted-foreground">{p.client} · Due {p.dueDate}</p>
                          {p.waitingReason && <p className="mt-1 text-xs text-status-waiting">{p.waitingReason}</p>}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground">{p.lastUpdate}</span>
                          <StatusBadge status={p.stage} />
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
};

export default WaitingOnClient;
