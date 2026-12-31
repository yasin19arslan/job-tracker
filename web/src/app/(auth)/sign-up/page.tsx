import type { Metadata } from "next";
import { Suspense } from "react";

import { SignUpForm } from "@/components/auth/sign-up-form";
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in";

export const metadata: Metadata = { title: "Kayıt ol" };

export default function SignUpPage() {
  return (
    <>
      {/* Oturum kontrolü isteğe bağlı veri okur, bu yüzden Suspense içinde. */}
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <h1 className="mb-1 text-xl font-semibold">Hesap oluştur</h1>
      <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
        Başvurularını takip etmeye başla.
      </p>
      <SignUpForm />
    </>
  );
}
