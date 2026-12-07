{
/* ---------- Business details: change these before going live ---------- */
const CONFIG = {
  whatsapp: '919876543210',          // country code + number, digits only
  phoneShow: '+91 98765 43210',
  email: 'hello@nirucreation.in',
  instagram: 'nirucreation',
  sample: true                       // set to false once the details above are real
};

const IMG = 'assets/img/';
const CATS = ['All', 'Bouquets', 'Baby shower', 'Return gifts', 'Chocolates'];
const PRODUCTS = [
  { id: 'sunflower', cat: 'Bouquets', img: 'b-sunflower.jpg', name: 'Single sunflower bouquet', desc: 'One bright chenille sunflower in a crisp white wrap, tied with a yellow satin bow.' },
  { id: 'duo', cat: 'Bouquets', img: 'b-trio.jpg', name: 'Sunflower duo', desc: 'Two sunflowers with curled green leaves in a blush wrap and a golden ribbon.' },
  { id: 'blush-lily', cat: 'Bouquets', img: 'b-whitelily.jpg', name: 'Blush lily bouquet', desc: 'Pale pink lilies on green chenille stems, finished with a yellow bow.' },
  { id: 'stargazer', cat: 'Bouquets', img: 'b-pinklily.jpg', name: 'Stargazer lily bouquet', desc: 'Pink stargazer lilies edged in white, layered in coral mesh with a pink ribbon.' },
  { id: 'noir', cat: 'Bouquets', img: 'b-blacklily.jpg', name: 'Black and gold lily bouquet', desc: 'Pink lilies against a black wrap with gold trim and a lilac ribbon.' },
  { id: 'ruby', cat: 'Bouquets', img: 'b-red.jpg', name: 'Ruby red bouquet', desc: 'Red and white blooms in layered red mesh, tied with a yellow bow.' },
  { id: 'candy', cat: 'Bouquets', img: 'b-carnation.jpg', name: 'Candy-stripe bouquet', desc: 'Red-and-white striped flowers with small white blossoms in a frosted wrap.' },
  { id: 'pots', cat: 'Return gifts', img: 'b-minipots.jpg', name: 'Mini flower pots', desc: 'Palm-sized gerbera and lavender pots. Easy, pretty return gifts for any function.' },
  { id: 'hamper', cat: 'Baby shower', img: 'p03.jpg', name: 'Boy or Girl? hamper', desc: 'Baskets of chocolates and treats with "Boy or Girl?" and teddy toppers, wrapped in pink net.' },
  { id: 'pot-favour', cat: 'Baby shower', img: 'p04.jpg', name: 'Baby shower flower favour', desc: 'A single chenille lily in a little pot with a "Baby Shower" tag, made in sets for guests.' },
  { id: 'shirt-tie', cat: 'Baby shower', img: 'p09.jpg', name: 'Shirt and tie favour', desc: 'Blue shirt-and-tie favour cards with a brooch on the tie and a "Baby Shower" tag.' },
  { id: 'kits', cat: 'Return gifts', img: 'p10.jpg', name: 'Kids’ stationery kit', desc: 'Sketch pens, stamps, eraser and sharpener on a bottle-shaped card with a ribbon.' },
  { id: 'pops', cat: 'Chocolates', img: '../video/poster3.jpg', name: 'Chocolate lollipops', desc: 'Flavoured chocolate pops in packs, like Cherry Berry Blast, Mango Tango and Fruit Mix.' }
];
const HERO = [
  ['b-trio.jpg', 'Sunflowers'], ['p05.jpg', 'Baby shower'], ['b-pinklily.jpg', 'Lilies'],
  ['p10.jpg', 'Return gifts'], ['b-carnation.jpg', 'Bouquets']
];
const OCCASIONS = [
  ['Baby shower', 'p05.jpg', 'Hampers, favours and toppers'],
  ['Birthday', 'p11.jpg', 'Return-gift kits and chocolate pops'],
  ['Wedding or haldi', 'b-whitelily.jpg', 'Bouquets and guest favours'],
  ['Festival', 'b-trio.jpg', 'Gift bouquets and hampers'],
  ['Corporate gifting', 'b-blacklily.jpg', 'Matching sets with your tags']
];
const GALLERY = [
  ['p12.jpg', 'Bouquets and mini pots, ready for pickup'], ['p05.jpg', 'Baby shower hampers'],
  ['p08.jpg', 'Kids’ stationery kits'], ['p04.jpg', 'Flower pot favours'],
  ['p09.jpg', 'Shirt and tie favours'], ['p03.jpg', 'Hampers lined up for a baby shower'],
  ['p06.jpg', 'A full baby shower order'], ['p10.jpg', 'Stationery return gifts'],
  ['p01.jpg', 'Boy or Girl? hampers'], ['p07.jpg', 'Shirt and tie favours, packed'],
  ['p11.jpg', 'Kits ready to go']
];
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

/* ---------- enquiry list ---------- */
let bag = [];
try { bag = JSON.parse(localStorage.getItem('niru-enquiry') || '[]').filter(x => x && (PRODUCTS.some(p => p.id === x.id) || x.cfg)); } catch (e) { bag = []; }
const save = () => { try { localStorage.setItem('niru-enquiry', JSON.stringify(bag)); } catch (e) {} };
const inBag = id => bag.some(x => x.id === id);
const prod = id => PRODUCTS.find(p => p.id === id);

/* ---------- lightbox ---------- */
const lb = $('#lb');
let lbList = [], lbI = 0;
const lbShow = () => { const [src, cap] = lbList[lbI]; $('#lbImg').src = src; $('#lbImg').alt = cap; $('#lbCap').textContent = cap; };
const openLb = (list, i) => { lbList = list; lbI = i; lbShow(); if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); };
const stepLb = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
$('#lbPrev').onclick = () => stepLb(-1);
$('#lbNext').onclick = () => stepLb(1);
$('#lbClose').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); });

