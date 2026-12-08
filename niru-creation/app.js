{
/* ---------- Business details: change these before going live ---------- */
const CONFIG = {
  whatsapp: '919022398987',          // country code + number, digits only
  phoneShow: '+91 90223 98987',
  email: 'nirucreationofficial@gmail.com',
  instagram: 'niru_creationss',       // Instagram handle (without @); shows the Instagram card
  address: ['B/707 Krishna Kunj, Salasar Brij Bhoomi', 'Opposite Maxus Mall, Bhayander West', 'Thane 401101'],
  sample: false
};

const IMG = 'assets/img/';
/* Categories: id, name, short line, picture ('stone' draws the painted-stone illustration) */
const CATEGORIES = [
  ['bouquets', 'Chenille bouquets', 'Flowers that never wilt', 'lily-blush.jpg'],
  ['hampers', 'Chocolate hampers', 'Personalised with names and photos', 'hamper-girl.jpg'],
  ['baby', 'Baby shower', 'Favours, baskets and toppers', 'shower-pots.jpg'],
  ['sweets', 'Sweet treats', 'Pops, imli and candy favours', 'cherry-blast.jpg'],
  ['return', 'Return gifts', 'Kits, jars and favours in bulk', 'plaster-kits.jpg'],
  ['festive', 'Festive gift boxes', 'Diwali, Rakhi and more', 'diwali-cards.jpg'],
  ['stone', 'Stone painting', 'Hand-painted keepsakes', 'stone'],
  ['events', 'Event orders', 'Bulk orders for functions', 'p06.jpg']
];
/* Products: id, categories, photo, name, description, trending */
const PRODUCTS = [
  /* chenille bouquets */
  { id: 'flower-ball', cats: ['bouquets'], img: 'flower-ball.jpg', name: 'Hanging flower ball', desc: 'A round cluster of chenille lilies and blooms with pearl centres, made to hang or to hold.', hot: true },
  { id: 'lily-blush', cats: ['bouquets'], img: 'lily-blush.jpg', name: 'Blush lily bouquet', desc: 'Three pink lilies with lilac centres in a gold-edged pink wrap and a satin bow.' },
  { id: 'pink-lily', cats: ['bouquets'], img: 'pink-lily.jpg', name: 'Pink lily bouquet', desc: 'Pink-and-white lilies in a rose wrap with a satin bow and a green chenille stem.' },
  { id: 'noir', cats: ['bouquets'], img: 'lily-noir.jpg', name: 'Black and gold lily bouquet', desc: 'Pink lilies against a black wrap with gold trim and a pink satin bow.' },
  { id: 'lily-curl', cats: ['bouquets'], img: 'lily-curl.jpg', name: 'Lily bouquet with a black curl', desc: 'Pink-edged lilies, a black chenille swirl and a green leaf in a white-and-gold wrap.' },
  { id: 'lily-babypink', cats: ['bouquets'], img: 'lily-babypink.jpg', name: 'Baby pink lily bouquet', desc: 'Soft pink lilies with dark green curls in a white-and-gold wrap and a yellow bow.' },
  { id: 'candy-stripe', cats: ['bouquets'], img: 'candy-stripe.jpg', name: 'Candy-stripe bouquet', desc: 'Red-and-white striped blooms with white blossoms in a frosted wrap and red ribbon.' },
  { id: 'ruby', cats: ['bouquets'], img: 'gerbera-red.jpg', name: 'Ruby red bouquet', desc: 'Red-and-white gerberas with red berries in a gold-edged red wrap and a yellow bow.' },
  { id: 'sunflower', cats: ['bouquets'], img: 'sunflower-studio.jpg', name: 'Single sunflower bouquet', desc: 'One bright chenille sunflower in a crisp white wrap, tied with a yellow bow.' },
  { id: 'duo', cats: ['bouquets'], img: 'b-trio.jpg', name: 'Sunflower duo', desc: 'Two sunflowers with curled green leaves in a blush wrap and a golden ribbon.' },
  /* chocolate hampers */
  { id: 'hamper-girl', cats: ['hampers'], img: 'hamper-girl.jpg', name: 'Just For You hamper', desc: 'Chocolates, money rolls, blue roses and fairy lights with a personalised caricature topper.', hot: true },
  { id: 'hamper-pink', cats: ['hampers'], img: 'hamper-pink.jpg', name: 'Just For You hamper in pink', desc: 'The same hamper in blush pink: chocolates, money rolls, roses, fairy lights and a caricature topper.' },
  { id: 'panda', cats: ['hampers'], img: 'panda-bouquet.jpg', name: 'Panda chocolate bouquet', desc: 'Dairy Milk, KitKat, Ferrero and money rolls in a gingham box with a panda topper and a big bow.' },
  { id: 'hamper-duck', cats: ['hampers'], img: 'hamper-duck.jpg', name: 'Fairy-light chocolate bucket', desc: 'A glowing bucket of chocolates and money rolls with a cute character topper.' },
  { id: 'hamper-rakhi', cats: ['hampers', 'festive'], img: 'hamper-rakhi.jpg', name: 'Raksha Bandhan hamper', desc: 'Chocolates and flowers with a personalised photo cut-out and a Rakhi tag.' },
  { id: 'first-rakhi', cats: ['hampers', 'festive'], img: 'first-rakhi.jpg', name: 'First Raksha Bandhan hamper', desc: 'For a baby’s first Rakhi: hair clips, soft toys, chocolates and a personalised photo cut-out.' },
  { id: 'rakhi-basket', cats: ['hampers', 'festive'], img: 'rakhi-basket.jpg', name: 'Rakhi treat basket', desc: 'A cellophane-wrapped basket of chocolates, clay, treats and a teddy topper.' },
  /* baby shower */
  { id: 'shower-pots', cats: ['baby', 'return'], img: 'shower-pots.jpg', name: 'Baby shower flower pots', desc: 'Mini chenille flowers in woven pots with pink or blue "Baby Shower" bows.', hot: true },
  { id: 'gender-basket', cats: ['baby'], img: 'gender-basket.jpg', name: 'Boy or Girl? basket', desc: 'A net-trimmed basket of chocolates and treats with "Boy or Girl?", teddy and bottle toppers.' },
  { id: 'frock-favours', cats: ['baby', 'return'], img: 'frock-favours.jpg', name: 'Frock favours', desc: 'Little lace-paper frocks in pink, blue and yellow with a gold charm. Pretty baby shower favours.' },
  { id: 'shirt-tie', cats: ['baby', 'return'], img: 'shirt-tie.jpg', name: 'Shirt and tie favour', desc: 'Blue shirt-and-tie favour cards with a brooch on the tie and a "Baby Shower" tag.' },
  { id: 'toppers', cats: ['baby'], img: 'toppers.jpg', name: 'Baby shower toppers', desc: 'Cake and décor toppers: Baby Love, Boy or Girl?, booties, prams and teddies.' },
  { id: 'kits', cats: ['baby', 'return'], img: 'stationery-kits.jpg', name: 'Stationery favour kits', desc: 'Sketch pens, eraser and sharpener on a bottle-shaped "Baby Shower" card.' },
  /* sweet treats */
  { id: 'cherry-blast', cats: ['sweets', 'return'], img: 'cherry-blast.jpg', name: 'Cherry Berry Blast pops', desc: 'Chocolate lollipops with sprinkles, each tied with a pink bow and a label.', hot: true },
  { id: 'imli', cats: ['sweets', 'return'], img: 'imli-bombs.jpg', name: 'Imli bombs', desc: 'Tangy tamarind sweets in bow-tied packs with a Niru Creation label.', hot: true },
  { id: 'gemmy', cats: ['sweets', 'return'], img: 'gemmy-jars.jpg', name: 'Gemmy jars', desc: 'Mini glass jars of colourful gems with gold lids and pink twine bows.' },
  { id: 'fruit-mint', cats: ['sweets', 'return'], img: 'fruit-mint.jpg', name: 'Fruit Mint pops', desc: 'Pastel fruit-and-mint candy pops with sky-blue bows.' },
  { id: 'mango-tango', cats: ['sweets', 'return'], img: 'mango-tango.jpg', name: 'Mango Tango candies', desc: 'Mango candies on striped sticks in yellow-ribbon packs.' },
  { id: 'chocoswirl', cats: ['sweets', 'return'], img: 'chocoswirl.jpg', name: 'ChocoSwirl', desc: 'Chocolate-coated balls in clear packs with blue bows.' },
  { id: 'saunf-bliss', cats: ['sweets', 'return'], img: 'saunf-bliss.jpg', name: 'Saunf Bliss', desc: 'Colourful sugar-coated saunf in slim packs. A sweet after-meal favour.' },
  /* return gifts */
  { id: 'plaster-kits', cats: ['return'], img: 'plaster-kits.jpg', name: 'DIY plaster painting kit', desc: 'Four plaster shapes, paints and a brush in a window box. Garden, teddy, sea and sky themes.', hot: true },
  { id: 'pots', cats: ['return'], img: 'b-minipots.jpg', name: 'Mini flower pots', desc: 'Palm-sized gerbera and lavender pots. Easy, pretty return gifts.' },
  { id: 'stones', cats: ['stone', 'return'], img: 'stone', name: 'Hand-painted stones', desc: 'Pebbles painted with names, mandalas, flowers or quotes. Single keepsakes or sets for guests.', hot: true },
  /* festive */
  { id: 'diwali-cards', cats: ['festive'], img: 'diwali-cards.jpg', name: 'Diwali card-party box', desc: 'A deck of cards, playing-card cookies and a painted tin. Made for Diwali card parties.', hot: true },
  { id: 'diwali-kit', cats: ['festive', 'return'], img: 'diwali-kit.jpg', name: 'Kids’ Diwali painting kit', desc: 'Shapes to paint, paints, a chocolate and a character cut-out in a gift box.' },
  { id: 'candle-box', cats: ['festive'], img: 'candle-box.jpg', name: 'Candle gift box', desc: 'Two flower candles in ceramic bowls with a painted tin, in a window gift box.' },
  { id: 'candle-bowl', cats: ['festive', 'return'], img: 'candle-bowl.jpg', name: 'Flower candle bowl', desc: 'A wax candle in a pink ceramic bowl, topped with wax flowers and gold flakes.' }
];
const STONE_IDEAS = ['Name stones', 'Mandala stones', 'Flowers and leaves', 'Little creatures', 'Quote stones', 'Return-gift sets'];
const TRENDING = ['stones', 'plaster-kits', 'cherry-blast', 'hamper-girl', 'shower-pots', 'diwali-cards', 'flower-ball', 'imli'];
const HERO = [['lily-blush.jpg', 'Bouquets'], ['hamper-girl.jpg', 'Hampers'], ['shower-pots.jpg', 'Baby shower'], ['cherry-blast.jpg', 'Sweet treats'], ['flower-ball.jpg', 'Flower ball']];
const GALLERY = [
  ['bouquet-sofa.jpg', 'A day’s bouquet orders, lined up'], ['bouquet-lineup.jpg', 'The chenille bouquet collection'],
  ['hand-bouquet.jpg', 'A hand-held chenille bouquet'], ['hamper-duck.jpg', 'Fairy-light chocolate bucket'],
  ['p12.jpg', 'Bouquets and mini pots, ready for pickup'], ['hamper-rakhi.jpg', 'Raksha Bandhan hamper'],
  ['shower-pots-2.jpg', 'Baby shower flower pots'], ['p05.jpg', 'Baby shower hampers'],
  ['first-rakhi.jpg', 'First Raksha Bandhan hamper'], ['p08.jpg', 'Kids’ stationery kits'],
  ['candle-box.jpg', 'Candle gift box'], ['flower-ball.jpg', 'Hanging flower ball'],
  ['p03.jpg', 'Boy or Girl? hampers'], ['gemmy-jars.jpg', 'Gemmy jars'],
  ['panda-bouquet.jpg', 'Panda chocolate bouquet'], ['p06.jpg', 'A full baby shower order'],
  ['imli-bombs.jpg', 'Imli bombs'], ['p04.jpg', 'Flower pot favours']
];
/* Reviews: add real customer reviews here, newest first.
   Only add words a customer actually sent you, with their permission to show them.
   { name: 'Priya S.', place: 'Mira Road', product: 'Baby shower flower pots', stars: 5, text: 'What they wrote' } */
const REVIEWS = [];

const REELS = [
  ['v1.mp4', 'poster1.jpg', 'Baby shower hampers'], ['v2.mp4', 'poster2.jpg', 'Chocolate lollipops'],
  ['v3.mp4', 'poster3.jpg', 'Lollipop flavours', true], ['v4.mp4', 'poster4.jpg', 'Shirt and tie favours'],
  ['v5.mp4', 'poster5.jpg', 'Stationery kits'], ['v6.mp4', 'poster6.jpg', 'Favours, packed'],
  ['v7s.mp4', 'poster7.jpg', 'A whole order, start to finish']
];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toastEl = $('#toast');
let toastT;
const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2200); };

