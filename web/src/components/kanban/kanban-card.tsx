import Link from "next/link";

import type { BoardCard } from "@/lib/data/applications";
import { formatDate } from "@/lib/format";

// Panodaki tek bir başvuru kartı. Tıklanınca düzenleme sayfası açılır.
export function KanbanCard({ card }: { card: BoardCard }) {
  return (
    <Link
      href={`/applications/${card.id}/edit`}
      className="block rounded-lg border border-zinc-200 bg-white p-3 shadow-sm transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
    >
      <p className="truncate font-medium">{card.company}</p>
      <p className="mt-0.5 truncate text-sm text-zinc-600 dark:text-zinc-400">{card.jobTitle}</p>
      {card.appliedAt && (
        <p className="mt-2 text-xs text-zinc-500">{formatDate(card.appliedAt)}</p>
      )}
    </Link>
  );
}
