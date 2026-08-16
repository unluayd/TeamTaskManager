# Team Task Manager - Kullanım Kilavuzu

Bu kilavuz, Team Task Manager REST API'sinin bir web arayuzu veya baska bir JavaScript istemcisi ile nasil kullanilacagini adim adim aciklar.

## 1. Backend Sunucusunu Baslatma

Proje kokunden backend klasorune gecin ve sunucuyu baslatin:

```bash
cd backend
npm install
npm run dev
```

Basarili baslatma sonrasi API adresi asagidaki olur:

```text
http://localhost:5000/api
```

Sunucunun calistigini kontrol etmek icin tarayicida veya Postman'de bu istegi gonderin:

```text
GET http://localhost:5000/api/health
```

Beklenen yanit:

```json
{
  "message": "Team Task Manager API calisiyor.",
  "timestamp": "2026-08-16T10:00:00.000Z"
}
```

## 2. Frontend Uygulamasini API'ye Baglama

Frontend API adresini ortam degiskeni ile yonetir. `frontend/.env.example` dosyasini temel alarak `frontend/.env` dosyasi olusturun:

```text
VITE_API_URL=http://localhost:5000/api
```

Ardindan frontend klasorunde su komutlari calistirin:

```bash
cd frontend
npm install
npm run dev
```

Vite terminalde genellikle `http://localhost:5173` veya `http://127.0.0.1:5173` adresini gosterir. Backend, iki yerel adresten gelen API istekleri icin CORS izni verir.

## 3. Temel Fetch Yardimcisi

Asagidaki fonksiyon, JSON yanitlarini okumak ve hata yanitlarini yonetmek icin kullanilabilir:

```js
const apiBaseUrl = "http://localhost:5000/api";

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${apiBaseUrl}${endpoint}`, options);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || "API istegi basarisiz oldu.");
  }

  return payload;
}
```

Projede ayni mantik [api.js](../frontend/src/services/api.js) dosyasinda uygulanmistir.

## 4. Gorev Listeleme

Tum gorevleri getirmek icin:

```js
const result = await apiRequest("/tasks?page=1&limit=10&sort=updatedAt&order=desc");

console.log(result.data);
console.log(result.pagination);
```

Yanitta iki ana alan bulunur:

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

### Filtreleme Ornegi

```js
const result = await apiRequest(
  "/tasks?status=pending&priority=high&assignee=Musa&page=1&limit=10"
);
```

Kullanilabilen parametreler:

| Parametre    | Ornek Deger   | Aciklama                              |
| ------------ | ------------- | ------------------------------------- |
| `status`   | `pending`   | Duruma gore filtreler.                |
| `priority` | `high`      | Oncelige gore filtreler.              |
| `assignee` | `Musa`      | Sorumluya gore filtreler.             |
| `page`     | `1`         | Sayfa numarasini belirler.            |
| `limit`    | `10`        | Sayfa basina kayit sayisini belirler. |
| `sort`     | `updatedAt` | Siralanacak alanı belirler.          |
| `order`    | `desc`      | Siralama yonunu belirler.             |

## 5. Gorev Olusturma

Yeni gorev olusturmak icin `POST /tasks` endpointine JSON body gonderilir:

```js
const createdTask = await apiRequest("/tasks", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "API entegrasyonunu tamamla",
    description: "Frontend tarafindaki fetch isteklerini bagla.",
    priority: "high",
    assignee: "Musa",
    status: "pending"
  })
});

console.log(createdTask.data);
```

Zorunlu alanlar:

- `title`
- `description`
- `priority`
- `assignee`

`status` gonderilmezse varsayilan deger `pending` olur.

## 6. Gorev Guncelleme

Guncellenecek alanlari `PUT /tasks/:id` endpointine gonderin:

```js
const updatedTask = await apiRequest("/tasks/1", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    status: "completed",
    priority: "low"
  })
});

console.log(updatedTask.data);
```

Gonderilmeyen alanlar mevcut degerini korur. Bos bir request body gonderilemez.

## 7. Gorev Silme

Bir gorevi silmek icin:

```js
await apiRequest("/tasks/1", {
  method: "DELETE"
});
```

Basarili silme islemi `200 OK` durum kodu ile doner.

## 8. Arama ve Raporlama

### Anahtar Kelime ile Arama

```js
const searchResult = await apiRequest("/tasks/search?keyword=backend");
```

Arama gorevin baslik ve aciklama alanlarinda calisir.

### Genel Ozet Raporu

```js
const summary = await apiRequest("/reports/summary");

console.log(summary.data.totalTasks);
console.log(summary.data.byStatus);
console.log(summary.data.byPriority);
```

Ek rapor endpointleri:

```text
GET /reports/completed
GET /reports/pending
```

## 9. Hata Yonetimi

API basarisiz isteklerde uygun HTTP durum kodu ve JSON hata mesaji dondurur.

| Durum Kodu | Anlami                          | Ornek                     |
| ---------- | ------------------------------- | ------------------------- |
| `400`    | Gecersiz form veya sorgu verisi | Eksik`title` gondermek  |
| `404`    | Gorev veya endpoint bulunamadi  | Olmayan bir gorev kimligi |
| `500`    | Beklenmeyen sunucu hatasi       | Sunucu tarafli hata       |

Frontend tarafinda `try/catch` kullanarak hatayi kullaniciya gosterebilirsiniz:

```js
try {
  await apiRequest("/tasks", requestOptions);
} catch (error) {
  console.error(error.message);
}
```

## 10. Postman ile Entegrasyon Testi

Hazir Postman koleksiyonu [TeamTaskManager.postman_collection.json](../postman/TeamTaskManager.postman_collection.json) dosyasindadir.

1. Postman'de **Import** secenegini acin.
2. Koleksiyon dosyasini secin.
3. `baseUrl` degerinin `http://localhost:5000/api` oldugunu kontrol edin.
4. `Zorunlu CRUD` klasorundaki istekleri sirasiyla calistirin.

Tum endpointlerin ayrintili listesi icin [API_DOKUMANTASYONU.md](API_DOKUMANTASYONU.md), test kontrol listesi icin [TEST_SENARYOLARI.md](TEST_SENARYOLARI.md) belgesine bakin.
