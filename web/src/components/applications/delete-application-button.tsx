"use client";

import { useFormStatus } from "react-dom";

import { deleteApplicationAction } from "@/lib/actions/application";

type DeleteApplicationButtonProps = {
  id: string;
  company: string;
};

export function DeleteApplicationButton({ id, company }: DeleteApplicationButtonProps) {
  const deleteWithId = deleteApplicationAction.bind(null, id);

  return (
    <form
      action={deleteWithId}
      onSubmit={(event) => {
        // Geri alınamaz bir işlem olduğu için önce kullanıcıdan onay istiyoruz.
        if (!window.confirm(`"${company}" başvurusu silinsin mi? Bu işlem geri alınamaz.`)) {
          event.preventDefault();
        }
      }}
    >
      <DeleteSubmit />
    </form>
  );
}

// useFormStatus, içinde bulunduğu formun gönderilip gönderilmediğini söyler.
function DeleteSubmit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
    >
      {pending ? "Siliniyor..." : "Başvuruyu sil"}
    </button>
  );
}
