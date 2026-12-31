"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { z } from "zod";

import { getString, type AuthFormState } from "@/components/auth/auth-form-state";
import { FormError } from "@/components/ui/form-error";
import { FormField } from "@/components/ui/form-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { setPendingVerificationEmail } from "@/lib/pending-verification";
import { signInSchema } from "@/lib/validations/auth";

export function SignInForm() {
  const router = useRouter();

  // İstek /api/auth/sign-in/email adresine gider; hız sınırlaması burada uygulanır.
  async function signIn(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
    const raw = {
      email: getString(formData, "email"),
      password: getString(formData, "password"),
    };
    const values = { email: raw.email };

    const parsed = signInSchema.safeParse(raw);
    if (!parsed.success) {
      return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
    }

    const { error } = await authClient.signIn.email(parsed.data);
    if (error) {
      // Şifre doğru ama e-posta doğrulanmamış: sunucu yeni kod gönderdi,
      // kullanıcıyı kodu gireceği sayfaya yönlendir.
      if (error.code === "EMAIL_NOT_VERIFIED") {
        setPendingVerificationEmail(parsed.data.email);
        router.push("/verify-email");
        return {};
      }
      return { error: getAuthErrorMessage(error), values };
    }

    router.replace("/applications");
    router.refresh();
    return {};
  }

  const [state, formAction, pending] = useActionState(signIn, {});

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <FormError message={state.error} />
      <FormField
        label="E-posta"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        errors={state.fieldErrors?.email}
      />
      <FormField
        label="Şifre"
        name="password"
        type="password"
        autoComplete="current-password"
        errors={state.fieldErrors?.password}
      />
      <SubmitButton pending={pending} pendingText="Giriş yapılıyor...">
        Giriş yap
      </SubmitButton>
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Hesabın yok mu?{" "}
        <Link href="/sign-up" className="font-medium underline">
          Kayıt ol
        </Link>
      </p>
    </form>
  );
}
