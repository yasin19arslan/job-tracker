import { ApplicationStatus } from "@/generated/prisma/enums";

// Durumların ekranda gösterilecek Türkçe karşılıkları.
// Record tipi sayesinde şemaya yeni bir durum eklenirse burası derleme hatası verir.
export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  SAVED: "Kaydedildi",
  APPLIED: "Başvuruldu",
  INTERVIEW: "Mülakat",
  OFFER: "Teklif",
  REJECTED: "Reddedildi",
};

// Her durumun ne zaman seçileceğini anlatan kısa açıklamalar (formdaki yardım kutusu için).
export const APPLICATION_STATUS_DESCRIPTIONS: Record<ApplicationStatus, string> = {
  SAVED: "İlanı beğendin ama henüz başvurmadın.",
  APPLIED: "Başvurunu gönderdin, cevap bekliyorsun.",
  INTERVIEW: "Şirket seni görüşmeye çağırdı.",
  OFFER: "Sana iş teklifi geldi.",
  REJECTED: "Olumsuz dönüş geldi ya da sen vazgeçtin.",
};

// Formlarda ve (2. aşamada) Kanban sütunlarında kullanılacak sıra.
export const APPLICATION_STATUSES = Object.values(ApplicationStatus);

export { ApplicationStatus };
