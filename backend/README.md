# Kampüs Etkinlikleri — Sprint 9 (Tam CRUD: PATCH, DELETE ve Sorgular)

Bu proje, Kampüs Etkinlikleri uygulamasının Node.js, Express ve MongoDB / Mongoose ile geliştirilmiş REST API backend servisidir.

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
```

### 3. Veritabanını Örnek Veriyle Doldurma (Seed)
Başlangıç verilerini (en az 2'si geçmiş tarihli 6 adet özgün etkinlik) veritabanına eklemek için:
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

| Yöntem (Method) | Uç Nokta (Endpoint) | Amaç | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Sunucu sağlık kontrolü ve öğrenci no | `200 OK` | — |
| **GET** | `/events` | Tüm etkinlik listesi (arama: `?search=...`, filtreleme: `?category=...`) | `200 OK` | — |
| **GET** | `/events/upcoming` | Yaklaşan etkinlikler (tarihe göre sıralı, geçmiş tarihliler hariç) | `200 OK` | — |
| **GET** | `/events/:id` | MongoDB `_id`sine göre tek bir etkinliği getir | `200 OK` | `404 Not Found` |
| **POST** | `/events` | Yeni etkinlik oluştur (JSON body, "GG-AA-YYYY" tarih doğrulamalı) | `201 Created` | `400 Bad Request` |
| **PATCH** | `/events/:id` | Etkinlik güncelleme (sadece gönderilen alanlar güncellenir) | `200 OK` | `400 Bad Request`, `404 Not Found` |
| **DELETE** | `/events/:id` | Etkinlik silme (gövdesiz yanıt döner) | `204 No Content` | `404 Not Found` |

---

## Durum Kodları (HTTP Status Codes)

- **200 OK:** İstek başarıyla karşılandı.
- **201 Created:** Yeni kayıt başarıyla oluşturuldu (`_id`, `createdAt`, `updatedAt` ile döner).
- **204 No Content:** Silme işlemi başarılı, yanıt gövdesi yok (`res.status(204).end()`).
- **400 Bad Request:** Şema doğrulama veya tür dönüştürme hatası (boş body, `_id` değiştirme girişimi, geçersiz enum/tarih kısıtı ihlali).
- **404 Not Found:** Kaynak veya rota bulunamadı (geçersiz veya bulunamayan `_id` için 404 döner, 500 vermez).
- **500 Internal Server Error:** Sunucu içi beklenmeyen hata (hata yakalayıcı middleware ile yönetilir).

### Standart Hata Yanıtı Formatı
Tüm hata durumlarında API tutarlı JSON formatı döner:
```json
{
  "error": {
    "message": "Event not found"
  }
}
```

---

## Test İstekleri ve Collection Runner

API'yi otomatik test etmek için 18 istek ve 45 assertion içeren testler `backend/requests/kampus-api.json` ve `https://webdersi.vercel.app/test.json` koleksiyonunda yer almaktadır.

Test sonuçları `backend/requests/run-results.json` dosyasında dışa aktarılmıştır:
- **Toplam İstek:** 18
- **Toplam Test:** 45 (45 passed, 0 failed, 0 error)

### Newman ile Test Etme:
Backend çalışırken terminalde:
```bash
newman run https://webdersi.vercel.app/test.json
```

---

Hasan Basri Kaplan · 2311012812 · 2026
