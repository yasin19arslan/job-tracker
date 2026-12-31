type SubmitButtonProps = {
  pending: boolean;
  children: React.ReactNode;
  pendingText: string;
};

// Form gönderilirken devre dışı kalan ve yükleniyor metni gösteren buton.
export function SubmitButton({ pending, children, pendingText }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
    >
      {pending ? pendingText : children}
    </button>
  );
}
