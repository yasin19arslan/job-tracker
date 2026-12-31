import { redirect } from "next/navigation";

import { getSession } from "@/lib/session";

// Giriş/kayıt sayfalarında, zaten giriş yapmış kullanıcıyı başvurulara gönderir.
// Oturum okuduğu için <Suspense> içinde kullanılmalı; ekrana bir şey çizmez.
export async function RedirectIfSignedIn() {
  if (await getSession()) {
    redirect("/applications");
  }
  return null;
}
