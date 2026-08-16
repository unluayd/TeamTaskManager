# Asama 5 - Frontend Altyapisi ve API Entegrasyonu

## Amac

Bu asamada Team Task Manager icin React ve Vite tabanli frontend uygulamasi olusturuldu. Ilk ekran, backend API'sinden gorev ozetini ve son guncellenen gorevleri okuyarak operasyon odakli bir dashboard sunar.

## Kurulan Teknolojiler

| Teknoloji | Kullanimi |
| --- | --- |
| React | Bilesen tabanli kullanici arayuzu olusturur. |
| Vite | Gelistirme sunucusu ve uretim derlemesini saglar. |
| Tailwind CSS v4 | Utility siniflariyla responsive ve tutarli stil katmani saglar. |
| shadcn/ui | Yeniden kullanilabilir Button, Card, Badge ve Skeleton bilesenlerini saglar. |
| Fetch API | Backend REST API ile HTTP iletisimini saglar. |

## Frontend Yapisi

```text
frontend/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── badge.jsx
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   └── skeleton.jsx
│   │   ├── MetricCard.jsx
│   │   ├── StatusBadge.jsx
│   │   └── TaskTable.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── components.json
├── jsconfig.json
└── package.json
```

## Modern Arayuz Katmani

Tailwind CSS, `@tailwindcss/vite` eklentisiyle Vite'a baglandi. shadcn/ui tarafinda `Button`, `Card`, `Badge` ve `Skeleton` bilesenleri resmi CLI ile projeye eklendi.

- Dashboard metrikleri shadcn `Card` bilesenleriyle sunulur.
- Gorev durumlari ve oncelikleri shadcn `Badge` bilesenleriyle goruntulenir.
- Yenileme islemi shadcn `Button` ile kullanici tarafindan baslatilabilir.
- Ilk veri yuklemesinde shadcn `Skeleton` gorunumu kullanilir.
- `lucide-react` ikonlari dashboard metrikleri ve yenileme eyleminde kullanilir.
- `@/` aliasi, `vite.config.js` ve `jsconfig.json` dosyalarinda `src` dizinine eslenir.

## API Entegrasyonu

`src/services/api.js`, asagidaki API isteklerini paralel calistirir:

```text
GET /api/tasks?sort=updatedAt&order=desc&page=1&limit=8
GET /api/reports/summary
```

API temel adresi `.env` dosyasindan okunur. Ornek ayar `frontend/.env.example` dosyasinda bulunur:

```text
VITE_API_URL=http://localhost:5000/api
```

Ortam degiskeni ayarlanmamissa frontend, yerel gelistirme icin ayni adresi varsayilan olarak kullanir.

## Dashboard Davranisi

- Uygulama acildiginda gorev listesi ve ozet rapor paralel olarak yuklenir.
- Toplam, bekleyen, devam eden ve tamamlanan gorev sayilari metrik kartlarinda goruntulenir.
- En son guncellenen sekiz gorev; sorumlu, oncelik, durum ve guncellenme zamani ile tabloda listelenir.
- API erisilemezse ekranda aciklayici hata alani gorunur.
- Veri yuklenirken kullaniciya yuklenme durumu gosterilir.

Bu asama sadece veri goruntuleme ve API istemci altyapisini kapsar. Gorev ekleme, guncelleme, silme, filtreleme kontrolleri ve sayfalama arayuzu sonraki asamada eklenecektir.

## Calistirma

Iki ayri terminalde proje kokunden asagidaki komutlar calistirilir:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Varsayilan adresler:

- Backend API: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## Dogrulama

`npm run build` komutu frontend dizininde basariyla calisti. Vite, React bilesenlerini, Tailwind CSS'i ve shadcn/ui bilesenlerini hata olmadan uretim paketine donusturdu.

Canli entegrasyon kontrolunde frontend ana sayfasi, `GET /api/tasks` ve `GET /api/reports/summary` endpointleri `200 OK` yaniti verdi.
