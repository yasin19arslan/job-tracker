import type { Metadata } from "next";
import { Suspense } from "react";

import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Başvurularım" };

export default function ApplicationsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Başvurularım</h1>
      <Suspense
        fallback={<p className="mt-2 text-zinc-500">Yükleniyor...</p>}
      >
        <ApplicationsContent />
      </Suspense>
    </>
  );
}

// Oturumu güvenli şekilde (veritabanından) doğrular. Giriş yoksa
// requireUser() kullanıcıyı giriş sayfasına yönlendirir.
async function ApplicationsContent() {
  const user = await requireUser();

  return (
    <p className="mt-2 text-zinc-600 dark:text-zinc-400">
      Hoş geldin, {user.name}. Başvuru listesi yakında burada olacak.
    </p>
  );
}
