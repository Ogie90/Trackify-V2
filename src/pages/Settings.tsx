import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { teamMembers } from '@/data/dummy-data';
import { useToast } from '@/hooks/use-toast';
import { Building2, Upload, Users, CreditCard, Trash2, ChevronRight } from 'lucide-react';

const Settings = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    companyName: 'Trackify Studio',
    businessType: 'agency',
    teamSize: '2-10',
    email: 'hello@trackify.io',
    website: 'https://trackify.io',
  });

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your workspace settings and preferences.</p>
        </div>

        {/* Workspace Info */}
        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">Workspace Info</h2>
          </div>

          {/* Logo */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">T</AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Upload className="h-3.5 w-3.5" />Change logo
              </Button>
              <p className="mt-1 text-xs text-muted-foreground">JPG, PNG or SVG. Max 2MB.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="s-company">Company name</Label>
              <Input id="s-company" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Business type</Label>
              <Select value={form.businessType} onValueChange={(v) => update('businessType', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="agency">Agency</SelectItem>
                  <SelectItem value="freelancer">Freelancer</SelectItem>
                  <SelectItem value="studio">Studio</SelectItem>
                  <SelectItem value="consultancy">Consultancy</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Team size</Label>
              <Select value={form.teamSize} onValueChange={(v) => update('teamSize', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Just me</SelectItem>
                  <SelectItem value="2-10">2–10</SelectItem>
                  <SelectItem value="11-50">11–50</SelectItem>
                  <SelectItem value="50+">50+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-email">Email</Label>
              <Input id="s-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="s-website">Website</Label>
              <Input id="s-website" value={form.website} onChange={(e) => update('website', e.target.value)} />
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={() => toast({ title: 'Settings saved', description: 'Your workspace info has been updated.' })}>
              Save Changes
            </Button>
          </div>
        </Card>

        {/* Plan Overview */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">Plan</h2>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Free Plan</p>
              <p className="text-xs text-muted-foreground">5 proposals · 2 projects · 500 MB storage</p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/billing">Manage billing <ChevronRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
        </Card>

        {/* Team Preview */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold text-foreground">Team</h2>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/settings/team">Manage team <ChevronRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
          <div className="space-y-2">
            {teamMembers.slice(0, 3).map((m) => (
              <div key={m.id} className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className={`${m.color} text-white text-xs`}>{m.initials}</AvatarFallback>
                </Avatar>
                <span className="text-sm text-foreground">{m.name}</span>
              </div>
            ))}
            {teamMembers.length > 3 && (
              <p className="text-xs text-muted-foreground pl-11">+{teamMembers.length - 3} more</p>
            )}
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/30 p-6 space-y-4">
          <h2 className="text-sm font-semibold text-destructive">Danger Zone</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Delete workspace</p>
              <p className="text-xs text-muted-foreground">Permanently delete this workspace and all its data.</p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="gap-1.5">
                  <Trash2 className="h-3.5 w-3.5" />Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete workspace?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. All clients, proposals, projects, and files will be permanently deleted.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() => toast({ title: 'Workspace deleted', description: 'This is a demo — nothing was deleted.', variant: 'destructive' })}
                  >
                    Delete workspace
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Card>
      </div>
    </AppShell>
  );
};

export default Settings;
