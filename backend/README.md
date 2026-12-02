# Kampüs Etkinlikleri — Sprint 10 (Kayıt, Giriş, JWT ve Sahiplik)

Bu proje, Kampüs Etkinlikleri uygulamasının Node.js, Express, MongoDB / Mongoose, `bcryptjs` ve `jsonwebtoken` ile geliştirilmiş REST API backend servisidir.

## Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleme
```bash
cd backend
npm install
```

### 2. Ortam Değişkenleri (.env)
Kök dizindeki `.env.example` dosyasını kopyalayarak `.env` oluşturun:
```bash
cp .env.example .env
```
`.env` dosyasında aşağıdaki değişkenler tanımlanmalıdır:
```env
PORT=3000
MONGODB_URI=mongodb+srv://<kullanıcı>:<şifre>@<cluster-adresi>/kampus
JWT_SECRET=<uzun-rastgele-bir-anahtar>
JWT_EXPIRES_IN=1h
```

### 3. Veritabanını Örnek Veriyle Doldurma (Seed)
Başlangıç verilerini (seed kullanıcısı ve en az 2'si geçmiş tarihli 6 adet özgün etkinlik) veritabanına eklemek için:
```bash
npm run seed
```

### 4. Geliştirme Sunucusunu Başlatma
Node.js `--watch` modu ile otomatik yeniden başlatan dev komutu:
```bash
npm run dev
```

Canlı çalıştırma komutu:
```bash
npm start
```

Sunucu ayağa kalktığında:
- MongoDB bağlandı: `<cluster-adresi>/kampus`
- API: `http://localhost:3000`

---

## REST API Sözleşmesi

| Yöntem | Uç Nokta | Amaç | Yetki | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Sunucu sağlık kontrolü ve öğrenci no | Herkese açık | `200 OK` | — |
| **POST** | `/auth/register` | Yeni kullanıcı kaydı (`bcryptjs` hash) | Herkese açık | `201 Created` | `400`, `409` |
| **POST** | `/auth/login` | Kullanıcı girişi ve JWT `token` üretimi | Herkese açık | `200 OK` | `401` |
| **GET** | `/auth/me` | Token sahibi kullanıcıyı getir | Bearer Token | `200 OK` | `401` |
| **GET** | `/events` | Tüm etkinlik listesi (`?search=...&category=...`) | Herkese açık | `200 OK` | — |
| **GET** | `/events/upcoming` | Yaklaşan etkinlikler (tarihe göre sıralı) | Herkese açık | `200 OK` | — |
| **GET** | `/events/:id` | MongoDB `_id`sine göre tek bir etkinliği getir | Herkese açık | `200 OK` | `404` |
| **POST** | `/events` | Yeni etkinlik oluştur (`owner` token'dan alınır) | Bearer Token | `201 Created` | `400`, `401` |
| **PATCH** | `/events/:id` | Etkinlik güncelle (yalnızca sahibi) | Bearer Token | `200 OK` | `400`, `401`, `403`, `404` |
| **DELETE** | `/events/:id` | Etkinlik sil (yalnızca sahibi, gövdesiz yanıt) | Bearer Token | `204 No Content` | `401`, `403`, `404` |

---

## Durum Kodları (HTTP Status Codes)

- **200 OK:** İstek başarıyla karşılandı.
- **201 Created:** Yeni kullanıcı veya etkinlik başarıyla oluşturuldu.
- **204 No Content:** Silme işlemi başarılı, yanıt gövdesi yok (`res.status(204).end()`).
- **400 Bad Request:** Eksik alan, kısa parola, şema doğrulama veya değiştirilemez alan ihlali.
- **401 Unauthorized:** Token yok, bozuk, `Bearer ` öneki eksik, süresi dolmuş ya da giriş bilgileri hatalı.
- **403 Forbidden:** Geçerli token mevcut ancak kaynak başka bir kullanıcıya ait.
- **404 Not Found:** Kaynak veya rota bulunamadı.
- **409 Conflict:** E-posta adresi zaten kayıtlı.
- **500 Internal Server Error:** Sunucu içi beklenmeyen hata.

### Standart Hata Yanıtı Formatı
```json
{
  "error": {
    "message": "Event not found"
  }
}
```

---

Hasan Basri Kaplan · 2311012812 · 2026
