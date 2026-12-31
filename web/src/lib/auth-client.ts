import { createAuthClient } from "better-auth/react";

// Tarayıcı tarafında giriş/kayıt/çıkış işlemleri için kullanılan istemci.
// Sunucu ile aynı adreste çalıştığımız için baseURL vermemize gerek yok.
export const authClient = createAuthClient();
