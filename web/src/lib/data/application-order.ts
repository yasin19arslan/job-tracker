import "server-only";

import type { ApplicationStatus, Prisma } from "@/generated/prisma/client";
import { moveCard, type KanbanCard, type KanbanColumns } from "@/lib/kanban";

// Kanban sütunlarındaki sıralama (sortOrder) ile ilgili yardımcılar.
// Her sütunda kartlar 0, 1, 2... diye numaralanır; küçük sayı üstte görünür.

// Kullanıcının verilen sütunundaki son sıranın bir fazlasını döndürür
// (yeni ya da sütun değiştiren kart en alta eklensin diye).
// Transaction içinde çağrılması, aynı anda gelen iki isteğin çakışma ihtimalini azaltır.
export async function getNextSortOrder(
  tx: Prisma.TransactionClient,
  userId: string,
  status: ApplicationStatus,
): Promise<number> {
  const result = await tx.application.aggregate({
    where: { userId, status },
    _max: { sortOrder: true },
  });
  return (result._max.sortOrder ?? -1) + 1;
}

// Bir kartı hedef sütunun istenen sırasına taşır ve etkilenen sütunları
// 0, 1, 2... diye yeniden numaralar. Kart bu kullanıcıya ait değilse false döner.
// Çağıran taraf bunu bir transaction içinde çalıştırmalıdır (ya hep ya hiç).
export async function moveApplicationInTransaction(
  tx: Prisma.TransactionClient,
  userId: string,
  input: { id: string; toStatus: ApplicationStatus; toIndex: number },
): Promise<boolean> {
  const card = await tx.application.findFirst({
    where: { id: input.id, userId },
    select: { status: true },
  });
  if (!card) return false;

  // Sadece kaynak ve hedef sütunlar etkilenir; ikisini de güncel sırasıyla oku.
  const statuses = [...new Set([card.status, input.toStatus])];
  const rows = await tx.application.findMany({
    where: { userId, status: { in: statuses } },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, status: true },
  });

  const columns = emptyColumns<{ id: string; status: ApplicationStatus }>();
  for (const row of rows) columns[row.status].push(row);

  const moved = moveCard(columns, input.id, input.toStatus, input.toIndex);

  // Etkilenen sütunlardaki her kartın yeni sırasını (ve taşınan kartın yeni durumunu) yaz.
  for (const status of statuses) {
    for (const [index, item] of moved[status].entries()) {
      await tx.application.updateMany({
        where: { id: item.id, userId },
        data: { status: item.status, sortOrder: index },
      });
    }
  }
  return true;
}

function emptyColumns<T extends KanbanCard>(): KanbanColumns<T> {
  return { SAVED: [], APPLIED: [], INTERVIEW: [], OFFER: [], REJECTED: [] };
}
