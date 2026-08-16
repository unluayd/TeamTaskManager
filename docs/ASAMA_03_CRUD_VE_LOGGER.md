# Asama 3 - Zorunlu CRUD ve Logger Middleware

## Amac

Bu asamada, yonergede zorunlu tutulan gorev yonetim modulu tamamlandi. API; gorev olusturma, listeleme, detay goruntuleme, guncelleme ve silme islemlerini destekler. Her istekte method, endpoint ve zaman bilgisi terminale kaydedilir.

## Uygulama Yapisi

| Dosya | Sorumlulugu |
| --- | --- |
| `backend/src/data/tasks.js` | Gorevleri bellek ici dizide tutar ve benzersiz ID uretir. |
| `backend/src/controllers/taskController.js` | CRUD is kurallarini ve HTTP yanitlarini yonetir. |
| `backend/src/routes/taskRoutes.js` | `/api/tasks` endpointlerini controller fonksiyonlariyla esler. |
| `backend/src/middleware/logger.js` | Her istegin zamanini, methodunu ve yolunu konsola yazar. |
| `backend/src/app.js` | Logger middleware'ini ve gorev router'ini uygulamaya baglar. |

## Endpointler

### 1. Yeni Gorev Olusturma

```text
POST /api/tasks
```

Istek govdesi:

```json
{
  "title": "CRUD endpointlerini test et",
  "description": "Postman ile temel testleri yap.",
  "priority": "high",
  "assignee": "Musa",
  "status": "pending"
}
```

Basarili yanit `201 Created` durum kodunu dondurur. `status` gonderilmezse varsayilan deger `pending` olur. `id`, `createdAt` ve `updatedAt` alanlari sunucu tarafinda uretilir.

### 2. Tum Gorevleri Listeleme

```text
GET /api/tasks
```

Basarili yanit `200 OK` durum kodu ve gorev dizisini dondurur:

```json
{
  "data": []
}
```

### 3. Gorev Detayini Getirme

```text
GET /api/tasks/:id
```

Ornek: `GET /api/tasks/1`

Gorev bulunursa `200 OK`, bulunamazsa asagidaki yanitla `404 Not Found` dondurur:

```json
{
  "message": "Gorev bulunamadi."
}
```

### 4. Gorev Guncelleme

```text
PUT /api/tasks/:id
```

Guncellenmek istenen alanlar istek govdesinde gonderilir. Gonderilmeyen alanlar mevcut degerini korur.

```json
{
  "status": "completed",
  "priority": "low"
}
```

Basarili islemde `200 OK` dondurulur ve `updatedAt` alani yenilenir.

### 5. Gorev Silme

```text
DELETE /api/tasks/:id
```

Gorev silinirse `200 OK`, ilgili kimlik bulunamazsa `404 Not Found` dondurur.

## Logger Middleware

`logger` middleware'i, CORS ve JSON middleware'lerinden sonra; health ve task route'larindan once calisir. Her istek icin bu bicimde bir satir uretir:

```text
[2026-08-16T07:26:53.053Z] POST /api/tasks
```

Bu kayit; istek zamanini, HTTP methodunu ve endpoint yolunu icerir. Boylece API trafigi gelistirme sirasinda terminalden izlenebilir.

## Test Sonucu

Gercek HTTP istekleriyle asagidaki sira basariyla test edildi:

1. `POST /api/tasks` ile gorev olusturma: `201 Created`.
2. `GET /api/tasks` ile listeleme: `200 OK`.
3. `GET /api/tasks/1` ile detay: `200 OK`.
4. `PUT /api/tasks/1` ile durum ve oncelik guncelleme: `200 OK`.
5. `DELETE /api/tasks/1` ile silme: `200 OK`.
6. Silinen gorev icin `GET /api/tasks/1`: `404 Not Found`.

Test sirasindaki tum istekler logger ciktisinda goruldu.

## Sonraki Asama Siniri

Bu asamada veri dogrulama, filtreleme, arama, sayfalama, siralama ve raporlama yoktur. Bu gelismis davranislar Asama 4'te eklenecektir.
