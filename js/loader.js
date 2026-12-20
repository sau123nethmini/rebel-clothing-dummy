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
    // line the logo-shaped hole up with the logo, and dive in through the R
    const logo = el.querySelector('.ld-logo');
    const r = logo.getBoundingClientRect();
    const st = el.style;
    st.setProperty('--lx', r.left + 'px'); st.setProperty('--ly', r.top + 'px');
    st.setProperty('--lw', r.width + 'px'); st.setProperty('--lh', r.height + 'px');
    st.setProperty('--ox', (r.left + r.width * 0.19) + 'px'); st.setProperty('--oy', (r.top + r.height * 0.46) + 'px');
    scrollTo(0, 0);
    finish(); body.classList.add('diving');
    el.classList.add('out');
    if (reduce) { setTimeout(() => el.classList.add('done'), 500); setTimeout(() => { el.remove(); body.classList.remove('diving'); }, 1200); return; }

    // one continuous camera move: scale grows exponentially, so every frame
    // feels like the same steady push forward (no speed jumps)
    const bg = el.querySelector('.ld-bg');
    el.style.transition = 'none';
    const DUR = 2300, MAX = 90, lnMax = Math.log(MAX);
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   // easeInOutCubic
    const t0 = performance.now();
    (function dive(now) {
      const t = Math.min(1, (now - t0) / DUR);
      const k = Math.exp(lnMax * ease(t));
      bg.style.transform = `scale(${k})`;
      logo.style.transform = `scale(${k})`;
      logo.style.opacity = String(Math.max(0, 1 - Math.max(0, t - .35) / .35));
      if (t > .82) el.style.opacity = String(1 - (t - .82) / .18);
      if (t < 1) requestAnimationFrame(dive);
      else { el.remove(); body.classList.remove('diving'); }
    })(t0);
  }
  el.querySelector('.ld-skip').addEventListener('click', close);
  setTimeout(() => { loaded = true; }, 8000);   // never wait forever on a slow connection
})();