/* ---------- WhatsApp ---------- */
const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="currentColor"/><path d="M8.6 7.4c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.7 1.2 1.6 2.1 2.9 2.7.2.1.4.1.5 0l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.6.5-1.5.7-2.5.4-1.4-.4-3-1.3-4.3-2.7-1.2-1.3-1.9-2.6-2-3.6-.1-.9.1-1.7.6-2.4z" fill="var(--wa-bg,#1f9d55)"/></svg>';
document.querySelectorAll('[data-ico=wa]').forEach(s => { s.innerHTML = WA_ICON; });
const wa = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const askAbout = name => wa(`Hi Niru Creation! I'm interested in the *${name}*. Could you share the price, options and how soon it can be ready?`);
const HELLO = wa('Hi Niru Creation! I found you on your website and would like to place an order.');
['#navWa', '#heroWa', '#ctWa', '#fab'].forEach(s => { $(s).href = HELLO; });
$('#stoneWa').href = askAbout('hand-painted stones');
$('#lbWa').href = HELLO;
const waBtn = (p, cls = '') => `<a class="btn wa small ${cls}" href="${askAbout(p.name)}" target="_blank" rel="noopener"><span class="ico">${WA_ICON}</span><span class="tl">Enquire on WhatsApp</span><span class="ts">Enquire</span></a>`;

