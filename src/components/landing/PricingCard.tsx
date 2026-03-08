import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export function PricingCard({ name, price, period, description, features, highlighted, cta }: PricingCardProps) {
  return (
    <div className={cn(
      'relative flex flex-col rounded-2xl border p-8',
      highlighted
        ? 'border-primary bg-card shadow-lg'
        : 'bg-card shadow-sm'
    )}>
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
          Recommended
        </span>
      )}
      <h3 className="text-lg font-semibold text-foreground">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-5">
        <span className="text-4xl font-bold text-foreground">{price}</span>
        {period && <span className="text-sm text-muted-foreground">/{period}</span>}
      </div>
      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {f}
          </li>
        ))}
      </ul>
      <Button className="mt-8 w-full" variant={highlighted ? 'default' : 'outline'} asChild>
        <Link to="/signup">{cta}</Link>
      </Button>
    </div>
  );
}
