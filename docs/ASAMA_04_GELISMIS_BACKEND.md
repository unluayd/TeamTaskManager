# Asama 4 - Gelismis Backend Ozellikleri

## Amac

Bu asamada, temel CRUD modulu uzerine veri dogrulama, gelismis gorev sorgulari ve raporlama servisleri eklendi. Hedef; frontend uygulamasinin filtreleyebilecegi, arayabilecegi ve dashboard metriklerini okuyabilecegi daha guvenilir bir API saglamaktir.

## Validation Middleware

`backend/src/middleware/validateTask.js`, gorev olusturma ve guncelleme isteklerinden once calisir.

### Gorev Olusturma Kurallari

`POST /api/tasks` isteginde asagidaki alanlar zorunludur:

- `title`: Bos olmayan metin
- `description`: Bos olmayan metin
- `assignee`: Bos olmayan metin
- `priority`: `low`, `medium` veya `high`

`status` gonderilirse `pending`, `in-progress` veya `completed` degerlerinden biri olmalidir. Gecersiz isteklerde API `400 Bad Request` dondurur:

```json
{
  "message": "Gecersiz gorev verisi gonderildi.",
  "errors": [
    "priority zorunludur."
  ]
}
```

### Gorev Guncelleme Kurallari

`PUT /api/tasks/:id` istegi en az bir guncellenebilir alan icermelidir. `title`, `description`, `priority`, `assignee` ve `status` disindaki alanlar reddedilir. Gonderilen metin alanlari bos olamaz; oncelik ve durum degerleri de kabul edilen listelerde bulunmalidir.

## Gelismis Gorev Sorgulari

### Filtreleme, Sayfalama ve Siralama

```text
GET /api/tasks?status=pending&priority=high&assignee=Musa&page=1&limit=10&sort=createdAt&order=desc
```

Desteklenen parametreler:

| Parametre | Kabul edilen deger | Aciklama |
| --- | --- | --- |
| `status` | `pending`, `in-progress`, `completed` | Durum filtresi. |
| `priority` | `low`, `medium`, `high` | Oncelik filtresi. |
| `assignee` | Metin | Sorumlu filtresi; buyuk-kucuk harf duyarsizdir. |
| `page` | Pozitif tam sayi | Sayfa numarasi; varsayilan `1`. |
| `limit` | Pozitif tam sayi | Sayfa boyutu; varsayilan `10`. |
| `sort` | `createdAt`, `updatedAt`, `title`, `priority`, `status` | Siralanacak alan. |
| `order` | `asc`, `desc` | Siralama yonu; varsayilan `asc`. |

Listeleme yaniti gorev dizisine ek olarak sayfalama bilgisini tasir:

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

### Anahtar Kelime ile Arama

```text
GET /api/tasks/search?keyword=backend
```

`keyword` zorunludur. Arama, gorevin `title` ve `description` alanlarinda buyuk-kucuk harf duyarsiz olarak yapilir.

### Sorumluya Gore Listeleme

```text
GET /api/tasks/assignee/Musa
```

Bu endpoint, URL icindeki sorumlu adi ile eslesen tum gorevleri dondurur.

## Raporlama Endpointleri

| Endpoint | Aciklama |
| --- | --- |
| `GET /api/reports/completed` | Tamamlanan gorev sayisini dondurur. |
| `GET /api/reports/pending` | Bekleyen gorev sayisini dondurur. |
| `GET /api/reports/summary` | Toplam gorev sayisini, durum ve oncelik dagilimlarini dondurur. |

Ozet rapor yaniti:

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

## Merkezi Hata Yonetimi

`errorHandler` middleware'i route katmanindan gelen hata nesnelerini JSON yanitina cevirir. Sorgu parametresi hatalari gibi bilinen istek hatalari `400` durum kodu ve aciklayici mesajla dondurulur. Beklenmeyen hatalar `500` durum kodu ile yanitlanir ve ayrintilari sadece sunucu tarafinda loglanir.

## Test Sonucu

Gercek HTTP istekleriyle asagidaki senaryolar basariyla dogrulandi:

1. Eksik zorunlu alanla gorev olusturma: `400 Bad Request`.
2. Uc gecerli gorev olusturma: `201 Created`.
3. Oncelik filtresi, tarihe gore siralama ve sayfalama: `200 OK`.
4. `backend` anahtar kelimesiyle arama: iki gorev sonucu.
5. `Musa` sorumlusuna gore listeleme: iki gorev sonucu.
6. Tamamlanan, bekleyen ve genel ozet raporlari: beklenen sayilar.
7. Gecersiz `status` sorgusu ve gecersiz `priority` guncellemesi: `400 Bad Request`.

## Sonraki Asama Siniri

Backend API kapsami bu asamayla tamamlanmistir. Sonraki asamada React ve Vite ile frontend altyapisi kurulacak; frontend, bu belgede tanimlanan API ile entegre edilecektir.
