"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

import { KanbanCardView } from "@/components/kanban/kanban-card";
import { KanbanColumn } from "@/components/kanban/kanban-column";
import { moveApplicationAction } from "@/lib/actions/application";
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_LABELS,
  type ApplicationStatus,
} from "@/lib/application-status";
import type { BoardCard } from "@/lib/data/applications";
import { moveCard, type KanbanColumns } from "@/lib/kanban";

type Columns = KanbanColumns<BoardCard>;

// Bir id'nin (kart ya da sütun) hangi sütunda olduğunu bulur.
function findStatus(columns: Columns, id: UniqueIdentifier): ApplicationStatus | undefined {
  if ((APPLICATION_STATUSES as string[]).includes(String(id))) return id as ApplicationStatus;
  return APPLICATION_STATUSES.find((status) => columns[status].some((card) => card.id === id));
}

function findPosition(columns: Columns, id: UniqueIdentifier) {
  const status = findStatus(columns, id);
  if (!status) return undefined;
  return { status, index: columns[status].findIndex((card) => card.id === id) };
}

function findCard(columns: Columns, id: UniqueIdentifier): BoardCard | undefined {
  for (const status of APPLICATION_STATUSES) {
    const card = columns[status].find((c) => c.id === id);
    if (card) return card;
  }
  return undefined;
}

// Ekran okuyucular için Türkçe sürükle-bırak duyuruları.
function createAnnouncements(columns: Columns): Announcements {
  const describe = (id: UniqueIdentifier) => findCard(columns, id)?.company ?? "Kart";
  const where = (id: UniqueIdentifier | undefined) => {
    if (id === undefined) return "";
    const pos = findPosition(columns, id);
    if (!pos) return "";
    const index = pos.index < 0 ? 1 : pos.index + 1;
    return `${APPLICATION_STATUS_LABELS[pos.status]} sütununda ${index}. sıra`;
  };
  return {
    onDragStart: ({ active }) => `${describe(active.id)} kartı tutuldu.`,
    onDragOver: ({ active, over }) =>
      over ? `${describe(active.id)} kartı: ${where(over.id)}.` : `${describe(active.id)} kartı bir sütunun dışında.`,
    onDragEnd: ({ active, over }) =>
      over ? `${describe(active.id)} kartı bırakıldı: ${where(active.id)}.` : `${describe(active.id)} kartı bırakıldı.`,
    onDragCancel: ({ active }) => `Taşıma iptal edildi. ${describe(active.id)} kartı yerine döndü.`,
  };
}

export function KanbanBoard({ columns: serverColumns }: { columns: Columns }) {
  const router = useRouter();
  const [columns, setColumns] = useState(serverColumns);
  // Sunucudan yeni veri gelirse (ör. kayıt sonrası yenileme) yerel durumu ona eşitle.
  // React'in önerdiği "render sırasında durumu ayarlama" yöntemi.
  const [lastServerColumns, setLastServerColumns] = useState(serverColumns);
  if (serverColumns !== lastServerColumns) {
    setLastServerColumns(serverColumns);
    setColumns(serverColumns);
  }

  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [error, setError] = useState<string>();
  const [, startTransition] = useTransition();
  // Sürükleme başlamadan önceki hali: iptal ya da kayıt hatası olursa geri dönmek için.
  const snapshot = useRef<Columns | null>(null);
  const startPosition = useRef<{ status: ApplicationStatus; index: number } | null>(null);

  const sensors = useSensors(
    // Fareyle 6 piksel hareket etmeden sürükleme başlamaz; kısa tıklama kartı açar.
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    // Dokunmatikte basılı tutunca başlar; böylece parmakla kaydırma bozulmaz.
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleDragStart({ active }: DragStartEvent) {
    setError(undefined);
    setActiveId(active.id);
    snapshot.current = columns;
    startPosition.current = findPosition(columns, active.id) ?? null;
  }

  // Kart başka bir sütunun üzerine geldiğinde, kartı o sütuna geçici olarak taşı
  // (diğer kartlar yer açsın diye).
  function handleDragOver({ active, over }: DragOverEvent) {
    if (!over) return;
    setColumns((current) => {
      const from = findStatus(current, active.id);
      const to = findStatus(current, over.id);
      if (!from || !to || from === to) return current;
      const overIndex = current[to].findIndex((card) => card.id === over.id);
      const index = overIndex >= 0 ? overIndex : current[to].length;
      return moveCard(current, String(active.id), to, index);
    });
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    const before = snapshot.current;
    const start = startPosition.current;
    snapshot.current = null;
    startPosition.current = null;
    if (!over || !before || !start) {
      if (before) setColumns(before);
      return;
    }

    // Aynı sütun içinde bırakılan yere göre son sırayı hesapla.
    const current = columns;
    const status = findStatus(current, active.id);
    if (!status) return;
    const fromIndex = current[status].findIndex((card) => card.id === active.id);
    const overIndex = current[status].findIndex((card) => card.id === over.id);
    const toIndex = overIndex >= 0 ? overIndex : fromIndex;
    const next = moveCard(current, String(active.id), status, toIndex);
    setColumns(next);

    // Kart başladığı yere geri bırakıldıysa sunucuya gitmeye gerek yok.
    if (status === start.status && toIndex === start.index) return;

    // İyimser güncelleme: kart zaten yeni yerinde; sunucu arka planda kaydeder.
    startTransition(async () => {
      const result = await moveApplicationAction({
        id: String(active.id),
        toStatus: status,
        toIndex,
      });
      if (!result.ok) {
        setColumns(before);
        setError(result.error);
        // Kart başka bir sekmede silinmiş olabilir: panoyu sunucudaki güncel haliyle yenile.
        router.refresh();
      }
    });
  }

  function handleDragCancel() {
    setActiveId(null);
    if (snapshot.current) setColumns(snapshot.current);
    snapshot.current = null;
    startPosition.current = null;
  }

  const activeCard = activeId ? findCard(columns, activeId) : undefined;
  const isEmpty = APPLICATION_STATUSES.every((status) => columns[status].length === 0);

  return (
    <>
      {isEmpty && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-zinc-300 px-4 py-3 text-sm dark:border-zinc-700">
          <p className="text-zinc-600 dark:text-zinc-400">
            Henüz başvuru eklemedin. İlk başvurunu ekle; başvurun ilerledikçe kartını sütunlar
            arasında sürükleyerek güncelleyebilirsin.
          </p>
          <Link
            href="/applications/new"
            className="rounded-md bg-zinc-900 px-3 py-1.5 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Başvuru ekle
          </Link>
        </div>
      )}
      {error && (
        <p
          role="alert"
          className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
        >
          {error}
        </p>
      )}
      <DndContext
        id="kanban-board"
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
        accessibility={{
          announcements: createAnnouncements(columns),
          screenReaderInstructions: {
            draggable:
              "Kartı tutmak için Boşluk veya Enter tuşuna bas. Ok tuşlarıyla taşı, bırakmak için tekrar Boşluk veya Enter'a, iptal için Escape'e bas.",
          },
        }}
      >
        <div className="-mx-4 overflow-x-auto px-4 pb-2">
          <div className="grid min-w-max grid-flow-col auto-cols-[minmax(12rem,1fr)] gap-3 lg:min-w-0">
            {APPLICATION_STATUSES.map((status) => (
              <KanbanColumn key={status} status={status} cards={columns[status]} />
            ))}
          </div>
        </div>
        <DragOverlay>{activeCard ? <KanbanCardView card={activeCard} dragging /> : null}</DragOverlay>
      </DndContext>
    </>
  );
}
