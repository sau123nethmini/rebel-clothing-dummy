// ==========================================================
// REBEL CLOTHING – hero: orbiting 3D words, spinning chrome
// rings, mouse tilt and floating dust. No libraries.
// ==========================================================
(() => {
  const hero = document.querySelector('.hx');
  if (!hero) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const world = hero.querySelector('.hx-world');
  const orbit = hero.querySelector('.hx-orbit');
  const rings = [...hero.querySelectorAll('.hx-ring')];
  const word = hero.querySelector('.hx-word');

  // words on the ring: text + style
  const WORDS = [
    ['CULTURE', 'f-greek'], ['FEARLESS', 'f-hip'], ['DROP 01', 'f-small'], ['MMXXVII', 'f-greek'],
    ['NO RULES', 'f-hip f-red'], ['ΡΕΒΕΛ', 'f-greek'], ['COLOMBO', 'f-small'], ['STREET', 'f-hip']
  ];
  orbit.innerHTML = WORDS.map(([t, c]) => `<span class="${c}">${t}</span>`).join('');
  const spans = [...orbit.querySelectorAll('span')];
  const N = spans.length;

  const ringBase = ['rotateX(78deg)', 'rotateX(72deg) rotateY(8deg)', 'rotateX(84deg)'];
  const ringSpeed = [0.12, -0.07, 0.2];

  let R = 0, t = 0, mx = 0, my = 0, sx = 0, sy = 0;
  const size = () => { R = Math.min(innerWidth * 0.36, 430); };
  size(); addEventListener('resize', size);

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
  });
  hero.addEventListener('pointerleave', () => { mx = 0; my = 0; });

  function frame() {
    t += reduce ? 0 : 1;
    sx += (mx - sx) * .05; sy += (my - sy) * .05;
    world.style.transform = `rotateX(${-10 + sy * -8}deg) rotateY(${sx * 14}deg) rotateZ(-6deg)`;
    if (word) word.style.translate = `${sx * -30}px calc(-62% + ${sy * -16}px)`;

    const base = t * 0.0045;
    spans.forEach((s, i) => {
      const a = base + i * (Math.PI * 2 / N);
      const y = Math.sin(a * 2 + i) * 34 - 40;
      s.style.transform = `rotateY(${a * 180 / Math.PI}deg) translateZ(${R}px) translateY(${y}px)`;
      const front = Math.cos(a);                // 1 = facing us, -1 = behind
      s.style.opacity = (0.35 + 0.65 * Math.max(0, front)).toFixed(3);
    });
    rings.forEach((rg, i) => { rg.style.transform = `${ringBase[i]} rotateZ(${t * ringSpeed[i]}deg)`; });
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();

  // floating dust / ash
  const cv = hero.querySelector('.hx-dust');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    let W, H, parts = [];
    const dpr = Math.min(2, devicePixelRatio || 1);
    const fit = () => {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round(W * H / 14000) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .3,
        vy: -(Math.random() * .35 + .08), vx: (Math.random() - .5) * .15, a: Math.random() * .5 + .15, p: Math.random() * 6.28
      }));
    };
    fit(); addEventListener('resize', fit);
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      for (const d of parts) {
        d.y += d.vy; d.x += d.vx + Math.sin((d.y + d.p * 50) / 60) * .12;
        if (d.y < -5) { d.y = H + 5; d.x = Math.random() * W; }
        ctx.globalAlpha = d.a; ctx.fillStyle = '#e8e8e8';
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
})();
