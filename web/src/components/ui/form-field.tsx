import { inputClassName } from "@/components/ui/field-styles";
import { FieldWrapper, fieldAria } from "@/components/ui/field-wrapper";

type FormFieldProps = {
  label: string;
  name: string;
  type?: "text" | "email" | "password" | "url" | "date";
  autoComplete?: string;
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
        placeholder={placeholder}
        defaultValue={defaultValue}
        {...fieldAria(name, errors, hint)}
        className={inputClassName}
      />
    </FieldWrapper>
  );
}
