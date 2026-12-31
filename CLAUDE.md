# İş Başvuru Takipçisi

AI destekli iş başvuru takip uygulaması. Kullanıcı başvurularını Kanban panosunda takip eder; ilan metnini yapıştırınca AI, CV ile karşılaştırıp eksik becerileri ve olası mülakat sorularını çıkarır.

Amaç: hem gerçekten kullanılan bir araç hem de CV'de gösterilecek bir portföy projesi.

## Geliştirici ve çalışma şekli

- Bilgisayar mühendisliği yeni mezunu. React, MERN/PERN, Python, JavaScript ve biraz SQL biliyor. TypeScript, Next.js ve FastAPI'de yeni olabilir.
- Türkçe, samimi, kısa ve net konuş. Önemli İngilizce terimlerin yanına kısaca Türkçesini yaz.
- Bir şeyi neden yaptığımızı sade bir dille anlat. Bildiği temel konuları uzatma, yeni konularda adım adım git.
- Küçük adımlarla ilerle. Her adımın sonunda ne yapıldığını ve nasıl test edileceğini söyle, sonraki adıma geçmeden onay al.
- Yeni bir bağımlılık (paket) eklemeden önce ne işe yaradığını tek cümleyle açıkla.

## Ortam

- MacBook Air M2, macOS, Apple Silicon (arm64), zsh, VS Code
- Kurulumlar mümkünse Homebrew ile. Windows komutu verme.

## Teknolojiler

- Web: Next.js (App Router), TypeScript, Tailwind CSS
- Veritabanı: PostgreSQL, Prisma (ORM: veritabanını kodla yönetme aracı)
- Giriş: Better Auth, e-posta ve şifre ile
- AI servisi: Python, FastAPI (yalnızca 3. aşamada eklenecek)
- Paketlerin güncel kararlı sürümlerini kullan, kurulumda resmi dokümana bak.

## Klasör yapısı

```
web/          Next.js uygulaması (arayüz, API, veritabanı)
ai-service/   FastAPI servisi (3. aşamada oluşturulacak)
```

## Veri modeli (ilk taslak)

- User: giriş kütüphanesinin oluşturduğu tablolar
- Application: id, userId, company, jobTitle, jobUrl, jobDescription, status, sortOrder (Kanban sütunundaki sıra), notes, appliedAt, createdAt, updatedAt
- status değerleri: SAVED, APPLIED, INTERVIEW, OFFER, REJECTED
- Resume ve Analysis tabloları 3. aşamada eklenecek

## Yol haritası

- [ ] 1. Kurulum, giriş sistemi, başvuru ekleme/listeleme/düzenleme/silme
- [ ] 2. Kanban panosu (sürükle-bırak), ardından ilk canlıya alma
- [ ] 3. AI ile ilan ve CV analizi
- [ ] 4. İstatistikler ve hatırlatmalar
- [ ] 5. Testleri genişletme, Docker, CI, README

Sıradaki aşamaya ait özellikleri erkenden ekleme. Bir aşama bitince kutusunu işaretle.

## Kod kuralları

- Değişken, fonksiyon ve dosya isimleri İngilizce; yorumlar Türkçe. Arayüz metinleri Türkçe.
- TypeScript strict modda, `any` kullanma.
- Dışarıdan gelen her veriyi sunucuda doğrula (Zod).
- Her veritabanı sorgusunda kaydın giriş yapan kullanıcıya ait olduğunu kontrol et.
- Gizli anahtarları `.env` içinde tut, Git'e ekleme. Örnek değerler için `.env.example` oluştur.
- Commit mesajları kısa ve İngilizce olsun (ör. `feat: add application form`).
