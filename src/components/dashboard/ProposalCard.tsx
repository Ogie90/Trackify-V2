import { StatusBadge } from '@/components/shared/StatusBadge';
import { DueDateChip } from '@/components/shared/DueDateChip';
import type { Proposal } from '@/data/dummy-data';

interface ProposalCardProps {
  proposal: Proposal;
}

export function ProposalCard({ proposal }: ProposalCardProps) {
  return (
    <div className="rounded-[16px] border bg-card p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-medium text-muted-foreground">{proposal.proposalId}</span>
        <StatusBadge status={proposal.status} />
      </div>
      <h4 className="mt-2 text-sm font-medium text-foreground">{proposal.title}</h4>
      <p className="mt-0.5 text-xs text-muted-foreground">{proposal.client}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">
          ${proposal.price.toLocaleString()}
        </span>
        <DueDateChip date={proposal.sentDate} />
      </div>
    </div>
  );
}
