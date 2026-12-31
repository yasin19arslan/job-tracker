"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

import { StatusBadge } from "@/components/applications/status-badge";
import { SortableKanbanCard } from "@/components/kanban/kanban-card";
import { APPLICATION_STATUS_LABELS, type ApplicationStatus } from "@/lib/application-status";
import type { BoardCard } from "@/lib/data/applications";

type KanbanColumnProps = {
  status: ApplicationStatus;
  cards: BoardCard[];
};

// Bir durum sütunu. Sütunun kendisi de bırakma alanıdır; böylece boş sütuna da kart bırakılabilir.
export function KanbanColumn({ status, cards }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status, data: { status } });

  return (
    <section
      ref={setNodeRef}
      aria-label={`${APPLICATION_STATUS_LABELS[status]} sütunu`}
      className={`flex min-h-64 flex-col rounded-xl p-3 transition-colors ${
        isOver ? "bg-zinc-200/80 dark:bg-zinc-800/70" : "bg-zinc-100/70 dark:bg-zinc-900/50"
      }`}
    >
      <header className="mb-3 flex items-center justify-between px-1">
        <StatusBadge status={status} />
        <span className="text-xs font-medium text-zinc-500">{cards.length}</span>
      </header>
      <SortableContext items={cards.map((card) => card.id)} strategy={verticalListSortingStrategy}>
        <ul className="flex flex-1 flex-col gap-2">
          {cards.map((card) => (
            <SortableKanbanCard key={card.id} card={card} />
          ))}
          {cards.length === 0 && (
            <li className="rounded-lg border border-dashed border-zinc-300 px-3 py-6 text-center text-xs text-zinc-500 dark:border-zinc-700">
              Kartı buraya sürükleyebilirsin
            </li>
          )}
        </ul>
      </SortableContext>
    </section>
  );
}
