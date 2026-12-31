import { StatusBadge } from "@/components/applications/status-badge";
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_DESCRIPTIONS,
} from "@/lib/application-status";

// Formda "Durum" alanının altında, her durumun ne anlama geldiğini anlatan açılır kutu.
// <details> etiketi JavaScript gerektirmeden açılıp kapanır.
export function StatusHelp() {
  return (
    <details className="group rounded-md border border-zinc-200 px-4 py-3 text-sm dark:border-zinc-800">
      <summary className="cursor-pointer select-none font-medium text-zinc-700 dark:text-zinc-300">
        Durumlar ne anlama geliyor?
      </summary>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Durumu başvurun ilerledikçe sen güncellersin; uygulama şirketlerden otomatik bilgi almaz.
      </p>
      <dl className="mt-3 grid gap-2">
        {APPLICATION_STATUSES.map((status) => (
          <div key={status} className="flex items-center gap-3">
            <dt className="w-24 shrink-0">
              <StatusBadge status={status} />
            </dt>
            <dd className="text-zinc-600 dark:text-zinc-400">
              {APPLICATION_STATUS_DESCRIPTIONS[status]}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
