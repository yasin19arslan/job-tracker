"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { signInSchema, signUpSchema } from "@/lib/validations/auth";

// Formlara geri döndürdüğümüz durum: genel hata, alan bazlı hatalar
// ve kullanıcının tekrar yazmak zorunda kalmaması için girdiği değerler.
export type AuthFormState = {
  error?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "password", string[]>>;
  values?: { name?: string; email?: string };
};

// Better Auth hata kodlarını Türkçe mesajlara çevirir.
function toTurkishMessage(error: APIError): string {
  const code = error.body?.code;
  switch (code) {
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "Bu e-posta adresiyle kayıtlı bir hesap zaten var.";
    case "INVALID_EMAIL_OR_PASSWORD":
      return "E-posta veya şifre hatalı.";
    case "PASSWORD_TOO_SHORT":
      return "Şifre çok kısa.";
    case "INVALID_EMAIL":
      return "Geçerli bir e-posta adresi girin.";
    default:
      return "Bir hata oluştu. Lütfen tekrar deneyin.";
  }
}

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function signUpAction(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const raw = {
    name: getString(formData, "name"),
    email: getString(formData, "email"),
    password: getString(formData, "password"),
  };
  const values = { name: raw.name, email: raw.email };

  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    // Kayıt başarılı olursa Better Auth kullanıcıyı otomatik olarak giriş yaptırır,
    // nextCookies eklentisi de oturum çerezini tarayıcıya yazar.
    await auth.api.signUpEmail({
      body: parsed.data,
      headers: await headers(),
    });
  } catch (error) {
    if (error instanceof APIError) {
      return { error: toTurkishMessage(error), values };
    }
    throw error;
  }

  // redirect() içeride özel bir hata fırlattığı için try/catch dışında olmalı.
  redirect("/applications");
}

export async function signInAction(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const raw = {
    email: getString(formData, "email"),
    password: getString(formData, "password"),
  };
  const values = { email: raw.email };

  const parsed = signInSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await auth.api.signInEmail({
      body: parsed.data,
      headers: await headers(),
    });
  } catch (error) {
    if (error instanceof APIError) {
      return { error: toTurkishMessage(error), values };
    }
    throw error;
  }

  redirect("/applications");
}

export async function signOutAction(): Promise<void> {
  await auth.api.signOut({ headers: await headers() });
  redirect("/sign-in");
}
