# Team Task Manager Backend

Bu klasor, Team Task Manager uygulamasinin Node.js ve Express.js ile gelistirilmis REST API katmanini icerir. API; gorev CRUD islemlerini, validation middleware'ini, logger middleware'ini, gelismis sorgulari ve raporlama endpointlerini saglar.

## Teknolojiler

- Node.js
- Express.js
- CORS
- dotenv
- nodemon

## Klasor Yapisi

```text
backend/
├── src/
│   ├── controllers/   Gorev ve rapor is kurallari
│   ├── data/          Bellek ici gorev verisi
│   ├── middleware/    Logger, validation ve hata yonetimi
│   ├── routes/        HTTP route tanimlari
│   ├── utils/         Sorgu, hata ve sabit deger yardimcilari
│   ├── app.js         Express middleware ve route yapilandirmasi
│   └── server.js      HTTP sunucusu giris noktasi
├── .env.example
├── package.json
└── README.md
```

## Kurulum

```bash
npm install
```

## Calistirma

Gelistirme modunda nodemon ile calistirmak icin:

```bash
npm run dev
```

Normal Node.js calistirma komutu:

```bash
npm start
```

Varsayilan API adresi `http://localhost:5000` olur.

## Ortam Degiskenleri

`.env.example` dosyasini referans alarak `.env` dosyasi olusturabilirsiniz:

```text
PORT=5000
CLIENT_URL=http://localhost:5173
```

`CLIENT_URL` belirtilmezse bu varsayilan kullanilir. API, gelistirme sirasinda `http://127.0.0.1:5173` origin'ini de kabul eder.

## Endpoint Ozeti

| Method | Endpoint | Aciklama |
| --- | --- | --- |
| `GET` | `/api/health` | API calisma durumunu dondurur. |
| `POST` | `/api/tasks` | Yeni gorev olusturur. |
| `GET` | `/api/tasks` | Gorevleri listeler, filtreler ve sayfalar. |
| `GET` | `/api/tasks/:id` | Tek gorev detayini dondurur. |
| `PUT` | `/api/tasks/:id` | Gorevi gunceller. |
| `DELETE` | `/api/tasks/:id` | Gorevi siler. |
| `GET` | `/api/tasks/search?keyword=...` | Anahtar kelime ile arar. |
| `GET` | `/api/tasks/assignee/:assignee` | Sorumluya gore listeler. |
| `GET` | `/api/reports/completed` | Tamamlanan gorev sayisini dondurur. |
| `GET` | `/api/reports/pending` | Bekleyen gorev sayisini dondurur. |
| `GET` | `/api/reports/summary` | Genel gorev ozetini dondurur. |

Tum endpoint detaylari icin proje kokundeki [API_DOKUMANTASYONU.md](../docs/API_DOKUMANTASYONU.md) belgesine bakin.

## Middleware Davranisi

### Logger

Her istek terminale asagidaki bicimde yazilir:

```text
[2026-08-16T10:00:00.000Z] POST /api/tasks
```

### Validation

Gorev olusturma ve guncelleme istekleri; baslik, aciklama, sorumlu, oncelik ve durum degerlerini denetler. Gecersiz isteklerde `400 Bad Request` ve aciklayici JSON yaniti dondurur.

### Hata Yonetimi

Tanimlanmayan endpointler `404` JSON yaniti dondurur. Route katmanindan gelen istemci hatalari merkezi hata middleware'i tarafindan yonetilir.

## Veri Saklama

Gorevler veritabani yerine `src/data/tasks.js` dosyasindaki bellek ici dizide tutulur. Sunucu yeniden baslatildiginda kayitlar silinir. Bu tercih, projenin Node.js, Express, routing, middleware ve CRUD egitim hedeflerine odaklanmasini saglar.

## Test

1. Sunucuyu `npm run dev` ile baslatin.
2. [Postman koleksiyonunu](../postman/TeamTaskManager.postman_collection.json) Postman'e import edin.
3. Zorunlu CRUD klasorundaki istekleri sirayla calistirin.
4. Gelismis Ozellikler ve Raporlar klasorleriyle ek endpointleri dogrulayin.

Yazili test adimlari icin [TEST_SENARYOLARI.md](../docs/TEST_SENARYOLARI.md) belgesine bakin.

## Test Ekran Goruntuleri

Postman ile yapilan backend testlerinin ekran goruntuleri proje kokundeki [test-ekran-goruntuleri](../test-ekran-goruntuleri) dizininde bulunur.

### Sistem ve Zorunlu CRUD Kanitlari