/* ---------- painted stones illustration ---------- */
const stones = (w = 600, h = 380) => {
  const peb = (x, y, rx, ry, rot, art, base) => `<g transform="translate(${x} ${y}) rotate(${rot})">
    <ellipse cx="6" cy="${ry * .78}" rx="${rx * .95}" ry="${ry * .3}" fill="#6b4d5f" opacity=".18"/>
    <path d="M${-rx} 0 C${-rx} ${-ry * 1.1} ${rx * .9} ${-ry * 1.15} ${rx} ${-ry * .1} C${rx * 1.05} ${ry * .9} ${-rx * .8} ${ry * 1.05} ${-rx} 0Z" fill="url(#rock)"/>
    <path d="M${-rx * .92} ${-ry * .1} C${-rx * .85} ${-ry * .85} ${rx * .55} ${-ry * 1} ${rx * .8} ${-ry * .45}" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>
    ${base ? `<path d="M${-rx * .82} 0 C${-rx * .82} ${-ry * .88} ${rx * .74} ${-ry * .92} ${rx * .82} ${-ry * .08} C${rx * .86} ${ry * .74} ${-rx * .66} ${ry * .86} ${-rx * .82} 0Z" fill="${base}"/>` : ''}${art}</g>`;
  const ring = (n, r, rad, col) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r * .82).toFixed(1)}" r="${rad}" fill="${col}"/>`; }).join('');
  const mandala = `<circle r="9" fill="#f4b400"/>` + ring(8, 20, 5, '#d23a73') + ring(14, 34, 4, '#2d6aa1') + ring(20, 48, 3.2, '#2f8a6e') + ring(26, 60, 2.4, '#f4b400');
  const flower = Array.from({ length: 6 }, (_, i) => `<ellipse rx="11" ry="24" cy="-22" fill="#f7b6cd" stroke="#d23a73" stroke-width="2.5" transform="rotate(${i * 60})"/>`).join('') + `<circle r="10" fill="#f4b400"/>` + `<path d="M-48 30 q20 -14 34 4" stroke="#2f8a6e" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const bug = `<path d="M-38 12 A38 38 0 0 1 38 12Z" fill="#e23d4f" stroke="#2b1a24" stroke-width="3"/><path d="M0 -26 V12" stroke="#2b1a24" stroke-width="3"/><circle cx="0" cy="-30" r="12" fill="#2b1a24"/><circle cx="-18" cy="-6" r="6" fill="#2b1a24"/><circle cx="18" cy="-6" r="6" fill="#2b1a24"/><circle cx="-10" cy="-18" r="4" fill="#2b1a24"/><circle cx="10" cy="-18" r="4" fill="#2b1a24"/><circle cx="-5" cy="-33" r="2.5" fill="#fff"/><circle cx="5" cy="-33" r="2.5" fill="#fff"/>`;
  const name = `<text y="8" text-anchor="middle" font-family="Great Vibes, cursive" font-size="40" fill="#fff">Riya</text>` + [-44, 44].map(x => `<path transform="translate(${x} -16) scale(.55)" d="M0 8 C-14 -4 -10 -16 0 -9 C10 -16 14 -4 0 8Z" fill="#f7b6cd"/>`).join('');
  const sun = Array.from({ length: 14 }, (_, i) => `<ellipse rx="6" ry="16" cy="-24" fill="#f7c531" stroke="#d99a00" stroke-width="2" transform="rotate(${i * 25.7})"/>`).join('') + `<circle r="14" fill="#5a3417"/>` + ring(10, 7, 1.8, '#8a5a2b');
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Hand-painted stones"><defs><linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e4e0"/><stop offset="1" stop-color="#bdb3ad"/></linearGradient></defs>
    ${peb(170, 120, 105, 82, -8, mandala, '#33172c')}${peb(430, 110, 88, 70, 10, name, '#2d6aa1')}${peb(110, 285, 78, 60, 6, bug, '')}${peb(300, 280, 92, 70, -4, flower, '#e2f0fc')}${peb(500, 290, 74, 58, 12, sun, '#2f8a6e')}</svg>`;
};
$('#stoneFig').innerHTML = stones();
$('#stoneIdeas').innerHTML = STONE_IDEAS.map(i => `<li>${i}</li>`).join('');

