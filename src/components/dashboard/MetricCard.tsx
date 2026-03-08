import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  subtitle?: string;
  value?: string | number;
  children: React.ReactNode;
  className?: string;
}

export function MetricCard({ title, subtitle, value, children, className }: MetricCardProps) {
  return (
    <div className={cn(
      'rounded-[16px] border bg-card p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)]',
      className
    )}>
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-medium text-foreground">{title}</h3>
          {subtitle && <p className="text-[11px] text-muted-foreground">{subtitle}</p>}
        </div>
        {value !== undefined && (
          <span className="text-2xl font-bold text-foreground">{value}</span>
        )}
      </div>
      {children}
    </div>
  );
}
