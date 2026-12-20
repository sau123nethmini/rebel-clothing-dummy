// ==========================================================
// REBEL CLOTHING – scroll effects for everything after the hero
// - red scroll progress bar
// - headings rise in word by word
// - images open with a curtain reveal
// - parallax on the drop banner, manifesto and footer word
// - marquee speeds up and changes direction with your scroll
// - CTA lines slide sideways as you scroll
// - cards and small text fade up in a stagger
// ==========================================================
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main');
  if (!main) return;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* ---------- progress bar ---------- */
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  if (reduce) {
    addEventListener('scroll', () => { bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`; }, { passive: true });
    return;
  }

  /* ---------- split headings into words ---------- */
  const skip = (h) => h.closest('#made, .lk, .cta, .hx, .fly');
  function splitWords(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return; // spacing comes from CSS margin
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.style.setProperty('--i', i++);
          n.replaceWith(w); s.appendChild(n); w.appendChild(s);
        }
      });
    };
    walk(el);
    el.classList.add('wsplit');
  }
  main.querySelectorAll('h2').forEach((h) => { if (!skip(h)) splitWords(h); });

  /* ---------- reveal targets ---------- */
  const fade = [
    '.section-head p', '.section-head .link-line', '.label', '.body-text', '.drop .countdown',
    '.box p', '.box .btn', '.cta .btn', '.hx-cta', '.spot-txt', '.tabs', '.ring-controls', '.cw-price', '.sw-row', '.cname'
  ];
  main.querySelectorAll(fade.join(',')).forEach((el) => { if (!el.closest('.hx, .fly')) el.classList.add('fx-up'); });
  main.querySelectorAll('.grid').forEach((g) => [...g.children].forEach((c, i) => { c.classList.add('fx-up'); c.style.transitionDelay = (i % 4) * 110 + 'ms'; }));
  main.querySelectorAll('.card__img, .spot-stage, .lk, .ring-scene').forEach((el) => el.classList.add('fx-curtain'));
  main.querySelectorAll('.split__img').forEach((el) => el.classList.add('fx-curtain'));

  // clip-path hides an element from IntersectionObserver, so curtains are watched through their parent
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { (e.target._fx || e.target).classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  main.querySelectorAll('.wsplit, .fx-up').forEach((el) => io.observe(el));
  main.querySelectorAll('.fx-curtain').forEach((el) => {
    const watch = document.createElement('span');
    watch.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
    const host = el.parentElement;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.appendChild(watch); watch._fx = el; io.observe(watch);
  });

  /* ---------- CTA lines slide sideways ---------- */
  const ctaH = document.querySelector('.cta h2');
  let ctaLines = [];
  if (ctaH) {
    const parts = ctaH.innerHTML.split(/<br\s*\/?>/i);
    ctaH.innerHTML = parts.map((p) => `<span class="cta-line">${p.trim()}</span>`).join('');
    ctaLines = [...ctaH.querySelectorAll('.cta-line')];
  }

  /* ---------- marquee driven by scroll velocity ---------- */
  const track = document.querySelector('.marquee__track');
  let mx = 0, dir = 1;
  if (track) track.style.animation = 'none';

  const drop = document.querySelector('.drop'), dropBg = document.querySelector('.drop__bg'), dropTitle = document.querySelector('.drop__title');
  const manImg = document.querySelector('.split__img');
  const footWord = document.querySelector('.footer__word');
  const progressOf = (el) => { const r = el.getBoundingClientRect(); return clamp((innerHeight - r.top) / (innerHeight + r.height)); };

  let lastY = scrollY, vel = 0;
  function frame() {
    const y = scrollY, dy = y - lastY; lastY = y;
    vel += (dy - vel) * 0.15;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    if (track) {
      if (Math.abs(dy) > 0.5) dir = dy > 0 ? 1 : -1;
      mx -= (0.6 + Math.min(Math.abs(vel) * 0.35, 14)) * dir;
      const half = track.scrollWidth / 2;
      if (mx <= -half) mx += half; if (mx > 0) mx -= half;
      track.style.transform = `translate3d(${mx}px,0,0) skewX(${clamp(-vel * 0.25, -12, 12)}deg)`;
    }
    if (drop && dropBg) {
      const p = progressOf(drop);
      dropBg.style.transform = `translateY(${(p - .5) * 120}px) scale(${1.18 - p * .12})`;
      if (dropTitle) dropTitle.style.transform = `translateX(${(1 - clamp(p * 1.6)) * -80}px)`;
    }
    if (manImg) manImg.style.objectPosition = `center ${20 + progressOf(manImg) * 30}%`;
    if (ctaLines.length) {
      const p = progressOf(ctaLines[0].closest('.cta'));
      ctaLines.forEach((l, i) => { l.style.transform = `translateX(${(p - .5) * (i % 2 ? -260 : 260)}px)`; });
    }
    if (footWord) { const p = progressOf(footWord); footWord.style.transform = `translateY(${(1 - p) * 120}px)`; footWord.style.letterSpacing = `${4 + (1 - p) * 40}px`; }
    requestAnimationFrame(frame);
  }
  frame();
})();
