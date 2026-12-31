"use client";

import Link from "next/link";
import { useActionState } from "react";

import { StatusHelp } from "@/components/applications/status-help";
import { FormError } from "@/components/ui/form-error";
import { FormField } from "@/components/ui/form-field";
import { SelectField } from "@/components/ui/select-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { TextareaField } from "@/components/ui/textarea-field";
import type { ApplicationFormState } from "@/lib/actions/application";
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_LABELS,
  ApplicationStatus,
} from "@/lib/application-status";
import type { ApplicationField } from "@/lib/validations/application";

const statusOptions = APPLICATION_STATUSES.map((status) => ({
  value: status,
  label: APPLICATION_STATUS_LABELS[status],
}));

type ApplicationFormProps = {
  // Ekleme ve (Adım 8'de) düzenleme için aynı form, farklı Server Action ile kullanılır.
  action: (
    state: ApplicationFormState,
    formData: FormData,
  ) => Promise<ApplicationFormState>;
  initialValues?: Partial<Record<ApplicationField, string>>;
  submitLabel: string;
  pendingLabel: string;
};

export function ApplicationForm({
  action,
  initialValues = {},
  submitLabel,
  pendingLabel,
}: ApplicationFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  // Hata sonrası kullanıcının yazdıkları, yoksa başlangıç değerleri gösterilir.
  const values = state.values ?? initialValues;
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <FormError message={state.error} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Şirket"
          name="company"
          required
          placeholder="Örn. Acme A.Ş."
          defaultValue={values.company}
          errors={errors.company}
        />
        <FormField
          label="Pozisyon"
          name="jobTitle"
          required
          placeholder="Örn. Frontend Geliştirici"
          defaultValue={values.jobTitle}
          errors={errors.jobTitle}
        />
      </div>

      <FormField
        label="İlan bağlantısı"
        name="jobUrl"
        type="url"
        placeholder="https://..."
        defaultValue={values.jobUrl}
        errors={errors.jobUrl}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label="Durum"
          name="status"
          required
          options={statusOptions}
          defaultValue={values.status ?? ApplicationStatus.SAVED}
          errors={errors.status}
        />
        <FormField
          label="Başvuru tarihi"
          name="appliedAt"
          type="date"
          hint="Henüz başvurmadıysan boş bırakabilirsin."
          defaultValue={values.appliedAt}
          errors={errors.appliedAt}
        />
      </div>

      <StatusHelp />

      <TextareaField
        label="İlan metni"
        name="jobDescription"
        rows={8}
        placeholder="İlan metnini buraya yapıştırabilirsin."
        defaultValue={values.jobDescription}
        errors={errors.jobDescription}
      />

      <TextareaField
        label="Notlar"
        name="notes"
        rows={4}
        placeholder="Görüştüğün kişi, maaş beklentisi, hatırlatmalar..."
        defaultValue={values.notes}
        errors={errors.notes}
      />

      <div className="flex items-center justify-end gap-3">
        <Link
          href="/applications"
          className="rounded-md px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Vazgeç
        </Link>
        <SubmitButton pending={pending} pendingText={pendingLabel}>
          {submitLabel}
        </SubmitButton>
      </div>
    </form>
  );
}
