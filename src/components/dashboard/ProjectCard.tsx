import { Files, Clock } from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { AvatarStack } from '@/components/shared/AvatarStack';
import { DueDateChip } from '@/components/shared/DueDateChip';
import type { Project } from '@/data/dummy-data';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isWaiting = project.stage === 'waiting';

  return (
    <div
      className="rounded-[16px] border bg-card p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
      style={isWaiting ? { borderLeftWidth: '2px', borderLeftColor: 'hsl(var(--status-waiting))' } : undefined}
    >
      <div className="flex items-start justify-between">
        <h4 className="text-sm font-medium text-foreground">{project.title}</h4>
        <StatusBadge status={project.stage} />
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">{project.client}</p>

      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <DueDateChip date={project.dueDate} />
        <span className="inline-flex items-center gap-1">
          <Files className="h-3 w-3" />
          {project.fileCount}
        </span>
      </div>

      {isWaiting && project.waitingReason && (
        <div className="mt-2.5 flex items-center gap-1.5 rounded-md bg-status-waiting/10 px-2 py-1">
          <Clock className="h-3 w-3 text-status-waiting" />
          <span className="text-[11px] font-medium text-status-waiting">{project.waitingReason}</span>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between">
        <AvatarStack members={project.team} max={3} />
        <span className="text-[11px] text-muted-foreground">{project.lastUpdate}</span>
      </div>
    </div>
  );
}
