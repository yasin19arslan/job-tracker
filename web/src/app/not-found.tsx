import type { Metadata } from "next";
import Link from "next/link";

// Eşleşmeyen adresler için sekme başlığı.
export const metadata: Metadata = { title: "Sayfa bulunamadı" };

// Bulunamayan sayfalar ve notFound() çağrıları için Türkçe 404 ekranı.
export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      {/* notFound() bir sayfanın içinden çağrıldığında o sayfanın başlığını ezmek için. */}
      <title>Sayfa bulunamadı | İş Başvuru Takipçisi</title>
      <p className="text-sm font-medium text-zinc-500">404</p>
      <h1 className="text-2xl font-semibold">Sayfa bulunamadı</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Aradığın sayfa ya da kayıt mevcut değil.
      </p>
      <Link href="/applications" className="mt-2 text-sm font-medium underline">
        Başvurularıma dön
      </Link>
    </div>
  );
}
