import type { Metadata } from "next";
import { Suspense } from "react";

import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in";
import { VerifyEmailForm } from "@/components/auth/verify-email-form";

export const metadata: Metadata = { title: "E-postanı doğrula" };

export default function VerifyEmailPage() {
  return (
    <>
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <h1 className="mb-4 text-xl font-semibold">E-postanı doğrula</h1>
      <VerifyEmailForm />
    </>
  );
}
