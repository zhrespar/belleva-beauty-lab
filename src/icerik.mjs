// Belleva site içeriği. Fiyat ve metinleri buradan düzenleyin, sonra: node src/build.mjs
export const isletme = {
  ad: 'Belleva Beauty Lab', site: 'https://bellevabeautylab.com',
  tel: '+905322190000', telYazi: '0532 219 00 00', wa: '905322190000',
  instagram: 'https://www.instagram.com/bellevabeautylab/',
  adres: { sokak: 'Maslak Mah. Maslak 1453 Sitesi, T4B Blok, Kat: -12', ilce: 'Sarıyer', il: 'İstanbul', posta: '34398' },
  guncelleme: '2026-12-24',
};

const b = (ad, tl, ek = '') => ({ ad, tl, ek });
export const fiyatlar = {
  tirnak: { baslik: 'Tırnak', liste: [
    b('Jel Protez Tırnak', 2500), b('Acrylic Protez Tırnak', 2700), b('Protez Tırnak Bakım', 2100), b('Güçlendirici ve Kalıcı Oje', 1600),
    b('Manikür ve Güçlendirici', 1400), b('Manikür ve Kalıcı Oje', 1400), b('Manikür', 1100), b('Pedikür', 1200), b('Pedikür Kalıcı Oje', 1700),
    b('French', 400), b('İnci Tozu', 400), b('Kedi Gözü', 200), b('Çıkarma', 400), b('Tırnak Tasarım (adet)', 80)] },
  makyaj: { baslik: 'Kalıcı Makyaj', liste: [
    b('Dudak Renklendirme', 13000), b('Kaş Pigmentasyon', 9000), b('Dipliner', 6500), b('Alt Üst Dipliner', 9000),
    b('Sakal Simülasyonu', 5000, '’den başlayan'), b('Saç Simülasyonu', 8500, '’den başlayan')] },
  kas: { baslik: 'Kaş ve Kirpik Tasarımı', liste: [
    b('Altın Oran Kaş Tasarımı', 600), b('Kaş Laminasyon', 1800), b('Kirpik Lifting', 1800), b('Kaş Laminasyon + Kirpik Lifting', 3000)] },
  kirpik: { baslik: 'İpek Kirpik', liste: [b('Klasik İpek Kirpik', 2000), b('Volüm İpek Kirpik', 2500)] },
  cilt: { baslik: 'Cilt Bakımı', liste: [
    b('Cilt Analizi ve Cilt Temizliği', 2000), b('Cilt Analizi ve Nem Bakımı', 2500), b('HydraFacial', 3000), b('BB Glow', 3500), b('Cilt Yenileme', 4000), b('Karbon Peeling', 2000)] },
  lazer: { baslik: 'Kadın Lazer Epilasyon', not: 'Instagram’da duyurulan kampanya fiyatlarıdır. Güncelliğini randevu alırken teyit edin.', liste: [
    b('Tüm Vücut, 8 seans', 25000), b('Kol Altı, tek seans', 2000), b('Genital, tek seans', 3000), b('Tüm Kol, tek seans', 3000), b('Tüm Bacak, tek seans', 3000)] },
};

