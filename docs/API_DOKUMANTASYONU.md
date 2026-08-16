# Team Task Manager - API Dokumantasyonu

## Temel Bilgiler

| Alan | Deger |
| --- | --- |
| Temel URL | `http://localhost:5000/api` |
| Veri formati | JSON |
| Kimlik dogrulama | Yok |

## Gorev Nesnesi

```json
{
  "id": 1,
  "title": "Frontend filtrelerini ekle",
  "description": "Durum ve oncelik filtrelerini arayuze bagla.",
  "priority": "high",
  "assignee": "Musa",
  "status": "in-progress",
  "createdAt": "2026-08-16T10:00:00.000Z",
  "updatedAt": "2026-08-16T10:00:00.000Z"
}
```

Kabul edilen degerler:

- `priority`: `low`, `medium`, `high`
- `status`: `pending`, `in-progress`, `completed`

## Sistem Endpointi

### API Durumu

```text
GET /health
```

Basarili yanit: `200 OK`

## Zorunlu CRUD Endpointleri

### Gorev Olustur

```text
POST /tasks
```

```json
{
  "title": "Postman testlerini tamamla",
  "description": "Temel CRUD endpointlerini dogrula.",
  "priority": "high",
  "assignee": "Musa",
  "status": "pending"
}
```

Basarili yanit: `201 Created`. `title`, `description`, `priority` ve `assignee` alanlari zorunludur.

### Gorevleri Listele

```text
GET /tasks
```

Basarili yanit: `200 OK`

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 0,
    "totalPages": 1
  }
}
```

### Gorev Detayi

```text
GET /tasks/:id
```

Basarili yanit: `200 OK`. Gorev bulunamazsa `404 Not Found`.

### Gorev Guncelle

```text
PUT /tasks/:id
```

```json
{
  "status": "completed",
  "priority": "low"
}
```

Basarili yanit: `200 OK`. En az bir guncellenebilir alan gonderilmelidir.

### Gorev Sil

```text
DELETE /tasks/:id
```

Basarili yanit: `200 OK`. Gorev bulunamazsa `404 Not Found`.

## Gelismis Gorev Endpointleri

### Filtreleme, Siralama ve Sayfalama

```text
GET /tasks?status=pending&priority=high&assignee=Musa&page=1&limit=10&sort=updatedAt&order=desc
```

| Parametre | Aciklama |
| --- | --- |
| `status` | Durum filtresi |
| `priority` | Oncelik filtresi |
| `assignee` | Sorumlu filtresi |
| `page` | Pozitif sayfa numarasi |
| `limit` | Sayfa basina kayit sayisi |
| `sort` | `createdAt`, `updatedAt`, `title`, `priority`, `status` |
| `order` | `asc` veya `desc` |

### Anahtar Kelime ile Arama

```text
GET /tasks/search?keyword=backend
```

Arama baslik ve aciklama alanlarinda buyuk-kucuk harf duyarsiz calisir. `keyword` zorunludur.

### Sorumluya Gore Listeleme

```text
GET /tasks/assignee/Musa
```

## Raporlama Endpointleri

| Endpoint | Yanittaki ana veri |
| --- | --- |
| `GET /reports/completed` | Tamamlanan gorev sayisi |
| `GET /reports/pending` | Bekleyen gorev sayisi |
| `GET /reports/summary` | Toplam, durum ve oncelik dagilimlari |

`GET /reports/summary` ornek yaniti:

```json
{
  "data": {
    "totalTasks": 3,
    "byStatus": {
      "pending": 1,
      "in-progress": 1,
      "completed": 1
    },
    "byPriority": {
      "low": 0,
      "medium": 1,
      "high": 2
    }
  }
}
```

## Hata Kodlari

| Kod | Aciklama |
| --- | --- |
| `400` | Gecersiz form verisi veya sorgu parametresi |
| `404` | Gorev ya da endpoint bulunamadi |
| `500` | Beklenmeyen sunucu hatasi |