/* ---------- hero tags ---------- */
const heroList = HERO.map(([f, c]) => [IMG + f, c]);
const DROP = [24, 34, 38, 34, 24];
$('#heroTags').innerHTML = HERO.map(([f, c], i) => `<div class="tag" style="--m:${DROP[i]}px" data-i="${i}" role="button" tabindex="0" aria-label="View ${c}"><figure><img src="${IMG + f}" alt="${c}" ${i > 1 ? 'loading="lazy"' : ''}><figcaption>${c}</figcaption></figure></div>`).join('');
$('#heroTags').addEventListener('click', e => { const t = e.target.closest('.tag'); if (t) openLb(heroList, +t.dataset.i); });
$('#heroTags').addEventListener('keydown', e => { const t = e.target.closest('.tag'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLb(heroList, +t.dataset.i); } });

/* ---------- collection ---------- */
let cat = 'All';
const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const plus = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const renderChips = () => {
  $('#chips').innerHTML = CATS.map(c => `<button class="chip" aria-pressed="${c === cat}" data-c="${c}">${c}</button>`).join('');
};
const shown = () => PRODUCTS.filter(p => cat === 'All' || p.cat === cat);
const renderGrid = () => {
  const list = shown();
  $('#grid').innerHTML = list.map((p, i) => `<article class="card">
      <button class="ph" data-i="${i}" aria-label="View ${p.name} larger"><img src="${IMG + p.img}" alt="${p.name}" loading="lazy"></button>
      <span class="cat">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p>
      <button class="btn small ${inBag(p.id) ? '' : 'ghost'} add" data-id="${p.id}" aria-pressed="${inBag(p.id)}">${inBag(p.id) ? check + 'Added' : plus + 'Add to enquiry'}</button>
    </article>`).join('') || '<p class="empty">Nothing here yet.</p>';
};
$('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; renderChips(); renderGrid(); });
$('#grid').addEventListener('click', e => {
  const ph = e.target.closest('.ph');
  if (ph) { const l = shown(); openLb(l.map(p => [IMG + p.img, p.name]), +ph.dataset.i); return; }
  const a = e.target.closest('.add');
  if (!a) return;
  const id = a.dataset.id;
  if (inBag(id)) { bag = bag.filter(x => x.id !== id); toast('Removed from your enquiry'); }
  else { bag.push({ id, qty: 1 }); toast('Added to your enquiry'); }
  sync();
});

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
$('#addBq').onclick = () => { bag.push({ id: 'bq' + Date.now(), qty: 1, cfg: { ...cfg } }); sync(); toast('Your bouquet is in the enquiry'); };

/* ---------- occasions, reels, gallery ---------- */
$('#occ').innerHTML = OCCASIONS.map(([n, f, d]) => `<a href="#contact" data-o="${n}"><img src="${IMG + f}" alt="" loading="lazy"><div><b>${n}</b><span>${d}</span></div></a>`).join('');
$('#occ').addEventListener('click', e => { const a = e.target.closest('a'); if (a) $('#fOcc').value = a.dataset.o; });

const play = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="rgba(255,255,255,.9)"/><path d="M26 20l18 12-18 12z" fill="#d23a73"/></svg>';
$('#reels').innerHTML = REELS.map(([v, p, c, w]) => `<div class="reel${w ? ' wide' : ''}"><video src="assets/video/${v}" poster="assets/video/${p}" preload="none" playsinline muted loop></video><button aria-label="Play: ${c}">${play}<span>${c}</span></button></div>`).join('');
$('#reels').addEventListener('click', e => {
  const r = e.target.closest('.reel'); if (!r) return;
  const v = r.querySelector('video');
  document.querySelectorAll('.reel').forEach(o => { if (o !== r) { o.querySelector('video').pause(); o.classList.remove('playing'); } });
  if (v.paused) { const pr = v.play(); if (pr) pr.catch(() => {}); r.classList.add('playing'); } else { v.pause(); r.classList.remove('playing'); }
});
const scrollReels = d => { const row = $('#reels'); row.scrollBy({ left: d * (row.firstElementChild.offsetWidth + 18), behavior: 'smooth' }); };
$('#rPrev').onclick = () => scrollReels(-1);
$('#rNext').onclick = () => scrollReels(1);
$('#reels').tabIndex = 0;
$('#reels').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') scrollReels(-1); if (e.key === 'ArrowRight') scrollReels(1); });

const galList = GALLERY.map(([f, c]) => [IMG + f, c]);
$('#gal').innerHTML = GALLERY.map(([f, c], i) => `<button data-i="${i}" aria-label="View: ${c}"><img src="${IMG + f}" alt="${c}" loading="lazy"></button>`).join('');
$('#gal').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openLb(galList, +b.dataset.i); });

