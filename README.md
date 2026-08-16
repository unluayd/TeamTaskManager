# Team Task Manager

Team Task Manager, yazilim ekiplerinin gorevlerini merkezi olarak yonetmesi icin gelistirilmis full-stack bir gorev ve proje yonetim uygulamasidir. Uygulama; REST API, modern web arayuzu, gorev takibi, filtreleme, arama, sayfalama ve raporlama gibi ozelliklerle ekiplerin is akisini duzenlemeyi hedefler.

## Proje Yapisi

```text
TeamTaskManager/
├── backend/       Express.js REST API
├── frontend/      React, Vite, Tailwind CSS ve shadcn/ui arayuzu
├── docs/          Proje, API, test ve gelistirme dokumanlari
├── postman/       Postman test koleksiyonu
└── README.md      Tum proje icin kurulum ve kullanim rehberi
```

## Temel Ozellikler

- Gorev olusturma, listeleme, detay goruntuleme, guncelleme ve silme
- Method, endpoint ve zaman damgasini yazan logger middleware
- Form verisi validation middleware'i ve merkezi hata yonetimi
- Durum, oncelik ve sorumlu filtreleri
- Anahtar kelime arama, siralama ve sayfalama
- Tamamlanan, bekleyen ve genel ozet raporlari
- Tailwind CSS ve shadcn/ui ile responsive gorev yonetim arayuzu
- Postman koleksiyonu ve yazili test senaryolari

## Gereksinimler

- Node.js 20 veya daha yeni bir surum
- npm 10 veya daha yeni bir surum
- Postman (API test ve ekran goruntuleri icin)

## Hizli Baslangic

Proje kokunde iki ayri terminal acin.

### Backend'i calistirma

```bash
cd backend
npm install
npm run dev
```

API varsayilan olarak `http://localhost:5000` adresinde calisir. Calisma durumunu kontrol etmek icin su istegi gonderin:

```text
GET http://localhost:5000/api/health
```

### Frontend'i calistirma

```bash
cd frontend
npm install
npm run dev
```

Arayuz varsayilan olarak `http://localhost:5173` adresinde calisir. Vite bazen `http://127.0.0.1:5173` adresini gosterebilir; backend her iki yerel adrese CORS izni verir.

## Ortam Degiskenleri

Ornek ortam degiskenleri ilgili uygulama klasorlerinde bulunur:

```text
backend/.env.example
frontend/.env.example
```

Gerekli gorurseniz bu dosyalari `.env` olarak kopyalayip yerel ayarlarinizi girebilirsiniz. Varsayilan degerler, gelistirme ortami icin yeterlidir.

## Test ve Derleme

Frontend uretim derlemesini dogrulamak icin:

```bash
cd frontend
npm run build
```

API testleri icin [Postman koleksiyonunu](postman/TeamTaskManager.postman_collection.json) Postman'e import edin. Koleksiyonun `baseUrl` degiskeni varsayilan olarak `http://localhost:5000/api` degerini kullanir.

## Test Ekran Goruntuleri

Manuel backend ve frontend testleri sirasinda alinan tum kanitlar [test-ekran-goruntuleri](test-ekran-goruntuleri) dizininde bulunur.

| Test Alani | Kanit | Aciklama |
| --- | --- | --- |
| Backend API | [01-api-durumu-200-ok.png](test-ekran-goruntuleri/01-api-durumu-200-ok.png) | API saglik kontrolunun `200 OK` yaniti. |
| Backend CRUD | [02-gorev-olusturma-201-created.png](test-ekran-goruntuleri/02-gorev-olusturma-201-created.png) | Yeni gorev olusturma isleminin `201 Created` yaniti. |
| Backend CRUD | [03-gorevleri-listeleme-200-ok.png](test-ekran-goruntuleri/03-gorevleri-listeleme-200-ok.png) | Gorev listesinin basarili olarak getirilmesi. |
| Backend CRUD | [05-gorev-detayi-200-ok.png](test-ekran-goruntuleri/05-gorev-detayi-200-ok.png) | Tek gorev detay endpointinin `200 OK` yaniti. |
| Backend CRUD | [06-gorev-guncelleme-200-ok.png](test-ekran-goruntuleri/06-gorev-guncelleme-200-ok.png) | Gorev guncelleme isleminin basarili yaniti. |
| Backend CRUD | [07-gorev-silme-200-ok.png](test-ekran-goruntuleri/07-gorev-silme-200-ok.png) | Gorev silme isleminin basarili yaniti. |
| Frontend | [20-frontend-dashboard-genel-gorunum.png](test-ekran-goruntuleri/20-frontend-dashboard-genel-gorunum.png) | Dashboard, filtre alanlari ve metrik kartlari. |
| Frontend | [25-frontend-gorev-olusturma-sonucu.png](test-ekran-goruntuleri/25-frontend-gorev-olusturma-sonucu.png) | Frontend formu ile olusturulan gorevin listeye yansimasi. |
| Frontend | [31-frontend-gorev-guncelleme-sonucu.png](test-ekran-goruntuleri/31-frontend-gorev-guncelleme-sonucu.png) | Frontend uzerinden guncellenen gorevin liste sonucu. |
| Frontend | [33-frontend-gorev-silme-sonucu.png](test-ekran-goruntuleri/33-frontend-gorev-silme-sonucu.png) | Silinen gorevden sonra listenin ve metriklerin guncellenmesi. |

Backend ekran goruntulerinin tam listesi [backend/README.md](backend/README.md), frontend ekran goruntulerinin tam listesi ise [frontend/README.md](frontend/README.md) dosyasında yer alir.

## Dokumantasyon

- [PROJE_TANITIMI.md](docs/PROJE_TANITIMI.md)
- [API_TASARIMI.md](docs/API_TASARIMI.md)
- [API_DOKUMANTASYONU.md](docs/API_DOKUMANTASYONU.md)
- [TEST_SENARYOLARI.md](docs/TEST_SENARYOLARI.md)
- [KULLANIM_KILAVUZU.md](docs/KULLANIM_KILAVUZU.md)
- [GELISTIRME_ASAMALARI.md](docs/GELISTIRME_ASAMALARI.md)
- [ASAMA_07_TESLIM.md](docs/ASAMA_07_TESLIM.md)

## Onemli Notlar

- Gorev verileri egitim kapsamina uygun olarak bellek ici JavaScript dizisinde tutulur.
- Backend yeniden baslatildiginda gorev verileri sifirlanir.
- Postman ekran goruntuleri, teslimde temel CRUD islemlerinin calistigini gostermek icin ayrica alinmalidir.
- Backend ayrintilari icin [backend/README.md](backend/README.md), arayuz ayrintilari icin [frontend/README.md](frontend/README.md) dosyalarina bakin.
