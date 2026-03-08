import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DashboardMockup } from '@/components/landing/DashboardMockup';
import { AuthFormError } from '@/components/auth/AuthFormError';
import { GoogleAuthButton } from '@/components/auth/GoogleAuthButton';
import { useAuth } from '@/contexts/AuthContext';
import { FileText, FolderKanban, Clock, Loader2 } from 'lucide-react';
import type { SignupInput } from '@/types/auth';

const benefits = [
  { icon: FileText, text: 'Manage proposals and approvals in one pipeline' },
  { icon: FolderKanban, text: 'Track projects from kickoff to delivery' },
  { icon: Clock, text: "Never lose track of what's waiting on a client" },
];

const Signup = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [form, setForm] = useState<SignupInput>({ name: '', email: '', password: '' });
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);
    setIsSubmitting(true);
    try {
      await signUp(form);
      navigate('/create-workspace');
    } catch (err: any) {
      setError(err?.message ?? 'Sign-up failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left — Form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">T</span>
            </div>
            <span className="text-base font-semibold text-foreground">Trackify</span>
          </Link>

          <h1 className="mt-8 text-2xl font-bold text-foreground">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Start managing client work in minutes.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <AuthFormError message={error} />
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                placeholder="Jane Smith"
                value={form.name}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@agency.com"
                value={form.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Account
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t" /></div>
            <div className="relative flex justify-center"><span className="bg-background px-3 text-xs text-muted-foreground">or</span></div>
          </div>

          <GoogleAuthButton mode="signup" />

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-foreground underline-offset-4 hover:underline">Log in</Link>
          </p>
        </div>
      </div>

      {/* Right — Product preview */}
      <div className="hidden flex-1 items-center justify-center bg-primary/[0.03] p-10 lg:flex">
        <div className="w-full max-w-md">
          <DashboardMockup compact />
          <ul className="mt-8 space-y-4">
            {benefits.map((b) => (
              <li key={b.text} className="flex items-start gap-3">
                <b.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">{b.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Signup;
