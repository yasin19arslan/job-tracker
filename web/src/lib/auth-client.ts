import { emailOTPClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Tarayıcı tarafında giriş, kayıt ve e-posta doğrulama için kullanılan istemci.
// İstekler /api/auth/* adreslerine gider; hız sınırlaması orada uygulanır.
export const authClient = createAuthClient({
  plugins: [emailOTPClient()],
});
