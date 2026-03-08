import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { AvatarStack } from '@/components/shared/AvatarStack';
import { DueDateChip } from '@/components/shared/DueDateChip';
import { useProjects, useProposals } from '@/hooks/use-data';
import type { Status } from '@/types';
import { Search, Plus, FileText, Calendar, FolderKanban } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';

const statusFilters: { value: Status | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'progress', label: 'In Progress' },
  { value: 'waiting', label: 'Waiting' },
  { value: 'completed', label: 'Completed' },
];

const Projects = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const { data: projects, isLoading, error, refetch } = useProjects();
  const { data: proposals } = useProposals();

  if (isLoading) return <AppShell><PageSkeleton /></AppShell>;
  if (error) return <AppShell><ErrorState onRetry={() => refetch()} /></AppShell>;

  const all = projects ?? [];
  const allProposals = proposals ?? [];

  const filtered = all.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.stage === filter;
    return matchSearch && matchFilter;
  });

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Projects</h1>
            <p className="text-sm text-muted-foreground">{all.length} total projects</p>
          </div>
          <Button><Plus className="mr-2 h-4 w-4" />New Project</Button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search projects…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-1.5">
            {statusFilters.map((s) => (
              <Button key={s.value} size="sm" variant={filter === s.value ? 'default' : 'outline'} onClick={() => setFilter(s.value)} className="text-xs">
                {s.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const linkedProposal = allProposals.find((pr) => pr.id === project.proposalId);
            return (
              <Link key={project.id} to={`/projects/${project.id}`}>
                <Card className="p-5 transition-colors hover:bg-accent/50 cursor-pointer space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{project.title}</h3>
                      <p className="text-xs text-muted-foreground">{project.client}</p>
                    </div>
                    <StatusBadge status={project.stage} />
                  </div>
                  {linkedProposal && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <FileText className="h-3 w-3" />
                      <span>{linkedProposal.proposalId} — {linkedProposal.title}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{project.startDate}</span>
                    <span>→</span>
                    <DueDateChip date={project.dueDate} />
                  </div>
                  <div className="flex items-center justify-between">
                    <AvatarStack members={project.team} />
                    <span className="text-[11px] text-muted-foreground">{project.fileCount} files</span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <EmptyState icon={FolderKanban} title="No projects yet" description="Projects appear here once a proposal is approved." actionLabel="View Proposals" actionTo="/proposals" />
        )}
      </div>
    </AppShell>
  );
};

export default Projects;
