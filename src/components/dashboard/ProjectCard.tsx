import { Files } from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { AvatarStack } from '@/components/shared/AvatarStack';
import { DueDateChip } from '@/components/shared/DueDateChip';
import type { Project } from '@/data/dummy-data';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="rounded-[16px] border bg-card p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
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

      <div className="mt-3 flex items-center justify-between">
        <AvatarStack members={project.team} max={3} />
        <span className="text-[11px] text-muted-foreground">{project.lastUpdate}</span>
      </div>
    </div>
  );
}
