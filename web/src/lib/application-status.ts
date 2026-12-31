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

// Formlarda ve (2. aşamada) Kanban sütunlarında kullanılacak sıra.
export const APPLICATION_STATUSES = Object.values(ApplicationStatus);

export { ApplicationStatus };
