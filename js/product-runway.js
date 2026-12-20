// ==========================================================
// REBEL CLOTHING – product page "runway"
// Lineup of colourways → click a model → full view with pins →
// hover/tap a piece to zoom → pick size/colour → order on WhatsApp.
// ==========================================================
(() => {
  const root = document.getElementById('rw');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const WA = (typeof WHATSAPP_NUMBER !== 'undefined') ? WHATSAPP_NUMBER : '94XXXXXXXXX';
  const PRODUCT = 'Rebel Heavyweight Hoodie';

  // one entry per colourway: the model photo, hoodie colour and what it is styled with
  const LOOKS = [
    { key: 'black',    colour: 'Jet Black',    hex: '#1c1d22', pants: 'Grey Wash Denim' },
    { key: 'charcoal', colour: 'Charcoal',     hex: '#5e5d62', pants: 'Light Wash Denim' },
    { key: 'cream',    colour: 'Bone',         hex: '#efe9da', pants: 'Olive Work Pants' },
    { key: 'forest',   colour: 'Forest',       hex: '#2f4a3a', pants: 'Grey Wash Denim' },
    { key: 'sage',     colour: 'Sage',         hex: '#4f8a76', pants: 'Brown Work Pants' },
    { key: 'sky',      colour: 'Sky Blue',     hex: '#a9c4dd', pants: 'Washed Black Denim' }
  ].map((l) => ({
    ...l,
    img: `images/looks/look-${l.key}.png`,
    items: [
      { name: PRODUCT, sub: l.colour, x: 50, y: 22, main: true },
      { name: l.pants, sub: 'Wide leg', x: 44, y: 62 },
      { name: 'Court Sneakers', sub: 'Black', x: 36, y: 96 }
    ]
  }));

  const stage = $('.rw-stage'), line = $('.rw-line'), frame = $('.rw-frame'), fimg = $('.rw-frame > img');
  const dots = $('.lk-dots'), items = $('.lk-items'), sws = $('.rw-sw'), sizes = $('.rw-sizes');
  let cur = 0, focused = false, zoomIdx = -1, size = 'L';
  const picked = new Set();
  const pad = (n) => String(n).padStart(2, '0');

  /* lineup */
  line.innerHTML = LOOKS.map((l, i) => `
    <button class="rw-model" data-i="${i}" aria-label="${l.colour} colourway. Open look">
      <img src="${l.img}" alt="" draggable="false"><span class="tap">VIEW LOOK</span>
    </button>`).join('');
  dots.innerHTML = LOOKS.map((l, i) => `<button data-i="${i}">${pad(i + 1)} · ${l.colour.toUpperCase()}</button>`).join('');
  sws.innerHTML = LOOKS.map((l, i) => `<button data-i="${i}" aria-label="${l.colour}" aria-pressed="false"><i style="background:${l.hex}"></i></button>`).join('');
  sizes.innerHTML = ['S', 'M', 'L', 'XL', 'XXL'].map((s) => `<button aria-pressed="${s === size}">${s}</button>`).join('');

  line.addEventListener('click', (e) => { const m = e.target.closest('.rw-model'); if (m) { setLook(+m.dataset.i); openFocus(); } });
  line.addEventListener('mouseover', (e) => { const m = e.target.closest('.rw-model'); if (m && !focused && +m.dataset.i !== cur) setLook(+m.dataset.i); });
  dots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setLook(+b.dataset.i); });
  sws.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setLook(+b.dataset.i); });
  sizes.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    size = b.textContent; sizes.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $('#rw-size').textContent = size; renderPanel();
  });
  $('.lk-prev').addEventListener('click', () => setLook((cur - 1 + LOOKS.length) % LOOKS.length));
  $('.lk-next').addEventListener('click', () => setLook((cur + 1) % LOOKS.length));
  $('.lk-close').addEventListener('click', closeFocus);
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && focused) closeFocus(); });

  /* panel list */
  function renderPanel() {
    const l = LOOKS[cur];
    items.innerHTML = l.items.map((it, i) => {
      const key = l.key + '|' + i, on = picked.has(key);
      return `<div class="lk-item" data-i="${i}" tabindex="0" role="button" aria-label="Zoom to ${it.name}">
        <div class="lk-thumb" style="background-image:url('${l.img}');background-position:${it.x}% ${it.y}%">${it.main ? '<em>NEW</em>' : ''}<b>${i + 1}</b></div>
        <div><small>${it.sub}${it.main ? ' · Size ' + size : ''}</small><strong>${it.name}</strong><span class="pr">LKR [PRICE]</span></div>
        <button class="lk-add${on ? ' added' : ''}" data-i="${i}" aria-label="Add ${it.name}">${on ? '✓' : '+'}</button>
      </div>`;
    }).join('');
    updatePicked();
  }
  const label = (it, l) => it.main ? `${it.name} – ${l.colour} – Size ${size}` : `${it.name} (${it.sub})`;
  items.addEventListener('click', (e) => {
    const add = e.target.closest('.lk-add'), row = e.target.closest('.lk-item');
    if (add) {
      e.stopPropagation();
      const key = LOOKS[cur].key + '|' + add.dataset.i;
      picked.has(key) ? picked.delete(key) : picked.add(key);
      renderPanel(); return;
    }
    if (row) { if (!focused) openFocus(); zoomTo(+row.dataset.i === zoomIdx ? -1 : +row.dataset.i); }
  });
  items.addEventListener('mouseover', (e) => { const r = e.target.closest('.lk-item'); if (r && focused && matchMedia('(hover: hover)').matches) zoomTo(+r.dataset.i); });
  items.addEventListener('mouseleave', () => { if (focused) zoomTo(-1); });

  function updatePicked() {
    const box = $('.lk-picked'); box.textContent = '';
    if (!picked.size) return;
    box.append(`${picked.size} piece${picked.size > 1 ? 's' : ''} picked · `);
    const a = document.createElement('a'); a.href = '#'; a.textContent = 'Order picked pieces';
    a.style.cssText = 'color:#0A0A0A;font-weight:700;border-bottom:1px solid #0A0A0A';
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const list = [...picked].map((k) => { const [key, i] = k.split('|'); const l = LOOKS.find((x) => x.key === key); return label(l.items[+i], l); });
      send(list, 'these pieces');
    });
    box.appendChild(a);
  }
  function send(list, what) {
    const msg = `Hi Rebel, I want ${what}:\n` + list.map((x) => '• ' + x).join('\n');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank');
  }
  $('#rw-order-hoodie').addEventListener('click', () => { const l = LOOKS[cur]; send([label(l.items[0], l)], 'this hoodie'); });
  $('.lk-order').addEventListener('click', () => { const l = LOOKS[cur]; send(l.items.map((it) => label(it, l)), `the full ${l.colour} look`); });

  /* focus view */
  function buildFocus() {
    const l = LOOKS[cur];
    fimg.src = l.img; fimg.alt = `Model wearing the ${l.colour} hoodie`;
    frame.querySelectorAll('.lk-pin').forEach((p) => p.remove());
    l.items.forEach((it, i) => {
      const b = document.createElement('button');
      b.className = 'lk-pin'; b.style.left = it.x + '%'; b.style.top = it.y + '%';
      b.setAttribute('aria-label', `${i + 1}: ${it.name}`);
      b.innerHTML = `<i>${i + 1}</i><span>${it.name}</span>`;
      b.addEventListener('click', () => zoomTo(i === zoomIdx ? -1 : i));
      frame.appendChild(b);
    });
    $('.rw-flabel strong').textContent = l.colour.toUpperCase();
    $('.rw-flabel .mono').textContent = `COLOURWAY ${pad(cur + 1)} / ${pad(LOOKS.length)}`;
  }
  function openFocus() { focused = true; buildFocus(); stage.classList.add('focused'); zoomTo(-1); }
  function closeFocus() { focused = false; zoomTo(-1); stage.classList.remove('focused'); }
  function zoomTo(i) {
    zoomIdx = i;
    frame.querySelectorAll('.lk-pin').forEach((p, j) => p.classList.toggle('on', j === i));
    items.querySelectorAll('.lk-item').forEach((r, j) => r.classList.toggle('on', j === i));
    frame.classList.toggle('lk-zoomed', i >= 0);
    if (i >= 0) { const it = LOOKS[cur].items[i]; frame.style.transformOrigin = `${it.x}% ${it.y}%`; frame.style.transform = 'scale(2.4)'; }
    else frame.style.transform = '';
    $('.lk-hint').textContent = i >= 0 ? `${i + 1} · ${LOOKS[cur].items[i].name.toUpperCase()} — TAP AGAIN TO ZOOM OUT` : 'TAP A PIN OR A PIECE TO ZOOM IN';
  }

  /* switch colourway */
  function setLook(i) {
    cur = i; const l = LOOKS[i];
    line.querySelectorAll('.rw-model').forEach((m, j) => m.classList.toggle('on', j === i));
    dots.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
    sws.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    $('#rw-colour').textContent = l.colour;
    $('#lk-json').innerHTML = `{ "product": <b>"HOODIE 01"</b>,<br>&nbsp;&nbsp;"colour": <b>"${l.colour}"</b>,<br>&nbsp;&nbsp;"fit": "oversized",<br>&nbsp;&nbsp;"status": "in_stock" }`;
    items.classList.add('sw');
    setTimeout(() => { renderPanel(); items.classList.remove('sw'); }, 200);
    if (focused) { frame.style.opacity = 0; setTimeout(() => { buildFocus(); zoomTo(-1); frame.style.opacity = ''; }, 280); }
    const m = line.querySelectorAll('.rw-model')[i];
    if (m && line.scrollWidth > line.clientWidth) line.scrollTo({ left: m.offsetLeft - (line.clientWidth - m.clientWidth) / 2, behavior: 'smooth' });
  }
  setLook(0);
})();
