import { z } from "zod";

// Kayıt ve giriş formlarının doğrulama şemaları.
// Hem tarayıcıda (anında hata göstermek için) hem sunucuda (Better Auth hook'unda) kullanılır.

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Ad en az 2 karakter olmalı.")
  .max(100, "Ad en fazla 100 karakter olabilir.");

const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Geçerli bir e-posta adresi girin."));

export const signUpSchema = z.object({
  name: nameSchema,
  email: emailField,
  password: z
    .string()
    .min(8, "Şifre en az 8 karakter olmalı.")
    .max(128, "Şifre en fazla 128 karakter olabilir."),
});

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Şifre gerekli."),
});

export const verificationCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "E-postana gelen 6 haneli kodu gir.");