export const sayfalar = [
  {
    slug: 'tirnak', kisa: 'Tırnak', ad: 'Protez Tırnak, Manikür ve Nail Art',
    h1: 'Tırnak', title: 'Protez Tırnak, Manikür ve Nail Art | Maslak | Belleva',
    desc: 'Maslak 1453’te jel ve akrilik protez tırnak, kalıcı oje, manikür, pedikür ve nail art. Hangisi size uygun, nasıl yapılır? Belleva Beauty Lab.',
    cevap: 'Belleva Beauty Lab, Maslak 1453’te jel ve akrilik protez tırnak, kalıcı oje, manikür, pedikür ve nail art yapar. Form ve tasarım elinizin yapısına göre birlikte seçilir.',
    medya: [['protez-tirnak', 'Kupa tutan ellerde krom French protez tırnaklar', 'Protez tırnak'], ['nail-art', 'Çiçek, inci ve French desenli nail art örnekleri', 'Nail art']],
    h2: 'Protez tırnak mı, kalıcı oje mi?',
    metin: [
      'Tırnağınızın boyu ve formu hoşunuza gidiyor, yalnızca uzun süre bozulmayan bir renk istiyorsanız kalıcı oje yeterlidir. Tırnaklarınız ince ve çabuk kırılıyorsa altına güçlendirici eklenir.',
      'Uzunluk ya da farklı bir form istiyorsanız protez tırnak gerekir. Jel daha esnek bir his verir, akrilik daha serttir. Hangisinin size uyacağı tırnağınızın yapısına ve ellerinizi gün içinde nasıl kullandığınıza bağlıdır.',
      'French, inci tozu, kedi gözü ve tek tek çizilen tasarımlar her iki uygulamanın üzerine eklenebilir. Beğendiğiniz bir görseli randevudan önce WhatsApp’tan gönderebilirsiniz.'],
    adim: [['Form ve boy', 'Tırnak uzunluğuna ve badem, oval ya da kare gibi forma karar verilir.'], ['Hazırlık', 'Tırnak eti düzenlenir, yüzey uygulamaya hazırlanır.'], ['Uygulama', 'Jel, akrilik ya da kalıcı oje uygulanır ve şekillendirilir.'], ['Tasarım', 'Seçtiğiniz renk ve nail art eklenir.']],
    sss: [['Protez tırnak bakımı ne sıklıkla yapılır?', 'Genellikle üç ile dört haftada bir yapılır. Süre tırnağınızın uzama hızına göre değişir.'],
      ['Eski protez ya da kalıcı ojeyi çıkarıyor musunuz?', 'Evet. Tırnağın zarar görmemesi için evde sökmemenizi öneririz.']],
  },
  {
    slug: 'kalici-makyaj', kisa: 'Kalıcı Makyaj', ad: 'Kalıcı Makyaj',
    h1: 'Kalıcı Makyaj', title: 'Kalıcı Makyaj Maslak | Kaş, Dudak, Dipliner | Belleva',
    desc: 'Maslak’ta kalıcı makyaj: kaş pigmentasyon, dudak renklendirme, dipliner, saç ve sakal simülasyonu. Süreç, kalıcılık ve bakım bilgileri.',
    cevap: 'Kalıcı makyaj, pigmentin cildin üst katmanına işlenmesiyle kaşa, dudağa ya da göz kenarına uzun süre kalan bir renk verilmesidir. Belleva’da form ve renk yüzünüze göre belirlenir.',
    medya: [['dipliner', 'İpek kumaşta kalıcı makyaj kalemi, kirpik ve kirpik dibine çekilmiş ince dipliner', 'Dipliner'], ['sac-simulasyonu', 'Saç ve sakal simülasyonu cihazı, pigment ve ahşap tarak', 'Saç ve sakal simülasyonu']],
    h2: 'Hangi uygulama ne işe yarar?',
    metin: ['<b>Kaş pigmentasyon</b> seyrek ya da silik kaşlara yumuşak, pudralı bir dolgunluk verir. İşlemden önce kaş formu altın oran ölçümüyle çizilir.',
      '<b>Dudak renklendirme</b> dudağın solmuş tonunu canlandırır ve sınırını belirginleştirir.',
      '<b>Dipliner</b> kirpik diplerini koyulaştırır. Göz çevresi makyajlı değil, kirpikler daha sık görünür.',
      '<b>Saç ve sakal simülasyonu</b> seyrek bölgelere kıl kökü görünümünde noktalar işleyerek boşlukları gizler.'],
    adim: [['Görüşme', 'Beklentinizi, cilt yapınızı ve varsa sağlık durumunuzu konuşuruz.'], ['Çizim ve renk', 'Form cilt üzerine çizilir, renk birlikte seçilir. Siz onaylamadan işleme geçilmez.'], ['Uygulama', 'Pigment ince bir iğneyle cildin üst katmanına işlenir.'], ['İyileşme ve kontrol', 'Renk ilk günlerde koyu görünür, iyileştikçe yumuşar.']],
    sss: [['Kalıcı makyaj ne kadar kalır?', 'Çoğu kişide bir ile üç yıl arasında yavaşça solar. Cilt tipi, güneş ve kullanılan ürünler bu süreyi değiştirir.'],
      ['İşlem acıtır mı?', 'Hissedilen rahatsızlık kişiye ve bölgeye göre değişir. Hassasiyetiniz varsa randevu alırken belirtin.'],
      ['Kimler kalıcı makyaj yaptırmadan önce doktoruna danışmalı?', 'Hamileler, emzirenler, kan sulandırıcı kullananlar, diyabeti ya da aktif cilt hastalığı olanlar önce doktoruna danışmalıdır.'],],
  },
  {
    slug: 'dudak-renklendirme', kisa: 'Dudak Renklendirme', ad: 'Dudak Renklendirme',
    h1: 'Dudak Renklendirme', title: 'Dudak Renklendirme Maslak | Süreç ve Bakım | Belleva',
    desc: 'Maslak 1453’te dudak renklendirme nasıl yapılır, ne kadar kalır, iyileşme nasıl geçer? Gerçek uygulama videolarıyla Belleva Beauty Lab.',
    cevap: 'Dudak renklendirme, dudağa pigment işlenerek doğal tonun canlandırıldığı bir kalıcı makyaj uygulamasıdır. Belleva Beauty Lab’de ton, dudağınızın kendi rengine göre seçilir.',
    medya: [['dudak-pembe', 'Renklendirme sonrası gül pembesi dudaklar', 'Gül pembesi'], ['dudak-renklendirme', 'Renklendirme sonrası kırmızı tonda dudaklar', 'Kırmızı']],
    h2: 'Ruj gibi değil, kendi dudağınız gibi',
    metin: ['Amaç dudağı boyamak değil, zamanla açılan ya da eşitsizleşen rengi geri vermektir. Ton, dudağınızın kendi rengine ve cilt alt tonunuza göre seçilir.',
      'İşlemin hemen ardından renk olduğundan parlak ve koyu görünür. İlk günlerde hafif kabuklanma olabilir. Kabuk döküldükten sonra renk açılır ve sonraki haftalarda yerine oturur.',
      '<b>Uçuk geçmişiniz varsa</b> bunu randevu alırken mutlaka söyleyin. İşlem uçuğu tetikleyebilir. Önlem için önce doktorunuza danışmanız gerekir.'],
    adim: [['Renk seçimi', 'Doğal tonunuza bakılarak pigment belirlenir.'], ['Kontur çizimi', 'Dudak sınırı çizilir ve onayınız alınır.'], ['Renklendirme', 'Pigment katman katman işlenir.'], ['Bakım', 'Dudak nemli tutulur, kabuklar koparılmaz, güneş ve havuzdan uzak durulur.']],
    sss: [['Dudak renklendirme ne kadar kalır?', 'Genellikle bir ile üç yıl arasında yavaşça solar. Süre kişiden kişiye değişir.'],
      ['Dudak renklendirme dudağı dolgun gösterir mi?', 'Hacim eklemez. Sınır belirginleştiği ve renk eşitlendiği için dudak daha dolgun algılanabilir.'],
      ['İşlemden sonra ruj sürebilir miyim?', 'Kabuklanma tamamen bitene kadar ruj ve renkli ürün kullanmayın. Sonrasında dilediğiniz ruju sürebilirsiniz.']],
  },
  {
    slug: 'kas-tasarimi', kisa: 'Kaş Tasarımı', ad: 'Altın Oran Kaş Tasarımı ve Kaş Laminasyon',
    h1: 'Kaş Tasarımı', title: 'Altın Oran Kaş Tasarımı ve Laminasyon Maslak | Belleva',
    desc: 'Maslak’ta altın oran kaş tasarımı, kaş laminasyon ve kaş pigmentasyon. Ölçüm nasıl yapılır, hangi uygulama size uyar? Belleva Beauty Lab.',
    cevap: 'Altın oran kaş tasarımı, kaşın başlangıç, kavis ve bitiş noktalarının yüz hatlarına göre ölçülerek belirlenmesidir.',
    medya: [['altin-oran', 'İple altın oran ölçümü yapılan kaşlar', 'Altın oran ölçümü'], ['kas-laminasyon', 'Cam bardakta kaş fırçaları ve şeffaf kaş jeli', 'Kaş laminasyon']],
    h2: 'Üç nokta, bütün ifadeyi değiştirir',
    metin: ['Kaşın nerede başladığı, nerede kavis yaptığı ve nerede bittiği bakışınızın ifadesini belirler. Bu üç nokta yüzünüzde iple ölçülür, sonra kaşın doğal yapısı korunarak form verilir.',
      '<b>Laminasyon</b> kaşı olan ama kaşı dağınık duranlar içindir. Kıllar yukarı doğru yönlendirilir, kaş daha dolgun görünür ve etkisi genellikle altı ile sekiz hafta sürer.',
      '<b>Pigmentasyon</b> kaşında boşluk olanlar içindir. Eksik bölgeler pigmentle doldurulur ve sonuç yıllarla ölçülür.'],
    adim: [['Ölçüm', 'Burun, göz ve kaş kemiği referans alınarak üç nokta işaretlenir.'], ['Çizim', 'İki kaşın simetrisi çizgilerle kurulur.'], ['Şekillendirme', 'Formun dışında kalan kıllar alınır.'], ['İsteğe bağlı', 'Laminasyon ya da pigmentasyonla devam edilir.']],
    sss: [['Laminasyon mu, pigmentasyon mu yaptırmalıyım?', 'Kaşınız yeterince sıksa laminasyon, boşluklar varsa pigmentasyon daha uygundur. Ölçüm sırasında birlikte karar verilir.'],
      ['Kaş laminasyon ve kirpik lifting birlikte yapılır mı?', 'Evet, ikisi aynı randevuda yapılabilir.']],
  },
  {
    slug: 'ipek-kirpik', kisa: 'İpek Kirpik', ad: 'İpek Kirpik ve Kirpik Lifting',
    h1: 'İpek Kirpik ve Lifting', title: 'İpek Kirpik ve Kirpik Lifting Maslak | Belleva',
    desc: 'Maslak 1453’te klasik ve volüm ipek kirpik, kirpik lifting. Aralarındaki farkı, kalıcılığını ve bakımını Belleva Beauty Lab’de öğrenin.',
    cevap: 'Belleva Beauty Lab, Maslak’ta klasik ipek kirpik, volüm ipek kirpik ve kirpik lifting yapar. Uzunluk ve kıvrım göz şeklinize göre tasarlanır.',
    medya: [['ipek-kirpik', 'Krem kutuda sıralı ipek kirpikler ve cımbız', 'İpek kirpik'], ['kirpik-lifting', 'Aynada kirpik lifting kalıpları, serum ve kirpik tarağı', 'Kirpik lifting']],
    h2: 'Klasik, volüm ya da lifting',
    metin: ['<b>Klasik ipek kirpikte</b> her doğal kirpiğe tek bir ipek kirpik takılır. Sonuç, iyi sürülmüş bir maskaraya benzer.',
      '<b>Volüm ipek kirpikte</b> her kirpiğe birkaç ince telden oluşan hafif bir demet takılır. Kirpikleri seyrek olanlar ve daha dolgun görünüm isteyenler içindir.',
      '<b>Kirpik liftingde</b> takma kirpik yoktur. Kendi kirpikleriniz dipten yukarı kıvrılır. Kirpikleri uzun ama düz olanlar için uygundur.'],
    adim: [['Göz şekli', 'Uzunluk ve kıvrım göz yapınıza göre seçilir.'], ['Hazırlık', 'Kirpikler temizlenir, alt kirpikler korunur.'], ['Uygulama', 'Gözleriniz kapalıyken kirpikler tek tek takılır ya da kıvrılır.'], ['Bakım', 'İlk gün su ve buhardan, sonrasında yağlı göz ürünlerinden kaçının.']],
    sss: [['İpek kirpik ne kadar kalır?', 'Kirpikler doğal döngüsüyle döküldüğü için genellikle üç ile dört haftada seyrekleşir.'],
      ['Kirpik lifting ne kadar kalır?', 'Çoğu kişide altı ile sekiz hafta sürer.'],
      ['İpek kirpik takılıyken maskara sürülür mü?', 'Gerek kalmaz ve önerilmez. Maskara temizliği kirpiklerin erken dökülmesine yol açar.'],],
  },
  {
    slug: 'cilt-bakimi', kisa: 'Cilt Bakımı', ad: 'Profesyonel Cilt Bakımı ve HydraFacial',
    h1: 'Cilt Bakımı', title: 'Cilt Bakımı ve HydraFacial Maslak | Belleva',
    desc: 'Maslak’ta cilt analizi, cilt temizliği, nem bakımı, HydraFacial, BB Glow ve karbon peeling. Kadın ve erkek cilt bakımı Belleva’da.',
    cevap: 'Belleva’da her cilt bakımı cilt analiziyle başlar. Temizlik, nem bakımı, HydraFacial, BB Glow ya da cilt yenileme, cildinizin ihtiyacına göre seçilir.',
    medya: [['cilt-bakimi', 'Belleva’da cilt bakımı yapılan kadın', 'Cilt temizliği'], ['erkek-cilt-bakimi', 'Belleva’da cilt bakımı yapılan erkek', 'Erkek cilt bakımı']],
    h2: 'Cildinize hangi bakım uygun?',
    metin: ['<b>Cilt temizliği</b> siyah nokta ve tıkalı gözenek şikâyeti olanlar için başlangıç noktasıdır.',
      '<b>Nem bakımı</b> gergin, pul pul dökülen ya da mat görünen ciltler içindir.',
      '<b>HydraFacial</b> temizleme, arındırma ve nemlendirmeyi aynı seansta, su bazlı bir cihazla yapar.',
      '<b>BB Glow</b> cilt tonunu daha eşit gösteren renkli serum uygulamasıdır.',
      '<b>Karbon peeling</b> yağlı ve geniş gözenekli görünen ciltlerde tercih edilir. <a href="/karbon-peeling/">Karbon peeling sayfasında</a> ayrıntısını okuyabilirsiniz.'],
    adim: [['Cilt analizi', 'Cildinizin nemi, yağ dengesi ve hassasiyeti değerlendirilir.'], ['Temizlik', 'Yüzey arındırılır, buharla yumuşatılır.'], ['Bakım', 'Seçilen uygulama yapılır.'], ['Kapanış', 'Masaj, maske ve nemlendirmeyle bitirilir.']],
    sss: [['Cilt bakımı ne sıklıkla yaptırılmalı?', 'Çoğu cilt için ayda bir yeterlidir. Analizden sonra size özel bir aralık önerilir.'],
      ['Erkeklere cilt bakımı yapıyor musunuz?', 'Evet. Cilt bakımı ve karbon peeling erkeklere de uygulanır.'],
      ['Bakımdan sonra makyaj yapabilir miyim?', 'Cildin dinlenmesi için aynı gün makyaj yapmamanızı ve güneş koruyucu kullanmanızı öneririz.']],
  },
  {
    slug: 'karbon-peeling', kisa: 'Karbon Peeling', ad: 'Karbon Peeling',
    h1: 'Karbon Peeling', title: 'Karbon Peeling Maslak | Nasıl Yapılır? | Belleva',
    desc: 'Maslak 1453’te karbon peeling nasıl yapılır, kimlere uygundur, sonrasında nelere dikkat edilir? Gerçek uygulama videosuyla Belleva.',
    cevap: 'Karbon peeling, cilde sürülen karbon maskesinin lazer ışığıyla temizlendiği bir cilt bakımıdır. Belleva Beauty Lab’de kadınlara ve erkeklere uygulanır.',
    medya: [['karbon-peeling', 'Yüzünde karbon maskesi ve koruyucu gözlük olan erkek', 'Karbon peeling']],
    h2: 'Siyah maske ne yapar?',
    metin: ['Karbon, gözenek ağızlarındaki yağa ve kire tutunur. Lazer ışığı karbon parçacıklarını hedefler ve maske, ölü hücrelerle birlikte yüzeyden ayrılır.',
      'Parlayan, gözenekleri belirgin görünen ve matlaşmış ciltlerde tercih edilir. İşlem boyunca gözleriniz koruyucu gözlükle kapatılır.',
      'Hamileyseniz, ışığa duyarlılığı artıran ilaç kullanıyorsanız, yakın zamanda bronzlaştıysanız ya da aktif bir cilt hastalığınız varsa önce doktorunuza danışın.'],
    adim: [['Temizlik', 'Cilt makyaj ve yağdan arındırılır.'], ['Karbon maskesi', 'İnce bir tabaka sürülür ve kuruması beklenir.'], ['Lazer', 'Koruyucu gözlükle, maske bölge bölge temizlenir.'], ['Nem ve koruma', 'Cilt nemlendirilir, güneş koruyucu sürülür.']],
    sss: [['Karbon peeling sonrası yüzde soyulma olur mu?', 'Belirgin soyulma beklenmez. Kısa süreli hafif kızarıklık görülebilir.'],
      ['Karbon peeling erkeklere uygun mu?', 'Evet. Sakallı bölgede uygulamanın nasıl yapılacağını randevudan önce sorabilirsiniz.']],
  },
  {
    slug: 'lazer-epilasyon', kisa: 'Lazer Epilasyon', ad: 'Lazer Epilasyon',
    h1: 'Lazer Epilasyon', title: 'Lazer Epilasyon Maslak | Kadın Lazer | Belleva',
    desc: 'Maslak’ta kadınlar için lazer epilasyon: tüm vücut ve bölgesel seanslar. Seans öncesi ve sonrası bilmeniz gerekenler Belleva’da.',
    cevap: 'Belleva Beauty Lab, Maslak 1453’te kadınlara tüm vücut ve bölgesel lazer epilasyon yapar. Kol altı, genital, tüm kol ve tüm bacak ayrı ayrı da planlanabilir.',
    medya: [['lazer-epilasyon', 'Lazer epilasyon başlığı ve turuncu koruyucu gözlük', 'Lazer epilasyon']],
    h2: 'Seanstan önce bilmeniz gerekenler',
    metin: ['Lazer yalnızca büyüme evresindeki kılları etkiler. Kıllar aynı anda büyümediği için işlem haftalar arayla, birkaç seansta yapılır.',
      'Seanstan önceki haftalarda ağda, cımbız ve epilatör kullanmayın; kök yerinde kalmalıdır. Bölgeyi tıraş edebilirsiniz.',
      'Bronzlaşmış ciltte işlem ertelenir. Hamileyseniz ya da ışığa duyarlılık yapan ilaç kullanıyorsanız önce doktorunuza danışın.'],
    adim: [['Değerlendirme', 'Cilt tonu, kıl yapısı ve bölge değerlendirilir.'], ['Hazırlık', 'Bölge kısa tıraşlı ve ürünsüz olmalıdır.'], ['Seans', 'Koruyucu gözlükle bölge taranır.'], ['Sonrası', 'Güneşten korunulur, bölge birkaç gün sıcak sudan uzak tutulur.']],
    sss: [['Kaç seans gerekir?', 'Kıl yapısına ve bölgeye göre değişir. Çoğu kişide altı ile sekiz seans planlanır.'],
      ['Lazer epilasyon kılları tamamen bitirir mi?', 'Kılları belirgin biçimde azaltır ve inceltir. Hormonal nedenlerle zamanla yeni kıl çıkabilir.']],
  },
];

