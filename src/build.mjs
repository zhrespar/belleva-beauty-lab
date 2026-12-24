// Siteyi üretir: node src/build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isletme as I, fiyatlar, sayfalar, galeri, sunum, seritEk, anaSss } from './icerik.mjs';

const src = dirname(fileURLToPath(import.meta.url)), out = join(src, '..', 'site');
const oku = (p) => readFileSync(p, 'utf8');
const tl = (n) => n.toLocaleString('tr-TR') + ' TL';
const e = (s) => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
const duz = (s) => s.replace(/<[^>]+>/g, '');
const surum = (f) => createHash('md5').update(oku(join(out, 'assets', f))).digest('hex').slice(0, 8);
const wa = (m) => `https://wa.me/${I.wa}?text=${encodeURIComponent(m)}`;
const logo = (tam) => `<svg viewBox="${tam ? '8 8 925 394' : '8 8 925 253'}" role="img" aria-label="Belleva Beauty Lab"><path fill="currentColor" fill-rule="evenodd" d="${oku(join(src, tam ? 'logo-path.txt' : 'word-path.txt'))}"/></svg>`;
const waIkon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.9a8.1 8.1 0 1 1-4.3 15l-.4-.2-2.7.7.7-2.6-.2-.4A8.1 8.1 0 0 1 12 3.900Zm-3.400 4c-.2 0-.5.1-.7.4-.3.300-.9.900-.9 2.100 0 1.300.9 2.500 1 2.700.2.200 1.800 2.900 4.500 3.900 2.200.9 2.700.7 3.200.7.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3l-1.600-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.200-.3.200-.5.100-.3-.1-1.100-.4-2-1.300-.8-.7-1.300-1.500-1.400-1.800-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.800c-.2-.500-.4-.500-.6-.500h-.5Z"/></svg>';
const waDugme = (yazi, mesaj, cls = '') => `<a class="dugme ${cls}" href="${wa(mesaj)}" rel="noopener">${waIkon}${yazi}</a>`;
const adresSatir = `${I.adres.sokak}, ${I.adres.posta} ${I.adres.ilce}/${I.adres.il}`;
const harita = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Belleva Beauty Lab Maslak 1453 T4B Blok');

const menuHtml = (slug) => {
  const su = (x) => (x === slug ? ' aria-current="page"' : ''), hizmette = slug === 'hizmetler' || sayfalar.some((x) => x.slug === slug);
  return `<nav id="menu" aria-label="Ana menü"><div class="acilir"><a href="/hizmetler/"${su('hizmetler')}${hizmette ? ' class="icinde"' : ''}>Hizmetler</a><button type="button" aria-expanded="false" aria-controls="hizmet-menu" aria-label="Hizmet listesini aç">${ikon('<path d="m6 9 6 6 6-6"/>')}</button><ul id="hizmet-menu">${sayfalar.map((x) => `<li><a href="/${x.slug}/"${su(x.slug)}>${x.kisa}</a></li>`).join('')}</ul></div><a href="/hakkimizda/"${su('hakkimizda')}>Hakkımızda</a><a href="/fiyat-listesi/"${su('fiyat-listesi')}>Fiyat listesi</a><a href="/iletisim/"${su('iletisim')}>İletişim</a></nav>`;
};

