import { inputClassName } from "@/components/ui/field-styles";
import { FieldWrapper, fieldAria } from "@/components/ui/field-wrapper";

type TextareaFieldProps = {
  label: string;
  name: string;
  rows?: number;
  placeholder?: string;
  defaultValue?: string;
  hint?: string;
  errors?: string[];
};

export function TextareaField({
  label,
  name,
  rows = 4,
  placeholder,
  defaultValue,
  hint,
  errors,
}: TextareaFieldProps) {
  return (
    <FieldWrapper label={label} name={name} hint={hint} errors={errors}>
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        defaultValue={defaultValue}
        {...fieldAria(name, errors, hint)}
        className={`${inputClassName} resize-y`}
      />
    </FieldWrapper>
  );
}
