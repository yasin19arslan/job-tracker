import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

// Geliştirme ortamında Next.js her kod değişikliğinde modülleri yeniden yükler.
// Her seferinde yeni bir PrismaClient açılırsa veritabanı bağlantıları birikir.
// Bu yüzden tek bir örneği global nesnede saklayıp tekrar kullanıyoruz.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL ortam değişkeni tanımlı değil.");
  }

  // Prisma 7, veritabanına sürücü adaptörü (driver adapter) üzerinden bağlanır.
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