const salon = {
  '@type': 'BeautySalon', '@id': I.site + '/#salon', name: I.ad, alternateName: 'Belleva', url: I.site + '/', telephone: I.tel,
  description: 'İstanbul Maslak 1453’te protez tırnak, kalıcı makyaj, ipek kirpik, cilt bakımı ve lazer epilasyon hizmeti veren güzellik merkezi.',
  image: I.site + '/assets/img/og.jpg', logo: I.site + '/assets/img/apple-touch-icon.png', 
  address: { '@type': 'PostalAddress', streetAddress: I.adres.sokak, addressLocality: I.adres.ilce, addressRegion: I.adres.il, postalCode: I.adres.posta, addressCountry: 'TR' },
  areaServed: ['Maslak', 'Sarıyer', 'İstanbul'].map((name) => ({ '@type': 'Place', name })), hasMap: harita, sameAs: [I.instagram],
};
const hizmetOf = (ad) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: ad } });
const sunumLd = { '@type': 'OfferCatalog', name: 'Belleva hizmetleri', itemListElement: sunum.map(([ad, sl, , liste]) => ({ '@type': 'OfferCatalog', name: ad, url: `${I.site}/${sl}/`, itemListElement: liste.map(hizmetOf) })) };
const teklif = (x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.ad },
  ...(x.ek ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: x.tl, priceCurrency: 'TRY' } } : { price: x.tl, priceCurrency: 'TRY' }) });
