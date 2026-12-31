import Link from "next/link";

type View = "board" | "list";

const VIEWS: { view: View; label: string; href: string }[] = [
  { view: "board", label: "Pano", href: "/applications" },
  { view: "list", label: "Liste", href: "/applications/list" },
];

// Başvurular sayfalarının ortak başlığı: başlık, Pano/Liste geçişi ve yeni başvuru butonu.
export function ApplicationsHeader({ active }: { active: View }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold">Başvurularım</h1>
        <nav
          aria-label="Görünüm"
          className="flex rounded-md border border-zinc-200 p-0.5 text-sm dark:border-zinc-800"
        >
          {VIEWS.map(({ view, label, href }) => (
            <Link
              key={view}
              href={href}
              aria-current={view === active ? "page" : undefined}
              className="rounded px-3 py-1 text-zinc-600 hover:text-zinc-900 aria-[current=page]:bg-zinc-100 aria-[current=page]:font-medium aria-[current=page]:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 dark:aria-[current=page]:bg-zinc-800 dark:aria-[current=page]:text-zinc-100"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <Link
        href="/applications/new"
        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Yeni başvuru
      </Link>
    </div>
  );
}
