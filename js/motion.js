// ==========================================================
// REBEL CLOTHING – homepage motion
// Smooth scroll (Lenis), intro torch reveal, hero parallax,
// scroll-built tee, colourway switcher, spotlight lookbook,
// 3D tilt cards, reveal on scroll.
// ==========================================================
(() => {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    // smooth jump for in-page links
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -70 }); }
      });
    });
  }

  /* ==========================================================
     GARMENT DRAWINGS  (viewBox 300 x 300)
     ========================================================== */
  const TEE = {
    pieces: [
      ['ls', 'M64 60 L22 128 Q20 134 26 137 L58 152 Q63 154 65 149 L80 114 Z'],
      ['rs', 'M236 60 L278 128 Q280 134 274 137 L242 152 Q237 154 235 149 L220 114 Z'],
      ['bd', 'M120 40 Q150 62 180 40 L236 60 L222 114 L224 266 Q224 273 216 273 L84 273 Q76 273 76 266 L78 114 L64 60 Z'],
      ['cl', 'M118 38 Q150 62 182 38 L190 43 Q150 74 110 43 Z']
    ],
    seams: 'M64 60 L80 114 M236 60 L220 114 M27 126 L60 142 M273 126 L240 142 M80 262 Q150 266 220 262 M116 45 Q150 70 184 45',
    folds: 'M104 150 Q114 200 102 252 M198 144 Q186 196 196 250 M150 96 Q146 120 152 140 M84 124 Q92 132 88 146 M216 124 Q208 132 212 146',
    print: (ink) => `
      <text x="150" y="150" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="46" letter-spacing="3" fill="${ink}">REBEL</text>
      <text x="150" y="172" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="8.5" font-weight="700" letter-spacing="3.2" fill="${ink}" opacity=".8">CLOTHING FOR THE REBELS</text>
      <rect x="116" y="180" width="68" height="2.2" fill="#C8201A"/>`
  };

  const HOODIE = {
    pieces: [
      ['ls', 'M62 82 L30 196 L28 246 Q28 252 34 252 L58 254 Q64 254 64 248 L66 208 L76 134 Z'],
      ['rs', 'M238 82 L270 196 L272 246 Q272 252 266 252 L242 254 Q236 254 236 248 L234 208 L224 134 Z'],
      ['bd', 'M104 60 L196 60 L238 82 L224 134 L224 262 L76 262 L76 134 L62 82 Z'],
      ['wb', 'M76 252 Q150 258 224 252 L224 272 Q224 278 218 278 L82 278 Q76 278 76 272 Z'],
      ['hd', 'M104 66 Q98 18 150 14 Q202 18 196 66 Q150 86 104 66 Z']
    ],
    extra: (c) => `
      <path d="M120 62 Q118 34 150 30 Q182 34 180 62 Q150 76 120 62 Z" fill="#000" opacity=".5"/>
      <path d="M96 196 L204 196 L214 240 L86 240 Z" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.6"/>
      <path d="M138 74 L135 118 M162 74 L165 118" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="135" cy="121" r="2.6" fill="rgba(255,255,255,.6)"/><circle cx="165" cy="121" r="2.6" fill="rgba(255,255,255,.6)"/>
      <path d="M30 240 L62 242 M238 242 L270 240" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>`,
    seams: 'M62 82 L76 134 M238 82 L224 134 M80 256 Q150 262 220 256',
    folds: 'M96 150 Q104 180 96 214 M206 146 Q198 180 206 212 M44 150 Q48 180 44 220 M256 150 Q252 180 256 220',
    print: (ink) => `<text x="150" y="168" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="36" letter-spacing="3" fill="${ink}">REBEL</text>`
  };

  let gid = 0;
  function garment(def, colour, ink, opts = {}) {
    const id = 'g' + (gid++);
    const light = `<linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
      <radialGradient id="${id}r" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
      <filter id="${id}t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4"/>
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .05 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      <clipPath id="${id}p"><rect class="print-wipe" x="0" y="0" width="${opts.printHidden ? 0 : 300}" height="300"/></clipPath>`;
    const pieces = def.pieces.map(([k, d]) => `<g data-k="${k}">
        <path d="${d}" fill="${colour}"/><path d="${d}" fill="url(#${id}r)"/><path d="${d}" fill="url(#${id}l)"/>
        <path d="${d}" fill="#fff" filter="url(#${id}t)"/>
        <path d="${d}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/></g>`).join('');
    return `<svg class="gm" viewBox="0 0 300 300" aria-hidden="true"><defs>${light}</defs>
      <ellipse class="ground" cx="150" cy="292" rx="96" ry="8" fill="#000" opacity=".45"/>
      ${opts.before || ''}${pieces}${def.extra ? def.extra(colour) : ''}
      <path class="folds" d="${def.folds}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2.4" stroke-linecap="round"/>
      <path class="seams" pathLength="1" d="${def.seams}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1" stroke-dasharray="${opts.seamHidden ? '1 1' : 'none'}" stroke-dashoffset="${opts.seamHidden ? 1 : 0}"/>
      <g class="print" clip-path="url(#${id}p)">${def.print(ink)}</g></svg>`;
  }

  /* ---------- intro: torch + hold to enter ---------- */
  const intro = $('intro'), hero = document.querySelector('.hero');
  const startHero = () => hero && hero.classList.remove('wait');
  if (intro) {
    if (lenis) lenis.stop();
    const dark = $('dark'), ring = $('ring'), hold = $('hold');
    let W = innerWidth, H = innerHeight, tx = W / 2, ty = H * .35, cx = tx, cy = ty, r = 0, rT = Math.min(W, H) * .22;
    let last = performance.now(), idle = 0, hp = 0, holding = false, state = 'dark';
    const setMask = () => {
      const g = `radial-gradient(circle ${r}px at ${cx}px ${cy}px, transparent 0, transparent 35%, #000 100%)`;
      dark.style.webkitMaskImage = g; dark.style.maskImage = g;
    };
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now; idle += dt;
      if (state === 'dark' && idle > 2.2) { const k = now / 1000; tx = W / 2 + Math.sin(k * .7) * W * .22; ty = H * .4 + Math.sin(k * 1.1) * H * .16; }
      cx += (tx - cx) * Math.min(1, dt * 6); cy += (ty - cy) * Math.min(1, dt * 6);
      r += (rT - r) * Math.min(1, dt * (state === 'dark' ? 3 : 4));
      if (state === 'dark') {
        hp = clamp(hp + (holding ? dt / 1.3 : -dt / .6));
        ring.style.strokeDashoffset = 314.2 * (1 - hp);
        rT = Math.min(W, H) * (.22 + hp * .25);
        if (hp >= 1) open();
      }
      setMask();
      if (state !== 'done') requestAnimationFrame(frame);
    }
    function open() {
      if (state !== 'dark') return;
      state = 'opening'; holding = false; intro.classList.add('opening');
      rT = Math.hypot(W, H) * 1.4; tx = W / 2; ty = H / 2;
      setTimeout(() => intro.classList.add('gone'), 650);
      setTimeout(startHero, 1000);
      setTimeout(() => {
        state = 'done'; intro.classList.add('hidden'); document.body.classList.remove('locked');
        if (lenis) lenis.start();
      }, 1750);
    }
    intro.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; idle = 0; $('ihint').style.opacity = 0; });
    hold.addEventListener('pointerdown', (e) => { e.preventDefault(); holding = true; try { hold.setPointerCapture(e.pointerId); } catch (_) {} });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => hold.addEventListener(ev, () => holding = false));
    hold.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); holding = true; } });
    hold.addEventListener('keyup', () => holding = false);
    $('skip').addEventListener('click', () => { hp = 1; open(); });
    addEventListener('resize', () => { W = innerWidth; H = innerHeight; });
    if (reduce) { state = 'done'; intro.classList.add('hidden'); document.body.classList.remove('locked'); startHero(); }
    else requestAnimationFrame(frame);
  } else startHero();

  /* ---------- hero parallax (eased) ---------- */
  const title = document.querySelector('.hero__title'), model = document.querySelector('.hero__model');
  if (hero && title && !reduce) {
    let mx = 0, my = 0, sx = 0, sy = 0;
    hero.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    hero.addEventListener('pointerleave', () => { mx = 0; my = 0; });
    (function loop() {
      sx = lerp(sx, mx, .06); sy = lerp(sy, my, .06);
      const sc = Math.min(1, scrollY / innerHeight);
      title.style.translate = `${-sx * 22}px ${-sy * 12 + sc * 120}px`;
      model.style.translate = `${sx * 34}px ${sy * 18 - sc * 40}px`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- scroll-built tee (smoothed) ---------- */
  const made = $('made');
  if (made && !made.querySelector('video')) {
    const steps = [
      ['I.', 'BLANK CANVAS', 'It starts as heavyweight cotton, cut oversized with a dropped shoulder. Every piece is checked before it is printed.'],
      ['II.', 'CUT & PUT TOGETHER', 'Four panels, matched and stitched. The fit is boxy on purpose: it hangs, it doesn\u2019t cling.'],
      ['III.', 'BRANDED. DROPPED.', 'The print goes on last. Then it is folded, bagged and dropped in small runs. When it\u2019s gone, it\u2019s gone.']
    ];
    const stage = $('stage');
    let thr = '';
    for (let i = 0; i < 18; i++) {
      const x = 60 + i * 10 + (i % 3) * 3;
      thr += `<line class="th" x1="${x}" y1="-160" x2="${150 + (x - 150) * .35}" y2="${120 + (i % 5) * 18}" stroke="#F2F2F2" stroke-width="1" stroke-opacity=".55" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
    }
    stage.innerHTML = garment(TEE, '#161616', '#EDEDED', { before: thr, printHidden: true, seamHidden: true });
    const sg = stage.querySelector('svg'), pn = {};
    sg.querySelectorAll('[data-k]').forEach((g) => pn[g.dataset.k] = g);
    const ths = [...sg.querySelectorAll('.th')], seams = sg.querySelector('.seams'), folds = sg.querySelector('.folds');
    const wipe = sg.querySelector('.print-wipe'), ground = sg.querySelector('.ground');
    seams.setAttribute('stroke-dasharray', '1');
    const from = { ls: [-120, -40, -38], rs: [125, -30, 34], bd: [0, 110, 8], cl: [0, -120, -22] };
    const sttxt = $('sttxt'), bars = [...document.querySelectorAll('.bar b')];
    let target = 0, cur = 0, step = -1;

    const measure = () => {
      const rc = made.getBoundingClientRect();
      target = clamp(-rc.top / (rc.height - innerHeight));
    };
    function render(p) {
      const a = clamp(p / .3);                         // threads fall
      const b = easeInOut(clamp((p - .22) / .42));     // panels fly together
      const c = easeOut(clamp((p - .62) / .3));        // stitches + print
      ths.forEach((t, i) => {
        t.style.strokeDashoffset = 1 - clamp(a * 1.5 - i * .03);
        t.style.opacity = .9 * (1 - b);
      });
      for (const k in pn) {
        const [x, y, rt] = from[k], q = 1 - b;
        pn[k].style.transform = `translate(${x * q}px,${y * q}px) rotate(${rt * q}deg)`;
        pn[k].style.opacity = lerp(.12, 1, Math.max(a * .45, b));
      }
      folds.style.opacity = b;
      ground.style.opacity = .45 * b;
      seams.style.strokeDashoffset = 1 - c;
      wipe.setAttribute('width', 300 * c);
      const glow = c * (1 - clamp((p - .95) / .05) * .3);
      sg.style.filter = `drop-shadow(0 ${20 + 10 * b}px ${30 * b}px rgba(0,0,0,.6)) drop-shadow(0 0 ${glow * 36}px rgba(200,32,26,${glow * .45}))`;
      sg.style.transform = `rotate(${(1 - b) * -4}deg) scale(${.92 + .08 * b})`;

      const n = p < .3 ? 0 : p < .63 ? 1 : 2;
      const edges = [0, .3, .63, 1];
      bars.forEach((x, i) => x.style.width = (i < n ? 100 : i === n ? clamp((p - edges[n]) / (edges[n + 1] - edges[n])) * 100 : 0) + '%');
      if (n !== step) {
        const first = step === -1; step = n; sttxt.classList.add('sw');
        setTimeout(() => { $('stn').textContent = steps[n][0]; $('sth').textContent = steps[n][1]; $('stp').textContent = steps[n][2]; sttxt.classList.remove('sw'); }, first ? 0 : 280);
      }
    }
    let t0 = performance.now();
    (function loop(now) {
      measure();
      cur = reduce ? target : lerp(cur, target, .09);       // eased progress = smooth build
      render(cur);
      // gentle float once the tee is finished
      if (!reduce && cur > .9) stage.style.transform = `translateY(${Math.sin((now - t0) / 900) * 6}px)`;
      requestAnimationFrame(loop);
    })(t0);
  }

  /* ---------- colourway switcher ---------- */
  const sec = $('colour');
  if (sec) {
    // name, garment, bg dark, bg light, text, print ink
    const cws = [
      ['Rebel Black', '#171717', '#050505', '#343434', '#F2F2F2', '#EDEDED'],
      ['Rebel Red', '#B81C17', '#2c0605', '#d8392e', '#FFFFFF', '#F2F2F2'],
      ['Bone', '#E6E0D4', '#8f897e', '#f5f1e9', '#141414', '#161616'],
      ['Ash Grey', '#8a8a8a', '#262626', '#b4b4b4', '#0A0A0A', '#161616'],
      ['Olive', '#56663a', '#161c0d', '#7d8f55', '#F2F2F2', '#EDEDED']
    ];
    let ci = 0, auto = true, busy = false;
    const cwj = $('cwj');
    $('sws').innerHTML = cws.map((c, i) => `<button aria-label="${c[0]}" aria-pressed="${i === 0}" data-i="${i}"><i style="background:${c[1]}"></i></button>`).join('');
    function setCw(i, user) {
      if (user) auto = false;
      if (i === ci && cwj.innerHTML) return;
      ci = i; const c = cws[i];
      cwj.classList.add('sw');
      clearTimeout(busy);
      busy = setTimeout(() => { cwj.innerHTML = garment(HOODIE, c[1], c[5]); cwj.classList.remove('sw'); }, 320);
      sec.style.setProperty('--c2', c[3]); sec.style.setProperty('--c1', c[2]); sec.style.setProperty('--t', c[4]);
      $('cname').textContent = c[0];
      document.querySelectorAll('#sws button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    }
    cwj.innerHTML = garment(HOODIE, cws[0][1], cws[0][5]);
    $('sws').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setCw(+b.dataset.i, true); });
    if (!reduce) setInterval(() => { const r = sec.getBoundingClientRect(); if (auto && r.top < innerHeight * .6 && r.bottom > innerHeight * .4) setCw((ci + 1) % cws.length); }, 3400);
  }

  /* ---------- spotlight lookbook ---------- */
  const spotStage = $('spot-stage');
  if (spotStage) {
    const looks = [
      ['GYM', 'images/stool.jpg', 'Heavyweight tees that hold their shape through every set. Boxy fit, dropped shoulder, print on the back.', '6 looks · Tees'],
      ['STREET', 'images/street.jpg', 'Made for walking the city. Clean fronts, loud backs, and a fit that moves with you.', '8 looks · Tees & hoodies'],
      ['NIGHT', 'images/escalator.jpg', 'After dark, everything is black. Washed blacks and graphic prints that come alive under street light.', '5 looks · Graphic tees']
    ];
    const txt = $('spot-txt'), img = spotStage.querySelector('img');
    $('tabs').innerHTML = looks.map((l, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${l[0]}</button>`).join('');
    function setLook(i) {
      txt.classList.add('sw'); spotStage.classList.add('sw');
      document.querySelectorAll('#tabs button').forEach((b, j) => b.setAttribute('aria-selected', j === i));
      setTimeout(() => {
        const l = looks[i];
        txt.innerHTML = '<p></p><div class="meta"></div>';
        txt.querySelector('p').textContent = l[2]; txt.querySelector('.meta').textContent = l[3];
        img.src = l[1]; img.alt = l[0] + ' look';
        txt.classList.remove('sw'); spotStage.classList.remove('sw');
      }, 320);
    }
    setLook(0);
    $('tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setLook(+b.dataset.i); });
    // eased light that trails the cursor
    let lx = 0, ly = 0, sx = null, sy = null;
    spotStage.addEventListener('pointermove', (e) => { const r = spotStage.getBoundingClientRect(); lx = e.clientX - r.left; ly = e.clientY - r.top; if (sx === null) { sx = lx; sy = ly; } });
    (function loop() {
      if (sx !== null) { sx = lerp(sx, lx, .12); sy = lerp(sy, ly, .12); spotStage.style.setProperty('--mx', sx + 'px'); spotStage.style.setProperty('--my', sy + 'px'); }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- 3D tilt cards (eased) ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.tilt').forEach((c) => {
      c.parentElement.style.perspective = '900px';
      let tx = 0, ty = 0, x = 0, y = 0, running = false;
      const loop = () => {
        x = lerp(x, tx, .12); y = lerp(y, ty, .12);
        c.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
        if (Math.abs(x - tx) + Math.abs(y - ty) > .001) requestAnimationFrame(loop); else running = false;
      };
      const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
      c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; kick(); });
      c.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
    });
  }

  /* ---------- curved lookbook follows scroll (eased) ---------- */
  const lb = document.querySelector('.lookbook');
  if (lb && !reduce && innerWidth > 900) {
    const imgs = [...lb.querySelectorAll('img')], base = [28, 14, 0, -14, -28];
    let s = 0;
    (function loop() {
      const r = lb.getBoundingClientRect();
      const p = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
      s = lerp(s, p, .08);
      imgs.forEach((im, i) => { im.style.transform = `rotateY(${base[i] * (.45 + Math.abs(s) * .8)}deg) translateY(${s * (i % 2 ? 36 : -36)}px)`; });
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
