import { cn } from '@/lib/utils';

const columns = [
  { label: 'Draft', color: 'hsl(var(--status-draft))', cards: 2 },
  { label: 'Approval', color: 'hsl(var(--status-approval))', cards: 1 },
  { label: 'In Progress', color: 'hsl(var(--status-progress))', cards: 2 },
  { label: 'Waiting', color: 'hsl(var(--status-waiting))', cards: 1 },
  { label: 'Done', color: 'hsl(var(--status-completed))', cards: 2 },
];

const sidebarItems = [true, false, false, false, false, false];

interface DashboardMockupProps {
  className?: string;
  compact?: boolean;
}

export function DashboardMockup({ className, compact = false }: DashboardMockupProps) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border bg-card shadow-2xl', className)}>
      <div className="flex">
        {/* Sidebar hint */}
        <div className={cn('hidden border-r bg-card md:flex md:flex-col', compact ? 'w-10 p-2' : 'w-14 p-3')}>
          <div className={cn('mb-4 rounded-md bg-primary', compact ? 'h-5 w-5' : 'h-6 w-6')} />
          <div className="mt-2 flex flex-col gap-3">
            {sidebarItems.map((active, i) => (
              <div
                key={i}
                className={cn(
                  'rounded',
                  compact ? 'h-3 w-3' : 'h-3.5 w-3.5',
                  active ? 'bg-primary' : 'bg-muted'
                )}
              />
            ))}
          </div>
        </div>

        {/* Main area */}
        <div className="flex-1">
          {/* Top bar */}
          <div className={cn('flex items-center justify-between border-b', compact ? 'px-3 py-2' : 'px-4 py-3')}>
            <div className={cn('rounded bg-muted', compact ? 'h-3 w-24' : 'h-4 w-32')} />
            <div className="flex items-center gap-2">
              <div className={cn('rounded bg-muted', compact ? 'h-3 w-12' : 'h-4 w-16')} />
              <div className={cn('rounded bg-primary', compact ? 'h-4 w-14' : 'h-5 w-18')} />
            </div>
          </div>

          {/* Kanban columns */}
          <div className={cn('grid grid-cols-5 gap-2 bg-background', compact ? 'p-2' : 'p-3')}>
            {columns.map((col) => (
              <div key={col.label} className="flex flex-col">
                <div className="mb-1.5 h-0.5 rounded-full" style={{ backgroundColor: col.color }} />
                <div className="flex items-center gap-1 mb-2">
                  <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: col.color }} />
                  <span className={cn('font-medium text-muted-foreground', compact ? 'text-[6px]' : 'text-[8px]')}>{col.label}</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {Array.from({ length: col.cards }).map((_, i) => (
                    <div
                      key={i}
                      className={cn('rounded-md border bg-card', compact ? 'p-1.5' : 'p-2')}
                      style={{ borderLeftWidth: '2px', borderLeftColor: col.color }}
                    >
                      <div className={cn('rounded bg-muted', compact ? 'h-1.5 w-full' : 'h-2 w-full')} />
                      <div className={cn('mt-1 rounded bg-muted', compact ? 'h-1 w-3/4' : 'h-1.5 w-3/4')} />
                      <div className={cn('mt-1.5 flex items-center justify-between')}>
                        <div className={cn('rounded bg-muted', compact ? 'h-1 w-1/3' : 'h-1.5 w-1/3')} />
                        <div className={cn('rounded-full bg-muted', compact ? 'h-2 w-2' : 'h-3 w-3')} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
