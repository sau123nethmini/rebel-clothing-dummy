// ==========================================================
// REBEL CLOTHING – small helpers (no libraries)
// ==========================================================

// Change this to Kalindu's WhatsApp number (country code, no + or spaces)
const WHATSAPP_NUMBER = '94XXXXXXXXX';

function whatsappLink(message) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Any button with data-product opens WhatsApp with that product's name
document.querySelectorAll('[data-product]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const msg = 'Hi Rebel, I want the ' + btn.dataset.product + '.';
    window.open(whatsappLink(msg), '_blank');
  });
});

// General "Order on WhatsApp" buttons
document.querySelectorAll('[data-whatsapp]').forEach((btn) => {
  btn.href = whatsappLink('Hi Rebel, I want to place an order.');
  btn.target = '_blank';
});

// ---------- Shop filter ----------
const filters = document.querySelectorAll('.filter');
const shopCards = document.querySelectorAll('.shop-grid .card');
const countEl = document.querySelector('#count');
filters.forEach((f) => {
  f.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('active'));
    f.classList.add('active');
    let shown = 0;
    shopCards.forEach((card) => {
      const match = f.dataset.cat === 'all' || card.dataset.cat === f.dataset.cat;
      card.classList.toggle('hidden', !match);
      if (match) shown++;
    });
    if (countEl) countEl.textContent = shown;
  });
});

// ---------- Product page ----------
const product = document.querySelector('.product');
if (product) {
  const name = product.dataset.name;
  let colour = 'Black';
  let size = 'L';
  const colourEl = document.querySelector('#colour');
  const sizeEl = document.querySelector('#size');
  const previewEl = document.querySelector('#preview');
  const orderBtn = document.querySelector('#order-btn');

  function update() {
    const msg = 'Hi Rebel, I want the ' + name + ' – Size ' + size + ' – ' + colour + '.';
    colourEl.textContent = colour;
    sizeEl.textContent = size;
    previewEl.textContent = '"' + msg + '"';
    orderBtn.href = whatsappLink(msg);
  }

  document.querySelectorAll('.swatch').forEach((s) => {
    s.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((x) => x.classList.remove('active'));
      s.classList.add('active');
      colour = s.dataset.colour;
      update();
    });
  });

  document.querySelectorAll('.size').forEach((s) => {
    s.addEventListener('click', () => {
      document.querySelectorAll('.size').forEach((x) => x.classList.remove('active'));
      s.classList.add('active');
      size = s.textContent.trim();
      update();
    });
  });

  // Thumbnail gallery
  const main = document.querySelector('.gallery__main');
  document.querySelectorAll('.thumbs button').forEach((t) => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.thumbs button').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      const img = t.querySelector('img');
      main.src = img.src;
      main.alt = img.alt;
    });
  });

  update();
}