// Galeri duvarı: sıralama yürüyüş sırasıdır. Her hizmet tek kart, her video yalnızca bir kez kullanılır.
// Aynı adlı video varsa video, yoksa görsel gösterilir.
const k = (dosya, ad, not, grup, s, alt) => ({ dosya, ad, not, grup, s, alt });
export const galeri = [
  k('protez-tirnak', 'Protez tırnak', 'Jel ya da akrilik', 'Tırnak', 'tirnak', 'Kupa tutan ellerde krom French protez tırnaklar'),
  k('kalici-oje', 'Kalıcı oje', 'Uzun süre kalan renk', 'Tırnak', 'tirnak', 'Krem tabakta mercan, şeftali ve nude kalıcı oje renkleri'),
  k('nail-art', 'Nail art', 'Tek tek çizilen tasarımlar', 'Tırnak', 'tirnak', 'Çiçek, inci ve French desenli nail art örnekleri'),
  k('manikur', 'Manikür', 'Tırnak eti ve form bakımı', 'Tırnak', 'tirnak', 'Keten havluda manikür aletleri, tırnak yağı ve çiçekli su kâsesi'),
  k('pedikur', 'Pedikür', 'Ayaklarınız için mola', 'Tırnak', 'tirnak', 'Çiçekli ve portakallı ayak banyosu, ponza ve havlular'),
  k('altin-oran', 'Altın oran kaş tasarımı', 'Yüzünüze göre ölçülür', 'Kaş', 'kas-tasarimi', 'İple altın oran ölçümü yapılan kaşlar'),
  k('kas-pigmentasyon', 'Kaş pigmentasyon', 'Boşluklara yumuşak dolgunluk', 'Kaş', 'kas-tasarimi', 'Kaş pigmentasyon kalemi ve kahve tonlarında kaş renkleri'),
  k('kas-laminasyon', 'Kaş laminasyon', 'Dağınık kaşlara yön', 'Kaş', 'kas-tasarimi', 'Cam bardakta kaş fırçaları ve şeffaf kaş jeli'),
  k('ipek-kirpik', 'İpek kirpik', 'Klasik ya da volüm', 'Kirpik', 'ipek-kirpik', 'Krem kutuda sıralı ipek kirpikler ve cımbız'),
  k('kirpik-lifting', 'Kirpik lifting', 'Kendi kirpiğiniz, yeni kıvrım', 'Kirpik', 'ipek-kirpik', 'Aynada kirpik lifting kalıpları, serum ve kirpik tarağı'),
  k('dudak-mercan', 'Dudak renklendirme', 'Solan tonu geri verir', 'Kalıcı makyaj', 'dudak-renklendirme', 'Renklendirme sonrası mercan tonunda dudaklar'),
  k('dipliner', 'Dipliner', 'Daha sık görünen kirpikler', 'Kalıcı makyaj', 'kalici-makyaj', 'İpek kumaşta kalıcı makyaj kalemi, kirpik ve kirpik dibine çekilmiş ince dipliner'),
  k('sac-simulasyonu', 'Saç ve sakal simülasyonu', 'Seyrek bölgeleri gizler', 'Kalıcı makyaj', 'kalici-makyaj', 'Saç ve sakal simülasyonu cihazı, pigment ve ahşap tarak'),
  k('cilt-bakimi', 'Cilt analizi ve temizliği', 'Her bakımın başlangıcı', 'Cilt', 'cilt-bakimi', 'Belleva’da cilt bakımı yapılan kadın'),
  k('hydrafacial', 'HydraFacial', 'Su bazlı derin temizlik', 'Cilt', 'cilt-bakimi', 'Su damlaları arasında HydraFacial cilt bakım başlığı'),
  k('bb-glow', 'BB Glow', 'Daha eşit bir ton', 'Cilt', 'cilt-bakimi', 'Ten tonlarında BB Glow serumları'),
  k('karbon-peeling', 'Karbon peeling', 'Parlayan ciltlere mat bir ara', 'Cilt', 'karbon-peeling', 'Yüzünde karbon maskesi ve koruyucu gözlük olan erkek'),
  k('erkek-cilt-bakimi', 'Erkek cilt bakımı', 'Temizlik, buhar ve masaj', 'Cilt', 'cilt-bakimi', 'Belleva’da cilt bakımı yapılan erkek'),
  k('lazer-epilasyon', 'Lazer epilasyon', 'Tüm vücut ya da bölgesel', 'Lazer', 'lazer-epilasyon', 'Lazer epilasyon başlığı ve turuncu koruyucu gözlük'),
];

