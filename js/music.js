// ==========================================================
// REBEL CLOTHING – background music
// A 30s instrumental loop (the beat drop, no vocals) plays quietly
// behind the site. Browsers only allow sound after the visitor
// touches the page, so it starts on the first click / tap / key.
// The sound button turns it on or off; the choice is remembered.
// ==========================================================
(() => {
  const SRC = 'audio/bg-loop.mp3';
  const VOL = 0.16;                       // keep it in the background
  let on = true;
  try { on = localStorage.getItem('rebel-sound') !== 'off'; } catch (_) {}

  // sound toggle sits in the header, next to "Order on WhatsApp"
  const btn = document.createElement('button');
  btn.className = 'snd'; btn.type = 'button';
  btn.innerHTML = '<span class="snd-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="snd-txt">Sound</span>';
  const header = document.querySelector('.header');
  const cta = header && header.querySelector(':scope > .btn');
  if (header) {
    const end = document.createElement('div'); end.className = 'hdr-end';
    if (cta) { header.insertBefore(end, cta); end.append(btn, cta); } else { header.appendChild(end); end.appendChild(btn); }
  } else { btn.classList.add('snd--float'); document.body.appendChild(btn); }

  let ctx, gain, buffer, source, audioEl, started = false, playing = false, startedAt = 0, offset = 0;
  try { offset = parseFloat(sessionStorage.getItem('rebel-sound-t')) || 0; } catch (_) {}

  // Web Audio gives a gap-free loop; a plain <audio> is the fallback (e.g. opened from a local file)
  async function load() {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination);
      const res = await fetch(SRC);
      buffer = await ctx.decodeAudioData(await res.arrayBuffer());
    } catch (_) {
      ctx = null;
      audioEl = new Audio(SRC); audioEl.loop = true; audioEl.volume = 0; audioEl.preload = 'auto';
    }
  }
  const ready = load();

  function fadeTo(v, secs) {
    if (ctx) { const t = ctx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t); gain.gain.linearRampToValueAtTime(v, t + secs); return; }
    if (!audioEl) return;
    const from = audioEl.volume, t0 = performance.now();
    (function step(now) {
      const k = Math.min(1, (now - t0) / (secs * 1000));
      audioEl.volume = from + (v - from) * k;
      if (k < 1) requestAnimationFrame(step); else if (v === 0) audioEl.pause();
    })(t0);
  }

  async function play() {
    await ready;
    if (ctx) {
      if (ctx.state === 'suspended') await ctx.resume();
      if (!source) {
        source = ctx.createBufferSource(); source.buffer = buffer; source.loop = true; source.connect(gain);
        source.start(0, offset % buffer.duration); startedAt = ctx.currentTime - (offset % buffer.duration);
      }
    } else if (audioEl) {
      audioEl.currentTime = offset % (audioEl.duration || 30);
      try { await audioEl.play(); } catch (_) { return; }
    }
    playing = true; fadeTo(VOL, 2.5); render();
  }
  function stop() {
    playing = false; render();
    if (ctx && source) { fadeTo(0, .6); const s = source; source = null; offset = position(); setTimeout(() => { try { s.stop(); } catch (_) {} }, 700); }
    else if (audioEl) { offset = audioEl.currentTime; fadeTo(0, .6); }
  }
  function position() {
    if (ctx && buffer) return source ? (ctx.currentTime - startedAt) % buffer.duration : offset;
    return audioEl ? audioEl.currentTime : 0;
  }
  function render() { btn.classList.toggle('on', playing); btn.setAttribute('aria-label', playing ? 'Turn sound off' : 'Turn sound on'); btn.setAttribute('aria-pressed', String(playing)); }
  render();

  btn.addEventListener('click', e => {
    e.stopPropagation(); started = true;
    on = !playing;
    try { localStorage.setItem('rebel-sound', on ? 'on' : 'off'); } catch (_) {}
    on ? play() : stop();
  });

  // first touch of the page starts the music (if the visitor hasn't muted it)
  const first = () => {
    if (started) return; started = true;
    ['pointerdown', 'keydown', 'touchend'].forEach(ev => removeEventListener(ev, first, true));
    if (on) play();
  };
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => addEventListener(ev, first, true));

  // pause in a background tab, carry the position to the next page
  document.addEventListener('visibilitychange', () => {
    if (!playing) return;
    if (ctx) document.hidden ? ctx.suspend() : ctx.resume();
    else if (audioEl) document.hidden ? audioEl.pause() : audioEl.play().catch(() => {});
  });
  addEventListener('pagehide', () => { try { sessionStorage.setItem('rebel-sound-t', String(position())); } catch (_) {} });
})();
