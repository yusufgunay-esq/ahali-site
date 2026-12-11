// Builds index.html (EN) and tr/index.html (TR) from one template, so both languages never drift.
// Run: node araclar/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const URL_KOK = 'https://yusufgunay-esq.github.io/ahali-site/';
const BUGUN = new Date().toISOString().slice(0, 10);

const RENKLER = [
  { renk: '#E6B9AE', en: 'Dusty rose', tr: 'Gül kurusu' },
  { renk: '#C3D0AE', en: 'Sage', tr: 'Adaçayı' },
  { renk: '#F0DA9E', en: 'Butter', tr: 'Tereyağı' },
  { renk: '#BFE0D3', en: 'Sea foam', tr: 'Deniz köpüğü' },
  { renk: '#C3D5E8', en: 'Powder blue', tr: 'Pudra mavisi' },
];

const L = {
  en: {
    lang: 'en', yol: '', kanon: URL_KOK, diger: URL_KOK + 'tr/', digerAd: 'TR', digerEtiket: 'Türkçe',
    title: 'Ahali: a life simulation where you build your dream home',
    desc: 'Ahali is a life simulation in development: raise a family across generations, build and paint the home you imagine, and watch a painted town live on its own.',
    ogAlt: 'Ahali target look: a terracotta-roofed house at golden hour in painted countryside.',
    nav: ['Home', 'People', 'Town', 'Places', 'FAQ'],
    atla: 'Skip to content',
    saat: 'Golden hour', saatAlt: 'Day 1 · Spring',
    ust: 'Life simulation · in development · PC',
    h1: 'Build the home you have always imagined.',
    alt: 'Raise a family across generations in a sunlit, hand-painted town that keeps living whether you watch or not.',
    d1: 'Paint a wall', d2: 'See the target look',
    rozet: 'Target look: concept render, not gameplay footage',
    boyaUst: 'Paint everything', boyaH: 'This page is a room. Paint it.',
    boyaP: 'In Ahali every wall, floor, sofa, shirt and haircut shares one paint system: a pattern, up to four colours and a finish on every channel. Pick a colour and the page takes it, the way a wall would.',
    boyaSec: 'Wall colours from the starter house',
    kanallar: [['Walls & floors', 'Paint, wallpaper, tile and plank patterns'], ['Furniture', 'Frame, fabric and cushions, each its own channel'], ['Outfits & hair', 'Same palette, same undo, same save'], ['Rooms', 'Ready room sets or a free build from an empty lot']],
    salonAlt: 'A living room with a reading corner, painted by the family.',
    evUst: 'Dream home', evH: 'A home, room by room',
    evP: 'Walls drawn freely across many storeys, furniture you can resize, curtains, paintings and lamps that change a room’s mood. Every room keeps the paint someone chose.',
    ev: ['Cut away the walls and the whole house reads at a glance.', 'Dinner at the long table: the house is built around the people in it.', 'Night: lamps carry the rooms.', 'Limewash, terracotta tile and sea-teal shutters in spring light.'],
    oz: [['Many storeys, free walls', 'Draw walls at any angle, stack floors, open a terrace.'], ['Fearless building', 'Full refunds in the same session and unlimited undo.'], ['Architecture matters', 'Daylight, stairs and room flow change how the family lives.']],
    insUst: 'People with inner lives', insH: 'Warm faces you can read',
    insP: 'Needs, mood, personality, wishes and memories. When you look at someone you can see why they are doing what they do. Children inherit looks and leanings from their parents.',
    ins: ['Two neighbours on the square, close up.', 'A family of four, three generations.', 'Expressions, from a grin to a sleepy blink.', 'Hair catalogue with anime bangs and sculpted locks.'],
    kasUst: 'A town that lives on its own', kasH: 'Come back after a week. Find news.',
    kasP: 'Families meet, marry, move, age and pass on without you. Every resident has a real home, a schedule and a memory, so the faces you meet on a walk are people you will recognise.',
    sayi: [['40–60', 'residents in a village'], ['80–110', 'in a coastal town'], ['180–220', 'in the metropolis']],
    kasAlt: 'The starter house in its garden, morning light.',
    yerUst: 'Places & journeys', yerH: 'Four places, none a copy of another',
    yerP: 'A region linked by roads, ferries and trains. Climbing a mountain or sailing out to sea is an expedition with its own scene, and the photos come home to the album.',
    yerler: [['Metropolis', 'Penthouses, rooftop gardens and a night club of music, dance and fresh juice.', '#E3A86B'], ['Coast', 'A marina, sailing trips, fish markets and evening promenades.', '#8CC2C9'], ['Mountain', 'Climbing trails, a lookout hill and stone cabins above the clouds.', '#B4B8D6'], ['Village', 'Whitewashed houses, pastures, orchards and a quiet fishing lake.', '#C3D0AE']],
    bolgeAlt: 'Open countryside around the house, from far above.',
    notH: 'What you are seeing',
    notP: 'Every image on this page is a target-look render from our own art pipeline: the bar the game is being built to, not footage from a playable build. Gameplay video comes when the first playable day is ready, and we will say so plainly.',
    sssH: 'Questions',
    sss: [
      ['Can I play Ahali now?', 'Not yet. Ahali is in active development on PC. The images here show the look the game is being built to reach.'],
      ['Which platforms?', 'Windows PC first. Other platforms are decided after the first playable release.'],
      ['Is it family friendly?', 'Yes. There is no alcohol and no drugs in Ahali; cafés and clubs serve coffee, soda and fresh juice, with music and dancing.'],
      ['Will it support mods?', 'Yes. Mods, other eras and community creations are planned as packages that slot into the base game.'],
      ['Which languages?', 'Turkish and English at launch.'],
    ],
    son: 'A game by', telif: '© 2026 Yusuf Günay. All rights reserved.',
  },
  tr: {
    lang: 'tr', yol: '../', kanon: URL_KOK + 'tr/', diger: URL_KOK, digerAd: 'EN', digerEtiket: 'English',
    title: 'Ahali: hayalindeki evi kurduğun yaşam simülasyonu',
    desc: 'Ahali geliştirme aşamasında bir yaşam simülasyonu: kuşaklar boyu bir aile büyüt, hayalindeki evi kur ve boya, boyalı bir kasabanın kendi kendine yaşamasını izle.',
    ogAlt: 'Ahali hedef görünüm: boyalı kırda altın saatte kiremit çatılı bir ev.',
    nav: ['Ev', 'İnsanlar', 'Kasaba', 'Yerler', 'SSS'],
    atla: 'İçeriğe geç',
    saat: 'Altın saat', saatAlt: '1. gün · İlkbahar',
    ust: 'Yaşam simülasyonu · geliştiriliyor · PC',
    h1: 'Hayalindeki evi kur.',
    alt: 'Güneşli, elle boyanmış bir kasabada kuşaklar boyu bir aile büyüt; sen bakmasan da kasaba yaşamaya devam eder.',
    d1: 'Bir duvar boya', d2: 'Hedef görünümü gör',
    rozet: 'Hedef görünüm: konsept render, oyun görüntüsü değil',
    boyaUst: 'Her şeyi boya', boyaH: 'Bu sayfa bir oda. Boya onu.',
    boyaP: 'Ahali’de her duvar, zemin, kanepe, gömlek ve saç tek bir boya sistemini paylaşır: her kanalda bir desen, dört renge kadar ve bir yüzey. Bir renk seç; sayfa onu bir duvar gibi alsın.',
    boyaSec: 'Başlangıç evinin duvar renkleri',
    kanallar: [['Duvar ve zemin', 'Boya, duvar kağıdı, karo ve tahta desenleri'], ['Mobilya', 'İskelet, kumaş ve minder ayrı kanallar'], ['Kıyafet ve saç', 'Aynı palet, aynı geri al, aynı kayıt'], ['Odalar', 'Hazır oda kalıpları ya da boş arsada özgür kurulum']],
    salonAlt: 'Ailenin boyadığı, okuma köşeli bir salon.',
    evUst: 'Hayalindeki ev', evH: 'Oda oda bir ev',
    evP: 'Çok katta serbest çizilen duvarlar, boyutu değişen mobilyalar, odanın havasını değiştiren perdeler, tablolar ve lambalar. Her oda birinin seçtiği boyayı taşır.',
    ev: ['Duvarları kes, bütün ev tek bakışta okunsun.', 'Uzun masada akşam yemeği: ev içindeki insanlara göre kurulur.', 'Gece: odaları lambalar taşır.', 'İlkbahar ışığında kireç badana, kiremit ve deniz mavisi panjur.'],
    oz: [['Çok kat, serbest duvar', 'Duvarı her açıda çiz, katları üst üste koy, teras aç.'], ['Korkusuz inşa', 'Aynı oturumda tam iade ve sınırsız geri al.'], ['Mimari önemli', 'Gün ışığı, merdiven ve oda akışı ailenin yaşayışını değiştirir.']],
    insUst: 'İç dünyası olan insanlar', insH: 'Okunabilen sıcak yüzler',
    insP: 'İhtiyaçlar, ruh hâli, kişilik, dilekler ve anılar. Birine baktığında ne yaptığını neden yaptığını görürsün. Çocuklar görünüşü ve eğilimleri anne babadan alır.',
    ins: ['Meydanda iki komşu, yakından.', 'Dört kişilik, üç kuşak bir aile.', 'İfadeler: geniş bir gülümsemeden uykulu bir göz kırpmaya.', 'Kâküllü ve yontulmuş tutamlı saç kataloğu.'],
    kasUst: 'Kendi kendine yaşayan kasaba', kasH: 'Bir hafta sonra dön. Haber bul.',
    kasP: 'Aileler tanışır, evlenir, taşınır, yaşlanır ve göçer; sensiz de. Her sakinin gerçek bir evi, programı ve hafızası var; yürürken karşılaştığın yüzler tanıyacağın insanlardır.',
    sayi: [['40–60', 'sakin, köyde'], ['80–110', 'sahil kasabasında'], ['180–220', 'metropolde']],
    kasAlt: 'Bahçesiyle başlangıç evi, sabah ışığı.',
    yerUst: 'Yerler ve yolculuklar', yerH: 'Dört yer, hiçbiri ötekinin kopyası değil',
    yerP: 'Yollar, feribotlar ve trenlerle bağlanan bir bölge. Dağa tırmanmak ya da denize açılmak kendi sahnesi olan bir yolculuktur; fotoğraflar eve, albüme döner.',
    yerler: [['Metropol', 'Çatı katları, teras bahçeleri; müzik, dans ve taze meyve suyunun gece kulübü.', '#E3A86B'], ['Sahil', 'Marina, yelken gezileri, balık pazarı ve akşam yürüyüşleri.', '#8CC2C9'], ['Dağ', 'Tırmanış patikaları, seyir tepesi ve bulutların üstünde taş kulübeler.', '#B4B8D6'], ['Köy', 'Badanalı evler, meralar, bahçeler ve sakin bir balık gölü.', '#C3D0AE']],
    bolgeAlt: 'Evin çevresindeki kır, yukarıdan.',
    notH: 'Burada ne görüyorsun',
    notP: 'Bu sayfadaki her görsel kendi sanat hattımızdan çıkan hedef görünüm renderıdır: oyunun ulaşmak için yapıldığı çıta, oynanabilir bir sürümden alınmış görüntü değil. Oyun videosu ilk oynanabilir gün hazır olunca gelecek ve bunu açıkça söyleyeceğiz.',
    sssH: 'Sorular',
    sss: [
      ['Ahali’yi şimdi oynayabilir miyim?', 'Henüz değil. Ahali PC için geliştiriliyor. Buradaki görseller oyunun ulaşmak için yapıldığı görünümü gösterir.'],
      ['Hangi platformlar?', 'Önce Windows PC. Diğer platformlara ilk oynanabilir sürümden sonra karar verilecek.'],
      ['Aile dostu mu?', 'Evet. Ahali’de alkol ve uyuşturucu yok; kafe ve kulüplerde kahve, soda ve taze meyve suyu, müzik ve dans var.'],
      ['Mod desteği olacak mı?', 'Evet. Modlar, başka dönemler ve topluluk yapımları temel oyuna eklenen paketler olarak planlanıyor.'],
      ['Hangi diller?', 'Çıkışta Türkçe ve İngilizce.'],
    ],
    son: 'Bir oyunu:', telif: '© 2026 Yusuf Günay. Tüm hakları saklıdır.',
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const resim = (t, ad, alt, { boy = '(max-width: 760px) 100vw, 60vw', w = 1600, h = 900, yukle = 'lazy', oncelik = '' } = {}) =>
  `<img src="${t.yol}assets/img/${ad}-1600.webp" srcset="${t.yol}assets/img/${ad}-960.webp 960w, ${t.yol}assets/img/${ad}-1600.webp 1600w" sizes="${boy}" width="${w}" height="${h}" alt="${esc(alt)}" loading="${yukle}" decoding="async"${oncelik}>`;

const kare = (t, ad, alt, o = {}) => `<figure class="belir"><div class="kare">${resim(t, ad, alt, o)}</div><figcaption>${esc(alt)}</figcaption></figure>`;

const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 15.5 16 5l13 10.5" fill="none" stroke="#B84F33" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 14.5V27h17V14.5" fill="#F7F0E3" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><rect x="13.5" y="19" width="5" height="8" rx="2.5" fill="#245E5A"/></svg>`;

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
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  const renkBtn = RENKLER.map((r) => `<li><button class="renk" type="button" style="background:${r.renk}" data-renk="${r.renk}" aria-label="${esc(r[t.lang])}" aria-pressed="false"></button></li>`).join('');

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
<meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta property="og:locale" content="${t.lang === 'tr' ? 'tr_TR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="${URL_KOK}assets/img/og.jpg">
<link rel="icon" href="${t.yol}favicon.svg" type="image/svg+xml">
<link rel="manifest" href="${t.yol}site.webmanifest">
<link rel="preload" href="${t.yol}assets/fonts/fraunces-400_700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${t.yol}assets/img/altin-saat-1600.webp" as="image" imagesrcset="${t.yol}assets/img/altin-saat-960.webp 960w, ${t.yol}assets/img/altin-saat-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">
<link rel="stylesheet" href="${t.yol}assets/css/site.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="atla" href="#icerik">${esc(t.atla)}</a>
<header class="ust">
  <a class="marka" href="${t.yol || './'}" aria-label="Ahali">${logo}<span>Ahali</span></a>
  <nav class="menu" aria-label="${t.lang === 'tr' ? 'Ana menü' : 'Main'}">
    <a class="gizle" href="#ev">${t.nav[0]}</a>
    <a class="gizle" href="#insanlar">${t.nav[1]}</a>
    <a class="gizle" href="#kasaba">${t.nav[2]}</a>
    <a class="gizle" href="#yerler">${t.nav[3]}</a>
    <a class="gizle" href="#sss">${t.nav[4]}</a>
    <a class="dil" href="${t.lang === 'tr' ? '../' : 'tr/'}" hreflang="${t.lang === 'tr' ? 'en' : 'tr'}" lang="${t.lang === 'tr' ? 'en' : 'tr'}" aria-label="${t.digerEtiket}">${t.digerAd}</a>
  </nav>
</header>

<main id="icerik">
<section class="kahraman" aria-labelledby="h1">
  <picture>${resim(t, 'altin-saat', t.ogAlt, { boy: '100vw', yukle: 'eager', oncelik: ' fetchpriority="high"' })}</picture>
  <div class="saat" aria-hidden="true"><b>18:40</b><span>${esc(t.saat)}<br>${esc(t.saatAlt)}</span></div>
  <div class="kahraman-ic">
    <p class="ust-yazi">${esc(t.ust)}</p>
    <h1 id="h1">${esc(t.h1)}</h1>
    <p class="alt">${esc(t.alt)}</p>
    <div class="dugmeler">
      <a class="dugme" href="#boya">${esc(t.d1)}</a>
      <a class="dugme ikincil" href="#ev">${esc(t.d2)}</a>
    </div>
    <span class="hedef-rozet">${esc(t.rozet)}</span>
  </div>
</section>

<section class="bolum boya" id="boya" aria-labelledby="boya-h">
  <div class="kap boya-izgara">
    <figure class="belir"><div class="kare">${resim(t, 'salon', t.salonAlt)}</div><figcaption>${esc(t.salonAlt)}</figcaption></figure>
    <div>
      <div class="giris" style="margin-bottom:0">
        <p class="ust-yazi">${esc(t.boyaUst)}</p>
        <h2 id="boya-h">${esc(t.boyaH)}</h2>
        <p>${esc(t.boyaP)}</p>
      </div>
      <ul class="renkler" aria-label="${esc(t.boyaSec)}">${renkBtn}</ul>
      <p class="renk-ad" aria-live="polite"></p>
      <div class="kanallar">${t.kanallar.map(([b, s]) => `<div class="kanal"><b>${esc(b)}</b>${esc(s)}</div>`).join('')}</div>
    </div>
  </div>
</section>

<section class="bolum" id="ev" aria-labelledby="ev-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi">${esc(t.evUst)}</p><h2 id="ev-h">${esc(t.evH)}</h2><p>${esc(t.evP)}</p></div>
    <div class="ev-izgara">
      ${kare(t, 'kesit', t.ev[0])}
      ${kare(t, 'gece', t.ev[2], { boy: '(max-width: 760px) 100vw, 33vw' })}
      ${kare(t, 'aile', t.ev[1], { boy: '(max-width: 760px) 100vw, 50vw' })}
      ${kare(t, 'dis-cephe', t.ev[3], { boy: '(max-width: 760px) 100vw, 50vw' })}
    </div>
    <div class="ozellikler">${t.oz.map(([b, s]) => `<div class="ozellik belir"><h3>${esc(b)}</h3><p>${esc(s)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="bolum insanlar" id="insanlar" aria-labelledby="ins-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi">${esc(t.insUst)}</p><h2 id="ins-h">${esc(t.insH)}</h2><p>${esc(t.insP)}</p></div>
    <div class="insan-izgara">
      ${kare(t, 'yakin', t.ins[0], { h: 800 })}
      <div class="yan">${kare(t, 'grup', t.ins[1], { boy: '(max-width: 820px) 100vw, 40vw', w: 1400, h: 900 })}</div>
    </div>
    <div class="serit">${kare(t, 'ifade', t.ins[2], { boy: '100vw', w: 1600, h: 406 })}</div>
    <div class="serit">${kare(t, 'sac', t.ins[3], { boy: '100vw', w: 1600, h: 644 })}</div>
  </div>
</section>

<section class="bolum" id="kasaba" aria-labelledby="kas-h">
  <div class="kap kasaba-izgara">
    <div class="belir">
      <div class="giris" style="margin-bottom:0"><p class="ust-yazi">${esc(t.kasUst)}</p><h2 id="kas-h">${esc(t.kasH)}</h2><p>${esc(t.kasP)}</p></div>
      <div class="sayilar">${t.sayi.map(([b, s]) => `<div class="sayi"><b>${b}</b><span>${esc(s)}</span></div>`).join('')}</div>
    </div>
    ${kare(t, 'bolge', t.bolgeAlt)}
  </div>
</section>

<section class="bolum yerler" id="yerler" aria-labelledby="yer-h">
  <div class="kap">
    <div class="giris belir"><p class="ust-yazi">${esc(t.yerUst)}</p><h2 id="yer-h">${esc(t.yerH)}</h2><p>${esc(t.yerP)}</p></div>
    <div class="yer-izgara">${t.yerler.map(([b, s, r]) => `<article class="yer belir"><div class="renk-serit" style="background:${r}"></div><h3>${esc(b)}</h3><p>${esc(s)}</p></article>`).join('')}</div>
  </div>
</section>

<section class="bolum" id="sss" aria-labelledby="sss-h">
  <div class="kap">
    <div class="not belir">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 7h3l2-3h8l2 3h3v12H3z"/><circle cx="12" cy="13" r="3.6"/></svg>
      <div><h3>${esc(t.notH)}</h3><p>${esc(t.notP)}</p></div>
    </div>
    <div class="sss" style="margin-top:clamp(56px,8vw,96px)">
      <h2 id="sss-h" style="margin-bottom:18px">${esc(t.sssH)}</h2>
      ${t.sss.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>
</main>

<footer class="son">
  <div class="kap">
    <a class="marka" href="${t.yol || './'}">${logo}<span>Ahali</span></a>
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
