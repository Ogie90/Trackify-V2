import { Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';

interface DueDateChipProps {
  date: string;
  className?: string;
}

export function DueDateChip({ date, className }: DueDateChipProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs text-muted-foreground', className)}>
      <Calendar className="h-3 w-3" />
      {format(parseISO(date), 'MMM d')}
    </span>
  );
}
