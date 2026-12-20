// ==========================================================
// REBEL CLOTHING – 3D ring gallery (lookbook)
// Cards sit on a turning ring. Auto-spins slowly, drag or
// swipe to spin with momentum, arrows step one card.
// ==========================================================
(() => {
  const scene = document.querySelector('.ring-scene');
  if (!scene) return;
  const ring = scene.querySelector('.ring');
  const cards = [...ring.querySelectorAll('.ring__card')];
  const label = document.getElementById('ring-label');
  const N = cards.length, STEP = 360 / N;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let radius = 0, angle = 0, vel = 0, target = null, dragging = false, hovering = false, lastX = 0, moved = 0;
  const TILT = -10;          // camera looks down on the ring
  const AUTO = reduce ? 0 : 0.06; // degrees per frame

  function layout() {
    const w = cards[0].offsetWidth;
    radius = Math.round((w / 2) / Math.tan(Math.PI / N) * 1.18);
    cards.forEach((c, i) => { c.style.transform = `rotateY(${i * STEP}deg) translateZ(${radius}px)`; });
  }

  function render() {
    ring.style.transform = `translateZ(${-radius}px) rotateX(${TILT}deg) rotateY(${angle}deg)`;
    // dim cards as they turn away from the front
    let front = 0, best = 999;
    cards.forEach((c, i) => {
      let a = ((i * STEP + angle) % 360 + 360) % 360; if (a > 180) a -= 360; // -180..180, 0 = front
      const d = Math.abs(a);
      c.style.setProperty('--dim', Math.min(.75, (d / 180) * .9).toFixed(3));
      if (d < best) { best = d; front = i; }
    });
    if (label) label.textContent = `DRAG TO SPIN · ${String(front + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  }

  function loop() {
    if (target !== null) {
      const diff = target - angle;
      angle += diff * 0.12;
      if (Math.abs(diff) < 0.05) { angle = target; target = null; }
    } else if (!dragging) {
      angle += vel;
      vel *= 0.94;
      if (Math.abs(vel) < 0.02) vel = 0;
      if (!hovering && vel === 0) angle -= AUTO;
    }
    render();
    requestAnimationFrame(loop);
  }

  // drag / swipe with momentum
  scene.addEventListener('pointerdown', (e) => {
    dragging = true; target = null; moved = 0; lastX = e.clientX; vel = 0;
    scene.classList.add('dragging');
    try { scene.setPointerCapture(e.pointerId); } catch (_) {}
  });
  scene.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
    const d = dx * 0.25;
    angle += d; vel = d;
  });
  const end = () => { if (!dragging) return; dragging = false; scene.classList.remove('dragging'); };
  scene.addEventListener('pointerup', end);
  scene.addEventListener('pointercancel', end);
  scene.addEventListener('pointerenter', () => hovering = true);
  scene.addEventListener('pointerleave', () => { hovering = false; end(); });

  // click a card (without dragging) to bring it to the front
  cards.forEach((c, i) => c.addEventListener('click', () => {
    if (moved > 6) return;
    let t = -i * STEP;
    t += Math.round((angle - t) / 360) * 360; // shortest way round
    target = t; vel = 0;
  }));

  // arrows step one card
  document.querySelectorAll('.ring-btn').forEach((b) => b.addEventListener('click', () => {
    const base = target !== null ? target : Math.round(angle / STEP) * STEP;
    target = base - (+b.dataset.dir) * STEP; vel = 0;
  }));
  scene.tabIndex = 0;
  scene.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const base = target !== null ? target : Math.round(angle / STEP) * STEP;
      target = base - (e.key === 'ArrowRight' ? 1 : -1) * STEP;
    }
  });

  addEventListener('resize', layout);
  layout(); render(); requestAnimationFrame(loop);
})();
