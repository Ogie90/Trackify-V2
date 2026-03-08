import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Check, X, Zap, Crown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const usageLimits = [
  { label: 'Active Proposals', used: 3, limit: 5, unit: '' },
  { label: 'Active Projects', used: 2, limit: 2, unit: '' },
  { label: 'Storage', used: 120, limit: 500, unit: 'MB' },
];

const comparisonFeatures = [
  { feature: 'Active Proposals', free: '5', pro: 'Unlimited' },
  { feature: 'Active Projects', free: '2', pro: 'Unlimited' },
  { feature: 'Storage', free: '500 MB', pro: '10 GB' },
  { feature: 'Kanban Board', free: true, pro: true },
  { feature: 'Waiting on Client Tracking', free: false, pro: true },
  { feature: 'Team Collaboration', free: false, pro: true },
  { feature: 'Email Notifications', free: true, pro: true },
  { feature: 'Priority Support', free: false, pro: true },
];

const proBenefits = [
  'Unlimited proposals and projects',
  '10 GB storage for all your files',
  'Waiting on Client tracking to stay on top of blockers',
  'Invite team members and collaborate',
  'Priority email support',
];

const Billing = () => {
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const { toast } = useToast();

  const handleUpgrade = () => {
    toast({ title: 'Upgrade requested', description: 'Payment integration coming soon. You will be notified when it is ready!' });
    setUpgradeOpen(false);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Plan & Billing</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your subscription and usage</p>
        </div>

        {/* Current Plan */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                <Zap className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground">Free Plan</h2>
                <p className="text-xs text-muted-foreground">Your current plan</p>
              </div>
            </div>
            <Button onClick={() => setUpgradeOpen(true)}>
              <Crown className="h-3.5 w-3.5 mr-1.5" />
              Upgrade to Pro
            </Button>
          </div>

          <div className="space-y-5">
            {usageLimits.map((item) => {
              const percentage = Math.round((item.used / item.limit) * 100);
              const atLimit = item.used >= item.limit;

              return (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    <span className={cn('text-sm', atLimit ? 'text-destructive font-medium' : 'text-muted-foreground')}>
                      {item.used}{item.unit} / {item.limit}{item.unit}
                      {atLimit && ' — Limit reached'}
                    </span>
                  </div>
                  <Progress
                    value={percentage}
                    className={cn('h-2', atLimit && '[&>div]:bg-destructive')}
                  />
                </div>
              );
            })}
          </div>
        </Card>

        {/* Pro Benefits */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Crown className="h-4 w-4 text-foreground" />
            <h2 className="text-base font-semibold text-foreground">Why upgrade to Pro?</h2>
          </div>
          <div className="space-y-3">
            {proBenefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-status-completed" />
                {benefit}
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-5" onClick={() => setUpgradeOpen(true)}>
            Compare plans
          </Button>
        </Card>
      </div>

      {/* Upgrade Dialog */}
      <Dialog open={upgradeOpen} onOpenChange={setUpgradeOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Upgrade to Pro</DialogTitle>
            <DialogDescription>Unlock the full power of Trackify for $19/month.</DialogDescription>
          </DialogHeader>

          <div className="mt-2 rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="py-2.5 px-4 text-left font-medium text-muted-foreground">Feature</th>
                  <th className="py-2.5 px-4 text-center font-medium text-muted-foreground">Free</th>
                  <th className="py-2.5 px-4 text-center font-medium text-foreground">Pro</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row) => (
                  <tr key={row.feature} className="border-b border-border last:border-0">
                    <td className="py-2.5 px-4 text-foreground">{row.feature}</td>
                    <td className="py-2.5 px-4 text-center">
                      {typeof row.free === 'boolean' ? (
                        row.free ? <Check className="h-4 w-4 text-muted-foreground mx-auto" /> : <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">{row.free}</span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? <Check className="h-4 w-4 text-status-completed mx-auto" /> : <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                      ) : (
                        <span className="font-medium text-foreground">{row.pro}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setUpgradeOpen(false)}>
              Stay on Free
            </Button>
            <Button onClick={handleUpgrade}>
              <Crown className="h-3.5 w-3.5 mr-1.5" />
              Upgrade Now — $19/mo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
};

export default Billing;
