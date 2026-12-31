import { requireUser } from "@/lib/session";

// Üst menüde giriş yapan kullanıcının adını gösterir.
// Oturum okuduğu için <Suspense> içinde kullanılmalı.
export async function UserName() {
  const user = await requireUser();
  return (
    <span className="hidden text-sm text-zinc-600 sm:inline dark:text-zinc-400">
      {user.name}
    </span>
  );
}
