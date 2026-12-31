import "server-only";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

// Veri erişim katmanı (Data Access Layer): başvurularla ilgili tüm okuma sorguları burada.
// Kullanıcı her zaman oturumdan alınır; dışarıdan userId kabul edilmez.
// Böylece hiçbir sayfa yanlışlıkla başka bir kullanıcının kaydını getiremez.

// Liste ekranı için sadece gereken alanlar seçilir (uzun ilan metni gibi alanlar gelmez).
export async function getMyApplications() {
  const user = await requireUser();

  return prisma.application.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      company: true,
      jobTitle: true,
      jobUrl: true,
      status: true,
      appliedAt: true,
    },
  });
}

export type ApplicationListItem = Awaited<ReturnType<typeof getMyApplications>>[number];