/* ---------- lightbox ---------- */
const lb = $('#lb');
let lbList = [], lbI = 0;
const lbShow = () => { const [src, cap, ask] = lbList[lbI]; $('#lbImg').src = src; $('#lbImg').alt = cap; $('#lbCap').textContent = cap; $('#lbWa').href = askAbout(ask || cap); };
const openLb = (list, i) => { lbList = list; lbI = i; lbShow(); if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); };
const stepLb = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
$('#lbPrev').onclick = () => stepLb(-1);
$('#lbNext').onclick = () => stepLb(1);
$('#lbClose').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); });

/* ---------- hero tags ---------- */
const DROP = [24, 34, 38, 34, 24];
const heroList = HERO.map(([f, c]) => [IMG + f, c]);
$('#heroTags').innerHTML = HERO.map(([f, c], i) => `<div class="tag" style="--m:${DROP[i]}px" data-i="${i}" role="button" tabindex="0" aria-label="View ${c}"><figure><img src="${IMG + f}" alt="${c}" ${i > 1 ? 'loading="lazy"' : ''}><figcaption>${c}</figcaption></figure></div>`).join('');
$('#heroTags').addEventListener('click', e => { const t = e.target.closest('.tag'); if (t) openLb(heroList, +t.dataset.i); });
$('#heroTags').addEventListener('keydown', e => { const t = e.target.closest('.tag'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLb(heroList, +t.dataset.i); } });

/* ---------- categories + collection ---------- */
const pic = (img, alt, lazy = true) => img === 'stone' ? `<div class="stonepic">${stones()}</div>` : `<img src="${IMG + img}" alt="${alt}" ${lazy ? 'loading="lazy"' : ''}>`;
$('#cats').innerHTML = CATEGORIES.map(([id, n, d, img]) => `<a href="${id === 'events' ? '#events' : id === 'stone' ? '#stone' : '#shop'}" data-c="${id}"><span class="cimg">${pic(img, '')}</span><b>${n}</b><span>${d}</span></a>`).join('');
let cat = 'all';
const FILTERS = [['all', 'All'], ...CATEGORIES.filter(c => c[0] !== 'events').map(c => [c[0], c[1]])];
const shown = () => PRODUCTS.filter(p => cat === 'all' || p.cats.includes(cat));
const catName = id => (CATEGORIES.find(c => c[0] === id) || [, ''])[1];
const card = (p, i, list) => `<article class="card">
    <button class="ph" data-i="${i}" data-list="${list}" aria-label="View ${p.name} larger" ${p.img === 'stone' ? 'disabled' : `style="--bg:url('${IMG + p.img}')"`}>${p.img === 'stone' ? pic('stone') : `<img src="${IMG + p.img}" alt="${p.name}" loading="lazy" onload="if(this.naturalWidth>this.naturalHeight*1.15)this.parentNode.classList.add('wide')">`}${p.hot ? '<span class="badge">Trending</span>' : ''}</button>
    <span class="cat">${catName(p.cats[0])}</span><h3>${p.name}</h3><p>${p.desc}</p>${waBtn(p)}</article>`;
const renderChips = () => { $('#chips').innerHTML = FILTERS.map(([id, n]) => `<button class="chip" aria-pressed="${id === cat}" data-c="${id}">${n}</button>`).join(''); };
/* show the first few designs, then a "Show all" button (fewer on phones) */
let showAll = false;
const firstFew = () => matchMedia('(max-width:600px)').matches ? 8 : 12;
const renderGrid = () => {
  const l = shown(), n = showAll ? l.length : Math.min(l.length, firstFew());
  $('#grid').innerHTML = l.slice(0, n).map((p, i) => card(p, i, 'shop')).join('');
  $('#count').textContent = `${l.length} ${l.length === 1 ? 'design' : 'designs'}${cat === 'all' ? '' : ' in ' + catName(cat)}`;
  $('#more').hidden = n >= l.length;
  $('#more').textContent = `Show all ${l.length} designs`;
};
$('#more').onclick = () => { showAll = true; renderGrid(); };
const setCat = c => { cat = c; showAll = false; renderChips(); renderGrid(); };
$('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) setCat(b.dataset.c); });
$('#cats').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('href') === '#shop') setCat(a.dataset.c); });
$('#locLinks').addEventListener('click', e => { const a = e.target.closest('a[data-c]'); if (a) setCat(a.dataset.c); });
const trendList = TRENDING.map(id => PRODUCTS.find(p => p.id === id));
$('#trow').innerHTML = trendList.map((p, i) => card(p, i, 'trend')).join('');
const openFrom = e => {
  const ph = e.target.closest('.ph'); if (!ph || ph.disabled) return;
  const src = ph.dataset.list === 'trend' ? trendList : shown();
  const l = src.filter(p => p.img !== 'stone');
  const p = src[+ph.dataset.i];
  openLb(l.map(x => [IMG + x.img, x.name, x.name]), l.indexOf(p));
};
$('#grid').addEventListener('click', openFrom);
$('#trow').addEventListener('click', openFrom);
const slide = (row, d) => { row.scrollBy({ left: d * (row.firstElementChild.offsetWidth + 20), behavior: 'smooth' }); };
$('#tPrev').onclick = () => slide($('#trow'), -1);
$('#tNext').onclick = () => slide($('#trow'), 1);
$('#trow').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') slide($('#trow'), -1); if (e.key === 'ArrowRight') slide($('#trow'), 1); });

