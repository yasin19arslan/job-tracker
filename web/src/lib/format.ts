// Tarihleri Türkçe biçimde gösterir (ör. "30 Ara 2026").
// Başvuru tarihleri UTC gece yarısı olarak saklandığı için UTC ile biçimliyoruz;
// aksi halde bazı saat dilimlerinde bir gün kayabilir.
const dateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}
