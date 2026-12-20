// ==========================================================
// REBEL CLOTHING – "How it's made": scroll scrubs the video
// Scroll down = the video plays forward, scroll up = backwards.
// ==========================================================
(() => {
  const made = document.getElementById('made');
  const vid = made && made.querySelector('.mv-video');
  if (!vid) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const $ = (id) => document.getElementById(id);

  // chapters line up with the video: fibres → fabric gathering → finished piece
  const steps = [
    ['I.', 'FROM THE FIBRE', 'It starts as raw cotton. Heavyweight, soft and checked by hand before it is ever cut.'],
    ['II.', 'GATHERED. CUT. STITCHED.', 'Panels are gathered, cut oversized and stitched with a dropped shoulder. Boxy on purpose.'],
    ['III.', 'BRANDED. DROPPED.', 'The print goes on last. Then it is folded, bagged and dropped in small runs. When it\u2019s gone, it\u2019s gone.']
  ];
  const edges = [0, 0.36, 0.66, 1];   // where each chapter starts in the scroll
  const sttxt = $('sttxt'), bars = [...made.querySelectorAll('.bar b')], timeEl = $('mv-time') || { textContent: '' };
  let target = 0, cur = 0, step = -1, dur = 0;

  vid.addEventListener('loadedmetadata', () => { dur = vid.duration || 0; });
  if (vid.readyState >= 1) dur = vid.duration;
  // iOS needs one play() before seeking works
  const unlock = () => { vid.play().then(() => vid.pause()).catch(() => {}); removeEventListener('touchstart', unlock); };
  addEventListener('touchstart', unlock, { passive: true });

  if (reduce) { vid.controls = true; }

  function render(p) {
    if (dur && !reduce) {
      const t = Math.min(dur - 0.05, p * dur);
      if (Math.abs(vid.currentTime - t) > 0.02) vid.currentTime = t;
      const s = Math.floor(t);
      timeEl.textContent = `00:${String(s).padStart(2, '0')}`;
    }
    const n = p < edges[1] ? 0 : p < edges[2] ? 1 : 2;
    bars.forEach((x, i) => x.style.width = (i < n ? 100 : i === n ? clamp((p - edges[n]) / (edges[n + 1] - edges[n])) * 100 : 0) + '%');
    if (n !== step) {
      const first = step === -1; step = n; sttxt.classList.add('sw');
      setTimeout(() => { $('stn').textContent = steps[n][0]; $('sth').textContent = steps[n][1]; $('stp').textContent = steps[n][2]; sttxt.classList.remove('sw'); }, first ? 0 : 280);
    }
  }
  (function loop() {
    const r = made.getBoundingClientRect();
    target = clamp(-r.top / (r.height - innerHeight));
    cur += (target - cur) * 0.12;
    render(cur);
    requestAnimationFrame(loop);
  })();
})();
