import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useClients, useCreateProposal } from '@/hooks/use-data';
import { Eye, Save, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CreateProposal = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: clients } = useClients();
  const createProposal = useCreateProposal();
  const [preview, setPreview] = useState(false);
  const [form, setForm] = useState({ client: '', title: '', description: '', price: '', deadline: '', terms: '' });

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSaveDraft = () => {
    createProposal.mutate(
      { client: form.client, title: form.title, description: form.description, price: Number(form.price) || 0, deadline: form.deadline, terms: form.terms },
      { onSuccess: () => { toast({ title: 'Proposal saved as draft' }); navigate('/proposals'); } }
    );
  };

  const handleSend = () => {
    createProposal.mutate(
      { client: form.client, title: form.title, description: form.description, price: Number(form.price) || 0, deadline: form.deadline, terms: form.terms },
      { onSuccess: () => { toast({ title: 'Proposal sent successfully', description: 'Your client will receive it shortly.' }); navigate('/proposals'); } }
    );
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Create Proposal</h1>
          <p className="mt-1 text-sm text-muted-foreground">Draft a new proposal for your client.</p>
        </div>

        {!preview ? (
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <Label>Client</Label>
              <Select value={form.client} onValueChange={(v) => update('client', v)}>
                <SelectTrigger><SelectValue placeholder="Select a client" /></SelectTrigger>
                <SelectContent>
                  {(clients ?? []).map((c) => (
                    <SelectItem key={c.id} value={c.company}>{c.company}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-title">Proposal title</Label>
              <Input id="p-title" placeholder="e.g. Website Redesign" value={form.title} onChange={(e) => update('title', e.target.value)} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-desc">Service description</Label>
              <Textarea id="p-desc" placeholder="Describe the scope of work…" rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="p-price">Price ($)</Label>
                <Input id="p-price" type="number" placeholder="12500" value={form.price} onChange={(e) => update('price', e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-deadline">Deadline</Label>
                <Input id="p-deadline" type="date" value={form.deadline} onChange={(e) => update('deadline', e.target.value)} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-terms">Terms & conditions <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <Textarea id="p-terms" placeholder="Payment schedule, deliverables…" rows={3} value={form.terms} onChange={(e) => update('terms', e.target.value)} />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="button" variant="outline" className="gap-1.5" onClick={() => setPreview(true)}><Eye className="h-4 w-4" />Preview</Button>
              <Button type="button" variant="secondary" className="gap-1.5" onClick={handleSaveDraft} disabled={createProposal.isPending}><Save className="h-4 w-4" />Save Draft</Button>
              <Button type="button" className="gap-1.5" onClick={handleSend} disabled={createProposal.isPending}><Send className="h-4 w-4" />Send Proposal</Button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="text-xs text-muted-foreground">Proposal for</p>
              <p className="text-lg font-semibold text-foreground">{form.client || '—'}</p>
              <Separator className="my-4" />
              <h2 className="text-xl font-bold text-foreground">{form.title || 'Untitled Proposal'}</h2>
              <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">{form.description || 'No description provided.'}</p>
              <Separator className="my-4" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-muted-foreground">Price</p><p className="font-semibold text-foreground">{form.price ? `$${Number(form.price).toLocaleString()}` : '—'}</p></div>
                <div><p className="text-muted-foreground">Deadline</p><p className="font-semibold text-foreground">{form.deadline || '—'}</p></div>
              </div>
              {form.terms && (
                <>
                  <Separator className="my-4" />
                  <div><p className="text-xs font-medium text-muted-foreground">Terms & Conditions</p><p className="mt-1 whitespace-pre-wrap text-sm text-foreground">{form.terms}</p></div>
                </>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setPreview(false)}>Back to Edit</Button>
              <Button className="gap-1.5" onClick={handleSend} disabled={createProposal.isPending}><Send className="h-4 w-4" />Send Proposal</Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default CreateProposal;
