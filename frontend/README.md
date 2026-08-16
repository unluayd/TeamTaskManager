# Team Task Manager Frontend

Bu klasor, Team Task Manager REST API'sini kullanan modern web arayuzunu icerir. Uygulama React ve Vite ile; arayuz Tailwind CSS, shadcn/ui ve Lucide ikonlari ile gelistirilmistir.

## Arayuz Ozellikleri

- Canli API verisiyle dashboard metrikleri
- Toplam, bekleyen, devam eden ve tamamlanan gorev kartlari
- Gorev ekleme ve duzenleme modal formu
- Silme onay modali
- Baslik veya aciklama ile anahtar kelime arama
- Durum ve oncelik filtreleri
- Siralama ve sayfalama kontrolleri
- Yuklenme iskeletleri, bos durum ve API hata bildirimi
- Mobil uyumlu gorev tablosu

## Teknolojiler

- React 19
- Vite
- Tailwind CSS v4
- shadcn/ui
- Radix UI
- Lucide React

## Klasor Yapisi

```text
frontend/
├── src/
│   ├── components/
│   │   ├── ui/            shadcn/ui bilesenleri
│   │   ├── MetricCard.jsx
│   │   ├── StatusBadge.jsx
│   │   ├── TaskDialog.jsx
│   │   └── TaskTable.jsx
│   ├── lib/utils.js       Tailwind sinif birlestirme yardimcisi
│   ├── services/api.js    REST API istemcisi
│   ├── App.jsx            Dashboard ve gorev yonetim akisi
│   ├── index.css          Tailwind ve tema tokenlari
│   └── main.jsx           React uygulama girisi
├── .env.example
├── components.json        shadcn/ui yapilandirmasi
├── jsconfig.json          @ import aliasi
└── vite.config.js         Vite, React ve Tailwind ayarlari
```

## Kurulum

```bash
npm install
```

## Gelistirme Sunucusu

```bash
npm run dev
```

Vite terminalde yerel adresi gosterir. Genellikle `http://localhost:5173` veya `http://127.0.0.1:5173` kullanilir.

## Ortam Degiskenleri

Frontend, API adresini `VITE_API_URL` degiskeninden okur. `.env.example` dosyasini referans alarak `.env` olusturabilirsiniz:

```text
VITE_API_URL=http://localhost:5000/api
```

Bu deger tanimlanmazsa ayni adres varsayilan olarak kullanilir. Frontend'i baslatmadan once backend'in calistigindan emin olun.

## Komutlar

| Komut | Aciklama |
| --- | --- |
| `npm run dev` | Vite gelistirme sunucusunu baslatir. |
| `npm run build` | Uretim paketi olusturur. |
| `npm run preview` | Uretim paketini yerel olarak onizler. |
| `npm run lint` | Oxlint ile kaynak kodu kontrolu yapar. |

## API Ile Iletisim

`src/services/api.js` dosyasi API isteklerini yonetir. Arayuz asagidaki davranislari backend endpointlerine baglar:

- Gorev listesi ve rapor ozetini paralel yukleme
- Filtreleme, siralama ve sayfalama
- Anahtar kelime ile arama
- Gorev olusturma, guncelleme ve silme

Backend endpointleri ve veri formati icin [API_DOKUMANTASYONU.md](../docs/API_DOKUMANTASYONU.md) belgesine bakin.

## Stil Sistemi

Tailwind CSS, Vite eklentisiyle yapilandirilmistir. shadcn/ui bilesenleri `src/components/ui` dizininde tutulur. Yeni bir shadcn/ui bileseni eklemek icin frontend klasorunde ornek olarak su komut kullanilabilir:

```bash
npx shadcn@latest add <bilesen-adi>
```

`@/` import aliasi `src` dizinine isaret eder. Ornek:

```js
import { Button } from "@/components/ui/button";
```

## Uretim Derlemesi

```bash
npm run build
```

