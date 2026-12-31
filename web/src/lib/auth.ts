import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import { prisma } from "@/lib/prisma";

// Sunucu tarafı kimlik doğrulama ayarları.
// Gizli anahtar (BETTER_AUTH_SECRET) ve adres (BETTER_AUTH_URL) .env'den otomatik okunur.
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  // nextCookies, Server Action içinden yapılan giriş/çıkışta çerezlerin
  // (cookie) tarayıcıya yazılmasını sağlar. Her zaman listenin sonunda olmalı.
  plugins: [nextCookies()],
});
