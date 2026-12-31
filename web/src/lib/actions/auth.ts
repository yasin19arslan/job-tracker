"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

// Giriş ve kayıt, hız sınırlamasından geçmesi için tarayıcıdan authClient ile yapılır
// (bkz. sign-in-form.tsx, sign-up-form.tsx). Çıkışın sınırlanmasına gerek yok.
export async function signOutAction(): Promise<void> {
  await auth.api.signOut({ headers: await headers() });
  redirect("/sign-in");
}