/* ---------- drawer ---------- */
const drawer = $('#drawer'), scrim = $('#scrim');
const openDrawer = on => { drawer.classList.toggle('open', on); scrim.classList.toggle('on', on); drawer.setAttribute('aria-hidden', !on); if (on) $('#closeDrawer').focus(); };
$('#bagBtn').onclick = () => openDrawer(true);
$('#closeDrawer').onclick = () => openDrawer(false);
scrim.onclick = () => openDrawer(false);
$('#toForm').onclick = () => openDrawer(false);
$('#clearBag').onclick = () => { bag = []; sync(); toast('Enquiry list cleared'); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) openDrawer(false); });
const label = x => x.cfg ? 'Custom bouquet' : prod(x.id).name;
const renderBag = () => {
  $('#bagCount').textContent = bag.reduce((a, x) => a + x.qty, 0);
  $('#bagList').innerHTML = bag.length ? bag.map((x, i) => `<li>
      ${x.cfg ? `<svg class="bq" viewBox="60 20 280 420">${draw(x.cfg, true)}</svg>` : `<img src="${IMG + prod(x.id).img}" alt="">`}
      <div><b>${esc(label(x))}</b>${x.cfg ? `<small>${esc(describe(x.cfg))}${x.cfg.msg ? `, tag: “${esc(x.cfg.msg)}”` : ''}</small>` : `<small>${prod(x.id).cat}</small>`}
        <div class="qty"><button data-a="-" data-i="${i}" aria-label="Fewer">&minus;</button><input type="number" min="1" value="${x.qty}" data-i="${i}" aria-label="Quantity"><button data-a="+" data-i="${i}" aria-label="More">+</button></div></div>
      <button class="x" data-a="x" data-i="${i}" aria-label="Remove">&times;</button></li>`).join('')
    : '<li style="display:block;color:var(--soft);border:0;padding-top:24px">Nothing yet. Tap “Add to enquiry” on anything you like, or design your own bouquet.</li>';
  $('#picked').innerHTML = bag.length ? bag.map(x => `<span>${esc(label(x))} × ${x.qty}</span>`).join('') : '<span>Nothing added yet, that’s fine. Just describe what you need.</span>';
};
$('#bagList').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const i = +b.dataset.i, a = b.dataset.a;
  if (a === 'x') bag.splice(i, 1); else bag[i].qty = Math.max(1, bag[i].qty + (a === '+' ? 1 : -1));
  sync();
});
$('#bagList').addEventListener('change', e => { if (e.target.matches('input')) { bag[+e.target.dataset.i].qty = Math.max(1, Math.round(+e.target.value) || 1); sync(); } });
const sync = () => { save(); renderBag(); renderGrid(); };