/* ---------- bouquet builder ---------- */
const TYPES = [['lily', 'Lily', 'lilies'], ['rose', 'Rose', 'roses'], ['sunflower', 'Sunflower', 'sunflowers'], ['gerbera', 'Gerbera', 'gerberas'], ['tulip', 'Tulip', 'tulips'], ['mix', 'Mixed', 'mixed flowers']];
const PETALS = [['Rose pink', '#f06a9b'], ['Ruby red', '#d7263d'], ['Blush white', '#fbe3ec'], ['Lavender', '#a78bfa'], ['Sunny yellow', '#f7c531'], ['Sky blue', '#7cc0f2']];
const WRAPS = [['Frosted white', '#f6f6fa', '#e4e6ee', '#ffffff'], ['Blush pink', '#f7c6d6', '#fde3ec', '#e98aac'], ['Black and gold', '#1f1b22', '#34303a', '#d4a73a'], ['Coral red', '#e8484d', '#f47a72', '#ffd0a0'], ['Baby blue', '#bfe0f7', '#e2f1fc', '#8cc4f2']];
const RIBBONS = [['Pink', '#f29bbf'], ['Yellow', '#f4c430'], ['Lilac', '#c4a7f2'], ['Red', '#e23d4f'], ['White', '#ffffff']];
let cfg = { type: 'lily', col: 0, n: 5, wrap: 1, rib: 0, msg: '' };

const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.round(v * (1 - k)); return '#' + [f(n >> 16), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); };
const pipe = (d, fill, stroke, w) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${(w * .5).toFixed(1)}" stroke-dasharray="0.5 ${(w * 1.3).toFixed(1)}" stroke-linecap="round" opacity=".55"/>`;
const petal = (L, W) => `M0 0 C${-W} ${-L * .35} ${-W * .6} ${-L * .9} 0 ${-L} C${W * .6} ${-L * .9} ${W} ${-L * .35} 0 0Z`;
const ring = (k, step, off, fn) => Array.from({ length: k }, (_, i) => `<g transform="rotate(${off + i * step})">${fn(i)}</g>`).join('');

const FLOWER = {
  sunflower: r => ring(12, 30, 0, () => pipe(petal(r, r * .3), '#f7c531', '#d99a00', 3)) + ring(12, 30, 15, () => pipe(petal(r * .8, r * .26), '#fbd75a', '#d99a00', 2.5)) +
    `<circle r="${r * .38}" fill="#5a3417" stroke="#3b200c" stroke-width="3"/><circle r="${r * .24}" fill="none" stroke="#8a5a2b" stroke-width="${r * .18}" stroke-dasharray="1 4" stroke-linecap="round"/>`,
  lily: (r, c) => ring(6, 60, 0, () => pipe(petal(r * 1.05, r * .42), c, '#ffffff', 4)) + ring(6, 60, 30, () => `<path d="M0 0 L0 ${-r * .5}" stroke="#7a9a3a" stroke-width="2"/><circle cy="${-r * .52}" r="3" fill="#b5531d"/>`) + `<circle r="${r * .12}" fill="#cfe08a"/>`,
  rose: (r, c) => { const d = shade(c, .25); let p = ''; for (let a = 0; a < 6 * Math.PI; a += .3) { const rr = r * .82 * (1 - a / (6 * Math.PI)); p += (p ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); }
    return ring(5, 72, 0, () => pipe(`M0 0 C${-r * .7} ${-r * .3} ${-r * .6} ${-r} 0 ${-r} C${r * .6} ${-r} ${r * .7} ${-r * .3} 0 0Z`, shade(c, -.05), d, 3)) + `<circle r="${r * .7}" fill="${c}" stroke="${d}" stroke-width="3"/><path d="${p}" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`; },
  gerbera: (r, c) => ring(20, 18, 0, () => `<path d="M0 ${-r * .3} L0 ${-r}" stroke="${shade(c, .2)}" stroke-width="${r * .24}" stroke-linecap="round"/><path d="M0 ${-r * .3} L0 ${-r}" stroke="${c}" stroke-width="${r * .15}" stroke-linecap="round"/>`) + `<circle r="${r * .32}" fill="#e9b949" stroke="#7a5a12" stroke-width="3"/><circle r="${r * .16}" fill="#6b4a10"/>`,
  tulip: (r, c) => { const d = shade(c, .25); return pipe(`M${-r * .65} ${-r * .1} C${-r * .75} ${-r} ${-r * .15} ${-r * 1.05} 0 ${-r * .55} C${r * .15} ${-r * 1.05} ${r * .75} ${-r} ${r * .65} ${-r * .1} C${r * .55} ${r * .6} ${-r * .55} ${r * .6} ${-r * .65} ${-r * .1}Z`, c, d, 3.5) + pipe(`M0 ${r * .35} C${-r * .4} ${-r * .1} ${-r * .3} ${-r * .8} 0 ${-r * .95} C${r * .3} ${-r * .8} ${r * .4} ${-r * .1} 0 ${r * .35}Z`, shade(c, -.08), d, 3); }
};
const MIX = ['rose', 'lily', 'gerbera', 'sunflower', 'tulip'];

