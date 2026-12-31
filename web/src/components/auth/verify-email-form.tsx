"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useSyncExternalStore } from "react";

import { FormError } from "@/components/ui/form-error";
import { FormField } from "@/components/ui/form-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import {
  clearPendingVerificationEmail,
  getPendingVerificationEmail,
} from "@/lib/pending-verification";
import { verificationCodeSchema } from "@/lib/validations/auth";

// Yeni kod istemek için beklenecek süre (sunucu da dakikada 3 istekle sınırlıyor).
const RESEND_COOLDOWN_SECONDS = 60;

type VerifyState = { error?: string; codeError?: string };

// sessionStorage tarayıcıya özel olduğu için sunucuda null döner.
function subscribe() {
  return () => {};
}

export function VerifyEmailForm() {
  const email = useSyncExternalStore(subscribe, getPendingVerificationEmail, () => null);

  if (!email) {
    return (
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Doğrulanacak bir e-posta bulunamadı.{" "}
        <Link href="/sign-in" className="font-medium underline">
          Giriş yap
        </Link>{" "}
        ya da{" "}
        <Link href="/sign-up" className="font-medium underline">
          kayıt ol
        </Link>
        .
      </p>
    );
  }

  // Next.js ziyaret edilen sayfaların durumunu hatırlar. key sayesinde farklı bir
  // e-posta geldiğinde form (geri sayım, hatalar) sıfırdan başlar.
  return <VerifyEmailFormInner key={email} email={email} />;
}

function VerifyEmailFormInner({ email }: { email: string }) {
  const router = useRouter();

  // Sayfa açıldığında kod yeni gönderilmiş olduğu için geri sayımla başlıyoruz.
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);
  const [resendMessage, setResendMessage] = useState<string>();
  const [resendError, setResendError] = useState<string>();
  const [resending, setResending] = useState(false);

  // Geri sayım: saniyede bir azalt, sıfırda dur.
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((seconds) => (seconds > 0 ? seconds - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  async function verify(_prev: VerifyState, formData: FormData): Promise<VerifyState> {
    const raw = formData.get("code");
    const parsed = verificationCodeSchema.safeParse(typeof raw === "string" ? raw : "");
    if (!parsed.success) {
      return { codeError: parsed.error.issues[0]?.message };
    }

    const { error } = await authClient.emailOtp.verifyEmail({ email, otp: parsed.data });
    if (error) {
      return { error: getAuthErrorMessage(error) };
    }

    // Doğrulama başarılı: sunucu oturumu açtı.
    clearPendingVerificationEmail();
    router.replace("/applications");
    router.refresh();
    return {};
  }

  async function resend() {
    setResending(true);
    setResendMessage(undefined);
    setResendError(undefined);

    const { error } = await authClient.emailOtp.sendVerificationOtp({
      email,
      type: "email-verification",
    });

    setResending(false);
    if (error) {
      setResendError(getAuthErrorMessage(error));
      return;
    }
    setResendMessage("Yeni kod gönderildi. E-postanı kontrol et.");
    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
  }

  const [state, formAction, pending] = useActionState(verify, {});

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        <span className="font-medium text-zinc-900 dark:text-zinc-100">{email}</span> adresine 6
        haneli bir kod gönderdik. Kod 10 dakika geçerli.
      </p>

      <form action={formAction} className="flex flex-col gap-4" noValidate>
        <FormError message={state.error} />
        <FormField
          label="Doğrulama kodu"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="123456"
          errors={state.codeError ? [state.codeError] : undefined}
        />
        <SubmitButton pending={pending} pendingText="Doğrulanıyor...">
          Doğrula
        </SubmitButton>
      </form>

      <div className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        {resendMessage && (
          <p role="status" className="mb-2 text-green-700 dark:text-green-400">
            {resendMessage}
          </p>
        )}
        {resendError && (
          <p role="alert" className="mb-2 text-red-600 dark:text-red-400">
            {resendError}
          </p>
        )}
        Kod gelmedi mi?{" "}
        <button
          type="button"
          onClick={resend}
          disabled={secondsLeft > 0 || resending}
          className="font-medium underline disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60"
        >
          {resending
            ? "Gönderiliyor..."
            : secondsLeft > 0
              ? `Tekrar gönder (${secondsLeft} sn)`
              : "Tekrar gönder"}
        </button>
      </div>
    </div>
  );
}
