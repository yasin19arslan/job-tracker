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
import { signUpSchema } from "@/lib/validations/auth";

export function SignUpForm() {
  const router = useRouter();

  // İstek /api/auth/sign-up/email adresine gider; böylece Better Auth'un hız
  // sınırlaması ve sunucu doğrulaması (isim hook'u, e-posta, şifre) devreye girer.
  async function signUp(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
    const raw = {
      name: getString(formData, "name"),
      email: getString(formData, "email"),
      password: getString(formData, "password"),
    };
    const values = { name: raw.name, email: raw.email };

    // Tarayıcıdaki kontrol sadece kullanıcıya anında geri bildirim içindir;
    // asıl doğrulama sunucuda yapılır.
    const parsed = signUpSchema.safeParse(raw);
    if (!parsed.success) {
      return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
    }

    const { error } = await authClient.signUp.email(parsed.data);
    if (error) {
      return { error: getAuthErrorMessage(error), values };
    }

    // Kayıt oturum açmaz; e-postaya gönderilen kodla doğrulama sayfasına geçilir.
    setPendingVerificationEmail(parsed.data.email);
    router.push("/verify-email");
    return {};
  }

  const [state, formAction, pending] = useActionState(signUp, {});

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <FormError message={state.error} />
      <FormField
        label="Ad Soyad"
        name="name"
        autoComplete="name"
        defaultValue={state.values?.name}
        errors={state.fieldErrors?.name}
      />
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
        autoComplete="new-password"
        errors={state.fieldErrors?.password}
      />
      <SubmitButton pending={pending} pendingText="Hesap oluşturuluyor...">
        Kayıt ol
      </SubmitButton>
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Zaten hesabın var mı?{" "}
        <Link href="/sign-in" className="font-medium underline">
          Giriş yap
        </Link>
      </p>
    </form>
  );
}
