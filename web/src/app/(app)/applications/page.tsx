import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ApplicationList } from "@/components/applications/application-list";
import { getMyApplications } from "@/lib/data/applications";

export const metadata: Metadata = { title: "Başvurularım" };

export default function ApplicationsPage() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Başvurularım</h1>
        <Link
          href="/applications/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Yeni başvuru
        </Link>
      </div>
      <Suspense fallback={<p className="text-zinc-500">Yükleniyor...</p>}>
        <ApplicationsContent />
      </Suspense>
    </>
  );
}

// getMyApplications oturumu veritabanından doğrular ve sadece bu kullanıcının
// kayıtlarını getirir. Giriş yoksa kullanıcıyı giriş sayfasına yönlendirir.
async function ApplicationsContent() {
  const applications = await getMyApplications();
  return <ApplicationList applications={applications} />;
}
