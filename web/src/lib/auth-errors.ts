// Better Auth'tan dönen hataları kullanıcıya gösterilecek Türkçe mesajlara çevirir.
type AuthClientError = {
  code?: string;
  message?: string;
  status: number;
};

export function getAuthErrorMessage(error: AuthClientError): string {
  // Hız sınırına takıldı (çok fazla deneme)
  if (error.status === 429) {
    return "Çok fazla deneme yaptın. Lütfen biraz bekleyip tekrar dene.";
  }

  switch (error.code) {
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "Bu e-posta adresiyle kayıtlı bir hesap zaten var.";
    case "INVALID_EMAIL_OR_PASSWORD":
      return "E-posta veya şifre hatalı.";
    case "PASSWORD_TOO_SHORT":
      return "Şifre çok kısa.";
    case "PASSWORD_TOO_LONG":
      return "Şifre çok uzun.";
    case "INVALID_EMAIL":
      return "Geçerli bir e-posta adresi girin.";
    case "EMAIL_NOT_VERIFIED":
      return "E-posta adresin henüz doğrulanmadı.";
    case "INVALID_OTP":
      return "Kod hatalı. Lütfen kontrol edip tekrar dene.";
    case "OTP_EXPIRED":
      return "Kodun süresi doldu. Yeni kod iste.";
    case "TOO_MANY_ATTEMPTS":
      return "Çok fazla yanlış kod girildi. Yeni kod iste.";
    case "INVALID_NAME":
      // Bu mesaj bizim sunucu hook'umuzdan zaten Türkçe geliyor.
      return error.message ?? "Geçersiz ad.";
    default:
      return "Bir hata oluştu. Lütfen tekrar deneyin.";
  }
}
