# Asama 6 - Frontend Gelismis Islemler

## Amac

Bu asamada dashboard, sadece veri gosteren bir ekrandan tam bir gorev yonetim arayuzune donusturuldu. Kullanici; gorev ekleyebilir, duzenleyebilir, silebilir, arayabilir, filtreleyebilir, siralayabilir ve sayfalar arasinda gezinebilir.

## Uygulanan Islemler

| Islem | Arayuz Davranisi | API Baglantisi |
| --- | --- | --- |
| Gorev ekleme | `Yeni gorev` butonu form modalini acar. | `POST /api/tasks` |
| Gorev duzenleme | Satirdaki kalem ikonu mevcut veriyle formu acar. | `PUT /api/tasks/:id` |
| Gorev silme | Cop kutusu ikonu onay modalini acar. | `DELETE /api/tasks/:id` |
| Arama | Baslik veya aciklama alaninda anahtar kelime arar. | `GET /api/tasks/search?keyword=...` |
| Filtreleme | Durum ve oncelik secimleriyle listeyi daraltir. | `GET /api/tasks?...` |
| Siralama | Son guncellenen, yeni eklenen, baslik ve oncelik siralarini sunar. | `sort`, `order` parametreleri |
| Sayfalama | Onceki ve sonraki sayfa dugmeleriyle listeyi gezdirir. | `page`, `limit` parametreleri |

## Form Kurallari

Gorev formunda asagidaki alanlar bulunur:

- Gorev basligi
- Aciklama
- Sorumlu
- Oncelik: `low`, `medium`, `high`
- Durum: `pending`, `in-progress`, `completed`

Alanlar backend validation middleware'i ile uyumludur. API hata mesaji donerse, mesaj dashboard uzerindeki hata alaninda goruntulenir.

## Kullanilan UI Bilesenleri

- shadcn `Dialog`: gorev olusturma ve duzenleme formu
- shadcn `AlertDialog`: geri alinamayan silme islemi icin onay
- shadcn `Input`, `Select`, `Textarea`: filtre ve form alanlari
- shadcn `Button`: komutlar, sayfalama ve satir eylemleri
- shadcn `Badge`: oncelik ve durum etiketleri
- `lucide-react`: arama, ekleme, duzenleme, silme, yenileme ve sayfalama ikonlari

## CORS Duzeltmesi

Tarayici kontrolunde frontend `http://127.0.0.1:5173` adresinden acildiginda backend'in sadece `http://localhost:5173` origin'ine izin verdigi goruldu. `backend/src/app.js` dosyasindaki CORS allowlist'i her iki yerel gelistirme adresini kabul edecek sekilde guncellendi:

```text
http://localhost:5173
http://127.0.0.1:5173
```

Bu duzeltmeden sonra dashboard, `127.0.0.1` adresinden API verisini basariyla yukledi.

## Tarayici Testi

Canli Vite sayfasinda asagidaki uc tan uca senaryo basariyla calistirildi:

1. `Tarayici entegrasyon testi` adli gorev form ile olusturuldu.
2. Dashboard toplam ve bekleyen metrikleri `1` olarak guncellendi, gorev tabloda gorundu.
3. `entegrasyon` anahtar kelimesiyle arama filtresi uygulandi ve gorev listede kaldi.
4. Gorev duzenleme modalinda baslik `Tarayici entegrasyon testi guncellendi` olarak degistirildi.
5. Silme onay modalindan gorev kalici olarak silindi.
6. Dashboard metrikleri ve liste tekrar `0` durumuna dondu.

## Sonraki Asama

Uygulamanin backend ve frontend fonksiyonel kapsami tamamlanmistir. Son asamada Postman koleksiyonu, test senaryolari, README dosyalari ve teslim dokumantasyonu hazirlanacaktir.
