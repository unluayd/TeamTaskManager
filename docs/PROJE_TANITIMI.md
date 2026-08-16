# Team Task Manager - Proje Tanitimi

## Amac

Team Task Manager, bir yazilim ekibinin projelerindeki gorevleri merkezi bir noktadan yonetmesini saglayan istemci-sunucu uygulamasidir. Uygulama; gorev olusturma, atama, durum takibi, onceliklendirme, filtreleme, arama, sayfalama ve raporlama ihtiyaclarini karsilar.

## Senaryo

Bir yazilim sirketi, ekip uyelerinin sorumluluklarini ve proje kapsamindaki islerin ilerlemesini takip etmek istemektedir. Ekip yoneticisi yeni gorevler olusturur, gorevleri bir calisana atar ve ilerleme durumunu izler. Ekip uyeleri de kendi sorumluluklarindaki isleri goruntuleyip guncelleyebilir.

## Kapsam

Proje iki uygulamadan olusur:

- `backend`: Node.js ve Express.js ile gelistirilecek REST API.
- `frontend`: REST API'yi kullanan React ve Vite tabanli kullanici arayuzu.

Backend, yonergedeki zorunlu CRUD ve logger middleware gereksinimlerinin yaninda tum istege bagli bolumleri de kapsar: validation middleware, filtreleme, arama, sayfalama, siralama ve raporlama servisleri.

## Temel Sistem Ozellikleri

- Yeni gorev olusturma, listeleme, detay goruntuleme, guncelleme ve silme
- Gorevleri durum, oncelik ve sorumluya gore filtreleme
- Baslik ve aciklama alanlarinda anahtar kelime ile arama
- Sayfalama ve olusturulma tarihine gore siralama
- Tamamlanan, bekleyen ve genel durum raporlari
- Istek methodu, endpoint'i ve zaman damgasini kaydeden logger middleware
- Eksik ya da gecersiz gorev verisini aciklayici hata mesajlariyla reddeden validation middleware
- Dashboard, gorev yonetimi, filtreleme ve raporlama ekranlarini sunan frontend

## Teknoloji Kararlari

| Alan | Teknoloji | Gerekce |
| --- | --- | --- |
| Backend | Node.js, Express.js | Egitim kapsamindaki REST API ve middleware hedefleriyle uyumludur. |
| Frontend | React, Vite | Bilesen tabanli arayuz ve hizli gelistirme ortami sunar. |
| Veri saklama | Bellek ici JavaScript dizisi | Veritabani kurulumu gerektirmeden CRUD ve API mantigina odaklanmayi saglar. |
| API iletisimi | JSON ve HTTP | REST mimarisinin standart veri alisveris bicimidir. |

> Not: Veriler sunucu yeniden baslatildiginda sifirlanir. Bu karar, projenin mevcut egitim kapsamina uygun basit bir veri yonetimi secimidir.
