import { StatusBadge } from '@/components/shared/StatusBadge';
import { DueDateChip } from '@/components/shared/DueDateChip';
import type { Proposal } from '@/data/dummy-data';

const statusBorderColor: Record<string, string> = {
  draft: 'hsl(var(--status-draft))',
  approval: 'hsl(var(--status-approval))',
  progress: 'hsl(var(--status-progress))',
  waiting: 'hsl(var(--status-waiting))',
  completed: 'hsl(var(--status-completed))',
};

interface ProposalCardProps {
  proposal: Proposal;
}

export function ProposalCard({ proposal }: ProposalCardProps) {
  return (
    <div
      className="rounded-[16px] border bg-card p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
      style={{ borderLeftWidth: '2px', borderLeftColor: statusBorderColor[proposal.status] }}
    >
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-medium text-muted-foreground">{proposal.proposalId}</span>
        <StatusBadge status={proposal.status} className="px-2.5 py-0.5" />
      </div>
      <p className="mt-1.5 text-[11px] text-muted-foreground">{proposal.client}</p>
      <h4 className="mt-0.5 text-sm font-medium text-foreground">{proposal.title}</h4>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-base font-bold text-foreground">
          ${proposal.price.toLocaleString()}
        </span>
        <DueDateChip date={proposal.sentDate} />
      </div>
    </div>
  );
}
