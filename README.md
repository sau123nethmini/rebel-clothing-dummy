# Rebel Clothing – pre-design website (HTML/CSS)

Open `index.html` in a browser. No install needed.

## Pages
- index.html – Home (hero, drop, featured products, lookbook, manifesto)
- shop.html – All products with category filter
- product.html – Product page with colour/size picker and WhatsApp order
- size-guide.html – Size chart
- about.html – Brand story and Instagram grid

## Before showing the client
1. Put Kalindu's WhatsApp number in `js/main.js` (WHATSAPP_NUMBER, e.g. 94771234567).
2. Photos in `images/` are DUMMY photos from other brands. Replace them with Rebel's own photos (same file names).
3. Fill the [PRICE], [BRAND STORY] and size chart [ ] placeholders.

## Scroll effects
- Smooth scrolling on every page (Lenis)
- Hero: as you scroll, the chrome REBEL drifts up and fades, the 3D scene tips forward and the rings spin faster
- How it's made: section pins and scrolling builds the tee piece by piece
- Colourways: picking a colour recolours the hoodie and the whole background
- The stories: Gym / Street / Night tabs, cursor lights the photo
- Product cards tilt in 3D; sections fade up as they come into view

## Files
- css/style.css – all styles (colours and fonts at the top)
- js/motion.js – scroll effects (story, colourways, spotlight, tilt, reveals)
- js/vendor/lenis.min.js + css/lenis.css – smooth scrolling (Lenis, MIT licence)
- js/main.js – mobile menu, shop filter, product picker, WhatsApp links
- js/hero.js – homepage hero: chrome REBEL, 3D words orbiting the model, spinning chrome rings, floating dust, mouse tilt
- images/logo.png – Rebel logo (background made transparent)
- js/fly.js – fly-through section after the hero: photos float in 3D and rush past as you scroll, with 4 chapter lines
- js/scroll.js – scroll effects: red progress bar, headings rise word by word, image curtain reveals, parallax, scroll-speed marquee, sliding CTA lines
- js/product-runway.js – product page: lineup of 6 colourways on a studio stage, tap a model for a full view with pins, hover a piece to zoom, colour + size picker, order on WhatsApp (edit the LOOKS list at the top)
- images/looks/ – model cut-outs used on the product page (dummy, replace with Rebel's own shoot)
- js/made-video.js + video/making.mp4 – "How it's made": scrolling plays the video forward/back, chapters change with it (video is dummy, replace with Rebel footage)
- js/ring.js – 3D ring gallery in the Lookbook section (auto-spins, drag to spin, arrows, click a photo to bring it to the front)
- js/looks.js – Shop the look section on the homepage (edit the LOOKS list at the top to change photos, pieces and pin positions)
