"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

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
    await prisma.application.create({
      data: {
        ...parsed.data,
        // userId asla formdan alınmaz, her zaman oturumdaki kullanıcıdır.
        userId: user.id,
      },
    });
  } catch (error) {
    console.error("Başvuru oluşturulamadı:", error);
    return { error: "Başvuru kaydedilemedi. Lütfen tekrar deneyin.", values };
  }

  redirect("/applications");
}
