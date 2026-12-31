import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Başvurularım" };

export default function ApplicationsPage() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Başvurularım</h1>
        <Link
          href="/applications/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Yeni başvuru
        </Link>
      </div>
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
