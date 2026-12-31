import { z } from "zod";

// Kayıt ve giriş formlarının sunucu tarafı doğrulama şemaları.

const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Geçerli bir e-posta adresi girin."));

export const signUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ad en az 2 karakter olmalı.")
    .max(100, "Ad en fazla 100 karakter olabilir."),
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

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
