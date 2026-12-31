import { inputClassName } from "@/components/ui/field-styles";
import { FieldWrapper, fieldAria } from "@/components/ui/field-wrapper";

type SelectFieldProps = {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  required?: boolean;
  errors?: string[];
};

export function SelectField({
  label,
  name,
  options,
  defaultValue,
  required,
  errors,
}: SelectFieldProps) {
  return (
    <FieldWrapper label={label} name={name} required={required} errors={errors}>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue}
        {...fieldAria(name, errors)}
        className={inputClassName}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