const draw = (o, small, anim) => {
  const n = o.n, col = PETALS[o.col][1], [, wf, wb, we] = WRAPS[o.wrap], rib = RIBBONS[o.rib][1];
  const T = { x: 200, y: 330 }, C = { x: 200, y: n === 1 ? 150 : 165 };
  const rx = n === 1 ? 0 : Math.min(118, 46 + n * 8), ry = rx * .6;
  const s = n === 1 ? 72 : Math.max(36, 66 - n * 2.6);
  const heads = Array.from({ length: n }, (_, i) => { const rr = Math.sqrt((i + .5) / n), a = i * 2.39996; return { x: C.x + Math.cos(a) * rr * rx, y: C.y + Math.sin(a) * rr * ry - (n > 1 ? 10 : 0), t: o.type === 'mix' ? MIX[i % MIX.length] : o.type, i }; }).sort((a, b) => a.y - b.y);
  const top = C.y - ry - s - 40;
  let g = `<rect width="400" height="440" fill="none"/>`;
  g += `<path d="M${T.x - 20} ${T.y} L${C.x - rx - s - 22} ${top + 30} Q${C.x} ${top - 40} ${C.x + rx + s + 22} ${top + 30} L${T.x + 20} ${T.y}Z" fill="${wb}" stroke="${we}" stroke-width="3" stroke-linejoin="round"/>`;
  const leaf = (x, y, a, L) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})">${pipe(petal(L, L * .28), 'none', '#2f8a6e', 6)}</g>`;
  g += leaf(C.x - rx - s * .55, C.y + 10, -48, 70) + leaf(C.x + rx + s * .55, C.y + 4, 44, 66) + leaf(C.x + 14, C.y - ry - s * .6, 12, 58);
  g += heads.map(h => `<path d="M${T.x} ${T.y} Q${(T.x + h.x) / 2} ${(T.y + h.y) / 2 + 20} ${h.x.toFixed(1)} ${h.y.toFixed(1)}" fill="none" stroke="#2f8a6e" stroke-width="6" stroke-linecap="round"/>`).join('');
  g += heads.map(h => `<g transform="translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${(h.i * 37) % 40 - 20})"><g class="${anim ? 'h' : ''}" style="animation-delay:${h.i * 40}ms">${FLOWER[h.t](s, h.t === 'sunflower' ? '#f7c531' : col)}</g></g>`).join('');
  const fy = C.y + Math.max(ry * .55, s * .55) + 18;
  g += `<path d="M${C.x - rx - s - 30} ${fy - 30} Q${C.x - 40} ${fy + 40} ${C.x} ${fy + 60} L${T.x - 26} ${T.y + 6} Z" fill="${wb}" stroke="${we}" stroke-width="3" stroke-linejoin="round"/>`;
  g += `<path d="M${C.x - rx - s - 20} ${fy} Q${C.x} ${fy + 70} ${C.x + rx + s + 20} ${fy} L${T.x + 26} ${T.y + 10} L${T.x + 16} 420 L${T.x - 16} 420 L${T.x - 26} ${T.y + 10}Z" fill="${wf}" stroke="${we}" stroke-width="3" stroke-linejoin="round"/>`;
  g += `<path d="M${C.x - rx * .3 - 10} ${fy + 30} L${T.x - 6} ${T.y + 4}" stroke="${we}" stroke-width="2" opacity=".6"/>`;
  const rd = shade(rib === '#ffffff' ? '#e8e8ee' : rib, .22), by = T.y + 18;
  g += `<path d="M${T.x} ${by} C${T.x - 30} ${by + 40} ${T.x - 40} ${by + 70} ${T.x - 52} ${by + 86}" fill="none" stroke="${rd}" stroke-width="10" stroke-linecap="round"/><path d="M${T.x} ${by} C${T.x + 25} ${by + 45} ${T.x + 45} ${by + 60} ${T.x + 50} ${by + 88}" fill="none" stroke="${rd}" stroke-width="10" stroke-linecap="round"/>`;
  g += `<path d="M${T.x - 3} ${by} C${T.x - 60} ${by - 46} ${T.x - 74} ${by + 14} ${T.x - 3} ${by}Z" fill="${rib}" stroke="${rd}" stroke-width="3"/><path d="M${T.x + 3} ${by} C${T.x + 60} ${by - 46} ${T.x + 74} ${by + 14} ${T.x + 3} ${by}Z" fill="${rib}" stroke="${rd}" stroke-width="3"/>`;
  g += `<rect x="${T.x - 28}" y="${by - 9}" width="56" height="18" rx="6" fill="${rib}" stroke="${rd}" stroke-width="3"/><circle cx="${T.x}" cy="${by}" r="8" fill="${rib}" stroke="${rd}" stroke-width="3"/>`;
  if (o.msg && !small) {
    const w = Math.min(200, Math.max(90, o.msg.length * 9 + 34));
    g += `<g transform="translate(${Math.min(T.x + 18, 368 - w)} ${by + 14}) rotate(-6)"><path d="M0 0 L22 28" stroke="${rd}" stroke-width="2"/><g transform="translate(16 28)"><path d="M0 8 L10 0 H${w} V36 H10 L0 28Z" fill="#fff" stroke="#e7c6d4" stroke-width="2"/><circle cx="11" cy="18" r="3" fill="#e7c6d4"/><text x="${(w + 18) / 2}" y="25" text-anchor="middle" font-family="Great Vibes, cursive" font-size="21" fill="#d23a73">${esc(o.msg)}</text></g></g>`;
  }
  return g;
};
const describe = o => {
  const t = TYPES.find(x => x[0] === o.type);
  const colour = o.type === 'sunflower' ? '' : PETALS[o.col][0].toLowerCase() + ' ';
  const what = o.n === 1 ? (o.type === 'mix' ? 'flower' : t[1].toLowerCase()) : t[2];
  return `${o.n} ${colour}${what} in a ${WRAPS[o.wrap][0].toLowerCase()} wrap with a ${RIBBONS[o.rib][0].toLowerCase()} ribbon`;
};
const ico = t => `<svg viewBox="-30 -30 60 60">${FLOWER[t === 'mix' ? 'gerbera' : t](t === 'mix' ? 22 : 24, t === 'sunflower' ? '#f7c531' : '#f06a9b')}</svg>`;
const renderCtrls = () => {
  $('#fType').innerHTML = TYPES.map(([k, l]) => `<button class="opt" aria-pressed="${cfg.type === k}" data-k="${k}">${ico(k)}${l}</button>`).join('');
  $('#fCol').innerHTML = PETALS.map(([l, c], i) => `<button class="sw" style="background:${c}" aria-pressed="${cfg.col === i}" data-k="${i}" aria-label="${l}" title="${l}"></button>`).join('');
  $('#fWrap').innerHTML = WRAPS.map(([l, f, , e], i) => `<button class="sw" style="background:linear-gradient(135deg,${f} 60%,${e} 60%)" aria-pressed="${cfg.wrap === i}" data-k="${i}" aria-label="${l}" title="${l}"></button>`).join('');
  $('#fRib').innerHTML = RIBBONS.map(([l, c], i) => `<button class="sw" style="background:${c}" aria-pressed="${cfg.rib === i}" data-k="${i}" aria-label="${l} ribbon" title="${l}"></button>`).join('');
  $('#colHint').hidden = cfg.type !== 'sunflower';
  $('#fCol').style.opacity = cfg.type === 'sunflower' ? .4 : 1;
};
let lastK = '';
const renderBq = () => {
  const k = cfg.type + cfg.n + cfg.col;
  $('#bq').innerHTML = draw(cfg, false, k !== lastK); lastK = k;
  $('#bqSum').textContent = describe(cfg).replace(/^./, c => c.toUpperCase());
  const st = $('#stems'); st.style.setProperty('--p', ((cfg.n - 1) / 11 * 100) + '%'); $('#stemsOut').textContent = cfg.n;
  $('#bqWa').href = wa(`Hi Niru Creation! I designed a bouquet on your website: *${describe(cfg)}*${cfg.msg ? `, with the tag "${cfg.msg}"` : ''}. Could you share the price and timing?`);
};
const pick = (sel, key, num) => $(sel).addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; cfg[key] = num ? +b.dataset.k : b.dataset.k; renderCtrls(); renderBq(); });
pick('#fType', 'type'); pick('#fCol', 'col', 1); pick('#fWrap', 'wrap', 1); pick('#fRib', 'rib', 1);
$('#stems').addEventListener('input', e => { cfg.n = +e.target.value; renderBq(); });
$('#tagMsg').addEventListener('input', e => { cfg.msg = e.target.value.slice(0, 22); renderBq(); });
$('#surprise').onclick = () => {
  const r = k => Math.floor(Math.random() * k);
  cfg = { ...cfg, type: TYPES[r(TYPES.length)][0], col: r(PETALS.length), n: 1 + r(12), wrap: r(WRAPS.length), rib: r(RIBBONS.length) };
  $('#stems').value = cfg.n; renderCtrls(); renderBq();
};

