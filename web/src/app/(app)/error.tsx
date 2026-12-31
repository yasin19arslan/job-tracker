"use client"; // Hata sınırları (error boundary) Client Component olmak zorunda

// Giriş gerektiren sayfalarda beklenmeyen bir hata olursa (ör. veritabanı kapalı)
// tüm uygulama çökmek yerine bu ekran gösterilir.
export default function AppError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <h1 className="text-xl font-semibold">Bir şeyler ters gitti</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Sayfa yüklenirken beklenmeyen bir hata oluştu.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-2 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Tekrar dene
      </button>
    </div>
  );
}
