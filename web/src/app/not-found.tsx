import Link from "next/link";

// Bulunamayan sayfalar ve notFound() çağrıları için Türkçe 404 ekranı.
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      <p className="text-sm font-medium text-zinc-500">404</p>
      <h1 className="text-2xl font-semibold">Sayfa bulunamadı</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Aradığın sayfa ya da kayıt mevcut değil.
      </p>
      <Link href="/applications" className="mt-2 text-sm font-medium underline">
        Başvurularıma dön
      </Link>
    </main>
  );
}