Derleme sonucu `dist` dizininde olusur. Teslim oncesinde bu komutun basariyla tamamlandigini kontrol edin.

## Test Ekran Goruntuleri

Frontend manuel testlerinde alinan ekran goruntuleri proje kokundeki [test-ekran-goruntuleri](../test-ekran-goruntuleri) dizininde bulunur. Bu kanitlar, arayuzun backend API ile birlikte calistigini gosterir.

### Dashboard ve Gorev Listesi

| Dosya | Test Aciklamasi |
| --- | --- |
| [20-frontend-dashboard-genel-gorunum.png](../test-ekran-goruntuleri/20-frontend-dashboard-genel-gorunum.png) | Dashboard basligi, filtre alanlari ve durum metriklerinin genel gorunumu. |
| [21-frontend-gorev-listesi-ve-sayfalama.png](../test-ekran-goruntuleri/21-frontend-gorev-listesi-ve-sayfalama.png) | Gorev tablosunun baslangic bolumu, satir eylemleri ve sayfalama yapisi. |
| [22-frontend-gorev-listesi-devam-1.png](../test-ekran-goruntuleri/22-frontend-gorev-listesi-devam-1.png) | Gorev listesinin devam eden satirlari. |
| [23-frontend-gorev-listesi-devam-2-sayfalama.png](../test-ekran-goruntuleri/23-frontend-gorev-listesi-devam-2-sayfalama.png) | Gorev listesinin son bolumu ve sayfalama kontrolleri. |

### Gorev Olusturma ve Arama

| Dosya | Test Aciklamasi |
| --- | --- |
| [24-frontend-yeni-gorev-formu.png](../test-ekran-goruntuleri/24-frontend-yeni-gorev-formu.png) | Yeni gorev olusturma formu, alanlar ve acilir listeler. |
| [25-frontend-gorev-olusturma-sonucu.png](../test-ekran-goruntuleri/25-frontend-gorev-olusturma-sonucu.png) | Formdan kaydedilen yeni gorevin listenin ustunde gorunmesi. |
| [26-frontend-arama-filtre-alani.png](../test-ekran-goruntuleri/26-frontend-arama-filtre-alani.png) | Anahtar kelime arama alaninda `frontend` degerinin kullanilmasi. |
| [27-frontend-arama-sonuc-listesi.png](../test-ekran-goruntuleri/27-frontend-arama-sonuc-listesi.png) | Anahtar kelimeye uyan filtrelenmis gorev listesi. |

### Filtreleme, Guncelleme ve Silme

| Dosya | Test Aciklamasi |
| --- | --- |
| [28-frontend-durum-oncelik-filtreleri.png](../test-ekran-goruntuleri/28-frontend-durum-oncelik-filtreleri.png) | Durum ve oncelik filtrelerinin birlikte secilmesi. |
| [29-frontend-durum-oncelik-filtre-sonucu.png](../test-ekran-goruntuleri/29-frontend-durum-oncelik-filtre-sonucu.png) | Birlesik filtre sonucunda goruntulenen gorevler. |
| [30-frontend-gorev-guncelleme-formu.png](../test-ekran-goruntuleri/30-frontend-gorev-guncelleme-formu.png) | Gorev duzenleme formunda guncellenen alanlar. |
| [31-frontend-gorev-guncelleme-sonucu.png](../test-ekran-goruntuleri/31-frontend-gorev-guncelleme-sonucu.png) | Guncellenen gorevin liste ve durum bilgisindeki degisiklik. |
| [32-frontend-gorev-silme-onayi.png](../test-ekran-goruntuleri/32-frontend-gorev-silme-onayi.png) | Gorev silme onay penceresi ve geri alinamaz islem uyarisi. |
| [33-frontend-gorev-silme-sonucu.png](../test-ekran-goruntuleri/33-frontend-gorev-silme-sonucu.png) | Silinen gorevin listeden kalkmasi ve metriklerin guncellenmesi. |
