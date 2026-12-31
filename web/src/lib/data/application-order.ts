import "server-only";

import type { ApplicationStatus, Prisma } from "@/generated/prisma/client";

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
