import { useParams, Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Card } from '@/components/ui/card';
import { useProposal } from '@/hooks/use-data';
import { proposalActivity } from '@/data/dummy-data';
import { ArrowLeft, Send, Edit, ExternalLink, FolderKanban, Clock, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const ProposalDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const { data: proposal, isLoading, error, refetch } = useProposal(id!);

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;
  if (!proposal) return <AppShell><div className="py-20 text-center text-muted-foreground">Proposal not found.</div></AppShell>;

  const shareUrl = `${window.location.origin}/proposals/${id}/review`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast({ title: 'Client review link copied to clipboard' });
  };

  const handleSend = () => {
    toast({ title: 'Proposal sent', description: `"${proposal.title}" has been sent to ${proposal.client}.` });
  };

  const handleConvert = () => {
    toast({ title: 'Project created', description: `"${proposal.title}" has been converted to a project.` });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/proposals"><ArrowLeft className="mr-1.5 h-3.5 w-3.5" />Back to Proposals</Link>
        </Button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{proposal.title}</h1>
              <StatusBadge status={proposal.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{proposal.proposalId} · {proposal.client}</p>
          </div>
          <div className="flex gap-2">
            {proposal.status === 'draft' && (
              <>
                <Button variant="outline" asChild>
                  <Link to={`/proposals/${proposal.id}`}><Edit className="mr-2 h-4 w-4" />Edit</Link>
                </Button>
                <Button onClick={handleSend}><Send className="mr-2 h-4 w-4" />Send to Client</Button>
              </>
            )}
            {proposal.status === 'approval' && (
              <>
                <Button variant="outline" onClick={handleSend}><Send className="mr-2 h-4 w-4" />Resend</Button>
                <Button variant="outline" onClick={handleCopyLink}><Copy className="mr-2 h-4 w-4" />Copy Client Link</Button>
                <Button variant="outline" asChild>
                  <a href={shareUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Open Client View</a>
                </Button>
              </>
            )}
            {proposal.status === 'approved' && (
              <>
                <Button onClick={handleConvert}><FolderKanban className="mr-2 h-4 w-4" />Convert to Project</Button>
                <Button variant="outline" onClick={handleCopyLink}><Copy className="mr-2 h-4 w-4" />Copy Client Link</Button>
                <Button variant="outline" asChild>
                  <a href={shareUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Open Client View</a>
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-foreground mb-2">Description</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{proposal.description}</p>
            </Card>
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-foreground mb-2">Terms & Conditions</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{proposal.terms}</p>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="p-5 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground">Price</p>
                <p className="text-2xl font-bold text-foreground">${proposal.price.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Deadline</p>
                <p className="text-sm font-medium text-foreground">{proposal.deadline}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Sent Date</p>
                <p className="text-sm font-medium text-foreground">{proposal.sentDate}</p>
              </div>
            </Card>
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-foreground mb-3">Activity</h2>
              <div className="space-y-3">
                {proposalActivity.map((entry) => (
                  <div key={entry.id} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">{entry.action}</p>
                      <p className="text-[11px] text-muted-foreground">{entry.date} · {entry.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default ProposalDetail;
