// Hand-drawn SVG scenes for the Ahali site. No screenshots, no generated images: every shape is
// placed here. Light comes from CSS variables that site.js drives from the game's own colour
// script (Assets/Ahali/Veri/sanat-tarzlari.json, preset pastel_sinema), so the painting changes
// hour the same way the game does.

// Deterministic randomness so the scene is identical on every build.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;
const pts = (a) => a.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');

// Light helpers: a base colour tinted by the hour's sun, or pushed into the painter's shade colour.
const lit = (c, k = 24) => `fill:color-mix(in oklab,${c},var(--gunes) ${k}%)`;
const shade = (c, k = 42) => `fill:color-mix(in oklab,${c},var(--golge) ${k}%)`;
const haze = (c, k = 40) => `fill:color-mix(in oklab,${c},var(--sis) ${k}%)`;

const DEFS = `
<defs>
  <linearGradient id="gok" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:var(--gok-ust)"/>
    <stop offset=".62" style="stop-color:var(--gok-alt)"/>
    <stop offset="1" style="stop-color:var(--gok-alt)"/>
  </linearGradient>
  <linearGradient id="bulut" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:color-mix(in oklab,#fffaf2,var(--gunes) 35%)"/>
    <stop offset=".55" style="stop-color:color-mix(in oklab,#f7eee6,var(--gok-alt) 40%)"/>
    <stop offset="1" style="stop-color:color-mix(in oklab,var(--ortam),#ffffff 35%)"/>
  </linearGradient>
  <linearGradient id="bulut-kule" x1="0" y1="120" x2="0" y2="470" gradientUnits="userSpaceOnUse">
    <stop offset=".25" style="stop-color:color-mix(in oklab,#fffaf2,var(--gunes) 42%)"/>
    <stop offset=".62" style="stop-color:color-mix(in oklab,#f4e8e2,var(--gok-alt) 45%)"/>
    <stop offset=".9" style="stop-color:color-mix(in oklab,var(--ortam),#ffffff 28%)"/>
  </linearGradient>
  <linearGradient id="deniz" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:color-mix(in oklab,var(--gok-alt),#7fb3c4 45%)"/>
    <stop offset="1" style="stop-color:color-mix(in oklab,#3f7f94,var(--ortam) 30%)"/>
  </linearGradient>
  <radialGradient id="isik-havuz">
    <stop offset="0" stop-color="#FFD9A0" stop-opacity=".85"/>
    <stop offset="1" stop-color="#FFB870" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="gunes-hale">
    <stop offset="0" style="stop-color:var(--gunes)" stop-opacity=".9"/>
    <stop offset="1" style="stop-color:var(--gunes)" stop-opacity="0"/>
  </radialGradient>
  <filter id="firca" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency=".032" numOctaves="2" seed="7" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="firca-bulut" x="-10%" y="-20%" width="120%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="3" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="kagit" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="11" result="t"/>
    <feColorMatrix in="t" type="matrix" values="0 0 0 0 .45  0 0 0 0 .36  0 0 0 0 .32  0 0 0 .55 0"/>
  </filter>
  <filter id="yumusak"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;

// ---------- hero: the starter house on a hillside above a bay ----------
export function heroSvg(etiket) {
  const r = rng(42);
  const o = [];

  o.push(`<rect width="1600" height="1000" fill="url(#gok)"/>`);
  // stars
  const yildiz = [];
  for (let i = 0; i < 70; i++) yildiz.push(`<circle cx="${f(r() * 1600)}" cy="${f(r() * 380)}" r="${f(0.6 + r() * 1.4)}"/>`);
  o.push(`<g fill="#fff6e8" style="opacity:var(--yildiz)">${yildiz.join('')}</g>`);
  // sun
  o.push(`<g class="gunes" style="transform:translate(var(--gx),var(--gy))"><circle r="150" fill="url(#gunes-hale)" opacity=".55"/><circle r="34" style="fill:color-mix(in oklab,var(--gunes),#fffaf0 45%)"/></g>`);

  // cumulus bank: clusters of lit crowns and lilac bellies
  const bulut = [];
  const kumeler = [[150, 230, 0.7], [520, 190, 0.85], [1520, 210, 0.7]];
  for (const [cx, cy, s] of kumeler) {
    const parca = [];
    for (let i = 0; i < 12; i++) {
      const dx = (r() - 0.5) * 230 * s, dy = -r() * 95 * s * (1 - Math.abs(dx) / (150 * s)), rr = (22 + r() * 36) * s;
      parca.push(`<circle cx="${f(cx + dx)}" cy="${f(cy + dy + rr * 0.3)}" r="${f(rr)}"/>`);
    }
    parca.push(`<ellipse cx="${cx}" cy="${cy + 22 * s}" rx="${f(140 * s)}" ry="${f(20 * s)}"/>`);
    bulut.push(`<g>${parca.join('')}</g>`);
  }
  // a towering cumulus bank behind the range: flat lilac base, crowns stacked upward and lit
  const kule = (cx, taban, gen, boy) => {
    const p = [];
    for (let i = 0; i < 46; i++) {
      const t = r();
      const y = taban - t * boy;
      const w = gen * (1 - t * 0.62);
      const x = cx + (r() - 0.5) * w;
      p.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(26 + (1 - t) * 34 + r() * 18)}"/>`);
    }
    p.push(`<ellipse cx="${cx}" cy="${taban + 18}" rx="${f(gen * 0.62)}" ry="26"/>`);
    return `<g>${p.join('')}</g>`;
  };
  bulut.push(kule(1120, 420, 620, 300), kule(760, 445, 420, 170), kule(1460, 430, 300, 150));
  o.push(`<g fill="url(#bulut-kule)" filter="url(#firca-bulut)" opacity=".95">${bulut.slice(3).join('')}</g>`);
  o.push(`<g fill="url(#bulut)" filter="url(#firca-bulut)" opacity=".9">${bulut.slice(0, 3).join('')}</g>`);

  // far pale range in the haze
  o.push(`<path filter="url(#firca)" style="${haze('#9FA9C8', 62).replace('fill:', 'fill:')}" d="M0 520 C120 470 210 455 300 480 C390 505 450 440 560 430 C660 420 720 470 820 478 C930 486 1000 440 1100 438 C1220 436 1290 485 1400 476 C1490 470 1550 450 1600 455 L1600 610 L0 610Z"/>`);
  o.push(`<path filter="url(#firca)" style="${haze('#8FA393', 48)}" d="M0 560 C150 530 260 545 380 528 C500 512 620 548 760 540 C900 532 1000 556 1150 548 C1300 540 1420 560 1600 545 L1600 620 L0 620Z"/>`);

  // the bay
  o.push(`<rect x="0" y="585" width="1600" height="160" fill="url(#deniz)"/>`);
  const parilti = [];
  for (let i = 0; i < 36; i++) {
    const x = 250 + r() * 900, y = 596 + r() * 70, w = 10 + r() * 34;
    parilti.push(`<path d="M${f(x)} ${f(y)} h${f(w)}"/>`);
  }
  o.push(`<g style="stroke:color-mix(in oklab,var(--gunes),#ffffff 40%)" stroke-width="2" stroke-linecap="round" opacity=".55">${parilti.join('')}</g>`);
  // two sails
  for (const [x, y, s] of [[640, 640, 1], [820, 615, 0.7]]) {
    o.push(`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 14 h44 l-8 9 h-28z" fill="#6b4a3c"/><path d="M0 12 V-34 L20 10z" style="${lit('#f4ece0', 20)}"/><path d="M-3 12 V-26 L-18 10z" style="${shade('#efe4d6', 30)}"/></g>`);
  }

  // the town on the left headland
  o.push(`<path filter="url(#firca)" style="${lit('#A6C27C', 16)}" d="M0 545 C80 540 190 548 300 566 C400 582 470 610 560 640 C620 660 650 690 660 720 C680 800 640 900 600 1000 L0 1000Z"/>`);
  const kasaba = [], pencere = [];
  const evler = [];
  for (let i = 0; i < 34; i++) {
    const x = 150 + r() * 470;
    evler.push([x, 556 + (x / 620) * 70 + r() * 70]);
  }
  evler.sort((p, q) => p[1] - q[1]);
  for (const [x, zemin] of evler) {
    const w = 26 + r() * 22, h = 18 + r() * 14;
    kasaba.push(`<g><rect x="${f(x)}" y="${f(zemin - h)}" width="${f(w)}" height="${f(h)}" style="${lit(r() > 0.75 ? '#EAD3AE' : '#F2E8D6', 22)}"/><rect x="${f(x + w)}" y="${f(zemin - h + 2)}" width="${f(w * 0.35)}" height="${f(h - 2)}" style="${shade('#EFE2CC', 45)}"/><path d="M${f(x - 3)} ${f(zemin - h)} L${f(x + w * 0.5)} ${f(zemin - h - 10)} L${f(x + w * 1.38)} ${f(zemin - h - 8)} L${f(x + w * 1.38)} ${f(zemin - h + 1)}Z" style="${lit('#C25E3C', 18)}"/></g>`);
    if (r() > 0.35) pencere.push(`<rect x="${f(x + w * 0.3)}" y="${f(zemin - h * 0.62)}" width="5" height="6" rx="1"/>`);
  }
  o.push(`<g filter="url(#firca)">${kasaba.join('')}</g>`);
  const servi = (x, y, h, k = 1) => `<g><path d="M${x} ${y} C${x - 9 * k} ${y - h * 0.35} ${x - 7 * k} ${y - h * 0.8} ${x} ${y - h} C${x + 7 * k} ${y - h * 0.8} ${x + 9 * k} ${y - h * 0.35} ${x} ${y}Z" style="${shade('#3E5A3A', 18)}"/><path d="M${x} ${y} C${x - 9 * k} ${y - h * 0.35} ${x - 7 * k} ${y - h * 0.8} ${x} ${y - h} C${x - 2 * k} ${y - h * 0.6} ${x - 3 * k} ${y - h * 0.3} ${x} ${y}Z" style="${lit('#577A48', 30)}"/></g>`;
  o.push(`<g filter="url(#firca)">${[servi(110, 600, 60, 0.8), servi(250, 610, 70, 0.9), servi(395, 640, 66, 0.9), servi(505, 668, 58, 0.8)].join('')}</g>`);

  // middle hill of olive groves
  o.push(`<path filter="url(#firca)" style="${lit('#9DBE62', 18)}" d="M380 1000 C430 820 560 720 760 690 C930 664 1060 640 1220 628 C1380 616 1500 622 1600 630 L1600 1000Z"/>`);
  const zeytin = [];
  for (let i = 0; i < 60; i++) {
    const x = 520 + r() * 1080, y = 690 + r() * 140;
    if (x > 800 && x < 1420 && y < 810) continue; // keep the house clear
    const s = 0.6 + (y - 680) / 300;
    zeytin.push(`<g><ellipse cx="${f(x + 5 * s)}" cy="${f(y + 12 * s)}" rx="${f(17 * s)}" ry="${f(4.5 * s)}" style="fill:var(--ortam)" opacity=".4"/><path d="M${f(x)} ${f(y + 12 * s)} v${f(-9 * s)}" stroke="#6A5444" stroke-width="${f(2.4 * s)}"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(13 * s)}" ry="${f(10 * s)}" style="${shade('#5F7F48', 18)}"/><ellipse cx="${f(x - 3 * s)}" cy="${f(y - 3 * s)}" rx="${f(9 * s)}" ry="${f(7 * s)}" style="${lit('#8FA968', 30)}"/></g>`);
  }
  o.push(`<g filter="url(#firca)">${zeytin.join('')}</g>`);

  // ---------- the house (simple oblique projection, 12 x 8 m, hip roof) ----------
  const ox = 840, oy = 790;
  const P = (x, y, z) => [ox + 21 * x + 15 * z, oy + 2.3 * x - 7 * z - 21 * y];
  const ev = [];
  // cast shadow and contact shade
  ev.push(`<path d="M${pts([P(12, 0, 0), P(12, 0, 8), P(19, 0, 9), P(18, 0, 1.4)])}Z" style="fill:var(--ortam)" opacity=".42" filter="url(#yumusak)"/>`);
  ev.push(`<path d="M${pts([P(-0.4, 0, -0.4), P(12.4, 0, -0.4), P(12.4, 0, 8.4)])}" fill="none" style="stroke:var(--ortam)" stroke-width="9" opacity=".35" filter="url(#yumusak)"/>`);
  // walls
  ev.push(`<polygon points="${pts([P(0, 0, 0), P(12, 0, 0), P(12, 6, 0), P(0, 6, 0)])}" style="${lit('#F2E7D1', 26)}"/>`);
  ev.push(`<polygon points="${pts([P(12, 0, 0), P(12, 0, 8), P(12, 6, 8), P(12, 6, 0)])}" style="${shade('#F2E7D1', 46)}"/>`);
  // brush drift on the limewash
  for (let i = 0; i < 7; i++) {
    const y = 0.6 + i * 0.8;
    ev.push(`<path d="M${pts([P(0.3, y, 0), P(11.7, y + (r() - 0.5) * 0.3, 0)])}" style="stroke:color-mix(in oklab,#F2E7D1,var(--golge) 25%)" stroke-width="3" opacity=".28" fill="none"/>`);
  }
  // plinth
  ev.push(`<polygon points="${pts([P(0, 0, 0), P(12, 0, 0), P(12, 0.55, 0), P(0, 0.55, 0)])}" style="${lit('#C9B79B', 14)}"/>`);
  ev.push(`<polygon points="${pts([P(12, 0, 0), P(12, 0, 8), P(12, 0.55, 8), P(12, 0.55, 0)])}" style="${shade('#C9B79B', 40)}"/>`);

  // windows: panes hold the sky and two brush streaks; shutters in sea-teal
  const pencereOn = (x0, w, y0 = 2.2, h = 2.1) => {
    const g = [];
    g.push(`<polygon points="${pts([P(x0, y0, 0), P(x0 + w, y0, 0), P(x0 + w, y0 + h, 0), P(x0, y0 + h, 0)])}" style="fill:color-mix(in oklab,var(--gok-alt),#5a7f9a 35%)"/>`);
    g.push(`<path d="M${pts([P(x0 + w * 0.2, y0 + h * 0.75, 0), P(x0 + w * 0.55, y0 + h * 0.9, 0)])}" style="stroke:var(--gunes)" stroke-width="3" opacity=".7"/>`);
    g.push(`<polygon class="isik" points="${pts([P(x0, y0, 0), P(x0 + w, y0, 0), P(x0 + w, y0 + h, 0), P(x0, y0 + h, 0)])}" fill="#FFC98A"/>`);
    g.push(`<path d="M${pts([P(x0 + w / 2, y0, 0), P(x0 + w / 2, y0 + h, 0)])} M${pts([P(x0, y0 + h / 2, 0), P(x0 + w, y0 + h / 2, 0)])}" stroke="#F4ECDD" stroke-width="2.5"/>`);
    g.push(`<polygon points="${pts([P(x0 - 0.75, y0 - 0.05, 0), P(x0 - 0.05, y0 - 0.05, 0), P(x0 - 0.05, y0 + h + 0.05, 0), P(x0 - 0.75, y0 + h + 0.05, 0)])}" style="${lit('#2F6F6B', 16)}"/>`);
    g.push(`<polygon points="${pts([P(x0 + w + 0.05, y0 - 0.05, 0), P(x0 + w + 0.75, y0 - 0.05, 0), P(x0 + w + 0.75, y0 + h + 0.05, 0), P(x0 + w + 0.05, y0 + h + 0.05, 0)])}" style="${lit('#2F6F6B', 16)}"/>`);
    // window box with geraniums
    g.push(`<polygon points="${pts([P(x0 - 0.2, y0 - 0.45, 0), P(x0 + w + 0.2, y0 - 0.45, 0), P(x0 + w + 0.2, y0 - 0.05, 0), P(x0 - 0.2, y0 - 0.05, 0)])}" style="${lit('#B86A45', 12)}"/>`);
    for (let k = 0; k < 6; k++) {
      const [cx, cy] = P(x0 - 0.1 + (k / 5) * (w + 0.2), y0 + 0.05 + r() * 0.25, 0);
      g.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(3 + r() * 2.5)}" fill="${['#D94F5C', '#E77A8A', '#5E8A4A'][k % 3]}"/>`);
    }
    return g.join('');
  };
  ev.push(pencereOn(1.3, 1.9));
  ev.push(pencereOn(4.4, 1.9));
  // door: sea-teal with an arched fanlight
  ev.push(`<polygon points="${pts([P(8.1, 0.55, 0), P(9.9, 0.55, 0), P(9.9, 3.7, 0), P(8.1, 3.7, 0)])}" style="${lit('#2F6F6B', 14)}"/>`);
  ev.push(`<polygon class="isik" points="${pts([P(8.4, 3.0, 0), P(9.6, 3.0, 0), P(9.6, 3.55, 0), P(8.4, 3.55, 0)])}" fill="#FFC98A"/>`);
  ev.push(`<circle cx="${f(P(9.6, 1.9, 0)[0])}" cy="${f(P(9.6, 1.9, 0)[1])}" r="2.4" fill="#D9B46A"/>`);
  // side windows
  const pencereYan = (z0, w) => `<polygon points="${pts([P(12, 2.2, z0), P(12, 2.2, z0 + w), P(12, 4.3, z0 + w), P(12, 4.3, z0)])}" style="fill:color-mix(in oklab,var(--gok-alt),#4c6c88 50%)"/><polygon class="isik" points="${pts([P(12, 2.2, z0), P(12, 2.2, z0 + w), P(12, 4.3, z0 + w), P(12, 4.3, z0)])}" fill="#FFC98A"/><polygon points="${pts([P(12, 2.15, z0 - 0.6), P(12, 2.15, z0), P(12, 4.35, z0), P(12, 4.35, z0 - 0.6)])}" style="${shade('#2F6F6B', 30)}"/>`;
  ev.push(pencereYan(1.6, 1.4));
  ev.push(pencereYan(5.0, 1.4));

  // hip roof in rounded tile courses
  const A = P(-0.7, 6, -0.7), B = P(12.7, 6, -0.7), C = P(12.7, 6, 8.7), R1 = P(4.2, 10.0, 4), R2 = P(7.8, 10.0, 4);
  ev.push(`<polygon points="${pts([A, B, R2, R1])}" style="${lit('#C4603E', 20)}"/>`);
  ev.push(`<polygon points="${pts([B, C, R2])}" style="${shade('#B85A3B', 40)}"/>`);
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    ev.push(`<path d="M${pts([lerp(A, R1, t), lerp(B, R2, t)])}" style="stroke:color-mix(in oklab,#8E3B26,var(--golge) 20%)" stroke-width="2.4" opacity=".55" fill="none"/>`);
    ev.push(`<path d="M${pts([lerp(B, R2, t), lerp(C, R2, t)])}" stroke="#7A3526" stroke-width="2" opacity=".4" fill="none"/>`);
  }
  // rounded tile ridges as short vertical strokes on the front plane
  for (let i = 0; i < 26; i++) {
    const u = (i + 0.5) / 26;
    const a = lerp(A, B, u), b = lerp(R1, R2, Math.min(1, Math.max(0, (u - 0.25) / 0.5)));
    ev.push(`<path d="M${pts([a, lerp(a, b, 0.97)])}" style="stroke:color-mix(in oklab,#E0805A,var(--gunes) 30%)" stroke-width="1.6" opacity=".35" fill="none"/>`);
  }
  ev.push(`<path d="M${pts([A, B, C])}" stroke="#7A3526" stroke-width="3" fill="none" opacity=".5"/>`);
  ev.push(`<path d="M${pts([R1, R2])}" stroke="#A9482F" stroke-width="5" stroke-linecap="round"/>`);
  // chimney
  ev.push(`<polygon points="${pts([P(9, 8.2, 3), P(10, 8.2, 3), P(10, 11, 3), P(9, 11, 3)])}" style="${lit('#EFE3CC', 24)}"/>`);
  ev.push(`<polygon points="${pts([P(10, 8.2, 3), P(10, 8.2, 4), P(10, 11, 4), P(10, 11, 3)])}" style="${shade('#EFE3CC', 46)}"/>`);
  // climbing roses beside the door
  const gul = [];
  for (let i = 0; i < 40; i++) {
    const [cx, cy] = P(10.2 + r() * 1.4, 0.4 + r() * 4.6, 0);
    gul.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(2.5 + r() * 3.5)}" fill="${r() > 0.45 ? '#5E8A4A' : (r() > 0.5 ? '#E0607A' : '#F2A0AE')}"/>`);
  }
  ev.push(`<g>${gul.join('')}</g>`);
  o.push(`<g filter="url(#firca)">${ev.join('')}</g>`);

  // cypresses beside the house
  o.push(`<g filter="url(#firca)">${[servi(1290, 780, 210, 2.8), servi(1336, 786, 165, 2.2), servi(800, 812, 150, 2.2)].join('')}</g>`);

  // stone path from the door, winding down
  const yol = [];
  const [dx0, dy0] = P(9, 0, -0.5);
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const x = dx0 - 40 * Math.sin(t * 2.6) - t * 120, y = dy0 + t * 250;
    const s = 1 + t * 1.8;
    yol.push(`<ellipse cx="${f(x + (r() - 0.5) * 14)}" cy="${f(y)}" rx="${f(13 * s)}" ry="${f(4.5 * s)}" style="${lit('#E8D9BF', 22)}"/>`);
  }
  o.push(`<g filter="url(#firca)">${yol.join('')}</g>`);

  // foreground: grass, lavender, poppies
  o.push(`<path filter="url(#firca)" style="${lit('#86AE4E', 18)}" d="M0 900 C200 860 420 880 640 905 C860 930 1100 900 1300 880 C1450 866 1540 870 1600 875 L1600 1000 L0 1000Z"/>`);
  const ot = [];
  for (let i = 0; i < 260; i++) {
    const x = r() * 1600, y = 880 + r() * 120, h = 14 + r() * 26, egim = 6 + r() * 10;
    ot.push(`<path d="M${f(x)} ${f(y)} q${f(egim * 0.4)} ${f(-h * 0.6)} ${f(egim)} ${f(-h)}" style="stroke:color-mix(in oklab,${r() > 0.5 ? '#6E9448' : '#A9C277'},var(--gunes) 18%)"/>`);
  }
  o.push(`<g stroke-width="2.4" stroke-linecap="round" fill="none" filter="url(#firca)">${ot.join('')}</g>`);
  const lav = [];
  for (let k = 0; k < 11; k++) {
    const bx = 520 + k * 98 + r() * 40, by = 915 + r() * 45;
    lav.push(`<ellipse cx="${f(bx)}" cy="${f(by - 6)}" rx="34" ry="16" style="${shade('#7A9166', 16)}"/>`);
    for (let i = 0; i < 34; i++) {
      const a = -2.35 + r() * 1.7, L = 22 + r() * 26;
      const ex = bx + Math.cos(a) * L, ey = by + Math.sin(a) * L;
      lav.push(`<path d="M${f(bx)} ${f(by - 8)} L${f(ex)} ${f(ey)}" stroke="#6F8A55" stroke-width="1.4"/><ellipse cx="${f(ex)}" cy="${f(ey)}" rx="2.4" ry="7" transform="rotate(${f(a * 57 + 90)} ${f(ex)} ${f(ey)})" style="fill:color-mix(in oklab,#8E7BC8,var(--gunes) 15%)"/>`);
    }
  }
  o.push(`<g filter="url(#firca)">${lav.join('')}</g>`);
  const gelincik = [];
  for (let i = 0; i < 30; i++) gelincik.push(`<circle cx="${f(r() * 1600)}" cy="${f(905 + r() * 90)}" r="${f(3 + r() * 3)}" fill="#D9452F"/>`);
  o.push(`<g filter="url(#firca)">${gelincik.join('')}</g>`);

  // olive tree framing the left edge
  const agac = [];
  agac.push(`<path d="M150 1000 C165 930 115 870 165 800 C195 760 200 720 240 670 M165 800 C125 760 95 740 70 680 M190 740 C160 690 150 640 145 600" style="stroke:color-mix(in oklab,#5E4A3C,var(--golge) 25%)" stroke-width="20" stroke-linecap="round" fill="none"/>`);
  const merkez = [[60, 640, 120], [230, 650, 95], [140, 560, 90], [330, 600, 70]];
  for (const [mx, my, mr] of merkez) agac.push(`<ellipse cx="${mx}" cy="${my}" rx="${mr}" ry="${f(mr * 0.62)}" style="${shade('#5E7652', 20)}"/>`);
  for (let i = 0; i < 520; i++) {
    const [mx, my, mr] = merkez[i % 4];
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * mr;
    const x = mx + Math.cos(a) * d, y = my + Math.sin(a) * d * 0.62;
    const ust = y < my - mr * 0.1;
    agac.push(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(7 + r() * 5)}" ry="${f(3 + r() * 2)}" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" style="${ust || r() > 0.6 ? lit('#A9BC92', 34) : shade('#6E8762', 20)}"/>`);
  }
  o.push(`<g filter="url(#firca)">${agac.join('')}</g>`);

  // night falls as a painted multiply, then lamps carry the rooms
  o.push(`<rect width="1600" height="1000" style="fill:var(--karanlik);mix-blend-mode:multiply"/>`);
  o.push(`<g style="opacity:var(--lamba)">
    <g fill="#FFC98A">${pencere.join('')}</g>
    <circle cx="${f(P(2.25, 3.2, 0)[0])}" cy="${f(P(2.25, 3.2, 0)[1])}" r="60" fill="url(#isik-havuz)"/>
    <circle cx="${f(P(5.35, 3.2, 0)[0])}" cy="${f(P(5.35, 3.2, 0)[1])}" r="60" fill="url(#isik-havuz)"/>
    <circle cx="${f(P(9, 3.3, 0)[0])}" cy="${f(P(9, 3.3, 0)[1])}" r="44" fill="url(#isik-havuz)"/>
    <ellipse cx="${f(P(8, 0, -2)[0])}" cy="${f(P(8, 0, -2)[1])}" rx="110" ry="34" fill="url(#isik-havuz)" opacity=".7"/>
  </g>`);
  o.push(`<rect width="1600" height="1000" filter="url(#kagit)" style="mix-blend-mode:multiply" opacity=".22"/>`);

  return `<svg class="sahne" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${etiket}">${DEFS}${o.join('')}</svg>`;
}

