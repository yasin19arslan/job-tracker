import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

// /api/auth/* altındaki tüm istekleri (kayıt, giriş, çıkış, oturum) Better Auth karşılar.
export const { GET, POST } = toNextJsHandler(auth);
