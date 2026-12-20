// ==========================================================
// REBEL CLOTHING – "fly-through" scroll section
// Photos float in 3D space. Scrolling moves the camera forward
// so they rush past you, while the centre text changes.
// ==========================================================
(() => {
  const sec = document.querySelector('.fly');
  if (!sec) return;
  const space = sec.querySelector('.fly-space');
  const lines = [...sec.querySelectorAll('.fly-line')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  const IMGS = ['hero.jpg', 'stool.jpg', 'street.jpg', 'model-hoodie.jpg', 'crowd.jpg', 'tee-washed.jpg',
                'escalator.jpg', 'manifesto.jpg', 'train.jpg', 'tee-floor.jpg', 'hoodie-blue.jpg', 'tee-chair.jpg'];
  const COUNT = 30, DEPTH = 7000;

  // seeded random so the layout is the same on every visit
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const items = [];
  for (let i = 0; i < COUNT; i++) {
    // keep a clear band in the middle for the text
    const side = i % 2 ? 1 : -1;
    const x = side * (0.24 + rnd() * 0.3);          // fraction of viewport width
    const y = (rnd() - 0.5) * 0.8;                    // fraction of viewport height
    const z = -(i / COUNT) * DEPTH - rnd() * 200;
    const w = (150 + rnd() * 130) * (innerWidth < 700 ? 0.6 : 1);
    const el = document.createElement('img');
    el.src = 'images/' + IMGS[i % IMGS.length];
    el.alt = ''; el.loading = 'lazy'; el.className = 'fly-img';
    el.style.width = w + 'px'; el.style.height = (w * (1.2 + rnd() * 0.25)) + 'px';
    el.style.rotate = ((rnd() - 0.5) * 8).toFixed(1) + 'deg';
    space.appendChild(el);
    items.push({ el, x, y, z });
  }

  let target = 0, cam = 0;
  const measure = () => {
    const r = sec.getBoundingClientRect();
    target = clamp(-r.top / (r.height - innerHeight));
  };

  function render(p) {
    const W = innerWidth, H = innerHeight;
    const camZ = p * (DEPTH + 600);
    const spread = W < 700 ? 0.85 : 1;
    for (const it of items) {
      const z = it.z + camZ;
      const op = z < -DEPTH * 0.75 ? 0 : z < -DEPTH * 0.55 ? (z + DEPTH * 0.75) / (DEPTH * 0.2) : z > 500 ? Math.max(0, 1 - (z - 500) / 300) : 1;
      it.el.style.transform = `translate(-50%,-50%) translate3d(${it.x * W * spread}px, ${it.y * H}px, ${z}px)`;
      it.el.style.opacity = op.toFixed(3);
      it.el.style.visibility = op <= 0 ? 'hidden' : 'visible';
    }
    // centre lines: each owns a slice of the scroll
    const n = lines.length;
    lines.forEach((l, i) => {
      const a = i / n, b = (i + 1) / n, mid = (a + b) / 2, half = (b - a) / 2;
      let v = 1 - Math.abs(p - mid) / half;            // 1 at the middle of its slice
      if (i === 0 && p < mid) v = 1;                   // first line visible at the start
      if (i === n - 1 && p > mid) v = 1;               // last line stays at the end
      v = clamp(v * 1.6);
      l.style.opacity = v.toFixed(3);
      l.style.transform = `translate(-50%,-50%) scale(${0.9 + v * 0.1}) translateY(${(1 - v) * (p < mid ? 30 : -30)}px)`;
      l.style.filter = `blur(${(1 - v) * 8}px)`;
      l.style.pointerEvents = v > 0.6 ? 'auto' : 'none';
    });
  }

  (function loop() {
    measure();
    cam = reduce ? target : cam + (target - cam) * 0.1;
    render(cam);
    requestAnimationFrame(loop);
  })();
})();
