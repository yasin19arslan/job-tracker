"use client";

import Link from "next/link";
import { useActionState } from "react";

import { FormError } from "@/components/ui/form-error";
import { FormField } from "@/components/ui/form-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { signUpAction, type AuthFormState } from "@/lib/actions/auth";

const initialState: AuthFormState = {};

export function SignUpForm() {
  // useActionState: Server Action'ı çağırır, dönen durumu (hatalar) ve
  // isteğin sürüp sürmediğini (pending) bize verir.
  const [state, formAction, pending] = useActionState(signUpAction, initialState);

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