const katalog = (gruplar, name) => ({ '@type': 'OfferCatalog', name, itemListElement: gruplar.map((g) => ({ '@type': 'OfferCatalog', name: g.baslik, itemListElement: g.liste.map(teklif) })) });
const sssLd = (q) => ({ '@type': 'FAQPage', mainEntity: q.map(([s, c]) => ({ '@type': 'Question', name: s, acceptedAnswer: { '@type': 'Answer', text: duz(c) } })) });
const yolLd = (ad, slug, ust) => ({ '@type': 'BreadcrumbList', itemListElement: [['Ana sayfa', ''], ...(ust ? [ust] : []), [ad, slug + '/']].map(([name, y], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${I.site}/${y}` })) });

const ikon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I_TEL = ikon('<path d="M5 3h4l1.500 5-2.500 1.500a11 11 0 0 0 6.500 6.500L16 13.500l5 1.500v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>');
const I_YER = ikon('<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>');
const I_IG = ikon('<rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>');
const I_SES = ikon('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/><g class="acikken"><path d="M15.500 9a4.200 4.200 0 0 1 0 6"/><path d="M18 6.500a8 8 0 0 1 0 11"/></g><path class="kapaliyken" d="m16 9.500 5 5m0-5-5 5"/>');
const altBolum = `<footer class="alt"><div class="alt-ust">
<div><a class="alt-logo" href="/">${logo(true)}</a><p>Maslak 1453’te tırnak, kaş, kirpik, kalıcı makyaj, cilt bakımı ve lazer epilasyon. Randevular WhatsApp üzerinden.</p></div>
<nav aria-label="Hizmetler"><h2>Hizmetler</h2><ul><li><a class="vurgu" href="/hizmetler/">Tüm hizmetler</a></li>${sayfalar.map((x) => `<li><a href="/${x.slug}/">${x.kisa}</a></li>`).join('')}</ul></nav>
<div><h2>İletişim</h2><ul class="ikonlu"><li>${I_TEL}<span><a href="tel:${I.tel}">${I.telYazi}</a><small>WhatsApp ve telefon</small></span></li><li>${I_YER}<a href="${harita}" rel="noopener">${I.adres.sokak}, ${I.adres.posta} ${I.adres.ilce} / ${I.adres.il}</a></li></ul></div>
<div><h2>Sosyal medya</h2><ul class="ikonlu"><li>${I_IG}<a href="${I.instagram}" rel="noopener">@bellevabeautylab</a></li></ul></div>
</div><div class="alt-son"><p>© ${I.guncelleme.slice(0, 4)} ${I.ad}</p>
<ul><li><a href="/hakkimizda/">Hakkımızda</a></li><li><a href="/fiyat-listesi/">Fiyat listesi</a></li><li><a href="/kvkk/">KVKK ve gizlilik</a></li><li><a href="/iletisim/">Yol tarifi ve iletişim</a></li></ul>
<p class="ince">Sitedeki uygulamalar kozmetik bakım hizmetleridir ve tıbbi muayenenin yerine geçmez. Uygulama süresi ve sonucu kişiden kişiye değişir. Bazı görseller temsilidir.</p>
<p class="ince">Web tasarım ve geliştirme: <b>TrairX Technology</b></p></div></footer>`;

function sayfa({ slug, title, desc, ld, govde, noindex }) {
  const url = I.site + (slug ? `/${slug}/` : '/');
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`}
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="${I.ad}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${I.site}/assets/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ea7459">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bellefair&family=EB+Garamond:wght@400..600&display=swap">
<link rel="stylesheet" href="/assets/style.css?v=${surum('style.css')}">
<script>document.documentElement.classList.add('js')</script>
<script defer src="/assets/site.js?v=${surum('site.js')}"></script>
${ld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust cam">
<a class="logo" href="/">${logo(false)}</a>
${menuHtml(slug)}
<button class="ses" type="button" aria-pressed="false" aria-label="Müziği aç">${I_SES}</button>
${waDugme('Randevu al', slug === '' || !sayfalar.some((x) => x.slug === slug) ? 'Merhaba, Belleva’dan randevu almak istiyorum.' : `Merhaba, ${sayfalar.find((x) => x.slug === slug).kisa} için randevu almak istiyorum.`)}
<button class="menu-ac" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
</header>
<main id="icerik">
${govde}
</main>
${altBolum}
</body>
</html>
`;
}

const tablo = (g) => `<div><table class="fiyat"><caption>${g.baslik}</caption><tbody>${g.liste.map((x) => `<tr><th scope="row">${x.ad}</th><td>${tl(x.tl)}${x.ek ? `<small>${x.ek}</small>` : ''}</td></tr>`).join('')}</tbody></table>${g.not ? `<p class="not">${g.not}</p>` : ''}</div>`;
const sss = (q, cls = 'pastel') => `<section class="bolum ${cls}"><h2>Sık sorulan sorular</h2><div class="soru">${q.map(([s, c]) => `<details><summary><h3>${s}</h3></summary><p>${c}</p></details>`).join('')}</div></section>`;
const yaz = (yol, s) => { if (!yol.startsWith('fiyat-listesi') && /\d TL/.test(s)) throw new Error('Fiyat sızıntısı: ' + yol); const p = join(out, yol); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };
const varMi = (p) => { if (!existsSync(join(out, p))) throw new Error('Eksik dosya: ' + p); return '/' + p; };

/* Ana sayfa */
const medya = (d) => ({ g: varMi(`assets/img/${d}.webp`), v: existsSync(join(out, `assets/video/${d}.mp4`)) ? `/assets/video/${d}.mp4` : '' });
if (new Set(galeri.map((x) => x.dosya)).size !== galeri.length) throw new Error('Galeride tekrar eden görsel var');
const liste = `<ul>${galeri.map((x) => { const m = medya(x.dosya); return `<li data-eser data-grup="${x.grup}" data-ad="${x.ad}" data-not="${x.not}" data-alt="${e(x.alt)}" data-href="/${x.s}/" data-gorsel="${m.g}"${m.v ? ` data-video="${m.v}"` : ''}><a href="/${x.s}/"><img src="${m.g}" alt="${e(x.alt)}" width="640" height="960" loading="lazy"><b>${x.ad}</b><span>${x.not}</span></a></li>`; }).join('')}</ul>`;
const ok = (d) => `<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;

yaz('index.html', sayfa({
  slug: '', title: 'Belleva Beauty Lab | Maslak 1453 Güzellik Merkezi',
  desc: 'Maslak’ta güzellik merkezi: protez tırnak, kaş tasarımı, kalıcı makyaj, ipek kirpik, cilt bakımı ve lazer epilasyon. Randevu için WhatsApp’tan yazın.',
  ld: [{ ...salon, hasOfferCatalog: sunumLd }, { '@type': 'WebSite', '@id': I.site + '/#site', url: I.site + '/', name: I.ad, inLanguage: 'tr', publisher: { '@id': I.site + '/#salon' } }, sssLd(anaSss)],
  govde: `<section class="galeri" aria-label="Hizmet galerisi">
<div class="sahne"><div class="zemin-isik"></div><div class="kamera"><div></div></div>
<div class="karsilama"><h1>Kendinize ayırdığınız en güzel zaman</h1><p>Maslak’ta tırnak, kaş, kirpik, kalıcı makyaj ve cilt bakımı</p></div>
<div class="yurut"><div><button type="button" aria-label="Önceki kare">${ok('M18 11H4m6-6-6 6 6 6')}</button><button type="button" aria-label="Sonraki kare">${ok('M4 11h14m-6-6 6 6-6 6')}</button></div><p>Yürümek için kaydırın ya da sürükleyin</p></div></div>
<div class="liste">${liste}</div>
</section>
<section class="bolum tanit"><p>Belleva Beauty Lab, İstanbul Maslak 1453’te tırnak, kaş, kirpik, kalıcı makyaj, cilt bakımı ve lazer epilasyon hizmeti veren bir güzellik merkezidir. Her uygulama yüzünüze ve cildinize bakarak başlar.</p></section>
<section class="bolum sunum" id="hizmetler"><h2>Belleva’da neler yapıyoruz?</h2><div class="kemerler">${sunum.map(([ad, sl, soz, l, g, alt]) => `<article id="${sl}"><div class="kemer"><img src="${varMi(`assets/img/${g}.webp`)}" alt="${e(alt)}" width="900" height="1200" loading="lazy"></div><h3><a href="/${sl}/">${ad}</a></h3><p>${soz}</p><p class="kalem">${l.map((x, i) => (i && !/^(HydraFacial|BB|French)/.test(x) ? x[0].toLocaleLowerCase('tr') + x.slice(1) : x)).join(', ')}</p></article>`).join('')}</div></section>
${sss(anaSss, '')}`,
}));

/* Hizmet sayfaları */
const kart = (slug) => { const x = sunum.find((y) => y[1] === slug); const k = x ? [x[4], x[2]] : seritEk[slug]; if (!k) throw new Error('Şeritte görseli olmayan hizmet: ' + slug); return k; };
for (const s of sayfalar) {
  const videoLd = s.medya.filter(([d]) => medya(d).v).map(([d, alt, ad]) => ({ '@type': 'VideoObject', name: `${ad} | ${I.ad}`, description: alt, thumbnailUrl: `${I.site}/assets/img/${d}.webp`, contentUrl: `${I.site}/assets/video/${d}.mp4`, uploadDate: I.guncelleme }));
  
  yaz(`${s.slug}/index.html`, sayfa({
    ...s,
    ld: [salon, { '@type': 'Service', '@id': `${I.site}/${s.slug}/#hizmet`, name: s.ad, serviceType: s.kisa, description: s.cevap, url: `${I.site}/${s.slug}/`, provider: { '@id': I.site + '/#salon' }, areaServed: 'İstanbul', }, yolLd(s.kisa, s.slug, ['Hizmetler', 'hizmetler/']), sssLd(s.sss), ...videoLd],
    govde: `<section class="kunyeli${s.medya.length ? '' : ' tek'}"><div class="soz"><nav class="yol" aria-label="Sayfa yolu"><ol><li><a href="/">Ana sayfa</a></li><li><a href="/hizmetler/">Hizmetler</a></li><li aria-current="page">${s.kisa}</li></ol></nav><div><h1>${s.h1}</h1><p class="cevap">${s.cevap}</p><a class="dugme" href="/fiyat-listesi/">Fiyat listesine bak</a></div></div>
${s.medya.length ? `<div class="duvar">${s.medya.map(([d, alt, ad]) => `<figure><div class="kare">${medya(d).v ? `<video src="${medya(d).v}" poster="${medya(d).g}" muted loop playsinline preload="none" aria-label="${e(alt)}"></video>` : `<img src="${medya(d).g}" alt="${e(alt)}" width="800" height="1200">`}</div><figcaption>${ad}</figcaption></figure>`).join('')}</div>` : ''}</section>
<section class="bolum iki"><h2>${s.h2}</h2><div class="metin">${s.metin.map((p) => `<p>${p}</p>`).join('')}</div></section>
<section class="bolum iki"><h2>Nasıl ilerliyor?</h2><ol class="adim">${s.adim.map(([b, t]) => `<li><div><b>${b}</b>${t}</div></li>`).join('')}</ol></section>
${sss(s.sss)}
<section class="bolum diger"><h2>Diğer hizmetler</h2><div class="serit"><ul>${sayfalar.filter((x) => x !== s).map((x) => { const [g, soz] = kart(x.slug); return `<li><a href="/${x.slug}/" draggable="false"><img src="${varMi(`assets/img/${g}.webp`)}" alt="" width="900" height="1200" loading="lazy" draggable="false"><b>${x.kisa}</b><span>${soz}</span></a></li>`; }).join('')}</ul></div></section>`,
  }));
}

/* Fiyat listesi */
const tarih = new Date(I.guncelleme).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
yaz('fiyat-listesi/index.html', sayfa({
  slug: 'fiyat-listesi', title: 'Güncel Fiyat Listesi 2027 | Belleva Beauty Lab Maslak'.replace('2027', I.guncelleme.slice(0, 4)),
  desc: 'Belleva Beauty Lab güncel fiyat listesi: protez tırnak, kalıcı oje, kalıcı makyaj, ipek kirpik, cilt bakımı, HydraFacial ve lazer epilasyon.',
  ld: [{ ...salon, hasOfferCatalog: katalog(Object.values(fiyatlar), 'Güncel fiyat listesi') }, yolLd('Fiyat listesi', 'fiyat-listesi')],
  govde: `<section class="kunyeli tek"><div class="soz"><nav class="yol" aria-label="Sayfa yolu"><ol><li><a href="/">Ana sayfa</a></li><li aria-current="page">Fiyat listesi</li></ol></nav><div><h1>Güncel fiyat listesi</h1><p class="cevap">Belleva Beauty Lab’deki bütün hizmetlerin fiyatları bu sayfadadır. ${tarih} tarihinde güncellendi.</p></div></div></section>
<section class="bolum fiyatlar">${Object.values(fiyatlar).map(tablo).join('')}</section>`,
}));

/* Hizmetler */
yaz('hizmetler/index.html', sayfa({
  slug: 'hizmetler', title: 'Hizmetler | Belleva Beauty Lab Maslak Güzellik Merkezi',
  desc: 'Belleva Beauty Lab hizmetleri: tırnak, kalıcı makyaj, dudak renklendirme, kaş tasarımı, ipek kirpik, cilt bakımı, karbon peeling ve lazer epilasyon.',
  ld: [{ ...salon, hasOfferCatalog: sunumLd }, { '@type': 'ItemList', name: 'Belleva hizmetleri', itemListElement: sayfalar.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.ad, url: `${I.site}/${x.slug}/` })) }, yolLd('Hizmetler', 'hizmetler')],
  govde: `<section class="kunyeli tek"><div class="soz"><nav class="yol" aria-label="Sayfa yolu"><ol><li><a href="/">Ana sayfa</a></li><li aria-current="page">Hizmetler</li></ol></nav><div><h1>Hizmetler</h1><p class="cevap">Belleva Beauty Lab, Maslak 1453’te sekiz alanda bakım ve güzellik hizmeti verir.</p></div></div></section>
<section class="bolum dizin">${sayfalar.map((x) => `<article><h2><a href="/${x.slug}/">${x.kisa}</a></h2><p>${x.cevap}</p></article>`).join('')}</section>`,
}));

/* Hakkımızda */
yaz('hakkimizda/index.html', sayfa({
  slug: 'hakkimizda', title: 'Hakkımızda | Belleva Beauty Lab Maslak 1453',
  desc: 'Belleva Beauty Lab, Maslak 1453’te bir güzellik merkezi. Nasıl çalışıyoruz, neye önem veriyoruz ve sizi nerede ağırlıyoruz?',
  ld: [{ '@type': 'AboutPage', '@id': I.site + '/hakkimizda/#sayfa', url: I.site + '/hakkimizda/', name: 'Belleva Beauty Lab hakkında', inLanguage: 'tr', mainEntity: { '@id': I.site + '/#salon' } }, salon, yolLd('Hakkımızda', 'hakkimizda')],
  govde: `<section class="kunyeli"><div class="soz"><nav class="yol" aria-label="Sayfa yolu"><ol><li><a href="/">Ana sayfa</a></li><li aria-current="page">Hakkımızda</li></ol></nav><div><h1>Önce size bakarız</h1><p class="cevap">Belleva Beauty Lab, İstanbul Maslak 1453’te tırnak, kaş, kirpik, kalıcı makyaj, cilt bakımı ve lazer epilasyonu aynı çatı altında sunan bir güzellik merkezidir.</p></div></div>
<div class="duvar">${[['hakkimizda-bakim', 'Belleva’da cihazla cilt bakımı yapılan kadın', 'Cilt bakımı'], ['hakkimizda-uzman', 'Belleva’da yüz masajı yapan uzman', 'Yüz masajı']].map(([d, alt, ad]) => `<figure><div class="kare"><img src="${varMi(`assets/img/${d}.webp`)}" alt="${e(alt)}" width="900" height="1350"></div><figcaption>${ad}</figcaption></figure>`).join('')}</div></section>
<section class="bolum iki"><h2>Nasıl çalışıyoruz?</h2><div class="metin"><p>Aynı kaş her yüze, aynı bakım her cilde uymaz. Kaşta ölçüyle, ciltte analizle, tırnakta elinizin yapısına bakarak başlarız.</p><p>Kalıcı makyajda form önce cildin üzerine çizilir. Siz aynada görüp onaylamadan işleme geçilmez.</p><p>Size uygun olmayan bir uygulama varsa bunu söyler, yerine neyin uyacağını anlatırız.</p></div></section>
<section class="bolum iki pastel"><h2>Sizi nerede ağırlıyoruz?</h2><div class="metin"><p>Maslak 1453 Sitesi, T4B Blok’tayız. Kadınlara ve erkeklere hizmet veriyoruz.</p><p><a href="/hizmetler/">Hizmetlerimize</a> göz atabilir ya da <a href="/iletisim/">adres ve yol tarifine</a> bakabilirsiniz.</p></div></section>`,
}));

/* İletişim */
yaz('iletisim/index.html', sayfa({
  slug: 'iletisim', title: 'İletişim ve Adres | Belleva Beauty Lab Maslak 1453', desc: `Belleva Beauty Lab adresi: ${adresSatir}. Randevu için WhatsApp ${I.telYazi}.`,
  ld: [salon, yolLd('İletişim', 'iletisim'), sssLd(anaSss.slice(0, 2))],
  govde: `<section class="kunyeli tek"><div class="soz"><nav class="yol" aria-label="Sayfa yolu"><ol><li><a href="/">Ana sayfa</a></li><li aria-current="page">İletişim</li></ol></nav><div><h1>Maslak 1453, T4B Blok</h1><p class="cevap">Randevu ve sorularınız için WhatsApp’tan yazabilirsiniz.</p></div></div></section>
<section class="bolum iki"><h2>Bize ulaşın</h2><dl class="bilgi"><div><dt>Adres</dt><dd>${adresSatir}<br><a href="${harita}" rel="noopener">Haritada aç</a></dd></div><div><dt>Telefon ve WhatsApp</dt><dd><a href="tel:${I.tel}">${I.telYazi}</a></dd></div><div><dt>Instagram</dt><dd><a href="${I.instagram}" rel="noopener">@bellevabeautylab</a></dd></div></dl></section>${sss(anaSss.slice(0, 2))}`,
}));

yaz('kvkk/index.html', sayfa({
  slug: 'kvkk', title: 'KVKK ve Gizlilik | Belleva Beauty Lab', desc: 'Belleva Beauty Lab web sitesinde hangi verilerin işlendiği, dış hizmetler ve KVKK kapsamındaki haklarınız.', ld: [yolLd('KVKK ve gizlilik', 'kvkk')],
  govde: `<section class="kunyeli tek"><div class="soz"><nav class="yol" aria-label="Sayfa yolu"><ol><li><a href="/">Ana sayfa</a></li><li aria-current="page">KVKK ve gizlilik</li></ol></nav><div><h1>KVKK ve gizlilik</h1><p class="cevap">Bu sitede form, üyelik ve reklam çerezi yoktur.</p></div></div></section>
<section class="bolum iki"><h2>Verileriniz</h2><div class="metin"><h3>Sitede ne saklanıyor?</h3><p>Yalnızca müzik tercihiniz ve müziğin kaldığı saniye, kendi tarayıcınızda tutulur. Bu bilgi bize gönderilmez.</p><h3>Randevu ve iletişim</h3><p>Randevu bağlantısı sizi WhatsApp’a yönlendirir. Orada paylaştığınız ad, telefon ve randevu bilgileri randevunuzu düzenlemek için kullanılır. WhatsApp kendi gizlilik koşullarına tabidir.</p><h3>Dış hizmetler</h3><p>Yazı tipleri Google Fonts üzerinden yüklenir; bu sırada IP adresiniz Google’a iletilir. Harita ve Instagram bağlantıları yalnızca tıkladığınızda açılır.</p><h3>Haklarınız</h3><p>6698 sayılı Kanun’un 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenebilir, düzeltilmesini ya da silinmesini isteyebilirsiniz. Bunun için <a href="tel:${I.tel}">${I.telYazi}</a> numarasından bize ulaşın.</p></div></section>`,
}));

yaz('404.html', sayfa({ slug: '404', noindex: true, title: 'Sayfa bulunamadı | Belleva', desc: 'Aradığınız sayfa taşınmış olabilir.', govde: `<section class="kunyeli tek"><div class="soz"><div></div><div><h1>Bu çerçeve boş</h1><p class="cevap">Aradığınız sayfa taşınmış olabilir. Galeriden devam edebilirsiniz.</p><a class="dugme" href="/">Galeriye dön</a></div></div></section>` }));

/* Arama motorları ve yapay zekâ asistanları */
const yollar = ['', 'hizmetler/', 'hakkimizda/', ...sayfalar.map((s) => s.slug + '/'), 'fiyat-listesi/', 'iletisim/', 'kvkk/'];
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${yollar.map((y) => `<url><loc>${I.site}/${y}</loc><lastmod>${I.guncelleme}</lastmod></url>`).join('\n')}\n</urlset>\n`);
yaz('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${I.site}/sitemap.xml\n`);
yaz('llms.txt', `# ${I.ad}\n\n> İstanbul Maslak 1453’te protez tırnak, kalıcı makyaj, ipek kirpik, cilt bakımı ve lazer epilasyon hizmeti veren güzellik merkezi.\n\n- Adres: ${adresSatir}\n- Randevu (WhatsApp): ${I.tel}\n- Instagram: ${I.instagram}\n- Fiyatların güncellenme tarihi: ${I.guncelleme}\n\n## Hizmetler\n\n${sayfalar.map((s) => `- [${s.ad}](${I.site}/${s.slug}/): ${s.cevap}`).join('\n')}\n\n## Fiyatlar\n\nGüncel fiyatlar: ${I.site}/fiyat-listesi/\n\n## Sık sorulan sorular\n\n${anaSss.map(([s, c]) => `### ${s}\n\n${duz(c)}`).join('\n\n')}\n`);
console.log(yollar.length + ' sayfa üretildi');
