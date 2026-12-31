import { StatusBadge } from "@/components/applications/status-badge";
import { KanbanCard } from "@/components/kanban/kanban-card";
import { APPLICATION_STATUS_LABELS, type ApplicationStatus } from "@/lib/application-status";
import type { BoardCard } from "@/lib/data/applications";

type KanbanColumnProps = {
  status: ApplicationStatus;
  cards: BoardCard[];
};

// Bir durum sütunu: başlıkta durum etiketi ve kart sayısı, altında kartlar.
export function KanbanColumn({ status, cards }: KanbanColumnProps) {
  return (
    <section
      aria-label={`${APPLICATION_STATUS_LABELS[status]} sütunu`}
      className="flex min-h-64 flex-col rounded-xl bg-zinc-100/70 p-3 dark:bg-zinc-900/50"
    >
      <header className="mb-3 flex items-center justify-between px-1">
        <StatusBadge status={status} />
        <span className="text-xs font-medium text-zinc-500">{cards.length}</span>
      </header>
      {cards.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-300 px-3 py-6 text-center text-xs text-zinc-500 dark:border-zinc-700">
          Burada henüz başvuru yok
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {cards.map((card) => (
            <li key={card.id}>
              <KanbanCard card={card} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
