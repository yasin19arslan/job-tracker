// Giriş ve kayıt formlarının durum tipi: genel hata, alan bazlı hatalar
// ve kullanıcının tekrar yazmak zorunda kalmaması için girdiği değerler.
export type AuthFormState = {
  error?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "password", string[]>>;
  values?: { name?: string; email?: string };
};

export function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}
