import { Link } from 'react-router-dom';
import { ArrowRight, FileText, CheckCircle, FolderKanban, Files, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { DashboardMockup } from '@/components/landing/DashboardMockup';
import { FeatureCard } from '@/components/landing/FeatureCard';
import { PricingCard } from '@/components/landing/PricingCard';

const features = [
  { icon: FileText, title: 'Proposal Pipeline', description: 'Create, send, and track proposals from draft to signed — all in one pipeline.' },
  { icon: CheckCircle, title: 'Client Approvals', description: 'Get client sign-off faster with built-in approval workflows and notifications.' },
  { icon: FolderKanban, title: 'Project Tracking', description: 'Move approved proposals into active projects and track progress visually.' },
  { icon: Files, title: 'File Collaboration', description: 'Share deliverables, collect feedback, and keep every file organized by project.' },
  { icon: Clock, title: 'Waiting on Client', description: 'Flag blockers instantly. Always know which projects are stalled and why.' },
];

const steps = [
  { num: '01', title: 'Create Proposal', desc: 'Draft and price your proposal with templates or from scratch.' },
  { num: '02', title: 'Get Approval', desc: 'Send it to your client for review and get notified when they approve.' },
  { num: '03', title: 'Track Project', desc: 'Convert approved proposals into projects and manage deliverables.' },
  { num: '04', title: 'Deliver & Close', desc: 'Complete the work, share final files, and close the project.' },
];

const Landing = () => {
  const scrollToWorkflow = () => {
    document.getElementById('workflow')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            to="/signup"
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Now in beta — try it free <ArrowRight className="h-3 w-3" />
          </Link>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Run client work from proposal to delivery in one place
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Trackify helps agencies, studios, and freelancers manage proposals, approvals, projects, and files — without the chaos of scattered tools.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link to="/signup">Start Free</Link>
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToWorkflow}>
              See how it works
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <DashboardMockup />
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y bg-card/50 py-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-medium text-muted-foreground">Built for agencies, studios, and service teams</p>
          <div className="mt-5 flex items-center justify-center gap-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-6 w-20 rounded bg-muted/60" />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Everything you need to run client work</h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
              From first proposal to final delivery — one tool for your entire client workflow.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="bg-card px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">How it works</h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-muted-foreground">
              Four simple steps from proposal to project completion.
            </p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="relative">
                <span className="text-3xl font-bold text-muted/60">{s.num}</span>
                <h3 className="mt-2 text-base font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Simple, transparent pricing</h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-muted-foreground">
              Start free, upgrade when you need more.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <PricingCard
              name="Free"
              price="$0"
              period="month"
              description="For freelancers getting started"
              features={[
                'Up to 5 active proposals',
                '2 active projects',
                '500 MB file storage',
                'Basic kanban board',
                'Email notifications',
              ]}
              cta="Get Started"
            />
            <PricingCard
              name="Pro"
              price="$19"
              period="month"
              description="For agencies and growing teams"
              features={[
                'Unlimited proposals',
                'Unlimited projects',
                '10 GB file storage',
                'Waiting on Client tracking',
                'Team collaboration',
                'Priority support',
              ]}
              highlighted
              cta="Start Free Trial"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to streamline your client work?
          </h2>
          <p className="mt-3 text-base text-primary-foreground/70">
            Join teams who manage proposals, projects, and files in one place.
          </p>
          <Button size="lg" variant="secondary" className="mt-8" asChild>
            <Link to="/signup">Start Free</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
