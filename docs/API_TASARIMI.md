# Team Task Manager - Veri Modeli ve API Tasarimi

## Gorev Veri Modeli

Her gorev asagidaki alanlardan olusur:

| Alan | Tip | Zorunlu | Aciklama |
| --- | --- | --- | --- |
| `id` | number | Evet | Sunucu tarafindan uretilen benzersiz gorev kimligi. |
| `title` | string | Evet | Gorevin kisa basligi. |
| `description` | string | Evet | Gorevin aciklamasi. |
| `priority` | string | Evet | `low`, `medium` veya `high` degerlerinden biri. |
| `assignee` | string | Evet | Gorevden sorumlu calisanin adi. |
| `status` | string | Hayir | `pending`, `in-progress` veya `completed`; varsayilan deger `pending`. |
| `createdAt` | string | Evet | ISO 8601 biciminde olusturulma zamani. |
| `updatedAt` | string | Evet | ISO 8601 biciminde son guncellenme zamani. |

### Ornek Gorev

```json
{
  "id": 1,
  "title": "API endpointlerini olustur",
  "description": "Gorev yonetimi icin CRUD endpointlerini gelistir.",
  "priority": "high",
  "assignee": "Musa",
  "status": "in-progress",
  "createdAt": "2026-08-16T10:00:00.000Z",
  "updatedAt": "2026-08-16T10:00:00.000Z"
}
```

## Ortak Yanit Bicimi

Basarili yanitlar, ilgili veriyle birlikte uygun `2xx` HTTP durum kodunu kullanir. Hata yanitlari asagidaki bicimdedir:

```json
{
  "message": "Gorev bulunamadi."
}
```

## Endpointler

| Method | Endpoint | Amac | Durum |
| --- | --- | --- | --- |
| `GET` | `/api/health` | API'nin calistigini kontrol eder. | Temel |
| `POST` | `/api/tasks` | Yeni gorev olusturur. | Zorunlu |
| `GET` | `/api/tasks` | Gorevleri listeler; filtreleme, sayfalama ve siralama destekler. | Zorunlu + Ileri |
| `GET` | `/api/tasks/search?keyword=...` | Anahtar kelime ile gorev arar. | Ileri |
| `GET` | `/api/tasks/assignee/:assignee` | Sorumluya ait gorevleri listeler. | Ileri |
| `GET` | `/api/tasks/:id` | Tek gorevin ayrintisini getirir. | Zorunlu |
| `PUT` | `/api/tasks/:id` | Bir gorevi gunceller. | Zorunlu |
| `DELETE` | `/api/tasks/:id` | Bir gorevi siler. | Zorunlu |
| `GET` | `/api/reports/completed` | Tamamlanan gorev sayisini getirir. | Ileri |
| `GET` | `/api/reports/pending` | Bekleyen gorev sayisini getirir. | Ileri |
| `GET` | `/api/reports/summary` | Toplamlar ile durum ve oncelik dagilimlarini getirir. | Ileri |

## Listeleme Sorgu Parametreleri

`GET /api/tasks` endpoint'i asagidaki parametreleri birlikte kabul eder:

| Parametre | Ornek | Aciklama |
| --- | --- | --- |
| `status` | `completed` | Duruma gore filtreler. |
| `priority` | `high` | Oncelige gore filtreler. |
| `assignee` | `Musa` | Sorumluya gore filtreler. |
| `page` | `1` | Sayfa numarasini belirler. |
| `limit` | `10` | Bir sayfadaki kayit sayisini belirler. |
| `sort` | `createdAt` | Siralanacak alani belirler. |
| `order` | `desc` | Siralama yonunu belirler; `asc` veya `desc`. |

Ornek istek:

```text
GET /api/tasks?status=pending&priority=high&page=1&limit=10&sort=createdAt&order=desc
```

## HTTP Durum Kodlari

| Kod | Kullanim |
| --- | --- |
| `200 OK` | Basarili okuma, guncelleme veya silme islemi. |
| `201 Created` | Basarili gorev olusturma islemi. |
| `400 Bad Request` | Validation veya sorgu parametresi hatasi. |
| `404 Not Found` | Istek yapilan gorev ya da route bulunamadiginda. |
| `500 Internal Server Error` | Beklenmeyen sunucu hatasi. |
