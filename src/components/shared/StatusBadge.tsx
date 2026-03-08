import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Status } from '@/data/dummy-data';

const statusConfig: Record<Status, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'bg-status-draft/15 text-status-draft border-status-draft/20' },
  approval: { label: 'Awaiting Approval', className: 'bg-status-approval/15 text-status-approval border-status-approval/20' },
  approved: { label: 'Approved', className: 'bg-status-approved/15 text-status-approved border-status-approved/20' },
  progress: { label: 'In Progress', className: 'bg-status-progress/15 text-status-progress border-status-progress/20' },
  waiting: { label: 'Waiting on Client', className: 'bg-status-waiting/15 text-status-waiting border-status-waiting/20' },
  completed: { label: 'Completed', className: 'bg-status-completed/15 text-status-completed border-status-completed/20' },
};

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={cn('text-[11px] font-medium', config.className, className)}>
      {config.label}
    </Badge>
  );
}
