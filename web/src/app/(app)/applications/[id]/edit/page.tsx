import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ApplicationForm } from "@/components/applications/application-form";
import { DeleteApplicationButton } from "@/components/applications/delete-application-button";
import { updateApplicationAction } from "@/lib/actions/application";
import { getMyApplication } from "@/lib/data/applications";

export const metadata: Metadata = { title: "Başvuruyu düzenle" };

export default function EditApplicationPage({
  params,
}: PageProps<"/applications/[id]/edit">) {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold">Başvuruyu düzenle</h1>
      {/* params istek anında belli olur; Next.js 16'da Suspense içinde okunmalı. */}
      <Suspense fallback={<p className="text-zinc-500">Yükleniyor...</p>}>
        <EditApplicationContent params={params} />
      </Suspense>
    </div>
  );
}

async function EditApplicationContent({
  params,
}: {
  params: PageProps<"/applications/[id]/edit">["params"];
}) {
  const { id } = await params;

  // Kayıt yoksa ya da başka bir kullanıcıya aitse 404 sayfası gösterilir.
  const application = await getMyApplication(id);
  if (!application) {
    notFound();
  }

  // Veritabanındaki değerleri formun beklediği metin biçimine çeviriyoruz.
  const initialValues = {
    company: application.company,
    jobTitle: application.jobTitle,
    jobUrl: application.jobUrl ?? "",
    status: application.status,
    // Tarih alanı "YYYY-AA-GG" bekler; tarih UTC saklandığı için ISO'nun ilk 10 karakteri yeterli.
    appliedAt: application.appliedAt?.toISOString().slice(0, 10) ?? "",
    jobDescription: application.jobDescription ?? "",
    notes: application.notes ?? "",
  };

  return (
    <>
      <ApplicationForm
        action={updateApplicationAction.bind(null, application.id)}
        initialValues={initialValues}
        submitLabel="Değişiklikleri kaydet"
        pendingLabel="Kaydediliyor..."
      />
      <section className="mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <h2 className="text-sm font-semibold">Başvuruyu sil</h2>
        <p className="mb-4 mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Silinen başvuru geri getirilemez.
        </p>
        <DeleteApplicationButton id={application.id} company={application.company} />
      </section>
    </>
  );
}
