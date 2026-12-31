import { KanbanColumn } from "@/components/kanban/kanban-column";
import { APPLICATION_STATUSES } from "@/lib/application-status";
import type { BoardCard } from "@/lib/data/applications";
import type { KanbanColumns } from "@/lib/kanban";

// Beş durum sütunundan oluşan pano. Dar ekranlarda yana kaydırılır.
export function KanbanBoard({ columns }: { columns: KanbanColumns<BoardCard> }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2">
      <div className="grid min-w-max grid-flow-col auto-cols-[minmax(12rem,1fr)] gap-3 lg:min-w-0">
        {APPLICATION_STATUSES.map((status) => (
          <KanbanColumn key={status} status={status} cards={columns[status]} />
        ))}
      </div>
    </div>
  );
}
