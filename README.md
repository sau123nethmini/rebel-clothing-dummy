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
- video/hero-greek.mp4 – dark Greek film cuts playing behind the hero (dummy, from a brand ad – replace before going live)
- js/loader.js – opening loader: two hands reach for each other and the REBEL logo lights up between them (once per visit, Skip button)
- video/statue.mp4 – statue film in the middle of the hero (dummy wallpaper video)
- js/hero.js – homepage hero: chrome REBEL, 3D words orbiting the model, spinning chrome rings, floating dust, mouse tilt
- images/logo.png – Rebel logo (background made transparent)
- js/fly.js – fly-through section after the hero: photos float in 3D and rush past as you scroll, with 4 chapter lines
- js/scroll.js – scroll effects: red progress bar, headings rise word by word, image curtain reveals, parallax, scroll-speed marquee, sliding CTA lines
- js/product-runway.js – product page: lineup of 6 colourways on a studio stage, tap a model for a full view with pins, hover a piece to zoom, colour + size picker, order on WhatsApp (edit the LOOKS list at the top)
- images/looks/ – model cut-outs used on the product page (dummy, replace with Rebel's own shoot)
- js/made-video.js + video/making.mp4 – "How it's made": scrolling plays the video forward/back, chapters change with it (video is dummy, replace with Rebel footage)
- js/ring.js – 3D ring gallery in the Lookbook section (auto-spins, drag to spin, arrows, click a photo to bring it to the front)
- js/looks.js – Shop the look section on the homepage (edit the LOOKS list at the top to change photos, pieces and pin positions)

## v13 changes
- Loader: the two hands now come in from the left and right edges of the screen; logo sits between the fingers.
- Hero: background Greek video removed. The statue (video/statue-alpha.webm, transparent) sits in front of the REBEL letters.
  Safari can't show transparent WebM, so it falls back to video/statue.mp4 blended behind the letters.

## v14
- Loader: the glow spot behind the logo is removed. The logo fades in sharp and a chrome shine sweeps across it.

## v15
- Loader: hands are the same size so the logo sits dead centre; slower, smoother slide-in.
- Exit: the camera flies into the logo (through the R star). The black screen gets a logo-shaped hole that grows until the hero fills the screen, and the hero settles back from a zoom.

## v16
- Logo dive is now one continuous JS camera move (exponential zoom, easeInOutCubic, 2.3s), synced with the hero settling in.
- Hero made lighter to draw: removed heavy drop-shadow filters on the rings, orbit words, REBEL word and statue (about 3x more frames per second in testing).

## v17
- Background music: audio/bg-loop.mp3 (30s instrumental drop from LAVERN - Hold Me, dummy only) loops quietly (16% volume) via js/music.js on every page.
- Starts on the first click/tap/key (browsers block sound before that), fades in, pauses in background tabs, carries on from the same spot on the next page.
- Sound on/off button in the header; choice is remembered. Note: opened as a local file it uses a plain <audio> loop; on GitHub Pages it uses Web Audio for a gap-free loop.

## v18
- Music removed (js/music.js, audio/ and the sound button are gone; ignore the v17 notes).
- Loader exit: the logo winds up, arcs across the screen with a shine and docks into the header logo, which flashes as it lands. The header slides down and the hero fades in underneath.

## v19
- "The stories" spotlight image made smaller: max 440px wide (and never taller than ~70% of the screen), 4:5, centred in its column.