| Dosya | Test Aciklamasi |
| --- | --- |
| [01-api-durumu-200-ok.png](../test-ekran-goruntuleri/01-api-durumu-200-ok.png) | `GET /api/health` isteginin `200 OK` yaniti. |
| [02-gorev-olusturma-201-created.png](../test-ekran-goruntuleri/02-gorev-olusturma-201-created.png) | `POST /api/tasks` ile gorev olusturma ve `201 Created` yaniti. |
| [03-gorevleri-listeleme-200-ok.png](../test-ekran-goruntuleri/03-gorevleri-listeleme-200-ok.png) | Ilk sayfadaki gorevlerin `GET /api/tasks` ile listelenmesi. |
| [04-gorevleri-listeleme-sayfa-2-200-ok.png](../test-ekran-goruntuleri/04-gorevleri-listeleme-sayfa-2-200-ok.png) | Ikinci sayfa gorev listesinin getirilmesi. |
| [05-gorev-detayi-200-ok.png](../test-ekran-goruntuleri/05-gorev-detayi-200-ok.png) | Belirli bir gorevin kimlik bilgisiyle getirilmesi. |
| [06-gorev-guncelleme-200-ok.png](../test-ekran-goruntuleri/06-gorev-guncelleme-200-ok.png) | `PUT /api/tasks/:id` ile gorev alanlarinin guncellenmesi. |
| [07-gorev-silme-200-ok.png](../test-ekran-goruntuleri/07-gorev-silme-200-ok.png) | `DELETE /api/tasks/:id` ile gorevin silinmesi. |
| [08-silinen-gorev-liste-dogrulama-200-ok.png](../test-ekran-goruntuleri/08-silinen-gorev-liste-dogrulama-200-ok.png) | Silinen gorevin listede artik bulunmadiginin kaniti. |
| [09-silinen-gorev-detay-404-not-found.png](../test-ekran-goruntuleri/09-silinen-gorev-detay-404-not-found.png) | Silinen gorev icin detay endpointinin `404 Not Found` yaniti. |

### Validation ve Gelismis API Kanitlari

| Dosya | Test Aciklamasi |
| --- | --- |
| [10-validation-hatasi-400-bad-request.png](../test-ekran-goruntuleri/10-validation-hatasi-400-bad-request.png) | Eksik alanlarla gonderilen istekte validation middleware'in `400 Bad Request` yaniti. |
| [11-duruma-gore-filtreleme-completed-200-ok.png](../test-ekran-goruntuleri/11-duruma-gore-filtreleme-completed-200-ok.png) | `status=completed` filtresinin uygulanmasi. |
| [12-oncelige-gore-filtreleme-high-200-ok.png](../test-ekran-goruntuleri/12-oncelige-gore-filtreleme-high-200-ok.png) | `priority=high` filtresinin uygulanmasi. |
| [13-anahtar-kelime-arama-backend-200-ok.png](../test-ekran-goruntuleri/13-anahtar-kelime-arama-backend-200-ok.png) | `backend` anahtar kelimesiyle arama sonucu. |
| [14-sorumluya-gore-listeleme-musa-200-ok.png](../test-ekran-goruntuleri/14-sorumluya-gore-listeleme-musa-200-ok.png) | `Musa` sorumlusuna ait gorevlerin listelenmesi. |
| [15-sayfalama-limit-1-200-ok.png](../test-ekran-goruntuleri/15-sayfalama-limit-1-200-ok.png) | Bir kayitlik sayfa boyutuyla sayfalama bilgisi. |
| [16-sayfalama-limit-2-200-ok.png](../test-ekran-goruntuleri/16-sayfalama-limit-2-200-ok.png) | Iki kayitlik sayfa boyutuyla sayfalama bilgisi. |

### Raporlama Kanitlari

| Dosya | Test Aciklamasi |
| --- | --- |
| [17-tamamlanan-gorev-raporu-200-ok.png](../test-ekran-goruntuleri/17-tamamlanan-gorev-raporu-200-ok.png) | Tamamlanan gorev sayisi raporu. |
| [18-bekleyen-gorev-raporu-200-ok.png](../test-ekran-goruntuleri/18-bekleyen-gorev-raporu-200-ok.png) | Bekleyen gorev sayisi raporu. |
| [19-genel-ozet-raporu-200-ok.png](../test-ekran-goruntuleri/19-genel-ozet-raporu-200-ok.png) | Toplam, durum ve oncelik dagilimlarini gosteren genel ozet raporu. |
