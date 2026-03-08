import { useParams, Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { proposals, projects, clients } from '@/data/dummy-data';
import { FileText, FolderOpen, Paperclip, AlertCircle } from 'lucide-react';

const pendingFiles = [
  { id: '1', name: 'Final logo options.zip', description: 'Please review and select your preferred logo variant', date: '2025-03-07' },
  { id: '2', name: 'Content draft v2.docx', description: 'Updated copy for the homepage — needs your feedback', date: '2025-03-06' },
];

const ClientPendingActions = () => {
  const { clientId } = useParams();
  const client = clients.find((c) => c.id === clientId);

  const pendingProposals = proposals.filter((p) => p.status === 'approval');
  const pendingProjects = projects.filter((p) => p.stage === 'waiting');

  const totalActions = pendingProposals.length + pendingProjects.length + pendingFiles.length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="space-y-8">
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              {client ? `Actions for ${client.company}` : 'Pending Actions'}
            </p>
            <h1 className="text-2xl font-bold text-foreground">Your Review is Needed</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {totalActions} item{totalActions !== 1 ? 's' : ''} waiting for your response
            </p>
          </div>

          {/* Proposals Awaiting Approval */}
          {pendingProposals.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-status-approval" />
                <h2 className="text-sm font-semibold text-foreground">Awaiting Approval</h2>
                <span className="text-xs text-muted-foreground">({pendingProposals.length})</span>
              </div>
              <div className="space-y-2">
                {pendingProposals.map((proposal) => (
                  <Card key={proposal.id} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{proposal.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        ${proposal.price} · Sent {proposal.sentDate || 'recently'}
                      </p>
                    </div>
                    <Button size="sm" variant="default" asChild>
                      <Link to={`/proposals/${proposal.id}/review`}>Review Proposal</Link>
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Projects Needing Review */}
          {pendingProjects.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <FolderOpen className="h-4 w-4 text-status-waiting" />
                <h2 className="text-sm font-semibold text-foreground">Needs Review</h2>
                <span className="text-xs text-muted-foreground">({pendingProjects.length})</span>
              </div>
              <div className="space-y-2">
                {pendingProjects.map((project) => (
                  <Card key={project.id} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{project.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Due {project.dueDate} · Waiting on Client
                      </p>
                    </div>
                    <Button size="sm" variant="default" asChild>
                      <Link to={`/projects/${project.id}/client-view`}>Review Project</Link>
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Files Pending Response */}
          {pendingFiles.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Paperclip className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-sm font-semibold text-foreground">Pending Response</h2>
                <span className="text-xs text-muted-foreground">({pendingFiles.length})</span>
              </div>
              <div className="space-y-2">
                {pendingFiles.map((file) => (
                  <Card key={file.id} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{file.description}</p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0 ml-4">{file.date}</span>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {totalActions === 0 && (
            <Card className="p-8 text-center">
              <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">You're all caught up! No pending actions.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default ClientPendingActions;