// Ana sayfadaki hizmet sunumu: ad, sayfa, cümle, liste, görsel, görsel açıklaması
export const sunum = [
  ['Tırnak', 'tirnak', 'İnce tırnağa güç, kısa tırnağa boy.', ['Jel protez tırnak', 'Akrilik protez tırnak', 'Kalıcı oje', 'Manikür', 'Pedikür', 'French', 'Nail art'], 'sunum-tirnak', 'Mermer kaide üzerinde mercan turuncusu oje ve badem tırnak örnekleri'],
  ['Kaş', 'kas-tasarimi', 'Üç nokta ölçülür, bakışınız yerine oturur.', ['Altın oran kaş tasarımı', 'Kaş laminasyon', 'Kaş pigmentasyon'], 'sunum-kas', 'Cımbız, kaş fırçası ve altın oran kaş pergeli'],
  ['Kirpik', 'ipek-kirpik', 'Maskarasız uyanmak isteyenlere.', ['Klasik ipek kirpik', 'Volüm ipek kirpik', 'Kirpik lifting'], 'sunum-kirpik', 'Porselen kabuk tabakta kıvrık ipek kirpikler'],
  ['Kalıcı makyaj', 'kalici-makyaj', 'Sabah aynada zaten hazır.', ['Dudak renklendirme', 'Dipliner', 'Alt üst dipliner', 'Saç simülasyonu', 'Sakal simülasyonu'], 'sunum-makyaj', 'Kalıcı makyaj kalemi ve mercan tonlarında dudak pigmentleri'],
  ['Cilt bakımı', 'cilt-bakimi', 'Önce cildinizi okuruz, sonra bakımı seçeriz.', ['Cilt temizliği', 'Nem bakımı', 'HydraFacial', 'BB Glow', 'Cilt yenileme', 'Karbon peeling', 'Erkek cilt bakımı'], 'sunum-cilt', 'Serum, krem ve gül kuvars yüz masaj aleti'],
  ['Lazer epilasyon', 'lazer-epilasyon', 'Tüm vücut ya da yalnızca istediğiniz bölge.', ['Tüm vücut', 'Kol altı', 'Genital', 'Tüm kol', 'Tüm bacak'], 'sunum-lazer', 'İpek kumaş üzerinde lazer epilasyon başlığı'],
];

