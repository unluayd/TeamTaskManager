# Asama 2 - Backend Altyapisinin Kurulmasi

## Amac

Bu asamada Team Task Manager REST API'sinin calisabilecegi temel Express yapisi kuruldu. Gorev CRUD islemleri ve diger is kurallari bu altyapinin uzerine sonraki asamalarda eklenecektir.

## Olusturulan Klasor Yapisi

```text
TeamTaskManager/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── healthRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── docs/
└── .gitignore
```

## Kurulan Paketler

| Paket | Kullanimi |
| --- | --- |
| `express` | REST API, middleware ve route altyapisini saglar. |
| `cors` | Frontend uygulamasinin farkli porttan API'ye erismesini saglar. |
| `dotenv` | `PORT` ve `CLIENT_URL` gibi ortam degiskenlerini yukler. |
| `nodemon` | Gelistirme sirasinda dosya degisikliginde sunucuyu yeniden baslatir. |

## Uygulama Akisi

1. `src/server.js`, `.env` dosyasindaki degiskenleri yukler ve HTTP sunucusunu baslatir.
2. `src/app.js`, Express uygulamasini olusturur; JSON body destegi ve CORS middleware'ini ekler.
3. `src/routes/healthRoutes.js`, `/api/health` endpointini tanimlar.
4. Tanimlanmayan tum endpointler JSON biciminde `404 Not Found` yaniti alir.

## Calistirma Komutlari

Backend klasorunde asagidaki komutlar kullanilir:

```bash
npm install
npm run dev
```

Sunucu varsayilan olarak `http://localhost:5000` adresinde calisir. Calisma durumunu kontrol etmek icin su istek gonderilir:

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

## Ortam Degiskenleri

`backend/.env.example` dosyasi, yerel `.env` dosyasinda kullanilacak degiskenleri gosterir:

```text
PORT=5000
CLIENT_URL=http://localhost:5173
```

`.env` dosyasi `.gitignore` ile korunur; bu nedenle depoya eklenmez.

## Yerel CORS Adresleri

Backend, Vite gelistirme sunucusunun iki yaygin yerel adresinden gelen istekleri kabul eder:

```text
http://localhost:5173
http://127.0.0.1:5173
```

Bu ayar, tarayici uzerinden `127.0.0.1` ile acilan frontend'in CORS hatasi almadan API'ye erismesini saglar.

## Dogrulama

- Node.js surumu: `v24.14.0`
- npm surumu: `11.9.0`
- `npm install` sonucu: 99 paket kuruldu, bilinen guvenlik acigi bulunmadi.
- `GET /api/health` calisma testi: `200 OK` ve beklenen JSON yaniti alindi.
