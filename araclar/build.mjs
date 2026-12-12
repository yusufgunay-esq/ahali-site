// Builds index.html (EN) and tr/index.html (TR) from one template, so both languages never drift.
// Every picture on the page is drawn in code (araclar/sahne.mjs): no screenshots, no generated images.
// Run: node araclar/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { heroSvg, odaSvg } from './sahne.mjs';

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const URL_KOK = 'https://yusufgunay-esq.github.io/ahali-site/';
const BUGUN = new Date().toISOString().slice(0, 10);

// Paint channels: colours from the starter house data (Assets/Ahali/Veri/ev-susu.json) plus a few more.
const KANALLAR = {
  duvar: ['#DCA796', '#A8BF9E', '#EDCD8E', '#B7D8CF', '#ABC2D6', '#F2E7D1'],
  zemin: ['#C28F62', '#93705A', '#C97F58', '#DFE7E1', '#E2CDAA'],
  kanepe: ['#2F6F6B', '#C25E3C', '#E9C46A', '#7C6FA8', '#F2E7D1'],
  perde: ['#F3E2C6', '#E7B7A8', '#B7D8CF', '#F1D27A', '#FFFFFF'],
};

const L = {
  en: {
    lang: 'en', yol: '', kanon: URL_KOK, digerAd: 'TR', digerEtiket: 'Türkçe', digerYol: 'tr/',
    title: 'Ahali: a life sim in a town with thirty years of history',
    desc: 'Ahali is a life simulation in development for PC: move into a small town where everyone has a past, raise a family across generations and leave your mark on the town.',
    heroEtiket: 'A limewashed house with a terracotta roof on a hillside above a bay, drawn for this site.',
    aileEtiket: 'Kemal, Defne, Ece and Tarık, an Ahali family, rendered from the game’s own character models.',
    nav: ['Town', 'People', 'Frames', 'Home', 'Paint', 'FAQ'], menu: 'Main',
    atla: 'Skip to content',
    ust: 'Life simulation · in development · PC',
    h1: 'A town with thirty years of history. Your family is the next chapter.',
    alt: 'Ahali is a life simulation where every resident has a home, a job and a past. Move in, raise a family across generations and leave your mark on the town.',
    d1: 'See the town', d2: 'Meet the people',
    saatBaslik: 'Time of day', saatler: ['Morning', 'Noon', 'Golden hour', 'Evening'], gun: 'Day 1 · Spring',
    kaydir: 'Scroll to pass the day',
    boyaUst: 'Paint everything', boyaH: 'Any colour on any channel.',
    boyaP: 'Walls, floors, furniture, outfits and hair share one paint system: a pattern, up to four colours and a finish on every channel, one save format and one undo. Try it on this room.',
    odaEtiket: 'A living room whose walls, floor, sofa and curtains change with the chosen paint.',
    kanalAd: { duvar: 'Walls', zemin: 'Floor', kanepe: 'Sofa', perde: 'Curtains' },
    desenAd: { duz: 'Plain', cizgi: 'Stripes', cicek: 'Flowers', tahta: 'Planks', karo: 'Tiles' },
    desenBaslik: 'Pattern', renkBaslik: 'Colour',
    evUst: 'Your home', evH: 'And a house that could only be yours.',
    oz: [['Free walls', 'Any angle with optional snapping, curved walls, height and thickness per wall, half walls.'], ['Real structure', 'Many storeys, basements, foundations, terraces, stairs and railings. Roofs build themselves and stay editable.'], ['Furniture that fits', 'Resize furniture along its own axes and place it freely, with an alignment helper.'], ['Fearless building', 'Full refunds in the same session and unlimited undo, so trying something costs nothing.']],
    insUst: 'Up close', insH: 'Walk out your front door and into the town.',
    insP: 'Live at street level in third person, or lift the camera above the roofs whenever you want to manage. Your neighbours keep their own day: the baker opens at half past six, the pier fills up at sunset.',
    yarat: 'Come back after a week and you find news, not a frozen picture: who married, who moved away, who opened a shop.',
    kisiler: ['defne', 'tarik', 'ece', 'kemal'],
    sohbetEtiket: 'Defne and Lale catch up.',
    gitarEtiket: 'Tarık plays the guitar.',
    odaResimEtiket: 'A furnished living room built from the game’s own furniture models.',
    bagUst: 'Leave a mark', bagH: 'Your family can change the town for good.',
    bag: [['Bring the town back', 'Every region has neglected landmarks: a broken footbridge, a dark lighthouse pier, a shuttered bakery. Restore them with your neighbours and the world changes for good, opening shortcuts, shops and festivals.'], ['Real rivals', 'Seasonal fairs pit you against people who live here, like the second-generation baker. Win, and a ribbon hangs on your door and your family makes the front page of the Sunday paper.'], ['Generations remember', 'Children inherit looks and leanings, heirlooms keep the paint someone chose, and the family cookbook carries recipes to the grandchildren.']],
    kusakEtiket: 'Kemal and his granddaughter Ece.',
    kasUst: 'No extras', kasH: 'Everyone you pass on the street is someone.',
    kasP: 'A village holds 40 to 60 people, a coastal town 80 to 110, the metropolis 180 to 220: few enough to know by name. Each has a real home, a job, friends and a memory. On day one the bakery is already run by its second generation, and old houses still hold heirlooms from the families who lived there before you.',
    sayi: [['40–60', 'residents in a village'], ['80–110', 'in a coastal town'], ['180–220', 'in the metropolis']],
    yerUst: 'Places & journeys', yerH: 'Four kinds of place, linked by roads, ferries and trains.',
    yerler: [['Metropolis', 'Penthouses, cafés and a night club of music, dance, coffee and fresh juice.'], ['Coast', 'A marina, a lighthouse pier and boats that take you out to sea.'], ['Mountain', 'A climbing trail to the lookout. The trip is its own scene, and the photos come home with you.'], ['Village', 'Pastures, farms, a tea house on the square and quiet water.']],
    kareUst: 'In the game', kareH: 'Frames from the town.',
    kareP: 'Real captures from the work-in-progress PC build, taken in the game’s own renderer: a front garden at golden hour, the house opened like a dollhouse, and dinner on the kitchen table. Nothing here is concept art.',
    kareler: [['kare-bahce', 'Out the front door, golden hour'], ['kare-sofra', 'Dinner by the open doors'], ['kare-kesit', 'The house opens like a dollhouse']],
    notH: 'About these pictures',
    notP: 'The people on the cards are rendered from Ahali’s own character models and posed with our own stance code, tuned to measured reference poses. The hillside and the paintable room are drawn for this site. The frames in “Frames from the town” are real captures from the in-development build; everything else is illustration, not gameplay footage.',
    sssH: 'Questions',
    sss: [
      ['Can I play Ahali now?', 'Not yet. Ahali is in development for PC.'],
      ['Is it family friendly?', 'Yes, the target is PEGI 7. There is no alcohol, smoking or drugs: social places serve coffee, fruit soda and juice, with music and dancing.'],
      ['Will it support mods?', 'Yes. Official content and community .ahali packages share one pipeline, from in-game fabric patterns to new clothes, hair and furniture, with Steam Workshop planned.'],
      ['Which languages?', 'Turkish and English, with community language packs through mods.'],
    ],
    son: 'A game by', telif: '© 2026 Yusuf Günay. All rights reserved.',
  },
  tr: {
    lang: 'tr', yol: '../', kanon: URL_KOK + 'tr/', digerAd: 'EN', digerEtiket: 'English', digerYol: '../',
    title: 'Ahali: geçmişi olan bir kasabada yaşam simülasyonu',
    desc: 'Ahali, PC için geliştirilen bir yaşam simülasyonu: herkesin bir geçmişi olan küçük bir kasabaya taşın, kuşaklar boyu bir aile büyüt, kasabada iz bırak.',
    heroEtiket: 'Koyun üstündeki yamaçta kiremit çatılı badanalı bir ev; bu site için çizildi.',
    aileEtiket: 'Bir Ahali ailesi: Kemal, Defne, Ece ve Tarık; oyunun kendi karakter modellerinden render edildi.',
    nav: ['Kasaba', 'İnsanlar', 'Kareler', 'Ev', 'Boya', 'SSS'], menu: 'Ana menü',
    atla: 'İçeriğe geç',
    ust: 'Yaşam simülasyonu · geliştiriliyor · PC',
    h1: 'Otuz yıllık bir kasaba. Sıradaki bölüm senin ailen.',
    alt: 'Ahali, her sakinin bir evi, bir işi ve bir geçmişi olduğu bir yaşam simülasyonu. Taşın, kuşaklar boyu bir aile büyüt ve kasabada iz bırak.',
    d1: 'Kasabayı gör', d2: 'İnsanlarla tanış',
    saatBaslik: 'Günün saati', saatler: ['Sabah', 'Öğle', 'Altın saat', 'Akşam'], gun: '1. gün · İlkbahar',
    kaydir: 'Günü geçirmek için kaydır',
    boyaUst: 'Her şeyi boya', boyaH: 'Her kanala her renk.',
    boyaP: 'Duvar, zemin, mobilya, kıyafet ve saç tek bir boya sistemini paylaşır: her kanalda bir desen, dört renge kadar ve bir yüzey; tek kayıt biçimi, tek geri al. Bu odada dene.',
    odaEtiket: 'Seçilen boyaya göre duvarı, zemini, kanepesi ve perdesi değişen bir salon.',
    kanalAd: { duvar: 'Duvar', zemin: 'Zemin', kanepe: 'Kanepe', perde: 'Perde' },
    desenAd: { duz: 'Düz', cizgi: 'Çizgili', cicek: 'Çiçekli', tahta: 'Tahta', karo: 'Karo' },
    desenBaslik: 'Desen', renkBaslik: 'Renk',
    evUst: 'Evin', evH: 'Ve yalnızca senin olabilecek bir ev.',
    oz: [['Serbest duvar', 'İsteğe bağlı yapışmayla her açı, eğri duvar, duvar başına yükseklik ve kalınlık, yarım duvar.'], ['Gerçek yapı', 'Çok kat, bodrum, temel, teras, merdiven ve korkuluk. Çatılar kendiliğinden kurulur, elle düzenlenir.'], ['Sığan mobilya', 'Mobilyayı kendi eksenlerinde boyutlandır, hizalama yardımıyla serbestçe yerleştir.'], ['Korkusuz inşa', 'Aynı oturumda tam iade ve sınırsız geri al; denemek hiçbir şeye mal olmaz.']],
    insUst: 'Yakından', insH: 'Kapından çık, kasabanın içine yürü.',
    insP: 'Sokak seviyesinde üçüncü şahıs yaşa ya da yönetmek istediğinde kamerayı çatıların üstüne kaldır. Komşuların kendi gününü yaşar: fırıncı altı buçukta açar, iskele gün batımında dolar.',
    yarat: 'Bir hafta sonra döndüğünde donmuş bir resim değil, haber bulursun: kim evlendi, kim taşındı, kim dükkân açtı.',
    kisiler: ['defne', 'tarik', 'ece', 'kemal'],
    sohbetEtiket: 'Defne ile Lale sohbet ediyor.',
    gitarEtiket: 'Tarık gitar çalıyor.',
    odaResimEtiket: 'Oyunun kendi mobilya modelleriyle döşenmiş bir salon.',
    bagUst: 'İz bırak', bagH: 'Ailen kasabayı kalıcı olarak değiştirebilir.',
    bag: [['Kasabayı canlandır', 'Her bölgede bakımsız kalmış yerler var: yıkık bir yaya köprüsü, ışığı sönmüş bir fener iskelesi, kepenkleri inik bir fırın. Komşularınla onar; dünya kalıcı olarak değişir, kestirmeler, dükkânlar ve şenlikler açılır.'], ['Gerçek rakipler', 'Mevsim şenliklerinde burada yaşayan insanlarla yarışırsın, ikinci kuşak fırıncı gibi. Kazanırsan kapına kurdele asılır, ailen pazar gazetesinin ilk sayfasına çıkar.'], ['Kuşaklar hatırlar', 'Çocuklar görünüşü ve eğilimleri devralır, yadigârlar birinin seçtiği boyayı saklar, aile tarif defteri tarifleri torunlara ulaştırır.']],
    kusakEtiket: 'Kemal ve torunu Ece.',
    kasUst: 'Figüran yok', kasH: 'Sokakta yanından geçen herkes biri.',
    kasP: 'Bir köyde 40 ile 60, bir sahil kasabasında 80 ile 110, metropolde 180 ile 220 kişi yaşar: adlarıyla tanıyacak kadar az. Her birinin gerçek bir evi, işi, arkadaşları ve hafızası var. İlk gün fırını ikinci kuşak işletiyor, eski evlerde senden önce yaşayan ailelerin yadigârları duruyor.',
    sayi: [['40–60', 'sakin, köyde'], ['80–110', 'sahil kasabasında'], ['180–220', 'metropolde']],
    yerUst: 'Yerler ve yolculuklar', yerH: 'Dört çeşit yer; yollar, vapurlar ve trenlerle bağlı.',
    yerler: [['Metropol', 'Çatı katları, kafeler ve müzik, dans, kahve, taze meyve suyunun gece kulübü.'], ['Sahil', 'Marina, fener iskelesi ve seni açık denize götüren tekneler.'], ['Dağ', 'Seyir tepesine tırmanış patikası. Yolculuk kendi sahnesinde geçer, fotoğraflar seninle eve gelir.'], ['Köy', 'Meralar, çiftlikler, meydanda bir çay ocağı ve sakin sular.']],
    kareUst: 'Oyunun içinden', kareH: 'Kasabadan kareler.',
    kareP: 'Geliştirilmekte olan PC sürümünden gerçek kareler: oyunun kendi renderer’ında çekildi. Altın saatte ön bahçe, oyuncak ev gibi açılan ev ve mutfakta akşam yemeği. Burada konsept çizim yok.',
    kareler: [['kare-bahce', 'Kapının önü, altın saat'], ['kare-sofra', 'Açık kapıların yanında akşam yemeği'], ['kare-kesit', 'Ev, oyuncak ev gibi açılır']],
    notH: 'Bu görseller hakkında',
    notP: 'Kartlardaki insanlar Ahali’nin kendi karakter modellerinden render edildi; duruşlar kendi duruş kodumuzdan, ölçülmüş referans pozlara göre ayarlandı. Yamaç ve boyanabilir oda bu site için çizildi. “Kasabadan kareler” geliştirilmekte olan sürümden alınmış gerçek oyun kareleri; geri kalanı oyun görüntüsü değil, illüstrasyon.',
    sssH: 'Sorular',
    sss: [
      ['Ahali’yi şimdi oynayabilir miyim?', 'Henüz değil. Ahali PC için geliştiriliyor.'],
      ['Aile dostu mu?', 'Evet, hedef PEGI 7. Alkol, sigara ve uyuşturucu yok: sosyal mekanlarda kahve, meyveli soda ve meyve suyu, müzik ve dans var.'],
      ['Mod desteği olacak mı?', 'Evet. Resmî içerik ve topluluk .ahali paketleri tek bir hattı paylaşır: oyun içi kumaş desenlerinden yeni kıyafet, saç ve mobilyaya; Steam Workshop planlanıyor.'],
      ['Hangi diller?', 'Türkçe ve İngilizce; topluluk dil paketleri modlarla.'],
    ],
    son: 'Bir oyunu:', telif: '© 2026 Yusuf Günay. Tüm hakları saklıdır.',
  },
};