/* ---------- contact ---------- */
const wa = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#25a95f"/><path d="M13 31l1.6-5A9 9 0 1 1 18 29.5z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg>';
const ph = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="var(--rose)"/><path d="M16 13h4l2 5-2.5 1.5a11 11 0 0 0 5 5L26 22l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 14 15a2 2 0 0 1 2-2z" fill="#fff"/></svg>';
const em = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="var(--skyd)"/><rect x="12" y="15" width="20" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M12 16l10 7 10-7" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
const ig = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#e0679a"/><rect x="13" y="13" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="22" cy="22" r="4.2" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="27.3" cy="16.7" r="1.3" fill="#fff"/></svg>';
$('#ways').innerHTML = `<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${wa}WhatsApp ${CONFIG.phoneShow}</a>
  <a href="tel:+${CONFIG.whatsapp}">${ph}Call ${CONFIG.phoneShow}</a>
  <a href="mailto:${CONFIG.email}">${em}${CONFIG.email}</a>
  <a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">${ig}@${CONFIG.instagram}</a>`;
$('#sampleNote').hidden = !CONFIG.sample;

const niceDate = v => { if (!v) return ''; const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName').value.trim();
  if (!name) { $('#fName').focus(); toast('Please add your name'); return; }
  const lines = [
    'Hello Niru Creation! I would like to enquire.', '',
    'Name: ' + name,
    $('#fPhone').value.trim() && 'Phone: ' + $('#fPhone').value.trim(),
    'Occasion: ' + $('#fOcc').value,
    $('#fDate').value && 'Date needed: ' + niceDate($('#fDate').value),
    'Quantity: ' + ($('#fQty').value || 1),
    $('#fBudget').value.trim() && 'Budget: ' + $('#fBudget').value.trim(),
    bag.length && '\nItems:\n' + bag.map(x => '- ' + label(x) + ' x ' + x.qty + (x.cfg ? ' (' + describe(x.cfg) + (x.cfg.msg ? ', tag: "' + x.cfg.msg + '"' : '') + ')' : '')).join('\n'),
    $('#fMsg').value.trim() && '\nMessage: ' + $('#fMsg').value.trim()
  ].filter(Boolean).join('\n');
  const done = $('#done');
  done.hidden = false;
  done.innerHTML = `<b>Your message is ready.</b><span class="hint">Tap below to open WhatsApp with it filled in, then press send.</span>
    <div class="cta"><a class="btn" id="waGo" target="_blank" rel="noopener">${wa.replace('viewBox', 'width="22" height="22" viewBox')}Open WhatsApp</a><button type="button" class="btn ghost" id="copyMsg">Copy message</button><a class="btn ghost" id="mailGo">Email instead</a></div>`;
  $('#waGo').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines)}`;
  $('#mailGo').href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Enquiry from ' + name)}&body=${encodeURIComponent(lines)}`;
  $('#copyMsg').onclick = () => { navigator.clipboard?.writeText(lines).then(() => toast('Message copied'), () => toast('Copy not allowed here')); };
  done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* ---------- nav ---------- */
$('#menuBtn').onclick = () => { const l = $('#links'), o = !l.classList.contains('open'); l.classList.toggle('open', o); $('#menuBtn').setAttribute('aria-expanded', o); };
$('#links').addEventListener('click', e => { if (e.target.closest('a')) { $('#links').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', false); } });
$('#yr').textContent = new Date().getFullYear();

renderChips(); renderGrid(); renderCtrls(); renderBq(); renderBag();
}
