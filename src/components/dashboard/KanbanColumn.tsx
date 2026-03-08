import { ScrollArea } from '@/components/ui/scroll-area';
import type { Proposal, Project } from '@/data/dummy-data';
import { ProposalCard } from './ProposalCard';
import { ProjectCard } from './ProjectCard';

interface KanbanColumnProps {
  title: string;
  color: string;
  statusId: string;
  proposals: Proposal[];
  projects: Project[];
}

export function KanbanColumn({ title, color, statusId, proposals, projects }: KanbanColumnProps) {
  const count = proposals.length + projects.length;

  return (
    <div className="flex flex-col">
      <div className="mb-3 rounded-t-md border-t-2" style={{ borderTopColor: color }} />
      <div className="mb-3 flex items-center gap-2.5">
        <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-[10px] font-semibold text-muted-foreground">
          {count}
        </span>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-3.5 pb-4">
          {proposals.map((p) => (
            <ProposalCard key={p.id} proposal={p} />
          ))}
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
