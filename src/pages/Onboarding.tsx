import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { UserPlus, FileText, Send, FolderKanban, Check } from 'lucide-react';

const steps = [
  { icon: UserPlus, label: 'Add your first client', description: 'Set up the company and contact you\'ll be working with.', href: '/add-client' },
  { icon: FileText, label: 'Create a proposal', description: 'Draft your first proposal to send for approval.', href: '/dashboard' },
  { icon: Send, label: 'Send it to your client', description: 'Share the proposal link and track its status.', href: '/dashboard' },
  { icon: FolderKanban, label: 'Track the project', description: 'Move work through your pipeline once it\'s approved.', href: '/dashboard' },
];

const Onboarding = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </Link>

        <h1 className="mt-8 text-2xl font-bold text-foreground">Welcome to Trackify 🎉</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Let's get you set up. Follow these quick steps to start managing client work like a pro.
        </p>

        {/* Checklist */}
        <div className="mt-8 space-y-3">
          {steps.map((step, i) => (
            <Link
              key={step.label}
              to={step.href}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-accent"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <step.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{step.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>
              </div>
              <span className="mt-1 shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                {i + 1}/{steps.length}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <Button asChild className="flex-1">
            <Link to="/add-client">Get started</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/dashboard">Skip for now</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
