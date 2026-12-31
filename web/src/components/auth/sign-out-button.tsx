import { signOutAction } from "@/lib/actions/auth";

// Form içinde olduğu için JavaScript yüklenmeden de çalışır.
export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
      >
        Çıkış yap
      </button>
    </form>
  );
}