/* ---------- event orders ---------- */
const WANTS = ['Return gifts', 'Favours', 'Chocolate hampers', 'Bouquets', 'Painted stones', 'Gift boxes'];
$('#eWants').innerHTML = WANTS.map((w, i) => `<label class="ck"><input type="checkbox" id="ew${i}" value="${w}"><span>${w}</span></label>`).join('');
const niceDate = v => { if (!v) return ''; const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
$('#evForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#eName').value.trim();
  if (!name) { $('#eName').focus(); toast('Please add your name'); return; }
  const wants = [...document.querySelectorAll('#eWants input:checked')].map(i => i.value);
  const v = id => $(id).value.trim();
  const msg = [
    'Hi Niru Creation! I would like to place an *event order*.', '',
    'Name: ' + name,
    'Event: ' + $('#eType').value,
    v('#eDate') && 'Date: ' + niceDate(v('#eDate')),
    v('#eQty') && 'Guests: ' + v('#eQty'),
    v('#eCity') && 'City: ' + v('#eCity'),
    v('#eBudget') && 'Budget: ' + v('#eBudget'),
    wants.length && 'Interested in: ' + wants.join(', '),
    v('#eMsg') && 'Theme / notes: ' + v('#eMsg')
  ].filter(Boolean).join('\n');
  const url = wa(msg);
  const done = $('#evDone');
  done.hidden = false;
  done.innerHTML = `<b>Your enquiry is ready.</b><span class="hint">If WhatsApp didn't open, tap the button below and press send.</span><div class="cta"><a class="btn wa" href="${url}" target="_blank" rel="noopener"><span class="ico">${WA_ICON}</span>Open WhatsApp</a></div>`;
  const w = window.open(url, '_blank', 'noopener');
  if (!w) done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* ---------- reels ---------- */
const play = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="rgba(255,255,255,.9)"/><path d="M26 20l18 12-18 12z" fill="#d23a73"/></svg>';
$('#reels').innerHTML = REELS.map(([v, p, c, w]) => `<div class="reel${w ? ' wide' : ''}"><video src="assets/video/${v}" poster="assets/video/${p}" preload="none" playsinline muted loop></video><button aria-label="Play: ${c}">${play}<span>${c}</span></button></div>`).join('');
$('#reels').addEventListener('click', e => {
  const r = e.target.closest('.reel'); if (!r) return;
  const v = r.querySelector('video');
  document.querySelectorAll('.reel').forEach(o => { if (o !== r) { o.querySelector('video').pause(); o.classList.remove('playing'); } });
  if (v.paused) { const pr = v.play(); if (pr) pr.catch(() => {}); r.classList.add('playing'); } else { v.pause(); r.classList.remove('playing'); }
});
$('#rPrev').onclick = () => slide($('#reels'), -1);
$('#rNext').onclick = () => slide($('#reels'), 1);

/* ---------- gallery ---------- */
const galList = GALLERY.map(([f, c]) => [IMG + f, c]);
$('#gal').innerHTML = GALLERY.map(([f, c], i) => `<button data-i="${i}" ${i >= 8 ? 'class="extra"' : ''} aria-label="View: ${c}"><img src="${IMG + f}" alt="${c}" loading="lazy"></button>`).join('');
$('#galMore').onclick = () => { $('#gal').classList.remove('clip'); $('#galMore').hidden = true; };
$('#gal').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openLb(galList, +b.dataset.i); });

/* ---------- contact ---------- */
const ph = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="var(--rose)"/><path d="M16 13h4l2 5-2.5 1.5a11 11 0 0 0 5 5L26 22l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 14 15a2 2 0 0 1 2-2z" fill="#fff"/></svg>';
const em = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="var(--skyd)"/><rect x="12" y="15" width="20" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M12 16l10 7 10-7" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
const ig = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#e0679a"/><rect x="13" y="13" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="22" cy="22" r="4.2" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="27.3" cy="16.7" r="1.3" fill="#fff"/></svg>';
const wac = `<span class="wac">${WA_ICON}</span>`;
const pin = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="var(--leaf)"/><path d="M22 12a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="22" cy="19" r="2.6" fill="#fff"/></svg>';
$('#ways').innerHTML = `<a href="${HELLO}" target="_blank" rel="noopener">${wac}<span>WhatsApp<small>${CONFIG.phoneShow}</small></span></a>
  <a href="tel:+${CONFIG.whatsapp}">${ph}<span>Call<small>${CONFIG.phoneShow}</small></span></a>
  ${CONFIG.email ? `<a class="mail" href="mailto:${CONFIG.email}">${em}<span>Email<small>${CONFIG.email}</small></span></a>` : ''}
  ${CONFIG.instagram ? `<a class="ig" href="https://www.instagram.com/${CONFIG.instagram}/" target="_blank" rel="noopener">${ig}<span>Instagram<small>@${CONFIG.instagram}</small></span></a>` : ''}
  ${CONFIG.address ? `<a class="addr" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.address.join(', '))}" target="_blank" rel="noopener">${pin}<span>Visit or collect<small>${CONFIG.address.join('<br>')}</small></span></a>` : ''}`;

