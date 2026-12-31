import type { Metadata } from "next";
import { Suspense } from "react";

import { SignInForm } from "@/components/auth/sign-in-form";
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in";

export const metadata: Metadata = { title: "Giriş yap" };

export default function SignInPage() {
  return (
    <>
      {/* Oturum kontrolü isteğe bağlı veri okur, bu yüzden Suspense içinde. */}
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <h1 className="mb-1 text-xl font-semibold">Giriş yap</h1>
      <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
        Hesabına giriş yaparak devam et.
      </p>
      <SignInForm />
    </>
  );
}
