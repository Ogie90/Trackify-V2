import { useParams, Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useClient, useProposals, useProjects } from '@/hooks/use-data';
import type { CollaborationStatus } from '@/types';
import { Building2, Mail, ArrowLeft, Plus, FileText, FolderKanban, StickyNote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const statusStyle: Record<CollaborationStatus, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/20' },
  paused: { label: 'Paused', className: 'bg-amber-500/15 text-amber-600 border-amber-500/20' },
  completed: { label: 'Completed', className: 'bg-muted text-muted-foreground border-border' },
};

const ClientDetail = () => {
  const { id } = useParams();
  const { data: client, isLoading, error, refetch } = useClient(id!);
  const { data: allProposals } = useProposals();
  const { data: allProjects } = useProjects();

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;
  if (!client) return <AppShell><div className="py-20 text-center text-muted-foreground">Client not found.</div></AppShell>;

  const clientProposals = (allProposals ?? []).filter((p) => p.client === client.company);
  const clientProjects = (allProjects ?? []).filter((p) => p.client === client.company);
  const st = statusStyle[client.status];

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link to="/clients"><ArrowLeft className="mr-1.5 h-3.5 w-3.5" />Back to Clients</Link>
          </Button>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                <Building2 className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl font-bold text-foreground">{client.company}</h1>
                  <Badge variant="outline" className={cn('text-[10px]', st.className)}>{st.label}</Badge>
                </div>
                <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{client.contactName}</span>
                  <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{client.email}</span>
                </div>
              </div>
            </div>
            <Button asChild>
              <Link to="/proposals/new"><Plus className="mr-2 h-4 w-4" />New Proposal</Link>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="proposals">
          <TabsList>
            <TabsTrigger value="proposals" className="gap-1.5"><FileText className="h-3.5 w-3.5" />Proposals ({clientProposals.length})</TabsTrigger>
            <TabsTrigger value="projects" className="gap-1.5"><FolderKanban className="h-3.5 w-3.5" />Projects ({clientProjects.length})</TabsTrigger>
            <TabsTrigger value="notes" className="gap-1.5"><StickyNote className="h-3.5 w-3.5" />Notes</TabsTrigger>
          </TabsList>

          <TabsContent value="proposals" className="mt-4">
            {clientProposals.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">No proposals yet for this client.</div>
            ) : (
              <div className="space-y-2">
                {clientProposals.map((p) => (
                  <Link key={p.id} to={`/proposals/${p.id}`} className="block">
                    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:bg-accent/50">
                      <div>
                        <p className="text-sm font-medium text-foreground">{p.title}</p>
                        <p className="text-xs text-muted-foreground">{p.proposalId} · ${p.price.toLocaleString()}</p>
                      </div>
                      <StatusBadge status={p.status} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="projects" className="mt-4">
            {clientProjects.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">No projects yet for this client.</div>
            ) : (
              <div className="space-y-2">
                {clientProjects.map((p) => (
                  <Link key={p.id} to={`/projects/${p.id}`} className="block">
                    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:bg-accent/50">
                      <div>
                        <p className="text-sm font-medium text-foreground">{p.title}</p>
                        <p className="text-xs text-muted-foreground">Due {p.dueDate} · {p.fileCount} files</p>
                      </div>
                      <StatusBadge status={p.stage} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="notes" className="mt-4">
            <div className="rounded-lg border border-border bg-card p-5">
              {client.notes ? (
                <p className="text-sm text-foreground">{client.notes}</p>
              ) : (
                <p className="text-sm text-muted-foreground italic">No notes yet.</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
};

export default ClientDetail;
