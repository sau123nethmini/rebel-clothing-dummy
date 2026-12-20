// ==========================================================
// REBEL CLOTHING – opening loader
// Two hands reach for each other, the logo lights up between
// them, then the page opens. Shown once per visit.
// ==========================================================
(() => {
  const el = document.getElementById('loader');
  const body = document.body;
  const finish = () => { body.classList.remove('loading', 'locked'); };
  if (!el) { finish(); return; }

  let seen = false;
  try { seen = sessionStorage.getItem('rebel-loader') === '1'; } catch (_) {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (seen) { el.remove(); finish(); return; }

  const MIN = reduce ? 600 : 4200;          // let the hands meet and the logo land
  const start = performance.now();
  const line = el.querySelector('.ld-line i'), pct = el.querySelector('.ld-pct');
  let loaded = document.readyState === 'complete', closing = false;
  addEventListener('load', () => { loaded = true; });

  (function tick() {
    if (closing) return;
    const t = Math.min(1, (performance.now() - start) / MIN);
    const p = Math.round((loaded ? t : Math.min(t, .9)) * 100);
    line.style.width = p + '%'; pct.textContent = String(p).padStart(3, '0');
    if (t >= 1 && loaded) close(); else requestAnimationFrame(tick);
  })();

  function close() {
    if (closing) return; closing = true;
    try { sessionStorage.setItem('rebel-loader', '1'); } catch (_) {}
    scrollTo(0, 0);
    const logo = el.querySelector('.ld-logo');
    const target = document.querySelector('.header .logo img');
    const a = logo.getBoundingClientRect(), b = target ? target.getBoundingClientRect() : null;   // measure before the header starts moving
    body.classList.add('logo-wait', 'diving');
    finish();
    el.classList.add('out');
    const end = () => {
      body.classList.remove('logo-wait');
      if (target) { target.classList.add('docked'); setTimeout(() => target.classList.remove('docked'), 1000); }
      el.remove();
      setTimeout(() => body.classList.remove('diving'), 1200);
    };
    if (reduce || !target || !logo.animate) { setTimeout(end, 500); return; }

    // fly the loader logo onto the header logo (centre to centre, size to size)
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    const k = b.width / a.width;
    const mid = `translate(${dx * 0.35}px, ${dy * 0.55 - 40}px) scale(${1 + (k - 1) * 0.35}) rotate(-6deg)`;
    logo.animate([
      { transform: 'none', offset: 0 },
      { transform: 'translateY(12px) scale(1.06)', offset: 0.14 },          // small wind-up
      { transform: mid, offset: 0.55 },                                      // arcs up and to the left
      { transform: `translate(${dx}px, ${dy}px) scale(${k}) rotate(0deg)`, offset: 1 }
    ], { duration: 1500, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' }).finished.then(end);
  }
  el.querySelector('.ld-skip').addEventListener('click', close);
  setTimeout(() => { loaded = true; }, 8000);   // never wait forever on a slow connection
})();
