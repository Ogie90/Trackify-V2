import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useClients } from '@/hooks/use-data';
import type { CollaborationStatus } from '@/types';
import { Search, Plus, Building2, Mail, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const statusStyle: Record<CollaborationStatus, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/20' },
  paused: { label: 'Paused', className: 'bg-amber-500/15 text-amber-600 border-amber-500/20' },
  completed: { label: 'Completed', className: 'bg-muted text-muted-foreground border-border' },
};

const Clients = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CollaborationStatus | 'all'>('all');
  const { data: clients, isLoading, error, refetch } = useClients();

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;

  const allClients = clients ?? [];
  const filtered = allClients.filter((c) => {
    const matchSearch = c.company.toLowerCase().includes(search.toLowerCase()) || c.contactName.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || c.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Clients</h1>
            <p className="text-sm text-muted-foreground">{allClients.length} total clients</p>
          </div>
          <Button asChild>
            <Link to="/add-client"><Plus className="mr-2 h-4 w-4" />Add Client</Link>
          </Button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search clients…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-1.5">
            {(['all', 'active', 'paused', 'completed'] as const).map((s) => (
              <Button key={s} size="sm" variant={filter === s ? 'default' : 'outline'} onClick={() => setFilter(s)} className="text-xs capitalize">
                {s}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((client) => {
            const st = statusStyle[client.status];
            return (
              <Link key={client.id} to={`/clients/${client.id}`} className="group rounded-xl border border-border bg-card p-5 transition-colors hover:bg-accent">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{client.company}</p>
                      <p className="text-xs text-muted-foreground">{client.contactName}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={cn('text-[10px]', st.className)}>{st.label}</Badge>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail className="h-3 w-3" />{client.email}
                </div>
                <div className="mt-3 flex gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span><span className="font-medium text-foreground">{client.activeProposals}</span> proposals</span>
                  <span><span className="font-medium text-foreground">{client.activeProjects}</span> projects</span>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <EmptyState icon={Users} title="No clients yet" description="Add your first client to get started." actionLabel="Add Client" actionTo="/add-client" />
        )}
      </div>
    </AppShell>
  );
};

export default Clients;
