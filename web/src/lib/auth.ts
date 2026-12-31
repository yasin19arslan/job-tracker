import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { after } from "next/server";

import { sendVerificationCodeEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { nameSchema } from "@/lib/validations/auth";

// İsmi sunucuda doğrular. Hook içinde çalıştığı için kayıt formu, doğrudan API
// isteği veya /update-user gibi hangi yoldan gelirse gelsin atlanamaz.
function validateName(name: unknown): string {
  const parsed = nameSchema.safeParse(name);
  if (!parsed.success) {
    throw new APIError("BAD_REQUEST", {
      code: "INVALID_NAME",
      message: parsed.error.issues[0]?.message ?? "Geçersiz ad.",
    });
  }
  return parsed.data;
}

// Sunucu tarafı kimlik doğrulama ayarları.
// Gizli anahtar (BETTER_AUTH_SECRET) ve adres (BETTER_AUTH_URL) .env'den otomatik okunur.
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    // E-posta doğrulanmadan giriş yapılamaz. Kayıt da oturum açmaz;
    // kullanıcı önce e-postasına gelen kodu girmelidir.
    requireEmailVerification: true,
  },
  emailVerification: {
    // Kayıtta ve doğrulanmamış hesapla (doğru şifreyle) girişte yeni kod gönderilir.
    sendOnSignUp: true,
    sendOnSignIn: true,
    // Kod doğrulanınca kullanıcı otomatik olarak giriş yapmış olur.
    autoSignInAfterVerification: true,
  },
  // Kullanmadığımız uç noktaları kapatıyoruz (saldırı yüzeyini küçültmek için).
  disabledPaths: [
    "/sign-in/email-otp",
    "/email-otp/check-verification-otp",
    "/email-otp/request-password-reset",
    "/forget-password/email-otp",
    "/email-otp/reset-password",
    "/email-otp/request-email-change",
    "/email-otp/change-email",
  ],
  advanced: {
    // E-posta gönderimi arka planda yapılır: yanıt e-posta gitmesini beklemez
    // (zamanlama saldırılarını önler), after() ise sunucusuz ortamda işlemin
    // yarıda kesilmemesini sağlar.
    backgroundTasks: { handler: (promise) => after(promise) },
  },
  // Kaba kuvvet (brute force) saldırılarına karşı istek sınırlaması.
  // Sadece /api/auth/* üzerinden gelen isteklere uygulanır; bu yüzden formlar
  // authClient ile bu adresleri kullanır.
  rateLimit: {
    // Varsayılan olarak sadece production'da açık; geliştirmede de aynı
    // davranışı görmek için her zaman açıyoruz.
    enabled: true,
    // Sayaçlar veritabanında tutulur. Hafızada tutulsaydı sunucusuz (serverless)
    // ortamda her istek farklı bir sunucuya düşebileceği için işe yaramazdı.
    storage: "database",
    customRules: {
      // Aynı IP'den dakikada en fazla 5 giriş denemesi
      "/sign-in/email": { window: 60, max: 5 },
      // Aynı IP'den saatte en fazla 10 kayıt
      "/sign-up/email": { window: 60 * 60, max: 10 },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({ data: { ...user, name: validateName(user.name) } }),
      },
      update: {
        before: async (user) => {
          if (user.name === undefined) return;
          return { data: { ...user, name: validateName(user.name) } };
        },
      },
    },
  },
  // nextCookies, Server Action içinden yapılan işlemlerde (ör. çıkış) çerezlerin
  // tarayıcıya yazılmasını sağlar. Her zaman listenin sonunda olmalı.
  plugins: [
    emailOTP({
      // Varsayılan bağlantılı doğrulama yerine 6 haneli kod kullan.
      overrideDefaultEmailVerification: true,
      otpLength: 6,
      expiresIn: 10 * 60, // 10 dakika
      allowedAttempts: 5, // 5 yanlış denemeden sonra kod geçersiz olur
      // Kodlar veritabanında düz metin değil hash olarak saklanır (veritabanı sızsa bile okunamaz).
      storeOTP: "hashed",
      async sendVerificationOTP({ email, otp, type }) {
        // Sadece e-posta doğrulaması kullanıyoruz; diğer türler (giriş, şifre sıfırlama) kapalı.
        if (type !== "email-verification") return;
        await sendVerificationCodeEmail(email, otp);
      },
    }),
    nextCookies(),
  ],
});
