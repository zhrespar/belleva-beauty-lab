<div align="center">

# Belleva Beauty Lab

**Kendinize ayırdığınız en güzel zaman**

İstanbul Maslak 1453'teki güzellik merkezi Belleva Beauty Lab'in web sitesi.<br>
Kavisli bir duvarda yürünen 3B galeri, 14 sayfa, sıfır bağımlılık.

**[Siteyi canlı görün](https://zhrespar.github.io/belleva-beauty-lab/)**

<img src="docs/ekranlar/ana-sayfa.jpg" alt="Belleva ana sayfası: krem zeminde, turuncu kavisli duvara asılı hizmet fotoğrafları" width="100%">

</div>

## Tasarım

Ana sayfa bir galeri gibi çalışır. Hizmetler kavisli bir duvara asılıdır; ziyaretçi kaydırdıkça ya da sürükledikçe duvar boyunca yürür. Yakındaki kareler videoysa oynamaya başlar.

### Hizmetler

Her hizmet, paletle uyumlu bir görselle kemerli bir çerçevede durur.

<img src="docs/ekranlar/hizmetler.jpg" alt="Belleva'da neler yapıyoruz bölümü: tırnak, kaş ve kirpik için kemerli görseller" width="100%">

### Hizmet sayfası ve fiyat listesi

<table>
<tr>
<td width="50%"><img src="docs/ekranlar/tirnak-sayfasi.jpg" alt="Tırnak hizmet sayfası"></td>
<td width="50%"><img src="docs/ekranlar/fiyat-listesi.jpg" alt="Güncel fiyat listesi sayfası"></td>
</tr>
</table>

### Diğer hizmetler

Her hizmet sayfasının altında kartlar soldan sağa akar; kaydırarak, sürükleyerek ya da oklarla da gezilir.

<img src="docs/ekranlar/diger-hizmetler.jpg" alt="Diğer hizmetler: pastel zeminde akan yarı şeffaf, fotoğraflı kartlar" width="100%">

### Mobil

<table>
<tr>
<td width="33%"><img src="docs/ekranlar/mobil-ana-sayfa.jpg" alt="Mobil ana sayfa"></td>
<td width="33%"><img src="docs/ekranlar/mobil-menu.jpg" alt="Mobilde açık menü"></td>
<td width="33%"><img src="docs/ekranlar/mobil-hizmetler.jpg" alt="Mobilde hizmetler bölümü"></td>
</tr>
</table>

### Renk ve yazı

| | Renk | Kullanım |
|---|---|---|
| ![](https://img.shields.io/badge/-e14435-e14435?style=flat-square) | Belleva turuncusu | Galeri duvarı, alt bölüm, logo, başlıklar |
| ![](https://img.shields.io/badge/-fff1ec-fff1ec?style=flat-square) | Açık pembe | Hizmet sayfalarının başı; üstüne marka turuncusu gölge gibi yayılır |
| ![](https://img.shields.io/badge/-f07a5c-f07a5c?style=flat-square) | Açık turuncu | Kemer çizgileri, ışık geçişleri |
| ![](https://img.shields.io/badge/-fccdba-fccdba?style=flat-square) | Pastel | Diğer hizmetler bölümü |
| ![](https://img.shields.io/badge/-fff9f3-fff9f3?style=flat-square) | Krem | Sayfa zemini |

Başlıklar **Bellefair**, metinler **EB Garamond**. Renklerin hepsi `site/assets/style.css` dosyasının başındaki değişkenlerden değişir.

## Öne çıkanlar

- **3B galeri:** kütüphane kullanmadan, CSS 3D ve sade JavaScript ile. İçerik HTML'de de düz liste olarak bulunur, arama motorları okuyabilir.
- **SEO ve GEO:** her sayfada yapılandırılmış veri (`BeautySalon`, `Service`, `FAQPage`, `BreadcrumbList` ve diğerleri), `sitemap.xml`, `robots.txt` ve yapay zekâ aramaları için `llms.txt`.
- **Erişilebilirlik:** klavyeyle gezinme, görsel açıklamaları ve hareketi azalt tercihine uyum.
- **Ortam müziği:** üst menüdeki düğmeyle açılıp kapanır, tercih hatırlanır.
- **WhatsApp randevusu:** hizmet sayfalarında mesaj, o hizmetin adıyla hazır gelir.

## Çalıştırma

Node.js ve Python 3 yeterli, kurulacak paket yok.

```bash
node src/build.mjs
```

```bash
python3 -m http.server 4173 --directory site
```

Ardından `http://localhost:4173` adresini açın.

## İçeriği güncelleme

Metinler, hizmetler ve fiyatlar tek dosyadadır: `src/icerik.mjs`. Değişiklikten sonra `node src/build.mjs` çalıştırın. HTML dosyalarını elle düzenlemeyin, her derlemede yeniden yazılırlar.

Derleme şu durumlarda hata verip durur: eksik görsel, galeride tekrar eden görsel, fiyat listesi dışında yazılmış fiyat.

```
src/
  icerik.mjs      metinler, hizmetler, fiyatlar
  build.mjs       sayfaları üreten betik
site/             yayına hazır site
  assets/         stil, betik, görsel, video, ses
docs/ekranlar/    bu sayfadaki ekran görüntüleri
```

## Yayınlama

`site/` klasörü olduğu gibi herhangi bir statik barındırma hizmetine yüklenebilir. Bağlantılar kök dizine göre yazıldığı için site bir alan adının kökünde yayınlanmalıdır.

Yukarıdaki tanıtım linki GitHub Pages üzerindedir. `main` dalına her yüklemede kendiliğinden yenilenir ve arama motorlarına kapalıdır.

## Haklar

© 2026 Belleva Beauty Lab. Tüm hakları saklıdır. Logo, fotoğraf ve videolar izinsiz kullanılamaz.

Web tasarım ve geliştirme: **TrairX Technology**
