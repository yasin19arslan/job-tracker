import type { ApplicationStatus } from "@/generated/prisma/enums";

// Kanban panosunun saf (veritabanına ve React'e bağlı olmayan) mantığı.
// Aynı fonksiyon hem tarayıcıda (kartı anında taşımak için) hem sunucuda
// (veritabanına yazılacak yeni sıraları hesaplamak için) kullanılır.
// Not: Bu dosya bilerek sadece `import type` kullanır; böylece her yerde çalışır.

export type KanbanCard = {
  id: string;
  status: ApplicationStatus;
};

export type KanbanColumns<T extends KanbanCard> = Record<ApplicationStatus, T[]>;

// Kartı bulunduğu sütundan çıkarıp hedef sütunun istenen sırasına yerleştirir.
// Yeni bir nesne döndürür; verilen sütunları değiştirmez.
// Kart bulunamazsa sütunları olduğu gibi döndürür.
export function moveCard<T extends KanbanCard>(
  columns: KanbanColumns<T>,
  cardId: string,
  toStatus: ApplicationStatus,
  toIndex: number,
): KanbanColumns<T> {
  const fromStatus = (Object.keys(columns) as ApplicationStatus[]).find((status) =>
    columns[status].some((card) => card.id === cardId),
  );
  if (!fromStatus) return columns;

  const card = columns[fromStatus].find((c) => c.id === cardId);
  if (!card) return columns;

  const next: KanbanColumns<T> = { ...columns };
  next[fromStatus] = columns[fromStatus].filter((c) => c.id !== cardId);

  const target = [...next[toStatus]];
  // Sıra, sütunun sınırları dışındaysa başa veya sona yerleştir.
  const index = Math.max(0, Math.min(Math.trunc(toIndex), target.length));
  target.splice(index, 0, { ...card, status: toStatus });
  next[toStatus] = target;

  return next;
}

// Beş durumun her biri için boş bir sütun oluşturur.
export function createEmptyColumns<T extends KanbanCard>(): KanbanColumns<T> {
  return { SAVED: [], APPLIED: [], INTERVIEW: [], OFFER: [], REJECTED: [] };
}
