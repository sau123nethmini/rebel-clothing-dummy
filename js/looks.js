// ==========================================================
// REBEL CLOTHING – Shop the look (runway section)
// Lineup of looks → click one → full view with pins →
// hover/click an item to zoom the camera onto it →
// pick pieces or order the full look on WhatsApp.
// ==========================================================
(() => {
  const root = document.getElementById('looks');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const WA = (typeof WHATSAPP_NUMBER !== 'undefined') ? WHATSAPP_NUMBER : '94XXXXXXXXX';

  // Each look: photo, its width/height ratio, and the pieces with pin positions (% of the photo)
  const LOOKS = [
    { name: 'AFTER HOURS', img: 'images/hero.jpg', ratio: 720 / 1280, items: [
      { name: 'Signal Graphic Hoodie', colour: 'Black', x: 52, y: 46, isNew: true },
      { name: 'Wide-Leg Pants', colour: 'Black', x: 46, y: 90 }
    ]},
    { name: 'NIGHT SHIFT', img: 'images/model-hoodie.jpg', ratio: 736 / 981, items: [
      { name: 'Arc Print Hoodie', colour: 'Black / White', x: 56, y: 36, isNew: true },
      { name: 'Baggy Denim', colour: 'Washed Black', x: 46, y: 82 }
    ]},
    { name: 'STILL', img: 'images/stool.jpg', ratio: 736 / 1104, items: [
      { name: 'Blueprint Oversized Tee', colour: 'Black', x: 50, y: 52, isNew: true },
      { name: 'Cargo Pants', colour: 'Sand', x: 33, y: 63 },
      { name: 'High-Top Sneakers', colour: 'Black', x: 42, y: 76 }
    ]},
    { name: 'CONCRETE', img: 'images/street.jpg', ratio: 736 / 920, items: [
      { name: 'Essential Logo Tee', colour: 'White', x: 54, y: 58 },
      { name: 'Relaxed Trousers', colour: 'Black', x: 56, y: 92 }
    ]},
    { name: 'STANDARD', img: 'images/manifesto.jpg', ratio: 736 / 920, items: [
      { name: 'Slogan Hoodie', colour: 'Black', x: 52, y: 30, isNew: true },
      { name: 'Baggy Denim', colour: 'Stone Black', x: 40, y: 66 },
      { name: 'Low-Top Sneakers', colour: 'Black / White', x: 66, y: 92 },
      { name: 'Washed Cap', colour: 'Black', x: 61, y: 6 }
    ]}
  ];

  const stage = $('.lk-stage'), line = $('.lk-line'), frame = $('.lk-frame'), fimg = $('.lk-frame img');
  const bgblur = $('.lk-bgblur'), dots = $('.lk-dots'), items = $('.lk-items');
  let cur = 2, focused = false, zoomIdx = -1;
  const picked = new Set();

  /* ---------- lineup ---------- */
  line.innerHTML = LOOKS.map((l, i) => `
    <button class="lk-card" data-i="${i}" aria-label="Look ${String(i + 1).padStart(2, '0')}: ${l.name}. Open look">
      <img src="${l.img}" alt="" loading="lazy">
      <span class="num">${String(i + 1).padStart(2, '0')}</span>
      <span class="tap">TAP TO SHOP THE LOOK</span>
    </button>`).join('');
  dots.innerHTML = LOOKS.map((l, i) => `<button data-i="${i}" aria-label="Look ${i + 1}">${String(i + 1).padStart(2, '0')} · ${l.name}</button>`).join('');

  line.addEventListener('click', (e) => { const c = e.target.closest('.lk-card'); if (c) { setLook(+c.dataset.i); openFocus(); } });
  line.addEventListener('mouseover', (e) => { const c = e.target.closest('.lk-card'); if (c && !focused && +c.dataset.i !== cur) setLook(+c.dataset.i); });
  dots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setLook(+b.dataset.i); });
  $('.lk-prev').addEventListener('click', () => setLook((cur - 1 + LOOKS.length) % LOOKS.length));
  $('.lk-next').addEventListener('click', () => setLook((cur + 1) % LOOKS.length));
  $('.lk-close').addEventListener('click', closeFocus);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && focused) closeFocus();
    if (e.key === 'ArrowRight') setLook((cur + 1) % LOOKS.length);
    if (e.key === 'ArrowLeft') setLook((cur - 1 + LOOKS.length) % LOOKS.length);
  });

  /* ---------- side panel ---------- */
  const thumbPos = (it) => `${it.x}% ${it.y}%`;
  function renderPanel() {
    const l = LOOKS[cur];
    $('#lk-count').textContent = `${l.items.length} PIECES`;
    items.innerHTML = l.items.map((it, i) => `
      <div class="lk-item" data-i="${i}" tabindex="0" role="button" aria-label="Zoom to ${it.name}">
        <div class="lk-thumb" style="background-image:url('${l.img}');background-position:${thumbPos(it)}">
          ${it.isNew ? '<em>NEW</em>' : ''}<b>${i + 1}</b>
        </div>
        <div><small>${it.colour}</small><strong>${it.name}</strong><span class="pr">LKR [PRICE]</span></div>
        <button class="lk-add${picked.has(l.name + '|' + it.name) ? ' added' : ''}" data-i="${i}" aria-label="Add ${it.name}">${picked.has(l.name + '|' + it.name) ? '✓' : '+'}</button>
      </div>`).join('');
    $('#lk-bundle-n').textContent = `Bundle all ${l.items.length} and save 10%`;
    updatePicked();
  }
  items.addEventListener('click', (e) => {
    const add = e.target.closest('.lk-add');
    const row = e.target.closest('.lk-item');
    if (add) {
      e.stopPropagation();
      const it = LOOKS[cur].items[+add.dataset.i], key = LOOKS[cur].name + '|' + it.name;
      picked.has(key) ? picked.delete(key) : picked.add(key);
      add.classList.toggle('added', picked.has(key)); add.textContent = picked.has(key) ? '✓' : '+';
      updatePicked();
      return;
    }
    if (row) { if (!focused) openFocus(); zoomTo(+row.dataset.i === zoomIdx ? -1 : +row.dataset.i); }
  });
  items.addEventListener('keydown', (e) => { const row = e.target.closest('.lk-item'); if (row && (e.key === 'Enter' || e.key === ' ') && !e.target.closest('.lk-add')) { e.preventDefault(); if (!focused) openFocus(); zoomTo(+row.dataset.i); } });
  items.addEventListener('mouseover', (e) => { const row = e.target.closest('.lk-item'); if (row && focused && matchMedia('(hover: hover)').matches) zoomTo(+row.dataset.i); });
  items.addEventListener('mouseleave', () => { if (focused) zoomTo(-1); });

  function updatePicked() {
    const n = picked.size;
    $('.lk-picked').textContent = n ? `${n} piece${n > 1 ? 's' : ''} picked · ` : '';
    if (n) {
      const a = document.createElement('a'); a.href = '#'; a.textContent = 'Order picked pieces';
      a.style.cssText = 'color:#0A0A0A;font-weight:700;border-bottom:1px solid #0A0A0A';
      a.addEventListener('click', (e) => { e.preventDefault(); sendWA([...picked].map((k) => k.split('|')[1]), 'these pieces'); });
      $('.lk-picked').appendChild(a);
    }
  }
  function sendWA(list, what) {
    const msg = `Hi Rebel, I want ${what}:\n` + list.map((x) => '• ' + x).join('\n');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank');
  }
  $('.lk-order').addEventListener('click', () => { const l = LOOKS[cur]; sendWA(l.items.map((i) => i.name), `the full "${l.name}" look`); });

  /* ---------- focus view ---------- */
  function buildFocus() {
    const l = LOOKS[cur];
    fimg.src = l.img; fimg.alt = `Look ${cur + 1}: ${l.name}`;
    bgblur.style.backgroundImage = `url('${l.img}')`;
    frame.style.aspectRatio = l.ratio;
    frame.querySelectorAll('.lk-pin').forEach((p) => p.remove());
    l.items.forEach((it, i) => {
      const b = document.createElement('button');
      b.className = 'lk-pin'; b.style.left = it.x + '%'; b.style.top = it.y + '%';
      b.setAttribute('aria-label', `${i + 1}: ${it.name}`);
      b.innerHTML = `<i>${i + 1}</i><span>${it.name}</span>`;
      b.addEventListener('click', () => zoomTo(i === zoomIdx ? -1 : i));
      frame.appendChild(b);
    });
    $('.lk-flabel strong').textContent = l.name;
    $('.lk-flabel .mono').textContent = `LOOK ${String(cur + 1).padStart(2, '0')} / ${String(LOOKS.length).padStart(2, '0')}`;
  }
  function openFocus() { focused = true; buildFocus(); stage.classList.add('focused'); zoomTo(-1); $('.lk-close').focus({ preventScroll: true }); }
  function closeFocus() { focused = false; zoomTo(-1); stage.classList.remove('focused'); }

  function zoomTo(i) {
    zoomIdx = i;
    const pins = frame.querySelectorAll('.lk-pin');
    pins.forEach((p, j) => p.classList.toggle('on', j === i));
    items.querySelectorAll('.lk-item').forEach((r, j) => r.classList.toggle('on', j === i));
    frame.classList.toggle('lk-zoomed', i >= 0);
    if (i >= 0) {
      const it = LOOKS[cur].items[i];
      frame.style.transformOrigin = `${it.x}% ${it.y}%`;
      frame.style.transform = 'scale(2.3)';
    } else {
      frame.style.transform = '';
    }
    $('.lk-hint').textContent = i >= 0 ? `${i + 1} · ${LOOKS[cur].items[i].name.toUpperCase()} — TAP AGAIN TO ZOOM OUT` : 'TAP A PIN OR A PIECE TO ZOOM IN';
  }

  /* ---------- switch look ---------- */
  function setLook(i) {
    cur = i;
    line.querySelectorAll('.lk-card').forEach((c, j) => c.classList.toggle('on', j === i));
    dots.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
    const l = LOOKS[i];
    $('#lk-json').innerHTML = `{ "look": <b>"${String(i + 1).padStart(2, '0')}/${String(LOOKS.length).padStart(2, '0')}"</b>,<br>&nbsp;&nbsp;"name": <b>"${l.name}"</b>,<br>&nbsp;&nbsp;"pieces": <b>${l.items.length}</b>,<br>&nbsp;&nbsp;"status": "in_stock" }`;
    items.classList.add('sw');
    setTimeout(() => { renderPanel(); items.classList.remove('sw'); }, 220);
    if (focused) {
      frame.style.opacity = 0;
      setTimeout(() => { buildFocus(); zoomTo(-1); frame.style.opacity = ''; }, 300);
    }
    // keep the active card visible on phones
    const card = line.querySelectorAll('.lk-card')[i];
    if (card && line.scrollWidth > line.clientWidth) line.scrollTo({ left: card.offsetLeft - (line.clientWidth - card.clientWidth) / 2, behavior: 'smooth' });
  }

  setLook(cur);
})();
