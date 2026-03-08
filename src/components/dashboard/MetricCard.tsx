import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export function MetricCard({ title, subtitle, children, className }: MetricCardProps) {
  return (
    <div className={cn(
      'rounded-[16px] border bg-card p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)]',
      className
    )}>
      <div className="mb-3">
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
