# Team Task Manager - Test Senaryolari

## Postman Hazirligi

1. Postman'de [TeamTaskManager.postman_collection.json](../postman/TeamTaskManager.postman_collection.json) dosyasini import edin.
2. Koleksiyon degiskenlerindeki `baseUrl` degerinin `http://localhost:5000/api` oldugunu kontrol edin.
3. Backend sunucusunu `backend` klasorunde `npm run dev` ile baslatin.
4. Istekleri sirayla calistirin; olusturma istegi `taskId` koleksiyon degiskenini otomatik kaydeder.

## Zorunlu CRUD Testleri

| No | Istek | Beklenen Sonuc | Ekran Goruntusu |
| --- | --- | --- | --- |
| 1 | `POST /tasks` | `201 Created`, yeni gorev verisi | Alinmali |
| 2 | `GET /tasks` | `200 OK`, olusturulan gorev listede | Alinmali |
| 3 | `GET /tasks/:id` | `200 OK`, tek gorev detayi | Alinmali |
| 4 | `PUT /tasks/:id` | `200 OK`, guncellenen alanlar | Alinmali |
| 5 | `DELETE /tasks/:id` | `200 OK`, silme mesaji | Alinmali |
| 6 | `GET /tasks/:id` | `404 Not Found`, silinen gorev | Onerilir |

Teslim ekran goruntulerinde request methodu, URL, response status ve JSON response alani gorunur olmalidir.

## Logger Kontrolu

CRUD istekleri calisirken backend terminalinde asagidaki bicimde kayitlar gorunmelidir:

```text
[2026-08-16T10:00:00.000Z] POST /api/tasks
```

Method, endpoint ve zaman damgasi gorunen bir terminal ekran goruntusu kaydedin.

## Gelismis API Testleri

| Senaryo | Istek | Beklenen Sonuc |
| --- | --- | --- |
| Validation | `POST /tasks` eksik alanlarla | `400 Bad Request` |
| Durum filtresi | `GET /tasks?status=pending` | Sadece bekleyen gorevler |
| Oncelik filtresi | `GET /tasks?priority=high` | Sadece yuksek oncelikler |
| Arama | `GET /tasks/search?keyword=backend` | Baslik/aciklamada eslesen kayitlar |
| Sorumlu | `GET /tasks/assignee/Musa` | Musa'ya ait gorevler |
| Sayfalama | `GET /tasks?page=1&limit=1` | `pagination` bilgisi |
| Rapor | `GET /reports/summary` | Durum ve oncelik dagilimlari |

## Frontend Manuel Testi

| No | Adim | Beklenen Sonuc |
| --- | --- | --- |
| 1 | `http://localhost:5173` adresini ac | Dashboard yuklenir |
| 2 | `Yeni gorev` ile gecerli formu kaydet | Kartlar ve tablo guncellenir |
| 3 | Arama metni girip `Uygula` sec | Uygun gorevler gorunur |
| 4 | Kalem ikonu ile gorevi duzenle | Tablo satiri guncellenir |
| 5 | Cop kutusu ile silme onayini ver | Gorev listeden kalkar |
| 6 | Dar ekran genisliginde kontrol et | Filtreler ve tablo tasmaz |
