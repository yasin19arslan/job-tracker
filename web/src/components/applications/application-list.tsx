import Link from "next/link";

import { StatusBadge } from "@/components/applications/status-badge";
import type { ApplicationListItem } from "@/lib/data/applications";
import { formatDate } from "@/lib/format";

export function ApplicationList({ applications }: { applications: ApplicationListItem[] }) {
  if (applications.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Şirket</th>
            <th scope="col" className="px-4 py-3 font-medium">Pozisyon</th>
            <th scope="col" className="px-4 py-3 font-medium">Durum</th>
            <th scope="col" className="px-4 py-3 font-medium">Başvuru tarihi</th>
            <th scope="col" className="px-4 py-3 font-medium">
              <span className="sr-only">İşlemler</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {applications.map((application) => (
            <tr key={application.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
              <td className="px-4 py-3 font-medium">{application.company}</td>
              <td className="px-4 py-3">
                {application.jobUrl ? (
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-zinc-300 underline-offset-2 hover:decoration-current dark:decoration-zinc-600"
                  >
                    {application.jobTitle}
                    <span className="sr-only"> (ilanı yeni sekmede aç)</span>
                  </a>
                ) : (
                  application.jobTitle
                )}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={application.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-zinc-600 dark:text-zinc-400">
                {application.appliedAt ? formatDate(application.appliedAt) : "—"}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/applications/${application.id}/edit`}
                  className="text-sm font-medium underline decoration-zinc-300 underline-offset-2 hover:decoration-current dark:decoration-zinc-600"
                >
                  Düzenle
                  <span className="sr-only">: {application.company}</span>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-12 text-center dark:border-zinc-700">
      <p className="font-medium">Henüz başvuru eklemedin.</p>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        İlk başvurunu ekleyerek takip etmeye başla.
      </p>
      <Link
        href="/applications/new"
        className="mt-4 inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Başvuru ekle
      </Link>
    </div>
  );
}
