# İş Başvuru Takipçisi

İş başvurularını tek bir yerden takip etmek için geliştirdiğim bir web uygulaması. Başvurular bir Kanban panosunda durumlarına göre sütunlara ayrılır. Başvuru ilerledikçe kartı sürükleyip bir sonraki sütuna bırakmak yeterli.

> Proje geliştirme aşamasında. Yol haritası aşağıda.

## Özellikler

- **Kanban panosu:** Başvurular beş sütunda durur: Kaydedildi, Başvuruldu, Mülakat, Teklif ve Reddedildi. Kartları sürükle-bırak ile sütunlar arasında taşıyabilir ya da aynı sütunda sıralayabilirsin. Sıra veritabanına kaydedilir.
  - Fare, dokunmatik ekran ve klavyeyle çalışır. Ekran okuyucular için Türkçe duyurular var.
  - Kart ekranda anında taşınır. Sunucu kaydı başarısız olursa kart eski yerine döner ve bir hata mesajı gösterilir.
- **Liste görünümü:** Bütün başvurular tablo halinde, en yenisi en üstte.
- **Başvuru yönetimi:** Başvuru ekleme, düzenleme ve silme. Bir başvuruda şirket, pozisyon, ilan linki, ilan metni, durum, başvuru tarihi ve notlar tutulur.
- **Hesap sistemi:** E-posta ve şifreyle kayıt olunur. Kayıttan sonra e-posta adresine 6 haneli bir doğrulama kodu gönderilir.

## Güvenlik

- **Veri sahipliği:** Her veritabanı sorgusu, kaydın giriş yapan kullanıcıya ait olup olmadığını kontrol eder. Kullanıcı bilgisi her zaman oturumdan alınır, istekten gelen değere güvenilmez.
- **Sunucuda doğrulama:** Formlardan ve isteklerden gelen her veri sunucuda [Zod](https://zod.dev) ile doğrulanır. Şemada olmayan alanlar atılır.
- **Deneme sınırı (rate limiting):** Giriş, kayıt ve kod gönderme işlemlerinde art arda yapılabilecek deneme sayısı sınırlıdır.
- **Doğrulama kodları:** Kodlar veritabanında hash'lenmiş olarak saklanır, 10 dakika geçerlidir ve en fazla 5 kez denenebilir.
- **Hesap tespitine karşı koruma:** Kayıtlı bir e-postayla tekrar kayıt olunmaya çalışıldığında da aynı yanıt döner. Böylece bir e-postanın sistemde kayıtlı olup olmadığı dışarıdan anlaşılamaz.

## Teknolojiler

| Alan | Teknoloji |
| --- | --- |
| Arayüz ve sunucu | [Next.js](https://nextjs.org) (App Router, Server Actions), React, TypeScript |
| Stil | Tailwind CSS |
| Veritabanı | PostgreSQL, [Prisma](https://www.prisma.io) |
| Giriş sistemi | [Better Auth](https://www.better-auth.com) (e-posta + şifre, e-posta OTP) |
| E-posta | [Resend](https://resend.com) |
| Sürükle-bırak | [dnd-kit](https://dndkit.com) |
| Doğrulama | Zod |

## Kurulum (yerelde çalıştırma)

Gerekenler: Node.js 24, PostgreSQL 17 ve Git. Aşağıdaki komutlar macOS ve Homebrew için yazıldı.

1. Depoyu klonla ve bağımlılıkları kur:

   ```bash
   git clone https://github.com/yasin19arslan/job-tracker.git
   cd job-tracker/web
   npm install
   ```

2. Veritabanını oluştur:

   ```bash
   createdb job_tracker
   ```

3. Ortam değişkenlerini ayarla. Örnek dosyayı kopyala ve `.env` içindeki değerleri doldur:

   ```bash
   cp .env.example .env
   ```

   | Değişken | Açıklama |
   | --- | --- |
   | `DATABASE_URL` | PostgreSQL bağlantı adresi |
   | `BETTER_AUTH_SECRET` | Oturumlar için gizli anahtar. `openssl rand -base64 32` ile üretebilirsin. |
   | `BETTER_AUTH_URL` | Uygulamanın adresi. Yerelde `http://localhost:3000` |
   | `RESEND_API_KEY` | Resend API anahtarı. Yerelde boş bırakılabilir: doğrulama kodu terminale yazılır. |
   | `EMAIL_FROM` | Doğrulama e-postalarının gönderen adresi |

4. Veritabanı tablolarını oluştur:

   ```bash
   npx prisma migrate dev
   ```

5. Geliştirme sunucusunu başlat ve tarayıcıda [http://localhost:3000](http://localhost:3000) adresini aç:

   ```bash
   npm run dev
   ```

### Komutlar

`web/` klasörü içinde çalıştırılır.

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Canlı ortam için derler |
| `npm run start` | Derlenmiş uygulamayı çalıştırır |
| `npm run lint` | Kod kurallarını kontrol eder (ESLint) |
| `npx prisma studio` | Veritabanını tarayıcıda görüntüler |

## Klasör yapısı

```
web/
├── prisma/            Veritabanı şeması ve migration'lar
└── src/
    ├── app/           Sayfalar (giriş/kayıt ve uygulama sayfaları ayrı gruplarda)
    ├── components/    Arayüz bileşenleri (kanban, başvurular, giriş, ortak UI)
    └── lib/
        ├── actions/       Server Actions (ekleme, düzenleme, silme, kart taşıma)
        ├── data/          Veritabanından okuma katmanı (her sorgu kullanıcıya göre filtrelenir)
        ├── validations/   Zod şemaları
        └── kanban.ts      Kart taşıma mantığı (hem tarayıcıda hem sunucuda kullanılır)
```

## Yol haritası

- [x] Kurulum, giriş sistemi, başvuru ekleme/listeleme/düzenleme/silme
- [x] E-posta doğrulama ve güvenlik iyileştirmeleri
- [x] Kanban panosu (sürükle-bırak)
- [ ] İlk canlıya alma
- [ ] AI ile ilan ve CV analizi: ilan metnini CV ile karşılaştırıp eksik becerileri ve olası mülakat sorularını çıkarma (Python, FastAPI)
- [ ] İstatistikler ve hatırlatmalar
- [ ] Testler, Docker, CI
