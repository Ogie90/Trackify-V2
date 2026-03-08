import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCreateClient } from '@/hooks/use-data';
import { useToast } from '@/hooks/use-toast';

const AddClient = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const createClient = useCreateClient();
  const [form, setForm] = useState({ company: '', contactName: '', email: '', notes: '' });

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createClient.mutate(
      { company: form.company, contactName: form.contactName, email: form.email, notes: form.notes || undefined },
      {
        onSuccess: () => {
          toast({ title: 'Client added successfully', description: 'You can now create proposals for this client.' });
          navigate('/dashboard');
        },
      }
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-base font-semibold text-foreground">Trackify</span>
        </Link>

        <span className="mt-6 inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          Onboarding — Add a client
        </span>

        <h1 className="mt-4 text-2xl font-bold text-foreground">Add your first client</h1>
        <p className="mt-1 text-sm text-muted-foreground">Enter the details for the first company you'll be working with.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <Label htmlFor="client-company">Client company name</Label>
            <Input id="client-company" placeholder="Globex Corp" required value={form.company} onChange={(e) => update('company', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contact-name">Contact person</Label>
            <Input id="contact-name" placeholder="John Doe" required value={form.contactName} onChange={(e) => update('contactName', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contact-email">Email</Label>
            <Input id="contact-email" type="email" placeholder="john@globex.com" required value={form.email} onChange={(e) => update('email', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="notes">Notes <span className="font-normal text-muted-foreground">(optional)</span></Label>
            <Textarea id="notes" placeholder="Any details about this client…" rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" className="flex-1" disabled={createClient.isPending}>Save & continue</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/dashboard')}>Skip</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddClient;
