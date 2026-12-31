"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";

import type { BoardCard } from "@/lib/data/applications";
import { formatDate } from "@/lib/format";

// Kartın görünümü. Hem panoda hem de sürüklenirken imlecin altında (DragOverlay) kullanılır.
export function KanbanCardView({ card, dragging = false }: { card: BoardCard; dragging?: boolean }) {
  return (
    <div
      className={`rounded-lg border bg-white p-3 shadow-sm dark:bg-zinc-900 ${
        dragging
          ? "border-zinc-400 shadow-lg ring-2 ring-zinc-400/40 dark:border-zinc-500"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <p className="truncate font-medium">{card.company}</p>
      <p className="mt-0.5 truncate text-sm text-zinc-600 dark:text-zinc-400">{card.jobTitle}</p>
      {card.appliedAt && (
        <p className="mt-2 text-xs text-zinc-500">{formatDate(card.appliedAt)}</p>
      )}
    </div>
  );
}

// Panodaki sürüklenebilir kart.
// - Fareyle/dokunarak kartın herhangi bir yerinden sürüklenir; kısa tıklama düzenleme sayfasını açar.
// - Klavyeyle: sağ üstteki tutamaca (⠿) Tab ile gelip Boşluk tuşuna basılır, ok tuşlarıyla taşınır.
export function SortableKanbanCard({ card }: { card: BoardCard }) {
  const {
    setNodeRef,
    setActivatorNodeRef,
    listeners,
    attributes,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id, data: { status: card.status } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      // Fare ve dokunmatik sürüklemesi kartın tamamında çalışsın
      onMouseDown={(event) => listeners?.onMouseDown?.(event)}
      onTouchStart={(event) => listeners?.onTouchStart?.(event)}
      className={`group relative touch-manipulation ${isDragging ? "opacity-40" : ""}`}
    >
      <Link
        href={`/applications/${card.id}/edit`}
        className="block rounded-lg hover:[&>div]:border-zinc-400 dark:hover:[&>div]:border-zinc-600"
        draggable={false}
      >
        <KanbanCardView card={card} />
      </Link>
      <button
        ref={setActivatorNodeRef}
        type="button"
        {...attributes}
        onKeyDown={(event) => listeners?.onKeyDown?.(event)}
        aria-label={`${card.company} kartını taşı`}
        className="absolute top-2 right-2 cursor-grab rounded px-1 text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-zinc-700 focus-visible:opacity-100 dark:hover:text-zinc-200"
      >
        ⠿
      </button>
    </li>
  );
}
