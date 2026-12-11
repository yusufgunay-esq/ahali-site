// Ahali site: header fill, reveal on scroll, and the signature: paint the page like a wall.
(() => {
  document.documentElement.classList.remove('no-js');

  const ust = document.querySelector('.ust');
  const dolu = () => ust.classList.toggle('dolu', window.scrollY > 40);
  dolu();
  window.addEventListener('scroll', dolu, { passive: true });

  const belir = document.querySelectorAll('.belir');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('gorundu'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    belir.forEach((b) => io.observe(b));
  } else belir.forEach((b) => b.classList.add('gorundu'));

  // Paint: one channel, five house colours. The choice is kept like a saved Stil.
  const renkler = [...document.querySelectorAll('.renk')];
  const ad = document.querySelector('.renk-ad');
  const uygula = (btn, kaydet) => {
    document.documentElement.style.setProperty('--duvar', btn.dataset.renk);
    renkler.forEach((r) => r.setAttribute('aria-pressed', String(r === btn)));
    if (ad) ad.textContent = btn.getAttribute('aria-label');
    if (kaydet) try { localStorage.setItem('ahali-duvar', btn.dataset.renk); } catch (_) {}
  };
  let kayitli = null;
  try { kayitli = localStorage.getItem('ahali-duvar'); } catch (_) {}
  const ilk = renkler.find((r) => r.dataset.renk === kayitli) || renkler[0];
  if (ilk) uygula(ilk, false);
  renkler.forEach((r) => r.addEventListener('click', () => uygula(r, true)));
})();
