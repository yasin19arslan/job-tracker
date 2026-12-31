// Doğrulama bekleyen e-posta adresini sekme kapanana kadar tarayıcıda saklar.
// Adresi URL'ye koymuyoruz; kişisel bilgilerin tarayıcı geçmişine ve loglara düşmemesi için.
const KEY = "pendingVerificationEmail";

export function setPendingVerificationEmail(email: string): void {
  sessionStorage.setItem(KEY, email);
}

export function getPendingVerificationEmail(): string | null {
  return sessionStorage.getItem(KEY);
}

export function clearPendingVerificationEmail(): void {
  sessionStorage.removeItem(KEY);
}
