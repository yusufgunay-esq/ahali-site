// Ahali site. One clock: scroll through the hero passes the day, using the game's own colour
// script (Assets/Ahali/Veri/sanat-tarzlari.json, preset pastel_sinema). The room below is painted
// through CSS variables, the way every surface in the game takes a Stil.
(() => {
  const kok = document.documentElement;
  kok.classList.remove('no-js');
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- colour script: morning, noon, golden hour, evening ----
  const SAAT = [
    { saat: '07:30', gokUst: '#7EABDE', gokAlt: '#F8DDCE', gunes: '#FFDDC4', golge: '#C9B4C8', ortam: '#9EACE0', sis: '#EEDDD8', lamba: 0.12, yildiz: 0, karanlik: '#FFFFFF', gx: 1330, gy: 330, kisi: 1.0, doy: 1.0 },
    { saat: '14:00', gokUst: '#3F7FCF', gokAlt: '#BCDDF0', gunes: '#FFF0DA', golge: '#CCBFC9', ortam: '#A6BCEA', sis: '#D2E2EE', lamba: 0, yildiz: 0, karanlik: '#FFFFFF', gx: 820, gy: 110, kisi: 1.04, doy: 1.0 },
    { saat: '18:15', gokUst: '#6C8AC6', gokAlt: '#FFD9AE', gunes: '#FFD2A2', golge: '#C7A2BC', ortam: '#9A9AD6', sis: '#F0C8AC', lamba: 0.75, yildiz: 0, karanlik: '#FFF6EC', gx: 420, gy: 470, kisi: 1.0, doy: 1.06 },
    { saat: '21:30', gokUst: '#2A3468', gokAlt: '#D8937E', gunes: '#A9BCEA', golge: '#6E669E', ortam: '#6270B0', sis: '#6A6A9A', lamba: 1, yildiz: 0.7, karanlik: '#8C8FC4', gx: 300, gy: 640, kisi: 0.62, doy: 0.82 },
  ];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const karis = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`; };
  const sayi = (a, b, t) => a + (b - a) * t;
  const zaman = (a, b, t) => {
    const m = (s) => { const [h, d] = s.split(':').map(Number); return h * 60 + d; };
    const v = Math.round(sayi(m(a), m(b), t) / 5) * 5;
    return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
  };

  const kahraman = document.querySelector('.kahraman');
  const saatDeger = document.querySelector('.saat-deger');
  const saatBtn = [...document.querySelectorAll('.saat-dugmeler button')];
  let sonIlerleme = -1;

  function boyaSaat(p) { // p in 0..3
    const i = Math.min(2, Math.floor(p)), t = p - i;
    const a = SAAT[i], b = SAAT[i + 1];
    const s = kahraman.style;
    for (const k of ['gokUst', 'gokAlt', 'gunes', 'golge', 'ortam', 'sis', 'karanlik']) {
      s.setProperty('--' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), karis(a[k], b[k], t));
    }
    s.setProperty('--lamba', sayi(a.lamba, b.lamba, t).toFixed(3));
    s.setProperty('--yildiz', sayi(a.yildiz, b.yildiz, t).toFixed(3));
    s.setProperty('--gx', sayi(a.gx, b.gx, t).toFixed(1) + 'px');
    s.setProperty('--gy', sayi(a.gy, b.gy, t).toFixed(1) + 'px');
    s.setProperty('--kisi-isik', sayi(a.kisi, b.kisi, t).toFixed(3));
    s.setProperty('--kisi-doy', sayi(a.doy, b.doy, t).toFixed(3));
    if (saatDeger) saatDeger.textContent = zaman(a.saat, b.saat, t);
    const en = Math.round(p);
    saatBtn.forEach((btn, j) => btn.setAttribute('aria-pressed', String(j === en)));
  }

  // Scroll drives the day: the hero is tall and its painting stays pinned while you pass it.
  const ilerleme = () => {
    const r = kahraman.getBoundingClientRect();
    const yol = kahraman.offsetHeight - innerHeight;
    return yol > 0 ? Math.min(1, Math.max(0, -r.top / yol)) : 0;
  };
  // the page opens at morning; the hour buttons jump to a point on the same path
  const baslangic = 0;
  let istek = 0;
  const kare = () => {
    istek = 0;
    const p = azHareket ? null : ilerleme() * 3;
    if (p !== null && Math.abs(p - sonIlerleme) > 0.002) { sonIlerleme = p; boyaSaat(p); }
  };
  if (azHareket) { kahraman.classList.add('sakin'); boyaSaat(2); }
  else { boyaSaat(baslangic); addEventListener('scroll', () => { if (!istek) istek = requestAnimationFrame(kare); }, { passive: true }); kare(); }

  saatBtn.forEach((btn, j) => btn.addEventListener('click', () => {
    if (azHareket) { boyaSaat(j); return; }
    const yol = kahraman.offsetHeight - innerHeight;
    scrollTo({ top: kahraman.offsetTop + (yol * j) / 3, behavior: 'smooth' });
  }));

  // ---- header ----
  const ust = document.querySelector('.ust');
  const dolu = () => ust.classList.toggle('dolu', scrollY > kahraman.offsetHeight - 120);
  dolu();
  addEventListener('scroll', dolu, { passive: true });

  // ---- reveal ----
  const belir = document.querySelectorAll('.belir');
  if ('IntersectionObserver' in window && !azHareket) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('gorundu'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    belir.forEach((b) => io.observe(b));
  } else belir.forEach((b) => b.classList.add('gorundu'));

  // ---- paint the room ----
  const oda = document.querySelector('.oda-kap');
  const durum = { duvar: { renk: '#DCA796', desen: 'duz' }, zemin: { renk: '#C28F62', desen: 'tahta' }, kanepe: { renk: '#2F6F6B' }, perde: { renk: '#F3E2C6' } };
  const DESEN = { cizgi: 'url(#desen-cizgi)', cicek: 'url(#desen-cicek)', tahta: 'url(#desen-tahta)', karo: 'url(#desen-karo)' };
  const uygula = () => {
    const s = oda.style;
    s.setProperty('--c-duvar', durum.duvar.renk);
    s.setProperty('--duvar-dolgu', DESEN[durum.duvar.desen] || durum.duvar.renk);
    s.setProperty('--c-zemin', durum.zemin.renk);
    s.setProperty('--zemin-dolgu', DESEN[durum.zemin.desen] || durum.zemin.renk);
    s.setProperty('--c-kanepe', durum.kanepe.renk);
    s.setProperty('--c-yastik', durum.kanepe.renk === '#E9C46A' ? '#C25E3C' : '#E9A25C');
    s.setProperty('--c-perde', durum.perde.renk);
    s.setProperty('--c-ahsap', '#8C5E3C');
  };
  document.querySelectorAll('.kanal').forEach((fs) => {
    const k = fs.dataset.kanal;
    fs.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const grup = b.classList.contains('renk') ? '.renk' : '.desen';
      fs.querySelectorAll(grup).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (b.dataset.renk) durum[k].renk = b.dataset.renk;
      if (b.dataset.desen) durum[k].desen = b.dataset.desen;
      uygula();
    });
  });
  if (oda) uygula();
})();
