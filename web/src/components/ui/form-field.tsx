import { inputClassName } from "@/components/ui/field-styles";
import { FieldWrapper, fieldAria } from "@/components/ui/field-wrapper";

type FormFieldProps = {
  label: string;
  name: string;
  type?: "text" | "email" | "password" | "url" | "date";
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "email" | "url";
  maxLength?: number;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
  hint?: string;
  errors?: string[];
};

// Etiket + input + hata mesajından oluşan tekrar kullanılabilir form alanı.
export function FormField({
  label,
  name,
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
  placeholder,
  defaultValue,
  required,
  hint,
  errors,
}: FormFieldProps) {
  return (
    <FieldWrapper label={label} name={name} required={required} hint={hint} errors={errors}>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        defaultValue={defaultValue}
        {...fieldAria(name, errors, hint)}
        className={inputClassName}
      />
    </FieldWrapper>
  );
}
