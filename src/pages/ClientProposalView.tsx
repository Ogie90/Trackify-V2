import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useProposal } from '@/hooks/use-data';
import { Check, MessageSquare } from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useToast } from '@/hooks/use-toast';
import { PageSkeleton } from '@/components/shared/PageSkeleton';

const ClientProposalView = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const { data: proposal, isLoading } = useProposal(id!);
  const [showNoteField, setShowNoteField] = useState(false);
  const [note, setNote] = useState('');

  if (isLoading) return <div className="min-h-screen bg-background p-10"><PageSkeleton /></div>;
  if (!proposal) return <div className="flex min-h-screen items-center justify-center bg-background"><p className="text-muted-foreground">Proposal not found.</p></div>;

  const handleApprove = () => {
    toast({ title: 'Proposal approved!', description: 'Thank you for approving this proposal.' });
  };

  const handleRequestChanges = () => {
    if (!showNoteField) { setShowNoteField(true); return; }
    toast({ title: 'Changes requested', description: 'Your feedback has been submitted.' });
    setShowNoteField(false);
    setNote('');
  };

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
            <p className="text-sm text-muted-foreground mb-1">Shared Proposal</p>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">{proposal.title}</h1>
              <StatusBadge status={proposal.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{proposal.proposalId}</p>
          </div>
          <Card className="p-6"><h2 className="text-sm font-semibold text-foreground mb-2">Project Description</h2><p className="text-sm text-muted-foreground leading-relaxed">{proposal.description}</p></Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="p-6"><p className="text-xs text-muted-foreground">Total Price</p><p className="mt-1 text-3xl font-bold text-foreground">${proposal.price.toLocaleString()}</p></Card>
            <Card className="p-6"><p className="text-xs text-muted-foreground">Deadline</p><p className="mt-1 text-3xl font-bold text-foreground">{proposal.deadline}</p></Card>
          </div>
          <Card className="p-6"><h2 className="text-sm font-semibold text-foreground mb-2">Terms & Conditions</h2><p className="text-sm text-muted-foreground leading-relaxed">{proposal.terms}</p></Card>
          {showNoteField && (
            <Card className="p-6"><h2 className="text-sm font-semibold text-foreground mb-2">Your Note</h2><Textarea placeholder="Describe what changes you'd like…" value={note} onChange={(e) => setNote(e.target.value)} className="min-h-[100px]" /></Card>
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={handleRequestChanges} className="gap-2"><MessageSquare className="h-4 w-4" />{showNoteField ? 'Submit Feedback' : 'Request Changes'}</Button>
            <Button onClick={handleApprove} className="gap-2"><Check className="h-4 w-4" />Approve Proposal</Button>
          </div>
        </div>
      </main>
      <footer className="border-t border-border py-6 text-center">
        <p className="text-xs text-muted-foreground">This is a shared link — no account required.</p>
      </footer>
    </div>
  );
};

export default ClientProposalView;
