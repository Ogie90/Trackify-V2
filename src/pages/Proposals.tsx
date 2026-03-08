import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useProposals } from '@/hooks/use-data';
import type { Status } from '@/types';
import { Search, Plus, FileText } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const statusFilters: { value: Status | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'approval', label: 'Awaiting Approval' },
  { value: 'approved', label: 'Approved' },
];

const Proposals = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const navigate = useNavigate();
  const { data: proposals, isLoading, error, refetch } = useProposals();

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;

  const all = proposals ?? [];
  const filtered = all.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Proposals</h1>
            <p className="text-sm text-muted-foreground">{all.length} total proposals</p>
          </div>
          <Button asChild>
            <Link to="/proposals/new"><Plus className="mr-2 h-4 w-4" />New Proposal</Link>
          </Button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search proposals…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-1.5">
            {statusFilters.map((s) => (
              <Button key={s.value} size="sm" variant={filter === s.value ? 'default' : 'outline'} onClick={() => setFilter(s.value)} className="text-xs">
                {s.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Proposal</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Client</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground md:table-cell">Price</th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium text-muted-foreground sm:table-cell">Sent</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/50 cursor-pointer" onClick={() => navigate(`/proposals/${p.id}`)}>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.proposalId}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{p.client}</td>
                  <td className="hidden px-4 py-3 text-sm font-medium text-foreground md:table-cell">${p.price.toLocaleString()}</td>
                  <td className="hidden px-4 py-3 text-sm text-muted-foreground sm:table-cell">{p.sentDate}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <EmptyState icon={FileText} title="No proposals yet" description="Create your first proposal to start tracking." actionLabel="New Proposal" actionTo="/proposals/new" />
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default Proposals;
