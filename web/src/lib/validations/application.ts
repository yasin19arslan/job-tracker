import { z } from "zod";

import { ApplicationStatus } from "@/generated/prisma/enums";

// Boş bırakılabilen metin alanı: boşlukları kırpar, boşsa null'a çevirir.
function optionalText(max: number, message: string) {
  return z
    .string()
    .trim()
    .max(max, message)
    .transform((value) => (value === "" ? null : value));
}

// Başvuru ekleme/düzenleme formunun sunucu tarafı doğrulama şeması.
export const applicationSchema = z.object({
  company: z
    .string()
    .trim()
    .min(1, "Şirket adı gerekli.")
    .max(200, "Şirket adı en fazla 200 karakter olabilir."),
  jobTitle: z
    .string()
    .trim()
    .min(1, "Pozisyon gerekli.")
    .max(200, "Pozisyon en fazla 200 karakter olabilir."),
  jobUrl: z
    .string()
    .trim()
    .pipe(
      z.union([
        z.literal("").transform(() => null),
        z
          .url({
            protocol: /^https?$/,
            message: "Geçerli bir bağlantı girin (https:// ile başlamalı).",
          })
          .max(2000, "Bağlantı çok uzun."),
      ]),
    ),
  status: z.enum(ApplicationStatus, "Geçerli bir durum seçin."),
  // Tarayıcıdaki tarih alanı "YYYY-AA-GG" biçiminde gönderir.
  // Tarih UTC gece yarısı olarak saklanır; gösterirken de UTC kullanılacak.
  appliedAt: z
    .string()
    .trim()
    .pipe(
      z.union([
        z.literal("").transform(() => null),
        z.iso
          .date("Geçerli bir tarih girin.")
          .transform((value) => new Date(`${value}T00:00:00.000Z`)),
      ]),
    ),
  jobDescription: optionalText(20000, "İlan metni en fazla 20.000 karakter olabilir."),
  notes: optionalText(5000, "Notlar en fazla 5.000 karakter olabilir."),
});

// Formdaki alan adları (hata mesajları ve geri doldurma için).
export type ApplicationField = keyof z.input<typeof applicationSchema>;

// Kanban panosunda bir kartı taşıma isteği.
export const moveApplicationSchema = z.object({
  id: z.string().min(1).max(100),
  toStatus: z.enum(ApplicationStatus),
  // Hedef sütundaki sıra (0 = en üst). Sütun boyundan büyükse en alta yerleşir.
  toIndex: z.number().int().min(0).max(10000),
});

export type MoveApplicationInput = z.input<typeof moveApplicationSchema>;
