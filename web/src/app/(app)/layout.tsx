import Link from "next/link";
import { Suspense } from "react";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { UserName } from "@/components/auth/user-name";

// Giriş gerektiren sayfaların ortak düzeni: üst menü + içerik.
// Menünün sabit kısmı anında görünür, kullanıcı adı oturum okunduktan sonra gelir.
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/applications" className="font-semibold">
            İş Başvuru Takipçisi
          </Link>
          <div className="flex items-center gap-3">
            <Suspense fallback={null}>
              <UserName />
            </Suspense>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
    </>
  );
}