// ---------- the paintable room: every channel is a CSS variable ----------
export function odaSvg(etiket) {
  const r = rng(9);
  const o = [];
  o.push(`<defs>
    <pattern id="desen-cizgi" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" style="fill:var(--c-duvar)"/><rect width="12" height="34" style="fill:color-mix(in oklab,var(--c-duvar),#ffffff 28%)"/></pattern>
    <pattern id="desen-cicek" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" style="fill:var(--c-duvar)"/><g style="fill:color-mix(in oklab,var(--c-duvar),#ffffff 38%)"><circle cx="15" cy="15" r="5"/><circle cx="9" cy="15" r="3.5"/><circle cx="21" cy="15" r="3.5"/><circle cx="15" cy="9" r="3.5"/><circle cx="15" cy="21" r="3.5"/><circle cx="45" cy="45" r="5"/><circle cx="39" cy="45" r="3.5"/><circle cx="51" cy="45" r="3.5"/><circle cx="45" cy="39" r="3.5"/><circle cx="45" cy="51" r="3.5"/></g><circle cx="15" cy="15" r="2" style="fill:color-mix(in oklab,var(--c-duvar),#7a4a3a 45%)"/><circle cx="45" cy="45" r="2" style="fill:color-mix(in oklab,var(--c-duvar),#7a4a3a 45%)"/></pattern>
    <pattern id="desen-tahta" width="200" height="40" patternUnits="userSpaceOnUse"><rect width="200" height="40" style="fill:var(--c-zemin)"/><path d="M0 0 H200 M0 20 H200 M70 0 V20 M150 20 V40" stroke="rgba(60,35,25,.28)" stroke-width="2"/><path d="M10 10 H60 M90 30 H140" stroke="rgba(255,255,255,.12)" stroke-width="3"/></pattern>
    <pattern id="desen-karo" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" style="fill:var(--c-zemin)"/><rect width="28" height="28" style="fill:color-mix(in oklab,var(--c-zemin),#ffffff 22%)"/><rect x="28" y="28" width="28" height="28" style="fill:color-mix(in oklab,var(--c-zemin),#ffffff 22%)"/></pattern>
    <filter id="oda-firca"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
    <linearGradient id="oda-pencere" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DB6E0"/><stop offset="1" stop-color="#F6D9B8"/></linearGradient>
    <radialGradient id="oda-lamba"><stop offset="0" stop-color="#FFE3B0" stop-opacity=".75"/><stop offset="1" stop-color="#FFE3B0" stop-opacity="0"/></radialGradient>
  </defs>`);
  o.push(`<g filter="url(#oda-firca)">`);
  // back wall and left wall (cutaway), floor
  o.push(`<polygon class="duvar" points="160,80 1040,80 1040,560 160,560" style="fill:var(--duvar-dolgu)"/>`);
  o.push(`<polygon class="duvar" points="40,20 160,80 160,560 40,650" style="fill:var(--duvar-dolgu)"/><polygon points="40,20 160,80 160,560 40,650" fill="#5b4a6e" opacity=".16"/>`);
  o.push(`<polygon points="40,650 160,560 1040,560 1160,650" style="fill:var(--zemin-dolgu)"/>`);
  o.push(`<polygon points="160,560 1040,560 1040,548 160,548" fill="#f3ebdf"/>`);
  // window with view and curtains
  o.push(`<rect x="610" y="150" width="270" height="250" rx="6" fill="url(#oda-pencere)"/><path d="M610 330 C680 300 760 318 880 300 V400 H610Z" fill="#9DB57A"/><path d="M745 150 V400 M610 275 H880" stroke="#F4ECDD" stroke-width="8"/><rect x="600" y="140" width="290" height="270" rx="8" fill="none" style="stroke:var(--c-ahsap)" stroke-width="12"/>`);
  o.push(`<path d="M575 120 C600 230 590 330 612 440 L560 440 C548 330 560 230 545 120Z" style="fill:var(--c-perde)"/><path d="M915 120 C890 230 900 330 878 440 L930 440 C942 330 930 230 945 120Z" style="fill:var(--c-perde)"/><path d="M530 112 H960" style="stroke:var(--c-ahsap)" stroke-width="8" stroke-linecap="round"/>`);
  o.push(`<path d="M560 150 C570 260 566 350 578 430 M920 150 C912 260 916 350 904 430" stroke="rgba(0,0,0,.12)" stroke-width="5" fill="none"/>`);
  // framed paintings
  o.push(`<rect x="250" y="170" width="170" height="125" style="fill:var(--c-ahsap)"/><rect x="262" y="182" width="146" height="101" fill="#F3E2C6"/><circle cx="360" cy="215" r="17" fill="#E9A25C"/><path d="M262 283 C300 240 340 262 408 236 V283Z" fill="#7C9C9C"/><path d="M262 283 C320 258 360 276 408 262 V283Z" fill="#4F7477"/>`);
  o.push(`<rect x="440" y="200" width="90" height="120" style="fill:var(--c-ahsap)"/><rect x="450" y="210" width="70" height="100" fill="#F0E4D2"/><path d="M485 300 C470 260 492 240 485 220 M485 260 C500 250 505 240 512 236 M485 278 C470 268 462 262 458 250" stroke="#6E8F5A" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  // rug
  o.push(`<ellipse cx="560" cy="610" rx="330" ry="38" style="fill:color-mix(in oklab,var(--c-kanepe),#f6efe2 62%)"/><ellipse cx="560" cy="610" rx="290" ry="28" fill="none" style="stroke:color-mix(in oklab,var(--c-kanepe),#ffffff 30%)" stroke-width="4" stroke-dasharray="14 10"/>`);
  // sofa
  o.push(`<g class="kanepe">
    <rect x="220" y="400" width="440" height="110" rx="30" style="fill:color-mix(in oklab,var(--c-kanepe),#000 10%)"/>
    <rect x="200" y="470" width="480" height="90" rx="26" style="fill:var(--c-kanepe)"/>
    <rect x="180" y="440" width="70" height="130" rx="30" style="fill:color-mix(in oklab,var(--c-kanepe),#000 6%)"/>
    <rect x="630" y="440" width="70" height="130" rx="30" style="fill:color-mix(in oklab,var(--c-kanepe),#000 6%)"/>
    <path d="M250 495 C320 485 400 485 440 495 M450 495 C520 485 600 485 640 495" stroke="rgba(255,255,255,.22)" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="270" y="420" width="96" height="74" rx="18" transform="rotate(-8 318 457)" style="fill:var(--c-yastik)"/>
    <rect x="520" y="420" width="96" height="74" rx="18" transform="rotate(7 568 457)" style="fill:color-mix(in oklab,var(--c-yastik),#ffffff 30%)"/>
    <rect x="220" y="566" width="14" height="22" rx="4" style="fill:var(--c-ahsap)"/><rect x="646" y="566" width="14" height="22" rx="4" style="fill:var(--c-ahsap)"/>
  </g>`);
  // side table with lamp and a floor plant
  o.push(`<rect x="760" y="470" width="120" height="16" rx="6" style="fill:var(--c-ahsap)"/><rect x="780" y="486" width="10" height="90" style="fill:var(--c-ahsap)"/><rect x="850" y="486" width="10" height="90" style="fill:var(--c-ahsap)"/>`);
  o.push(`<circle cx="820" cy="400" r="120" fill="url(#oda-lamba)"/><path d="M790 400 H850 L838 350 H802Z" fill="#F7E6C4"/><rect x="816" y="400" width="8" height="70" fill="#B8925E"/>`);
  o.push(`<path d="M960 640 h70 l-10 -60 h-50z" fill="#C2704A"/>`);
  for (let i = 0; i < 14; i++) {
    const a = -2.6 + r() * 2.2, L = 70 + r() * 70;
    o.push(`<path d="M995 585 q${f(Math.cos(a) * L * 0.4)} ${f(Math.sin(a) * L * 0.8)} ${f(Math.cos(a) * L)} ${f(Math.sin(a) * L)}" stroke="#5F8A4C" stroke-width="${f(5 + r() * 4)}" stroke-linecap="round" fill="none"/>`);
  }
  o.push(`</g>`);
  return `<svg class="oda" viewBox="0 0 1200 680" role="img" aria-label="${etiket}">${o.join('')}</svg>`;
}

// ---------- four places, each with its own silhouette ----------
export function yerSvg(tur, etiket) {
  const r = rng(tur.length * 31 + 7);
  const o = [];
  const F = `<filter id="yf-${tur}"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  if (tur === 'metropol') {
    o.push(`<defs>${F}<linearGradient id="yg-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3A72"/><stop offset=".7" stop-color="#E59A7E"/><stop offset="1" stop-color="#F3C38E"/></linearGradient></defs><rect width="400" height="300" fill="url(#yg-m)"/>`);
    o.push(`<g filter="url(#yf-${tur})">`);
    for (let i = 0; i < 16; i++) {
      const x = i * 26 - 10, h = 70 + r() * 130, w = 22 + r() * 16;
      o.push(`<rect x="${f(x)}" y="${f(240 - h)}" width="${f(w)}" height="${f(h)}" fill="${['#4D4A78', '#5B5486', '#6A5A84'][i % 3]}"/>`);
      for (let k = 0; k < 6; k++) if (r() > 0.45) o.push(`<rect x="${f(x + 4 + r() * (w - 10))}" y="${f(240 - h + 8 + r() * (h - 20))}" width="4" height="5" fill="#FFD08A"/>`);
    }
    o.push(`<rect x="0" y="232" width="400" height="68" fill="#3C3A5E"/><rect x="40" y="196" width="230" height="40" fill="#EAD8C0"/><path d="M30 196 H290 V188 H30Z" fill="#C25E3C"/><rect x="60" y="206" width="70" height="26" fill="#FFD08A"/><rect x="150" y="206" width="70" height="26" fill="#FFD08A"/>`);
    for (let i = 0; i < 7; i++) o.push(`<circle cx="${f(30 + i * 40 + r() * 10)}" cy="${f(240 + r() * 6)}" r="${f(10 + r() * 8)}" fill="#5E8A4A"/>`);
    o.push(`<path d="M300 236 V170 M300 170 h18" stroke="#2A2A40" stroke-width="3"/><circle cx="318" cy="174" r="6" fill="#FFE0A6"/></g>`);
  } else if (tur === 'sahil') {
    o.push(`<defs>${F}<linearGradient id="yg-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FA7DA"/><stop offset="1" stop-color="#F6DCC3"/></linearGradient></defs><rect width="400" height="300" fill="url(#yg-s)"/>`);
    o.push(`<g filter="url(#yf-${tur})"><path d="M0 150 C80 140 140 150 220 146 C300 142 360 150 400 148 V300 H0Z" fill="#4E92A8"/><path d="M0 210 H400 V300 H0Z" fill="#3F7F94"/>`);
    for (let i = 0; i < 4; i++) {
      const x = 50 + i * 85, y = 190 + (i % 2) * 14;
      o.push(`<path d="M${x - 22} ${y} h44 l-8 9 h-28z" fill="#F2E8D8"/><path d="M${x} ${y} V${y - 62} L${x + 26} ${y - 4}z" fill="#FBF6EE"/><path d="M${x - 3} ${y} V${y - 50} L${x - 20} ${y - 4}z" fill="#E8D6C2"/>`);
    }
    o.push(`<rect x="0" y="244" width="400" height="14" fill="#B58D66"/>`);
    for (let i = 0; i < 10; i++) o.push(`<rect x="${i * 42}" y="244" width="6" height="40" fill="#8C6A4E"/>`);
    o.push(`<path d="M260 150 L262 120 L300 112 L340 122 L340 150Z" fill="#F2E8D6"/><path d="M258 120 L300 104 L344 121Z" fill="#C25E3C"/></g>`);
  } else if (tur === 'dag') {
    o.push(`<defs>${F}<linearGradient id="yg-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB2DC"/><stop offset="1" stop-color="#EDE2EE"/></linearGradient></defs><rect width="400" height="300" fill="url(#yg-d)"/>`);
    o.push(`<g filter="url(#yf-${tur})"><path d="M-10 230 L90 80 L150 150 L230 40 L330 170 L410 110 V300 H-10Z" fill="#8E8DB8"/><path d="M90 80 L72 107 L98 102 L112 118 Z M230 40 L208 74 L236 66 L254 84Z" fill="#FBF7F2"/>`);
    o.push(`<path d="M-10 260 C80 230 160 250 240 220 C300 198 360 210 410 200 V300 H-10Z" fill="#7E9A6A"/><path d="M40 300 C90 270 130 262 170 246 C210 230 240 214 280 205" stroke="#EAD9BC" stroke-width="5" fill="none" stroke-dasharray="10 8" stroke-linecap="round"/>`);
    o.push(`<path d="M276 205 h40 v-24 l-20 -14 l-20 14z" fill="#A99785"/><path d="M272 181 l24 -17 l24 17z" fill="#6E5A4C"/><rect x="290" y="190" width="9" height="15" fill="#FFD08A"/>`);
    for (let i = 0; i < 6; i++) o.push(`<path d="M${30 + i * 60} ${250 - i * 4} l10 -34 l10 34z" fill="#4F6E4A"/>`);
    o.push(`</g>`);
  } else {
    o.push(`<defs>${F}<linearGradient id="yg-k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FC5E6"/><stop offset="1" stop-color="#F8E6C8"/></linearGradient></defs><rect width="400" height="300" fill="url(#yg-k)"/>`);
    o.push(`<g filter="url(#yf-${tur})"><path d="M-10 170 C80 150 170 165 260 150 C330 140 380 148 410 146 V300 H-10Z" fill="#A9C27A"/><ellipse cx="290" cy="236" rx="110" ry="26" fill="#6FA1B4"/><path d="M200 232 C240 226 300 224 360 230" stroke="#CFE4EA" stroke-width="3" fill="none"/>`);
    for (const [x, y, s] of [[40, 172, 1], [110, 166, 0.9], [170, 176, 1.1]]) {
      o.push(`<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="-22" width="40" height="24" fill="#F4ECDD"/><rect x="40" y="-20" width="14" height="22" fill="#DCCDB8"/><path d="M-3 -22 L22 -36 L57 -34 L57 -20Z" fill="#C25E3C"/><rect x="8" y="-15" width="8" height="9" fill="#2F6F6B"/></g>`);
    }
    for (let i = 0; i < 5; i++) {
      const x = 60 + i * 34 + r() * 10, y = 215 + r() * 26;
      o.push(`<g transform="translate(${f(x)} ${f(y)})"><ellipse rx="14" ry="8" fill="#F7F2EA"/><circle cx="-4" cy="-1" r="3.6" fill="#4A3A34"/><circle cx="14" cy="-3" r="5" fill="#F7F2EA"/><rect x="-10" y="6" width="3" height="8" fill="#4A3A34"/><rect x="7" y="6" width="3" height="8" fill="#4A3A34"/></g>`);
    }
    o.push(`<path d="M0 205 H200" stroke="#9C7C5C" stroke-width="3"/>`);
    for (let i = 0; i < 9; i++) o.push(`<rect x="${i * 24}" y="196" width="4" height="18" fill="#9C7C5C"/>`);
    o.push(`</g>`);
  }
  return `<svg class="yer-sahne" viewBox="0 0 400 300" role="img" aria-label="${etiket}">${o.join('')}</svg>`;
}
