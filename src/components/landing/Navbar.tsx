import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <button onClick={() => scrollTo('features')} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </button>
          <button onClick={() => scrollTo('pricing')} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Pricing
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/login">Log in</Link>
          </Button>
          <Button size="sm" asChild>
            <Link to="/signup">Start Free</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
