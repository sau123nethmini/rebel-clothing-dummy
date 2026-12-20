// ==========================================================
// REBEL CLOTHING – 3D ring gallery (lookbook), "active" version
// - spins on its own (time-based, same speed on every screen)
// - scrolling the page spins it faster in the scroll direction
// - the camera angle changes as the section passes
// - mouse tilts the ring, cards ride a soft wave
// - the front card comes forward and lights up
// - drag/swipe with momentum, arrows and click to focus
// ==========================================================
(() => {
  const scene = document.querySelector('.ring-scene');
  if (!scene) return;
  const ring = scene.querySelector('.ring');
  const cards = [...ring.querySelectorAll('.ring__card')];
  const label = document.getElementById('ring-label');
  const N = cards.length, STEP = 360 / N;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  let radius = 0, angle = 0, vel = 0, target = null, dragging = false, hovering = false, lastX = 0, moved = 0;
  let tiltX = -12, tiltZ = 0, mx = 0, my = 0, intro = 0, seen = false, front = -1;
  const AUTO = reduce ? 0 : 9;            // idle spin, degrees per second
  let lastT = performance.now(), lastScroll = scrollY, scrollBoost = 0, time = 0;

  function layout() {
    const w = cards[0].offsetWidth;
    radius = Math.round((w / 2) / Math.tan(Math.PI / N) * 1.22);
  }

  function render() {
    const s = intro;                                   // 0 → 1 when the section first appears
    ring.style.transform =
      `translateZ(${-radius}px) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg) rotateY(${angle}deg) scale(${0.7 + 0.3 * s})`;
    let best = 999, bi = 0;
    cards.forEach((c, i) => {
      let a = ((i * STEP + angle) % 360 + 360) % 360; if (a > 180) a -= 360;
      const d = Math.abs(a), f = Math.max(0, 1 - d / 40);        // f = 1 for the card facing us
      const wave = Math.sin(time * 1.6 + i * 0.9) * 10;           // soft up/down wave
      c.style.transform = `rotateY(${i * STEP}deg) translateZ(${radius + f * 40}px) translateY(${wave - f * 14}px) scale(${1 + f * 0.08})`;
      c.style.setProperty('--dim', Math.min(.78, (d / 180) * .95).toFixed(3));
      c.style.setProperty('--glow', f.toFixed(3));
      c.style.opacity = (s).toFixed(3);
      if (d < best) { best = d; bi = i; }
    });
    if (bi !== front) {
      front = bi;
      cards.forEach((c, i) => c.classList.toggle('front', i === bi));
      if (label) label.textContent = `DRAG TO SPIN · ${String(bi + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    }
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now; time += dt;
    const r = scene.getBoundingClientRect();
    const inView = r.bottom > 0 && r.top < innerHeight;

    // scroll: spin with the scroll, and tip the camera as the section moves through
    const dy = scrollY - lastScroll; lastScroll = scrollY;
    scrollBoost = lerp(scrollBoost, clamp(dy * 0.35, -12, 12), 0.15);
    const prog = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);   // 0 entering → 1 leaving
    if (inView && !seen && prog > 0.15) seen = true;
    intro = lerp(intro, seen ? 1 : 0, 0.06);

    const tTiltX = -22 + prog * 20 + my * -10;      // from looking down to eye level
    const tTiltZ = (prog - 0.5) * -8 + mx * 6;
    tiltX = lerp(tiltX, reduce ? -12 : tTiltX, 0.08);
    tiltZ = lerp(tiltZ, reduce ? 0 : tTiltZ, 0.08);

    if (target !== null) {
      const diff = target - angle;
      angle += diff * Math.min(1, dt * 7);
      if (Math.abs(diff) < 0.05) { angle = target; target = null; }
    } else if (!dragging) {
      angle += vel;
      vel *= Math.pow(0.04, dt);                    // momentum fades smoothly
      if (Math.abs(vel) < 0.01) vel = 0;
      const idle = hovering ? AUTO * 0.25 : AUTO;
      angle -= (idle * dt) + (reduce ? 0 : scrollBoost);
    }
    if (inView || intro < 0.99) render();
    requestAnimationFrame(loop);
  }

  // drag / swipe with momentum
  scene.addEventListener('pointerdown', (e) => {
    dragging = true; target = null; moved = 0; lastX = e.clientX; vel = 0;
    scene.classList.add('dragging');
    try { scene.setPointerCapture(e.pointerId); } catch (_) {}
  });
  scene.addEventListener('pointermove', (e) => {
    const r = scene.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5;
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
    const d = dx * 0.28; angle += d; vel = d;
  });
  const end = () => { if (!dragging) return; dragging = false; scene.classList.remove('dragging'); };
  scene.addEventListener('pointerup', end);
  scene.addEventListener('pointercancel', end);
  scene.addEventListener('pointerenter', () => hovering = true);
  scene.addEventListener('pointerleave', () => { hovering = false; mx = 0; my = 0; end(); });

  // click a card (not a drag) to bring it to the front
  cards.forEach((c, i) => c.addEventListener('click', () => {
    if (moved > 6) return;
    let t = -i * STEP; t += Math.round((angle - t) / 360) * 360;
    target = t; vel = 0;
  }));
  const step = (dir) => { const base = target !== null ? target : Math.round(angle / STEP) * STEP; target = base - dir * STEP; vel = 0; };
  document.querySelectorAll('.ring-btn').forEach((b) => b.addEventListener('click', () => step(+b.dataset.dir)));
  scene.tabIndex = 0;
  scene.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  addEventListener('resize', layout);
  layout(); render(); requestAnimationFrame(loop);
})();
