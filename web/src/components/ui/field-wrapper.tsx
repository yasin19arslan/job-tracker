type FieldWrapperProps = {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  errors?: string[];
  children: React.ReactNode;
};

// Etiket, açıklama ve hata mesajını tüm alan türleri için aynı şekilde çizer.
export function FieldWrapper({
  label,
  name,
  required,
  hint,
  errors,
  children,
}: FieldWrapperProps) {
  const hasError = errors !== undefined && errors.length > 0;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {hint && !hasError && (
        <p id={`${name}-hint`} className="text-xs text-zinc-500">
          {hint}
        </p>
      )}
      {hasError && (
        <p id={`${name}-error`} className="text-sm text-red-600 dark:text-red-400">
          {errors[0]}
        </p>
      )}
    </div>
  );
}

// Input'un aria özelliklerini hata/açıklama durumuna göre üretir.
export function fieldAria(name: string, errors?: string[], hint?: string) {
  const hasError = errors !== undefined && errors.length > 0;
  const describedBy = hasError ? `${name}-error` : hint ? `${name}-hint` : undefined;
  return { "aria-invalid": hasError, "aria-describedby": describedBy };
}
