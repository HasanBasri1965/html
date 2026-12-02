# Kampüs Etkinlikleri — Full-Stack (Sprint 5 & Sprint 10)

**Frontend Canlı Link (Vercel):** https://hasanbasrikaplan-frontend.vercel.app/

**GitHub Deposu:** https://github.com/HasanBasri1965/html

---

## Proje Yapısı

```
kampus-etkinlik/
├── frontend/                  # React + TypeScript + Vite (localhost:5173)
│   └── src/
│       ├── components/        # EventCard, EventDetail, EventFilter, EventList, EventForm, Layout
│       ├── context/           # EventsContext (Global State & CRUD)
│       ├── data/              # Başlangıç etkinlik verileri
│       └── pages/             # 10 React Router sayfası
├── backend/                   # Node.js + Express + MongoDB REST API (localhost:3000)
│   ├── src/
│   │   ├── app.js             # Express app, middleware ve route bağlantıları
│   │   ├── server.js          # DB bağlantısı, JWT_SECRET kontrolü ve port dinleme
│   │   ├── seed.js            # MongoDB seed çalıştırma script'i (seed kullanıcısı + etkinlikler)
│   │   ├── config/            # database.js (Mongoose bağlantı modülü)
│   │   ├── middleware/        # auth.js (Bearer JWT doğrulama middleware'i)
│   │   ├── utils/             # date.js (GG-AA-YYYY tarih parse & formatlama)
│   │   ├── models/            # event-model.js, user-model.js (Mongoose Schema & Model)
│   │   ├── routes/            # auth-routes.js, event-routes.js
│   │   ├── controllers/       # auth-controller.js, event-controller.js
│   │   └── data/              # seed-events.js (Özgün başlangıç etkinlikleri, geçmiş & gelecek tarihli)
│   ├── requests/              # kampus-api.json & run-results.json
│   ├── .env.example           # Örnek çevre değişkenleri (PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN)
│   ├── .gitignore             # node_modules ve .env koruması
│   └── README.md              # Backend REST API sözleşmesi ve dokümantasyonu
```

---

## Backend — Sprint 10 (Kayıt, Giriş, JWT ve Sahiplik)

Backend, verileri MongoDB Atlas üzerinde saklayan; `bcryptjs` ile parola hash'leme ve `jsonwebtoken` ile kimlik doğrulama / sahiplik kontrolü yapan REST API servisidir.

### REST API Uç Noktaları

| Yöntem | Uç Nokta | Açıklama | Yetki | Yanıt Kodu |
|:---|:---|:---|:---|:---|
| **GET** | `/health` | Sağlık kontrolü ve öğrenci no (`2311012812`) | Herkese açık | `200 OK` |
| **POST** | `/auth/register` | Yeni kullanıcı kaydı (`name`, `email`, `password`) | Herkese açık | `201 Created` / `400` / `409` |
| **POST** | `/auth/login` | Giriş yap ve JWT `token` al | Herkese açık | `200 OK` / `401 Unauthorized` |
| **GET** | `/auth/me` | Giriş yapmış kullanıcının profilini getir | Bearer Token | `200 OK` / `401 Unauthorized` |
| **GET** | `/events` | Tüm etkinlik listesi (`?search=...&category=...`) | Herkese açık | `200 OK` |
| **GET** | `/events/upcoming` | Yaklaşan etkinlikler (tarihe göre sıralı) | Herkese açık | `200 OK` |
| **GET** | `/events/:id` | MongoDB `_id` ile tekil etkinlik detayı | Herkese açık | `200 OK` / `404 Not Found` |
| **POST** | `/events` | Yeni etkinlik ekleme (`owner` token'dan alınır) | Bearer Token | `201 Created` / `400` / `401` |
| **PATCH** | `/events/:id` | Etkinlik güncelleme (yalnızca `owner`) | Bearer Token | `200 OK` / `400` / `401` / `403` / `404` |
| **DELETE** | `/events/:id` | Etkinlik silme (yalnızca `owner`) | Bearer Token | `204 No Content` / `401` / `403` / `404` |

### Backend Çalıştırma

```bash
cd backend
npm install
npm run seed  # Veritabanını seed kullanıcısı ve 6 özgün etkinlikle doldurur
npm run dev   # Geliştirme sunucusunu başlatır
```

---

## Frontend — Sprint 5 (React + TypeScript + React Router)

Bu projede `react-router-dom` v7 kullanılarak **10 ayrı route** tanımlanmıştır:

| # | Yol (Path) | Sayfa Bileşeni | Açıklama |
|---|-----------|----------------|----------|
| 1 | `/` | `HomePage` | Ana sayfa — Yaklaşan 2 etkinliği listeler |
| 2 | `/events` | `EventsPage` | Tüm etkinlikler — Arama ve kategori filtreleme |
| 3 | `/events/:id` | `EventDetailPage` | Etkinlik detayı — Künyesi, afiş görseli ve açıklama |
| 4 | `/admin` | `AdminPage` | Yönetim paneli — Tablo ile listeleme, düzenle/sil butonları |
| 5 | `/admin/new` | `AddEventPage` | Yeni etkinlik ekleme formu (doğrulamalı) |
| 6 | `/admin/:id/edit` | `EditEventPage` | Mevcut etkinliği güncelleme formu |
| 7 | `/login` | `LoginPage` | Giriş yap formu (e-posta & şifre doğrulama) |
| 8 | `/register` | `RegisterPage` | Kayıt ol formu (ad soyad, e-posta, şifre, şifre tekrar) |
| 9 | `/forgot-password` | `ForgotPasswordPage` | Şifremi unuttum — e-posta ile bağlantı gönderme |
| 10 | `*` | `NotFoundPage` | 404 Sayfa Bulunamadı |

---

Hasan Basri Kaplan · 2311012812 · 2026