/* contact form: WhatsApp or email */
let ctVia = 'wa';
$('#ctForm').addEventListener('click', e => { const b = e.target.closest('button[type=submit]'); if (b) ctVia = b.value; });
$('#ctForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  if (!v('#cName')) { $('#cName').focus(); toast('Please add your name'); return; }
  if (!v('#cMsg')) { $('#cMsg').focus(); toast('Please write a message'); return; }
  const lines = ['Name: ' + v('#cName'), v('#cPhone') && 'Phone: ' + v('#cPhone'), v('#cEmail') && 'Email: ' + v('#cEmail'), 'About: ' + $('#cAbout').value].filter(Boolean).concat('', v('#cMsg'));
  const url = ctVia === 'mail'
    ? `mailto:${CONFIG.email}?subject=${encodeURIComponent('Website enquiry: ' + $('#cAbout').value)}&body=${encodeURIComponent('Hi Niru Creation,\n\n' + lines.join('\n'))}`
    : wa('Hi Niru Creation! I have a question.\n\n' + lines.join('\n'));
  const done = $('#ctDone');
  done.hidden = false;
  done.innerHTML = ctVia === 'mail'
    ? `<b>Your email is ready.</b><span class="hint">If your email app didn't open, write to <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.</span>`
    : `<b>Your message is ready.</b><span class="hint">If WhatsApp didn't open, tap the button below and press send.</span><div class="cta"><a class="btn wa" href="${url}" target="_blank" rel="noopener"><span class="ico">${WA_ICON}</span>Open WhatsApp</a></div>`;
  if (ctVia === 'mail') location.href = url;
  else if (!window.open(url, '_blank', 'noopener')) done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* ---------- nav ---------- */
$('#menuBtn').onclick = () => { const l = $('#links'), o = !l.classList.contains('open'); l.classList.toggle('open', o); $('#menuBtn').setAttribute('aria-expanded', o); };
$('#links').addEventListener('click', e => { if (e.target.closest('a')) { $('#links').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', false); } });
$('#yr').textContent = new Date().getFullYear();

renderChips(); renderGrid(); renderCtrls(); renderBq();

/* ---------- reviews ---------- */
const starRow = n => `<span class="stars" aria-label="${n} out of 5 stars">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
if (REVIEWS.length) {
  $('#rvGrid').innerHTML = REVIEWS.map(r => `<figure class="rv">${starRow(r.stars || 5)}<blockquote>${esc(r.text)}</blockquote><figcaption><b>${esc(r.name)}</b>${r.place ? ', ' + esc(r.place) : ''}${r.product ? `<small>${esc(r.product)}</small>` : ''}</figcaption></figure>`).join('');
} else {
  $('#rvGrid').hidden = true;
  $('#rvLede').textContent = 'Every order is made by hand. Reviews from our customers will appear here soon.';
}
$('#rvWa').href = wa('Hi Niru Creation! Here is my review of my order:\n\nWhat I ordered: \nMy rating (out of 5): \nWhat I thought: \n\nYou can / can\'t show this on your website.');

/* ---------- bottom-left pop-ups: real reviews and trending pieces ---------- */
const NUDGES = [
  ...REVIEWS.map(r => ({ tag: '★'.repeat(r.stars || 5) + ' Customer review', title: r.name + (r.place ? ', ' + r.place : ''), text: '“' + (r.text.length > 90 ? r.text.slice(0, 88) + '…' : r.text) + '”', href: '#reviews', img: (PRODUCTS.find(p => p.name === r.product) || {}).img })),
  ...TRENDING.map(id => PRODUCTS.find(p => p.id === id)).filter(p => p && p.img !== 'stone').map(p => ({ tag: 'Trending now', title: p.name, text: 'Tap to ask about it on WhatsApp', href: askAbout(p.name), img: p.img })),
  { tag: 'Event orders', title: 'Planning a function?', text: 'Favours and hampers in bulk, made to your theme', href: '#events', img: 'p06.jpg' }
];
const NUDGE_SHOW = 5000, NUDGE_GAP = 3000;   // on screen for 5 s, then 3 s before the next one
let nIdx = 0, nTimer;
const nudge = $('#nudge');
const showNudge = () => {
  if (sessionStorage.getItem('nudgeOff')) return;
  const n = NUDGES[nIdx++ % NUDGES.length];
  $('#nudgeTag').textContent = n.tag; $('#nudgeTitle').textContent = n.title; $('#nudgeText').textContent = n.text;
  const img = $('#nudgeImg'); img.hidden = !n.img; if (n.img) img.src = IMG + n.img;
  const link = $('#nudgeLink'); link.href = n.href;
  if (n.href.startsWith('#')) link.removeAttribute('target'); else link.target = '_blank';
  nudge.hidden = false; requestAnimationFrame(() => nudge.classList.add('on'));
  nTimer = setTimeout(() => { nudge.classList.remove('on'); nTimer = setTimeout(showNudge, NUDGE_GAP); }, NUDGE_SHOW);
};
$('#nudgeX').onclick = () => { clearTimeout(nTimer); nudge.classList.remove('on'); sessionStorage.setItem('nudgeOff', '1'); };
nudge.addEventListener('mouseenter', () => clearTimeout(nTimer));
nudge.addEventListener('mouseleave', () => { nTimer = setTimeout(() => { nudge.classList.remove('on'); nTimer = setTimeout(showNudge, NUDGE_GAP); }, 2000); });
setTimeout(showNudge, 4000);
}