const OLCU = JSON.parse(fs.readFileSync(new URL('../assets/img/olcu.json', import.meta.url), 'utf8'));
const AD = { defne: 'Defne', tarik: 'Tarık', ece: 'Ece', kemal: 'Kemal' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function boyaKontrol(t) {
  const desenler = { duvar: ['duz', 'cizgi', 'cicek'], zemin: ['tahta', 'karo', 'duz'] };
  return Object.entries(KANALLAR).map(([kanal, renkler], i) => `
      <fieldset class="kanal" data-kanal="${kanal}">
        <legend>${esc(t.kanalAd[kanal])}</legend>
        ${desenler[kanal] ? `<div class="desenler" role="group" aria-label="${esc(t.desenBaslik)}">${desenler[kanal].map((d, j) => `<button type="button" class="desen" data-desen="${d}" aria-pressed="${j === 0}">${esc(t.desenAd[d])}</button>`).join('')}</div>` : ''}
        <div class="renkler" role="group" aria-label="${esc(t.kanalAd[kanal])} · ${esc(t.renkBaslik)}">${renkler.map((r, j) => `<button type="button" class="renk" data-renk="${r}" style="background:${r}" aria-pressed="${j === 0}" aria-label="${esc(t.kanalAd[kanal])} ${r}"></button>`).join('')}</div>
      </fieldset>`).join('');
}

function sayfa(t) {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Ahali', url: URL_KOK, inLanguage: t.lang },
    {
      '@context': 'https://schema.org', '@type': 'VideoGame', name: 'Ahali', url: t.kanon, description: t.desc,
      image: URL_KOK + 'assets/img/og.jpg', genre: ['Life simulation', 'Building'], gamePlatform: 'PC', operatingSystem: 'Windows',
      applicationCategory: 'GameApplication', inLanguage: ['tr', 'en'], playMode: 'SinglePlayer',
      author: { '@type': 'Person', name: 'Yusuf Günay', url: 'https://yusufgunay-esq.github.io/' },
      sameAs: ['https://yusufgunay-esq.github.io/'],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];

  return `<!doctype html>
<html lang="${t.lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${t.kanon}">
<link rel="alternate" hreflang="en" href="${URL_KOK}">
<link rel="alternate" hreflang="tr" href="${URL_KOK}tr/">
<link rel="alternate" hreflang="x-default" href="${URL_KOK}">
<meta name="theme-color" content="#F7F0E3" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#2E2127" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ahali">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${t.kanon}">
<meta property="og:image" content="${URL_KOK}assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.aileEtiket)}">
<meta property="og:locale" content="${t.lang === 'tr' ? 'tr_TR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="${URL_KOK}assets/img/og.jpg">
<link rel="icon" href="${t.yol}favicon.svg" type="image/svg+xml">
<link rel="manifest" href="${t.yol}site.webmanifest">
<link rel="preload" href="${t.yol}assets/fonts/zen-maru-900.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${t.yol}assets/css/site.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="atla" href="#icerik">${esc(t.atla)}</a>
<header class="ust">
  <a class="yazi-marka" href="${t.yol || './'}">Ahali</a>
  <nav class="menu" aria-label="${esc(t.menu)}">
    <a class="gizle" href="#kasaba">${t.nav[0]}</a>
    <a class="gizle" href="#insanlar">${t.nav[1]}</a>
    <a class="gizle" href="#kareler">${t.nav[2]}</a>
    <a class="gizle" href="#ev">${t.nav[3]}</a>
    <a class="gizle" href="#boya">${t.nav[4]}</a>
    <a class="gizle" href="#sss">${t.nav[5]}</a>
    <a class="dil" href="${t.digerYol}" hreflang="${t.lang === 'tr' ? 'en' : 'tr'}" lang="${t.lang === 'tr' ? 'en' : 'tr'}" aria-label="${t.digerEtiket}">${t.digerAd}</a>
  </nav>
</header>

<main id="icerik">
<section class="kahraman" aria-labelledby="h1">
  <div class="sabit">
    ${heroSvg(esc(t.heroEtiket))}
    <img class="kahraman-kisiler" src="${t.yol}assets/img/aile.webp" width="${OLCU.aile[0]}" height="${OLCU.aile[1]}" alt="${esc(t.aileEtiket)}" fetchpriority="high" decoding="async">
    <div class="kahraman-ic">
      <p class="ust-yazi"><span>${esc(t.ust)}</span></p>
      <h1 id="h1">${esc(t.h1)}</h1>
      <p class="alt">${esc(t.alt)}</p>
      <div class="dugmeler">
        <a class="dugme" href="#kasaba">${esc(t.d1)}</a>
        <a class="dugme ikincil" href="#insanlar">${esc(t.d2)}</a>
      </div>
    </div>
    <div class="saat" role="group" aria-label="${esc(t.saatBaslik)}">
      <p class="saat-ust"><b class="saat-deger">07:30</b><span>${esc(t.gun)}</span></p>
      <div class="saat-dugmeler">${t.saatler.map((s, i) => `<button type="button" data-saat="${i}" aria-pressed="${i === 0}">${esc(s)}</button>`).join('')}</div>
    </div>
    <p class="kaydir" aria-hidden="true">${esc(t.kaydir)}</p>
  </div>
</section>

<section class="bolum" id="kasaba" aria-labelledby="kas-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi"><span>${esc(t.kasUst)}</span></p><h2 id="kas-h">${esc(t.kasH)}</h2><p>${esc(t.kasP)}</p></div>
    <div class="sayilar belir">${t.sayi.map(([b, s]) => `<div class="sayi"><b>${b}</b><span>${esc(s)}</span></div>`).join('')}</div>
    <div class="yer-ust belir"><p class="ust-yazi"><span>${esc(t.yerUst)}</span></p><h3 class="yer-baslik">${esc(t.yerH)}</h3></div>
    <ul class="yer-liste">${t.yerler.map(([b, s]) => `<li class="belir"><h3>${esc(b)}</h3><p>${esc(s)}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="bolum insanlar" id="insanlar" aria-labelledby="ins-h">
  <div class="kap">
    <div class="insan-ust">
      <div class="giris belir"><p class="ust-yazi"><span>${esc(t.insUst)}</span></p><h2 id="ins-h">${esc(t.insH)}</h2><p>${esc(t.insP)}</p><p class="ek">${esc(t.yarat)}</p></div>
      <div class="sahne-cift"><figure class="sahne-kart belir"><img src="${t.yol}assets/img/gitar.webp" width="${OLCU.gitar[0]}" height="${OLCU.gitar[1]}" loading="lazy" decoding="async" alt="${esc(t.gitarEtiket)}"><figcaption>${esc(t.gitarEtiket)}</figcaption></figure><figure class="sahne-kart belir"><img src="${t.yol}assets/img/sohbet.webp" width="${OLCU.sohbet[0]}" height="${OLCU.sohbet[1]}" loading="lazy" decoding="async" alt="${esc(t.sohbetEtiket)}"><figcaption>${esc(t.sohbetEtiket)}</figcaption></figure></div>
    </div>
    <ul class="portreler">${t.kisiler.map((k, i) => `<li class="portre belir"><img src="${t.yol}assets/img/yuz-${k}.webp" width="${OLCU['yuz-' + k][0]}" height="${OLCU['yuz-' + k][1]}" loading="lazy" decoding="async" alt="${AD[k]}"><span class="isim">${AD[k]}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="bolum kareler" id="kareler" aria-labelledby="kare-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi"><span>${esc(t.kareUst)}</span></p><h2 id="kare-h">${esc(t.kareH)}</h2><p>${esc(t.kareP)}</p></div>
    <div class="pano">${t.kareler.map(([k, s], i) => `<figure class="kare-kart${i === 0 ? ' buyuk' : ''} belir"><img src="${t.yol}assets/img/${k}.webp" width="${OLCU[k][0]}" height="${OLCU[k][1]}" loading="lazy" decoding="async" alt="${esc(s)}"><figcaption>${esc(s)}</figcaption></figure>`).join('')}</div>
  </div>
</section>

<section class="bolum bag" id="bag" aria-labelledby="bag-h">
  <div class="kap bag-izgara">
    <figure class="sahne-kart belir"><img src="${t.yol}assets/img/kusak.webp" width="${OLCU.kusak[0]}" height="${OLCU.kusak[1]}" loading="lazy" decoding="async" alt="${esc(t.kusakEtiket)}"><figcaption>${esc(t.kusakEtiket)}</figcaption></figure>
    <div>
      <div class="giris belir"><p class="ust-yazi"><span>${esc(t.bagUst)}</span></p><h2 id="bag-h">${esc(t.bagH)}</h2></div>
      <ul class="bag-liste">${t.bag.map(([b, s]) => `<li class="belir"><h3>${esc(b)}</h3><p>${esc(s)}</p></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="bolum" id="ev" aria-labelledby="ev-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi"><span>${esc(t.evUst)}</span></p><h2 id="ev-h">${esc(t.evH)}</h2></div>
    <ol class="ozellikler">${t.oz.map(([b, s], i) => `<li class="ozellik belir"><span class="no">0${i + 1}</span><h3>${esc(b)}</h3><p>${esc(s)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="bolum boya" id="boya" aria-labelledby="boya-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi"><span>${esc(t.boyaUst)}</span></p><h2 id="boya-h">${esc(t.boyaH)}</h2><p>${esc(t.boyaP)}</p></div>
    <div class="boya-izgara">
      <div class="oda-kap">${odaSvg(esc(t.odaEtiket))}</div>
      <div class="kanallar">${boyaKontrol(t)}</div>
    </div>
  </div>
</section>

<section class="bolum sss-bolum" id="sss" aria-labelledby="sss-h">
  <div class="kap">
    <aside class="not belir"><h3>${esc(t.notH)}</h3><p>${esc(t.notP)}</p></aside>
    <div class="sss">
      <h2 id="sss-h">${esc(t.sssH)}</h2>
      ${t.sss.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>
</main>

<footer class="son">
  <div class="kap">
    <a class="yazi-marka" href="${t.yol || './'}">Ahali</a>
    <p>${esc(t.son)} <a href="https://yusufgunay-esq.github.io/">Günay Studio</a></p>
    <p>${esc(t.telif)}</p>
  </div>
</footer>
<script src="${t.yol}assets/js/site.js" defer></script>
</body>
</html>
`;
}

fs.writeFileSync(path.join(kok, 'index.html'), sayfa(L.en));
fs.mkdirSync(path.join(kok, 'tr'), { recursive: true });
fs.writeFileSync(path.join(kok, 'tr', 'index.html'), sayfa(L.tr));

fs.writeFileSync(path.join(kok, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[URL_KOK, URL_KOK + 'tr/'].map((u) => `  <url><loc>${u}</loc><lastmod>${BUGUN}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${URL_KOK}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${URL_KOK}tr/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${URL_KOK}"/>
  </url>`).join('\n')}
</urlset>
`);
console.log('built index.html, tr/index.html, sitemap.xml');
