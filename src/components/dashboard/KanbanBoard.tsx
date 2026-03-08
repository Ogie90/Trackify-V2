import { kanbanColumns, proposals, projects } from '@/data/dummy-data';
import { KanbanColumn } from './KanbanColumn';

export function KanbanBoard() {
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {kanbanColumns.map((col) => (
        <KanbanColumn
          key={col.id}
          title={col.title}
          color={col.color}
          statusId={col.id}
          proposals={proposals.filter((p) => p.status === col.id)}
          projects={projects.filter((p) => p.stage === col.id)}
        />
      ))}
    </div>
  );
}
