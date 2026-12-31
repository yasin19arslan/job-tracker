"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { getNextSortOrder } from "@/lib/data/application-order";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import {
  applicationSchema,
  type ApplicationField,
} from "@/lib/validations/application";

// Formlara geri döndürdüğümüz durum: genel hata, alan bazlı hatalar
// ve kullanıcının yazdıklarını kaybetmemesi için girdiği değerler.
export type ApplicationFormState = {
  error?: string;
  fieldErrors?: Partial<Record<ApplicationField, string[]>>;
  values?: Partial<Record<ApplicationField, string>>;
};

const FIELDS: ApplicationField[] = [
  "company",
  "jobTitle",
  "jobUrl",
  "status",
  "appliedAt",
  "jobDescription",
  "notes",
];

// FormData'yı düz bir nesneye çevirir; dosya gibi metin olmayan değerleri boş sayar.
function readForm(formData: FormData): Record<ApplicationField, string> {
  const entries = FIELDS.map((field) => {
    const value = formData.get(field);
    return [field, typeof value === "string" ? value : ""] as const;
  });
  return Object.fromEntries(entries) as Record<ApplicationField, string>;
}

export async function createApplicationAction(
  _prevState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  // Server Action'lar dışarıdan doğrudan çağrılabilir; oturumu her zaman burada kontrol et.
  const user = await requireUser();

  const values = readForm(formData);
  const parsed = applicationSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await prisma.$transaction(async (tx) => {
      // Yeni başvuru kendi sütununun en altına eklenir.
      const sortOrder = await getNextSortOrder(tx, user.id, parsed.data.status);
      await tx.application.create({
        data: {
          ...parsed.data,
          sortOrder,
          // userId asla formdan alınmaz, her zaman oturumdaki kullanıcıdır.
          userId: user.id,
        },
      });
    });
  } catch (error) {
    console.error("Başvuru oluşturulamadı:", error);
    return { error: "Başvuru kaydedilemedi. Lütfen tekrar deneyin.", values };
  }

  redirect("/applications");
}

// id, sayfada `.bind(null, id)` ile bağlanır; formdan gelen veriye karışmaz.
export async function updateApplicationAction(
  id: string,
  _prevState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const user = await requireUser();

  const values = readForm(formData);
  const parsed = applicationSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  let updatedCount: number;
  try {
    updatedCount = await prisma.$transaction(async (tx) => {
      // Sadece id değil userId de koşulda: başkasının kaydıysa hiçbir şey bulunmaz.
      const current = await tx.application.findFirst({
        where: { id, userId: user.id },
        select: { status: true },
      });
      if (!current) return 0;

      // Durum değiştiyse kart yeni sütununun en altına taşınır; değişmediyse sırası korunur.
      const sortOrder =
        current.status === parsed.data.status
          ? undefined
          : await getNextSortOrder(tx, user.id, parsed.data.status);

      const result = await tx.application.updateMany({
        where: { id, userId: user.id },
        data: { ...parsed.data, sortOrder },
      });
      return result.count;
    });
  } catch (error) {
    console.error("Başvuru güncellenemedi:", error);
    return { error: "Başvuru güncellenemedi. Lütfen tekrar deneyin.", values };
  }

  if (updatedCount === 0) {
    return { error: "Başvuru bulunamadı veya silinmiş olabilir.", values };
  }

  redirect("/applications");
}

export async function deleteApplicationAction(id: string): Promise<void> {
  const user = await requireUser();

  // deleteMany + userId koşulu: kayıt başkasınınsa hiçbir şey silinmez.
  await prisma.application.deleteMany({
    where: { id, userId: user.id },
  });

  redirect("/applications");
}
