import type { Metadata } from "next";
import { Suspense } from "react";

import { ApplicationForm } from "@/components/applications/application-form";
import { createApplicationAction } from "@/lib/actions/application";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Yeni başvuru" };

export default function NewApplicationPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold">Yeni başvuru</h1>
      <Suspense fallback={<p className="text-zinc-500">Yükleniyor...</p>}>
        <NewApplicationForm />
      </Suspense>
    </div>
  );
}

// Formu göstermeden önce oturumu veritabanından doğrular.
async function NewApplicationForm() {
  await requireUser();
  return (
    <ApplicationForm
      action={createApplicationAction}
      submitLabel="Kaydet"
      pendingLabel="Kaydediliyor..."
    />
  );
}
