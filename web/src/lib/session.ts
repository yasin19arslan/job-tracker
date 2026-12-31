import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { auth } from "@/lib/auth";

// Aynı istek içinde oturum birden fazla yerde istenirse (layout + sayfa gibi)
// veritabanına tek sorgu gitsin diye React'in cache fonksiyonunu kullanıyoruz.
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

// Korumalı sayfalarda kullanılır: giriş yapılmamışsa giriş sayfasına yönlendirir,
// yapılmışsa kullanıcıyı döndürür.
export async function requireUser() {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }
  return session.user;
}
