import { useParams, Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useProject } from '@/hooks/use-data';
import { clientProjectFiles, clientPendingActions } from '@/data/dummy-data';
import type { Status } from '@/types';
import { Download, Clock, Check, ExternalLink } from 'lucide-react';
import { PageSkeleton } from '@/components/shared/PageSkeleton';

const phases: { status: Status; label: string }[] = [
  { status: 'draft', label: 'Planning' },
  { status: 'progress', label: 'In Progress' },
  { status: 'waiting', label: 'Review' },
  { status: 'completed', label: 'Delivered' },
];

const getPhaseIndex = (stage: Status) => {
  const stageToPhase: Record<string, number> = { draft: 0, approval: 0, approved: 1, progress: 1, waiting: 2, completed: 3 };
  return stageToPhase[stage] ?? 0;
};

const ClientProjectView = () => {
  const { id } = useParams();
  const { data: project, isLoading } = useProject(id!);

  if (isLoading) return <div className="min-h-screen bg-background p-10"><PageSkeleton /></div>;
  if (!project) return <div className="flex min-h-screen items-center justify-center bg-background"><p className="text-muted-foreground">Project not found.</p></div>;

  const currentPhase = getPhaseIndex(project.stage);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary"><span className="text-sm font-bold text-primary-foreground">T</span></div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="space-y-8">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Shared Project Update</p>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">{project.title}</h1>
              <StatusBadge status={project.stage} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Due {project.dueDate}</p>
            <div className="flex items-center gap-3 mt-3">
              <Button variant="outline" size="sm" asChild><Link to={`/projects/${id}/client-files`}><ExternalLink className="h-3.5 w-3.5 mr-1.5" />View All Files</Link></Button>
            </div>
          </div>

          <Card className="p-6">
            <h2 className="text-sm font-semibold text-foreground mb-4">Project Progress</h2>
            <div className="flex items-center justify-between">
              {phases.map((phase, i) => (
                <div key={phase.status} className="flex flex-col items-center gap-2 flex-1">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${i < currentPhase ? 'bg-status-completed text-primary-foreground' : i === currentPhase ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    {i < currentPhase ? <Check className="h-4 w-4" /> : <span className="text-xs font-medium">{i + 1}</span>}
                  </div>
                  <span className={`text-xs font-medium ${i <= currentPhase ? 'text-foreground' : 'text-muted-foreground'}`}>{phase.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((currentPhase + 1) / phases.length) * 100}%` }} />
            </div>
          </Card>

          {clientPendingActions.length > 0 && (
            <Card className="border-status-waiting/30 bg-status-waiting/5 p-6">
              <div className="flex items-center gap-2 mb-4"><Clock className="h-4 w-4 text-status-waiting" /><h2 className="text-sm font-semibold text-foreground">Action Required</h2></div>
              <div className="space-y-3">
                {clientPendingActions.map((action) => (
                  <div key={action.id} className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
                    <p className="text-sm text-foreground">{action.description}</p>
                    <span className="text-xs text-muted-foreground">Due {action.dueDate}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card className="p-6">
            <h2 className="text-sm font-semibold text-foreground mb-4">Files for Review</h2>
            <div className="space-y-2">
              {clientProjectFiles.map((f) => (
                <div key={f.id} className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
                  <div><p className="text-sm font-medium text-foreground">{f.name}</p><p className="text-xs text-muted-foreground">Added {f.date}</p></div>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-3.5 w-3.5" /></Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-sm font-semibold text-foreground mb-3">Completed Milestones</h2>
            <div className="space-y-2">
              {['Project kickoff & requirements gathering', 'Initial design concepts delivered', 'Content strategy approved'].map((m) => (
                <div key={m} className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="h-4 w-4 text-status-completed" /><span>{m}</span></div>
              ))}
            </div>
          </Card>
        </div>
      </main>
      <footer className="border-t border-border py-6 text-center">
        <p className="text-xs text-muted-foreground">This is a shared link — no account required.</p>
      </footer>
    </div>
  );
};

export default ClientProjectView;