export const anaSss = [
  ['Belleva Beauty Lab nerede?', 'Belleva Beauty Lab, İstanbul Sarıyer’de, Maslak 1453 Sitesi T4B Blok, Kat -12’dedir.'],
  ['Nasıl randevu alabilirim?', 'WhatsApp’tan 0532 219 00 00 numarasına yazarak randevu alabilirsiniz. İstediğiniz hizmeti ve size uygun günleri belirtmeniz yeterlidir.'],
  ['Fiyatları nereden görebilirim?', 'Tüm güncel fiyatlar <a href="/fiyat-listesi/">fiyat listesi</a> sayfasındadır.'],
  ['Hangi hizmetleri veriyorsunuz?', 'Protez tırnak ve nail art, manikür, pedikür, kaş tasarımı, kalıcı makyaj, dudak renklendirme, ipek kirpik, kirpik lifting, cilt bakımı, HydraFacial, karbon peeling ve lazer epilasyon.'],
  ['Erkekler de gelebilir mi?', 'Evet. Cilt bakımı, karbon peeling, saç ve sakal simülasyonu erkeklere de uygulanır.'],
];

/* Hizmet sayfalarının altındaki akan şeritte, ana sayfa sunumunda yer almayan hizmetler: [görsel, cümle] */
export const seritEk = {
  'dudak-renklendirme': ['dudak-renklendirme', 'Ruj sürmeden renkli dudaklar.'],
  'karbon-peeling': ['serit-karbon', 'Parlayan cilde mat bir görünüm.'],
};
