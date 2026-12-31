import "server-only";

import { Resend } from "resend";

// E-posta gönderimi Resend üzerinden yapılır. Anahtar yoksa (ör. yerelde henüz
// eklenmemişse) e-posta gönderilmez; geliştirmede kod yine de terminale yazılır.
const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

// Gönderen adresi. Kendi alan adını Resend'de doğrulayana kadar test adresi kullanılır.
const from = process.env.EMAIL_FROM ?? "İş Başvuru Takipçisi <onboarding@resend.dev>";

const isDevelopment = process.env.NODE_ENV !== "production";

export async function sendVerificationCodeEmail(email: string, code: string): Promise<void> {
  if (isDevelopment) {
    // Sadece geliştirmede: e-posta gelmese bile akışı test edebilmek için.
    console.info(`[E-posta doğrulama] ${email} için kod: ${code}`);
  }

  if (!resend) {
    if (!isDevelopment) {
      console.error("RESEND_API_KEY tanımlı değil; doğrulama e-postası gönderilemedi.");
    }
    return;
  }

  const { error } = await resend.emails.send({
    from,
    to: email,
    subject: `Doğrulama kodun: ${code}`,
    text: `İş Başvuru Takipçisi hesabını doğrulamak için kodun: ${code}\n\nKod 10 dakika geçerlidir. Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #18181b;">
        <h1 style="font-size: 20px;">E-posta adresini doğrula</h1>
        <p>İş Başvuru Takipçisi hesabını doğrulamak için aşağıdaki kodu kullan:</p>
        <p style="font-size: 32px; font-weight: bold; letter-spacing: 8px; margin: 24px 0;">${code}</p>
        <p style="color: #71717a; font-size: 14px;">Kod 10 dakika geçerlidir. Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.</p>
      </div>
    `,
  });

  // Resend hataları fırlatmak yerine { error } olarak döndürür.
  if (error) {
    console.error("Doğrulama e-postası gönderilemedi:", error);
  }
}
