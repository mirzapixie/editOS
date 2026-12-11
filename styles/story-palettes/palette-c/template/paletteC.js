// Palette C · "Storybook History" (decoded from reel 3). Pure function of t: renderFrame(t) draws frame t alone.
// Layout numbers are canvas px (1080×1920) = reference native px × 1.5, read from director/sheets.
// Timing is in REFERENCE FRAMES (F). A time map turns our time into F so hits land on our VO words.
// Everything a job swaps lives in CONTENT (words, assets, brand); everything measured lives here + blueprint.json.
'use strict';
const W = 1080, H = 1920;

// ---------- theme (measured on reel-3 pixels; product can add more themes) ----------
const THEMES = {
  sepia: { shadow:'#160B06', woodDark:'#3B2518', woodMid:'#61402D', woodLight:'#8C6349', plaster:'#795030',
    plasterLight:'#A57348', parchment:'#96744C', parchmentLight:'#BB976D', paper:'#E5B484', plaqueTan:'#C1884D',
    ink:'#221409', titleInk:'#100A05', red:'#911A14', redSmall:'#960D10', slate:'#4A5048', gold:'#C8962E',
    goldLight:'#F0CF7A', goldDark:'#5E3E0E', bw:'#DDDCDB', flash:'#FFFFFF', vignette:0.78 },
  // Product presets re-skin the same edit (see master prompt §6). Same roles, other colours.
  gold: { shadow:'#0B0A08', woodDark:'#1A160F', woodMid:'#2A2318', woodLight:'#4A3B22', plaster:'#2A2318',
    plasterLight:'#4A3B22', parchment:'#3A3020', parchmentLight:'#5A4A2A', paper:'#EFA01E', plaqueTan:'#FCB318',
    ink:'#141414', titleInk:'#F1ECE2', red:'#F17C04', redSmall:'#F17C04', slate:'#1E1B16', gold:'#EFA01E',
    goldLight:'#FCB318', goldDark:'#CA5900', bw:'#F1ECE2', flash:'#FCB318', vignette:0.85 },
};

// ---------- deterministic helpers ----------
function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const ramp = (F, a, b) => clamp((F - a) / (b - a));           // 0→1 between ref frames a..b
const easeOut = p => 1 - Math.pow(1 - p, 3);
const easeInOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); const f = c => clamp(Math.round(c * k), 0, 255);
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }

// Measured 2-frame LUTs (blueprint.curves overrides). Sampled linearly.
const CURVES = {
  C_SETTLE: [0, .251, .464, .637, .78, .78, .893, .974, 1.021, 1.021, 1.068, 1.107, 1.12, 1.116, 1.116, 1.1, 1.091, 1.074, 1.051, 1.051, 1.003, .998, .989, .998, .998, 1.005, 1.009, 1.009, 1.01, 1.01, 1.008, 1, 1],
  C_CRASH: [0, .277, .277, .479, .625, .732, .814, .814, .872, .902, .916, .877, .877, .881, .873, .871, .872, .872, .872, .872, .872, .873, .873, .874, .874, .87, .877, .877, 1],
  C_TILT_OVERSHOOT: [0, .367, .367, .602, .757, .869, .955, .955, 1.022, 1.079, 1.128, 1.168, 1.168, 1.202, 1.224, 1.231, 1.24, 1.24, 1.246, 1.252, 1.259, 1.276, 1.276, 1.281, 1.286, 1.289, 1.28, 1.28, 1.263, 1.234, 1.186, 1.186, 1.111, 1],
  C_PUSH_EASE: [0, .33, .33, .512, .623, .699, .757, .757, .792, .8, .811, .811, .811, .81, .825, .853, .853, .881, .904, .922, .937, .937, .949, .96, .968, .974, .974, .98, .984, .987, .991, .991, .993, .996, .998, 1, 1],
  C_WHIP_IN: [0, .265, .474, .67, .865, .865, 1],
};
function lut(name, p) {
  const L = (window.BP && BP.curves && BP.curves[name]) || CURVES[name]; p = clamp(p) * (L.length - 1);
  const i = Math.floor(p), f = p - i; return i >= L.length - 1 ? L[L.length - 1] : L[i] * (1 - f) + L[i + 1] * f;
}
// Reference cadence: 12 unique poses/s inside 30 fps, holds of 3,2 frames. Snap F to the held pose.
const held = F => { const b = 5 * Math.floor(F / 5), r = F - b; return b + (r >= 3 ? 3 : 0); };

// ---------- textures (built once at load from fixed seeds; never per-frame state) ----------
const TEX = {};
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function noiseLayer(ctx, w, h, seed, amt, scale) {
  const r = rng(seed), img = ctx.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  ctx.putImageData(img, 0, 0);
}
function blotches(ctx, w, h, seed, n, col, rMin, rMax, a) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, rad = lerp(rMin, rMax, r());
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, hexA(col, a * r())); g.addColorStop(1, hexA(col, 0));
    ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
}
function buildTextures(T) {
  // wood planks (S4/S5/S10 wall)
  let c = mkCanvas(W, H * 2), x = c.getContext('2d'), r = rng(7);
  x.fillStyle = T.woodDark; x.fillRect(0, 0, W, H * 2);
  for (let y = 0; y < H * 2; y += 150) {
    x.fillStyle = shade(T.woodDark, .85 + r() * .4); x.fillRect(0, y, W, 146);
    for (let k = 0; k < 40; k++) { x.strokeStyle = hexA(r() < .5 ? T.woodMid : T.shadow, .18 + r() * .25); x.lineWidth = 1 + r() * 3;
      x.beginPath(); const yy = y + r() * 146; x.moveTo(0, yy);
      for (let xx = 0; xx <= W; xx += 60) x.lineTo(xx, yy + Math.sin(xx / (90 + r() * 200) + k) * 6 * r()); x.stroke(); }
    x.fillStyle = hexA(T.shadow, .9); x.fillRect(0, y + 146, W, 4);
    if (r() < .6) { const kx = r() * W, ky = y + 30 + r() * 90; x.fillStyle = hexA(T.shadow, .6);
      x.beginPath(); x.ellipse(kx, ky, 18 + r() * 14, 8 + r() * 6, 0, 0, 7); x.fill(); }
  }
  noiseLayer(x, W, H * 2, 11, 18); TEX.wood = c;
  // plaster wall (S2/S3/S7/S8)
  c = mkCanvas(W, H); x = c.getContext('2d'); x.fillStyle = T.plaster; x.fillRect(0, 0, W, H);
  blotches(x, W, H, 21, 220, T.plasterLight, 40, 220, .35); blotches(x, W, H, 22, 160, T.shadow, 30, 160, .25);
  r = rng(23); x.strokeStyle = hexA(T.shadow, .35); x.lineWidth = 1.5;          // hairline cracks
  for (let k = 0; k < 60; k++) { let px = r() * W, py = H * .45 + r() * H * .5; x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < 8; s++) { px += (r() - .5) * 50; py += (r() - .5) * 50; x.lineTo(px, py); } x.stroke(); }
  noiseLayer(x, W, H, 24, 22); TEX.plaster = c;
  // parchment (S6/S9)
  c = mkCanvas(W, H); x = c.getContext('2d'); x.fillStyle = T.parchment; x.fillRect(0, 0, W, H);
  blotches(x, W, H, 31, 260, T.parchmentLight, 60, 260, .45); blotches(x, W, H, 32, 90, T.woodDark, 40, 200, .2);
  r = rng(33); x.strokeStyle = hexA(T.ink, .12); x.lineWidth = 2;             // faint sketch lines
  for (let k = 0; k < 40; k++) { x.beginPath(); const cx = r() * W, cy = r() * H, rr = 40 + r() * 160;
    x.arc(cx, cy, rr, r() * 6, r() * 6 + 1.5 + r() * 2); x.stroke(); }
  noiseLayer(x, W, H, 34, 20); TEX.parchment = c;
  // paper label fill
  c = mkCanvas(800, 400); x = c.getContext('2d'); x.fillStyle = T.paper; x.fillRect(0, 0, 800, 400);
  blotches(x, 800, 400, 41, 40, T.plaqueTan, 30, 140, .5); blotches(x, 800, 400, 42, 12, T.woodMid, 20, 80, .35);
  noiseLayer(x, 800, 400, 43, 16); TEX.paper = c;
  // burn noise field for reveals (value 0..1 per pixel, low-frequency)
  c = mkCanvas(256, 128); x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 128);
  blotches(x, 256, 128, 51, 120, '#FFFFFF', 8, 40, .6); blotches(x, 256, 128, 52, 120, '#000000', 8, 40, .6);
  TEX.burnField = x.getImageData(0, 0, 256, 128).data;
  // film grain tiles (6 variants, chosen by held frame)
  TEX.grain = []; for (let k = 0; k < 6; k++) { c = mkCanvas(540, 960); x = c.getContext('2d');
    const im = x.createImageData(540, 960), d = im.data, rr = rng(60 + k);
    for (let i = 0; i < d.length; i += 4) { const v = 128 + (rr() - .5) * 90; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    x.putImageData(im, 0, 0); TEX.grain.push(c); }
}

// ---------- primitives ----------
function img(key) { const i = window.IMG && IMG[key]; return i && (i.naturalWidth || i.videoWidth) ? i : null; }
function drawCover(ctx, im, x, y, w, h) {                 // object-fit: cover
  const iw = im.naturalWidth || im.videoWidth, ih = im.naturalHeight || im.videoHeight, s = Math.max(w / iw, h / ih);
  const sw = w / s, sh = h / s; ctx.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h);
}
function tornPath(ctx, x, y, w, h, seed, rough = 7) {
  const r = rng(seed), step = 14; ctx.beginPath(); ctx.moveTo(x, y + r() * rough);
  for (let i = step; i <= w; i += step) ctx.lineTo(x + i, y + r() * rough);
  for (let i = step; i <= h; i += step) ctx.lineTo(x + w - r() * rough, y + i);
  for (let i = w - step; i >= 0; i -= step) ctx.lineTo(x + i, y + h - r() * rough);
  for (let i = h - step; i >= 0; i -= step) ctx.lineTo(x + r() * rough, y + i);
  ctx.closePath();
}
// Burn / ink-bleed reveal. p 0→1. Renders the element into a buffer, keeps pixels whose noise < p, with a dark rim.
const BUF = {};
function burnReveal(ctx, w, h, p, seed, drawFn, rimCol = '#1A0C04', dir = 0) {
  if (p <= 0) return; const key = w + 'x' + h; const b = BUF[key] || (BUF[key] = mkCanvas(w, h));
  const x = b.getContext('2d', { willReadFrequently: true }); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); drawFn(x);
  if (p < 1) {
    const im = x.getImageData(0, 0, w, h), d = im.data, F = TEX.burnField, rim = parseInt(rimCol.slice(1), 16);
    const rr = rim >> 16, rg = (rim >> 8) & 255, rb = rim & 255, ox = (seed * 37) % 128, edge = .07;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const k = (j * w + i) * 4; if (!d[k + 3]) continue;
      let n = F[((((j * 128 / h) | 0) % 128) * 256 + (((i * 128 / w + ox) | 0) % 256)) * 4] / 255;
      if (dir) n = n * .45 + (dir > 0 ? i / w : 1 - i / w) * .55;            // directional (L→R) burn
      const t = p * (1 + edge) - n;
      if (t < 0) d[k + 3] = 0;
      else if (t < edge) { const m = t / edge; d[k] = lerp(rr, d[k], m); d[k + 1] = lerp(rg, d[k + 1], m); d[k + 2] = lerp(rb, d[k + 2], m); d[k + 3] *= Math.min(1, m * 3); }
    }
    x.putImageData(im, 0, 0);
  }
  ctx.drawImage(b, -w / 2, -h / 2);
}
// Paper label: torn paper, tape corners optional, typewriter or serif text lines.
function paperLabel(ctx, o, T) {
  const { x, y, w, h, lines, font = 'Special Elite', size = 64, color = T.ink, rot = 0, p = 1, seed = 1, tape = false, dir = 0, accent } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  burnReveal(ctx, w + 20, h + 20, p, seed, b => {
    b.save(); b.translate(10, 10); tornPath(b, 0, 0, w, h, seed); b.save(); b.clip();
    b.drawImage(TEX.paper, 0, 0, w, h); const g = b.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * .7);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,25,5,.45)'); b.fillStyle = g; b.fillRect(0, 0, w, h); b.restore();
    b.fillStyle = color; b.textAlign = 'center'; b.textBaseline = 'middle'; b.font = `${size}px '${font}'`;
    const lh = size * 1.02, y0 = h / 2 - (lines.length - 1) * lh / 2;
    lines.forEach((ln, i) => { b.fillStyle = (accent && accent.line === i) ? accent.color : color; b.fillText(ln, w / 2, y0 + i * lh); });
    if (tape) { b.fillStyle = 'rgba(214,190,140,.75)'; [[-8, -6, -30], [w - 50, -6, 30], [-8, h - 22, 30], [w - 50, h - 22, -30]].forEach(([tx, ty, a]) => {
      b.save(); b.translate(tx + 30, ty + 14); b.rotate(a * Math.PI / 180); b.fillRect(-32, -12, 64, 24); b.restore(); }); }
    b.restore();
  }, '#1A0C04', dir);
  ctx.restore();
}
// Wooden plaque (S4): dark / tan / with red accent word; assembles from shards (p 0→1).
function plaque(ctx, o, T) {
  const { x, y, w, h, text, style = 'tan', p = 1, seed = 3, size = 80, accent } = o;
  if (p <= 0) return; const r = rng(seed), cols = 8, rows = 3;
  const key = 'pl' + w + 'x' + h + style + text; let c = BUF[key];
  if (!c) { c = BUF[key] = mkCanvas(w, h); const b = c.getContext('2d');
    const base = style === 'dark' ? T.woodDark : T.plaqueTan; b.fillStyle = base;
    b.beginPath(); b.roundRect(0, 0, w, h, h * .18); b.fill(); b.save(); b.clip(); b.drawImage(TEX.paper, 0, 0, w, h);
    b.globalCompositeOperation = 'multiply'; b.fillStyle = base; b.fillRect(0, 0, w, h); b.restore();
    b.strokeStyle = style === 'dark' ? T.woodLight : T.goldDark; b.lineWidth = 6; b.beginPath(); b.roundRect(6, 6, w - 12, h - 12, h * .15); b.stroke();
    b.fillStyle = style === 'dark' ? T.goldLight : T.goldDark; [[h * .3, h / 2], [w - h * .3, h / 2]].forEach(([px, py]) => { b.beginPath(); b.arc(px, py, 7, 0, 7); b.fill(); });
    b.font = `${size}px 'IM Fell English'`; b.textAlign = 'center'; b.textBaseline = 'middle';
    const col = style === 'dark' ? '#F1E6D0' : T.ink;
    if (accent) { const [a, hl] = [text.slice(0, text.lastIndexOf(accent)), accent]; const wa = b.measureText(a).width, wh = b.measureText(hl).width;
      const x0 = w / 2 - (wa + wh) / 2; b.textAlign = 'left'; b.fillStyle = col; b.fillText(a, x0, h / 2 + 4); b.fillStyle = T.redSmall; b.fillText(hl, x0 + wa, h / 2 + 4); }
    else { b.fillStyle = col; b.fillText(text, w / 2, h / 2 + 4); } }
  ctx.save(); ctx.translate(x, y); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
  const cw = w / cols, ch = h / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const d = r(), q = clamp((p - d * .45) / .55), e = easeOut(q); if (q <= 0) continue;
    const ox = (r() - .5) * 260 * (1 - e), oy = (r() - .5) * 140 * (1 - e);
    ctx.globalAlpha = clamp(q * 2.5); ctx.drawImage(c, i * cw, j * ch, cw + 1, ch + 1, -w / 2 + i * cw + ox, -h / 2 + j * ch + oy, cw + 1, ch + 1);
  }
  ctx.restore();
}
// Gilt frame with picture slot (image or placeholder painting).
function giltFrame(ctx, o, T) {
  const { x, y, w, h, key, rot = 0, border = 0.11, alpha = 1, pic } = o, bw = Math.min(w, h) * border;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  g.addColorStop(0, T.goldLight); g.addColorStop(.25, T.gold); g.addColorStop(.5, T.goldDark); g.addColorStop(.75, T.gold); g.addColorStop(1, T.goldDark);
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = hexA(T.goldDark, .9); ctx.lineWidth = 3;
  for (let k = 1; k <= 3; k++) ctx.strokeRect(-w / 2 + bw * k / 4, -h / 2 + bw * k / 4, w - bw * k / 2, h - bw * k / 2);
  const r = rng(5); ctx.fillStyle = hexA(T.goldLight, .5);                    // ornament bumps
  for (let i = 0; i < 40; i++) { const t = i / 40, px = -w / 2 + bw / 2 + t * (w - bw), s = 3 + r() * 4;
    ctx.beginPath(); ctx.arc(px, -h / 2 + bw / 2, s, 0, 7); ctx.arc(px, h / 2 - bw / 2, s, 0, 7); ctx.fill(); }
  const iw = w - bw * 2, ih = h - bw * 2;
  if (pic !== false) { const im = img(key); ctx.save(); ctx.beginPath(); ctx.rect(-iw / 2, -ih / 2, iw, ih); ctx.clip(); ctx.rotate((o.picRot || 0) * Math.PI / 180); ctx.scale(o.picScale || 1, o.picScale || 1);
    if (im) drawCover(ctx, im, -iw / 2, -ih / 2, iw, ih); else placeholderPainting(ctx, iw, ih, T); ctx.restore(); }
  else ctx.clearRect(-iw / 2, -ih / 2, iw, ih);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-iw / 2, -ih / 2, iw, 10); ctx.fillRect(-iw / 2, -ih / 2, 10, ih);
  ctx.restore();
}
function placeholderPainting(ctx, w, h, T) {
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#5C6A4A'); g.addColorStop(.5, '#3E3A22'); g.addColorStop(1, '#1E140A');
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); figure(ctx, 0, h * .12, h * .8, '#2A1A0E', '#C99A6A');
}
// Placeholder character (silhouette with head) until the topic's Flow twin is supplied as an asset.
function figure(ctx, x, y, hgt, body, skin) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = body; const s = hgt;
  ctx.beginPath(); ctx.moveTo(-s * .22, s * .5); ctx.quadraticCurveTo(-s * .25, -s * .05, 0, -s * .12); ctx.quadraticCurveTo(s * .25, -s * .05, s * .22, s * .5); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, -s * .24, s * .085, s * .11, 0, 0, 7); ctx.fill(); ctx.restore();
}
// Character slot: asset image/video (cut-out with alpha) or placeholder. jig = tiny pose change every held frame.
function rigFor(im) { if (!im || !im.src) return null; const n = im.src.split('/').pop().replace(/\.png.*$/, ''); return (window.RIGS && RIGS[n]) || null; }
function character(ctx, key, o, T, F, pose) {
  const { x, y, h, flip = false, tone } = o, im = img(key); ctx.save(); ctx.translate(x, y);
  const r = rng(held(F) + key.length * 13), jig = (r() - .5) * 2;
  if (flip) ctx.scale(-1, 1);
  if (tone === 'bw') ctx.filter = 'grayscale(1) contrast(1.15)';
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30;
  const def = rigFor(im);
  if (im && def) {   // rule 13: rigged cut-out; life = breathing (3 s) + tiny on-twos jiggle on the head
    const P = Object.assign({}, pose || {}); P.breath = (P.breath || 0) + .006 * Math.sin(F / 90 * Math.PI * 2); P.head = (P.head || 0) + jig * .5;
    ctx.shadowColor = 'transparent'; RIG.draw(ctx, im, def, P, h);
  } else if (im) { ctx.rotate(jig * .004); const iw = im.naturalWidth || im.videoWidth, ih = im.naturalHeight || im.videoHeight, w = h * iw / ih; ctx.drawImage(im, -w / 2, -h, w, h); }
  else figure(ctx, 0, -h * .5, h, tone === 'bw' ? '#D8D6D2' : T.woodDark, tone === 'bw' ? '#A8A6A2' : '#C99A6A');
  ctx.restore();
}
function candle(ctx, x, y, s, F, T) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#2A1A0E'; ctx.fillRect(-s * .06, 0, s * .12, s * .55); ctx.fillRect(-s * .22, s * .55, s * .44, s * .06);
  ctx.fillStyle = '#E8D7B0'; ctx.fillRect(-s * .08, -s * .35, s * .16, s * .35);
  const r = rng(held(F) * 3 + 1), fl = 1 + (r() - .5) * .25;
  const g = ctx.createRadialGradient(0, -s * .45, 0, 0, -s * .45, s * .6 * fl); g.addColorStop(0, 'rgba(255,200,90,.55)'); g.addColorStop(1, 'rgba(255,140,40,0)');
  ctx.fillStyle = g; ctx.fillRect(-s, -s * 1.2, s * 2, s * 1.6);
  ctx.fillStyle = '#FFD45A'; ctx.beginPath(); ctx.ellipse(0, -s * .45, s * .05 * fl, s * .1 * fl, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#E8381A'; ctx.beginPath(); ctx.ellipse(0, -s * .42, s * .03, s * .05, 0, 0, 7); ctx.fill(); ctx.restore();
}
function pin(ctx, x, y, T) { ctx.save(); ctx.fillStyle = T.red; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
  ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x - 5, y - 5, 5, 0, 7); ctx.fill(); ctx.restore(); }
function strings(ctx, px, py, pts, T) { ctx.save(); ctx.strokeStyle = hexA(T.goldLight, .8); ctx.lineWidth = 3; pts.forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke(); }); ctx.restore(); }
function spotlights(ctx, xs, T, a = .5) { xs.forEach(x => { const g = ctx.createRadialGradient(x, 0, 0, x, 300, 520); g.addColorStop(0, `rgba(255,214,150,${a})`); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - 520, 0, 1040, 900); }); }
function wrap(text) { return String(text || '').split('|'); }                // "why is|this painting|Worth" → lines

// ---------- camera ----------
function camera(ctx, s, cx, cy, dx = 0, dy = 0) { ctx.translate(W / 2 + dx, H / 2 + dy); ctx.scale(s, s); ctx.translate(-cx, -cy); }
// Measured camera (rule 14): content zoom z and centre shift (x,y screen px) of reference shot `name` at ref frame F.
function mcam(name, F) {
  const c = window.CAMS && CAMS[name]; if (!c) return { z: 1, x: 0, y: 0 };
  const p = clamp((F - c.a) / 2, 0, c.z.length - 1), i = Math.floor(p), f = p - i, g = A => i >= A.length - 1 ? A[A.length - 1] : A[i] * (1 - f) + A[i + 1] * f;
  return { z: c.use.includes('z') ? g(c.z) : 1, x: c.use.includes('x') ? g(c.x) : 0, y: c.use.includes('y') ? g(c.y) : 0 };
}
// base framing (s0, cx0, cy0) + measured move of shot `name`
function mcamera(ctx, name, F, s0, cx0, cy0, extraZ = 1) { const m = mcam(name, F), s = s0 * m.z * extraZ; camera(ctx, s, cx0 - m.x / s, cy0 - m.y / s); }

// ---------- character keys (rule 13), read off the reference sheets; F = reference frame ----------
// angles in degrees (screen: + = clockwise). Strokes/waves add periodic terms below.
const ANIM = {
  a2: [[43, {}], [60, { chest: -1 }], [72, { armR: -9, foreR: -14, head: 7, chest: -3 }], [110, { armR: -10, foreR: -12, head: 6, chest: -3 }]],
  a3: [[111, { armR: -10, foreR: -12, head: 6, chest: -3 }], [128, { chest: 3, head: 10, armR: -6, foreR: -8 }], [140, { armR: -14, foreR: -18, head: 8, chest: 3 }],
       [148, { armR: -3, foreR: 0, head: 2 }], [160, { armR: -12, foreR: 10, head: -6, chest: 1 }], [176, { armR: -11, foreR: 9, head: -5 }]],
  a5: [[301, { head: 0 }], [330, { head: 0 }], [350, { head: -11, chest: -2 }], [370, { head: -10, chest: -2 }]],
  a6: [[371, {}], [410, { head: 3 }], [446, { head: -2 }]],
  v8: [[628, { dx: 0 }], [650, {}], [656, { garm: -28, head: 3 }], [662, { garm: 2, head: -2 }], [668, { garm: -28, head: 3 }], [674, { garm: 2 }], [688, { head: 2 }]],
  // the object "alive" in its frame (reference B leans, poses, waves): picture rotation (deg) and scale
  b2: [[43, { r: 0, s: 1 }], [68, { r: 0, s: 1 }], [80, { r: 4, s: 1.04 }], [110, { r: 3, s: 1.04 }]],
  b3: [[111, { r: 3, s: 1.04 }], [130, { r: -2, s: 1.05 }], [176, { r: -1, s: 1.03 }], [196, { r: 0, s: 1.02 }]],
  b8: [[520, { r: 0, s: 1 }], [530, { r: -3, s: 1.03 }], [548, { r: 3, s: 1.04 }]],
};
const wave = (F, a, b, amp, per) => F < a || F > b ? 0 : amp * Math.sin((F - a) / per * Math.PI * 2) * Math.sin(Math.PI * (F - a) / (b - a));
function bAlive(name, F, extraWave) { const k = RIG.at(ANIM[name], F); return { picRot: (k.r || 0) + (extraWave || 0), picScale: k.s || 1 }; }

// ---------- sections (local F = reference frame) ----------
// Each: (ctx, F, C = content.sections[i], T) ; C.text.* and asset keys `${id}.${slot}`.
const S = {};

S[1] = (ctx, F, C, T, ALL) => {                       // HOOK: note on a closed double door, hands push doors open, fly through
  const z = F < 22 ? lerp(.92, 1.0, F / 22) : F < 31 ? lerp(1.0, 1.25, easeOut(ramp(F, 22, 31))) : lerp(1.25, 2.4, easeInOut(ramp(F, 31, 42)));
  const cy = lerp(1250, 1150, easeOut(ramp(F, 0, 14)));
  ctx.save(); mcamera(ctx, 'S1 door push', F, .92, 540, 1250, F > 31 ? lerp(1, 1.9, easeInOut(ramp(F, 31, 42))) : 1);
  ctx.drawImage(TEX.plaster, 0, 0); ctx.fillStyle = 'rgba(10,5,2,.55)'; ctx.fillRect(0, 0, W, H);
  const im = img('1.door'); const open = easeInOut(ramp(F, 24, 40));
  ctx.save(); ctx.beginPath(); ctx.rect(240, 380, 600, 1420); ctx.clip(); S[2].room(ctx, 43, T, 0.9, ALL[2]); ctx.restore();   // room seen through the gap
  if (im) {
    // plate drawn as cover; door leaves = x 240..540 and 540..840 (plate door region), y 380..1800
    const P = BUF.doorPlate || (BUF.doorPlate = (() => { const c = mkCanvas(W, H); drawCover(c.getContext('2d'), im, 0, 0, W, H); return c; })());
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(240, 380, 600, 1420); ctx.clip('evenodd'); ctx.drawImage(P, 0, 0); ctx.restore();
    [[240, 540], [540, 840]].forEach(([x0, x1], k) => { ctx.save(); const hinge = k ? x1 : x0, sx = lerp(1, .08, open);
      ctx.translate(hinge, 0); ctx.scale(sx, 1); ctx.translate(-hinge, 0); ctx.drawImage(P, x0, 380, x1 - x0, 1420, x0, 380, x1 - x0, 1420);
      ctx.fillStyle = `rgba(0,0,0,${open * .5})`; ctx.fillRect(x0, 380, x1 - x0, 1420); ctx.restore(); });
  } else {
  const doorW = 400, doorH = 1400, dy = 520;
  [-1, 1].forEach(sd => { ctx.save(); const hinge = sd < 0 ? 140 : 940; ctx.translate(hinge, dy);
    ctx.scale(lerp(1, .1, open), 1); const x0 = sd < 0 ? 0 : -doorW;                           // swing about the outer hinge
    ctx.drawImage(TEX.wood, 0, 300, 400, 700, x0, 0, doorW, doorH); ctx.fillStyle = hexA(T.woodDark, .55); ctx.fillRect(x0, 0, doorW, doorH);
    if (im) { ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, doorW, doorH); ctx.clip(); drawCover(ctx, im, sd < 0 ? 0 : -doorW, 0, doorW * 2, doorH); ctx.restore(); }
    ctx.strokeStyle = hexA(T.shadow, .85); ctx.lineWidth = 12; [[50, 70, 300, 560], [50, 720, 300, 600]].forEach(([a, b, c, d]) => ctx.strokeRect(x0 + a, b, c, d));
    ctx.strokeStyle = hexA(T.woodLight, .5); ctx.lineWidth = 3; [[62, 82, 276, 536], [62, 732, 276, 576]].forEach(([a, b, c, d]) => ctx.strokeRect(x0 + a, b, c, d));
    ctx.fillStyle = hexA(T.shadow, .9); ctx.fillRect(sd < 0 ? doorW - 8 : -doorW, 0, 8, doorH);
    ctx.restore(); });
  ctx.fillStyle = T.woodDark; ctx.fillRect(100, 460, 880, 70);                                   // lintel
  }
  // note: taped across both doors, tears as they open
  const noteY = 1520;
  ctx.save(); if (open > 0) { ctx.globalAlpha = 1 - ramp(F, 30, 38); }
  paperLabel(ctx, { x: 540 - open * 200, y: noteY, w: 560, h: 290, lines: wrap(C.text.hook), size: 62, tape: true, seed: 11, rot: -2 }, T);
  ctx.restore();
  // hands enter from both sides (asset '1.hands' optional) on "worth"
  const hp = easeOut(ramp(F, 16, 26));
  if (hp > 0) [-1, 1].forEach(sd => { ctx.save(); ctx.translate(540 + sd * lerp(900, 330, hp) + sd * open * 300, noteY + 60); ctx.scale(-sd, 1);
    const hi = img('1.hand'); if (hi) { const hh = 760, hw = hh * hi.naturalWidth / hi.naturalHeight; ctx.rotate(-.5); ctx.drawImage(hi, -hw * .45, -hh * .22, hw, hh); }
    else { ctx.fillStyle = '#E9E2D2'; ctx.beginPath(); ctx.ellipse(160, 0, 90, 70, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8A5A3A'; ctx.beginPath(); ctx.ellipse(40, 0, 90, 60, 0, 0, 7); ctx.fill(); }
    ctx.restore(); });
  ctx.restore();
  return { blur: F > 36 ? (F - 36) * 3 : 0 };
};

S[2] = (ctx, F, C, T) => {                       // ROOM: painter (char_a) + living painting (char_b in gilt frame)
  const p = lut('C_SETTLE', ramp(F, 43, 109)); const z = lerp(1, 1.18, p);
  ctx.save(); mcamera(ctx, 'S2 room', F, 1, 540, 960); S[2].room(ctx, F, T, 1, C); ctx.restore();
  return { blur: F < 47 ? (47 - F) * 4 : 0 };
};
S[2].room = (ctx, F, T, k = 1, C) => { const key = (C && C.id === 3) ? '3' : '2';
  ctx.drawImage(TEX.plaster, 0, 0); const fl = ctx.createLinearGradient(0, 1560, 0, H); fl.addColorStop(0, T.woodDark); fl.addColorStop(1, T.shadow);
  ctx.fillStyle = fl; ctx.fillRect(0, 1560, W, 360); ctx.fillStyle = hexA(T.shadow, .8); ctx.fillRect(0, 1540, W, 24);
  giltFrame(ctx, Object.assign({ x: 930, y: 640, w: 380, h: 480, key: key + '.char_b', rot: 2 }, bAlive('b2', F)), T);
  const st = wave(F, 76, 110, 3, 10);
  character(ctx, key + '.char_a', { x: 420, y: 1720, h: 1250 }, T, F, Object.assign(RIG.at(ANIM.a2, F), { foreR: (RIG.at(ANIM.a2, F).foreR || 0) + st }));
};

S[3] = (ctx, F, C, T) => {                       // NAME: push to frame, "aside" label + name label burn in, reframe to char_b alone
  const a = lut('C_WHIP_IN', ramp(F, 163, 175));
  const z = lerp(1.25, 1.0, a), cx = lerp(560, 540, a), cy = lerp(760, 960, a);
  ctx.save(); if (F < 176) mcamera(ctx, 'S3a push to frame', F, z, cx, cy); else mcamera(ctx, 'S3b B alone', F, z, cx, cy);
  if (F < 176) {
    ctx.drawImage(TEX.plaster, 0, 0);
    const lean = easeOut(ramp(F, 111, 125));
    giltFrame(ctx, Object.assign({ x: lerp(820, 700, lean), y: 620, w: 420, h: 540, key: '3.char_b', rot: lerp(4, 0, lean) }, bAlive('b3', F)), T);
    character(ctx, '3.char_a', { x: 280, y: 1700, h: 1300 }, T, F, RIG.at(ANIM.a3, F));
    if (C.text.aside) paperLabel(ctx, { x: 520, y: 450, w: 260, h: 90, lines: [C.text.aside], size: 50, seed: 31, p: ramp(F, 148, 156) }, T);
    paperLabel(ctx, { x: 720, y: 980, w: 360, h: 110, lines: [C.text.name], font: 'Courier Prime', size: 62, seed: 32, p: ramp(F, 152, 160) }, T);
  } else {
    ctx.drawImage(TEX.plaster, 0, 0); pin(ctx, 540, 250, T); strings(ctx, 540, 250, [[330, 480], [750, 480]], T);
    const sw = Math.sin((held(F) - 176) / 30 * 2.2) * 1.2;
    giltFrame(ctx, Object.assign({ x: 540, y: 860, w: 560, h: 760, key: '3.char_b', rot: sw }, bAlive('b3', F, wave(F, 200, 228, 5, 14))), T);
    paperLabel(ctx, { x: 540, y: 1300, w: 400, h: 110, lines: [C.text.name], font: 'Courier Prime', size: 66, seed: 32 }, T);
  }
  ctx.restore();
  return { blur: F > 230 ? (F - 230) * 4 : 0 };
};

// S4 + S5 share one tall wood-wall world: plaques at top, desk scene 1380 px below; S5 tilts down.
function woodWorld(ctx, F, C4, C5, T) {
  ctx.drawImage(TEX.wood, 0, 0, W, H * 2, 0, -100, W, H * 2);
  giltFrame(ctx, { x: 560, y: 520 - 160 * (1 - easeOut(ramp(F, 252, 268))), w: 300, h: 380, key: '4.hero', border: .13 }, T);
  const P = C4.text.plaques || ['it looks', 'about how', "it's not just"];
  plaque(ctx, { x: 470, y: 880, w: 470, h: 112, text: P[0], style: 'tan', p: ramp(F, 272, 280), seed: 41 }, T);
  plaque(ctx, { x: 640, y: 1010, w: 480, h: 104, text: P[1], style: 'dark', p: ramp(F, 258, 266), seed: 42 }, T);
  plaque(ctx, { x: 520, y: 1150, w: 520, h: 112, text: P[2], style: 'tan', accent: C4.text.accent, p: ramp(F, 244, 252), seed: 43 }, T);
  // desk scene (below)
  const dy = 700;
  character(ctx, '5.char_a', { x: 740, y: dy + 1720, h: 1280 }, T, F, Object.assign(RIG.at(ANIM.a5, F), { hands: wave(F, 305, 368, 4, 8) }));
  ctx.save(); const dk = ctx.createLinearGradient(0, dy + 1440, 0, dy + 1800); dk.addColorStop(0, T.woodMid); dk.addColorStop(.08, T.woodDark); dk.addColorStop(1, T.shadow); ctx.fillStyle = dk; ctx.fillRect(-200, dy + 1440, W + 400, 600); ctx.restore();
  if (!img('5.char_a')) { ctx.save(); ctx.strokeStyle = '#4A2E18'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(200, dy + 1180); ctx.lineTo(300, dy + 720); ctx.lineTo(400, dy + 1180); ctx.stroke(); ctx.restore(); }
  candle(ctx, 400, dy + 1330, 220, F, T);
  if (F >= 300) { const pp = ramp(F, 328, 352);
    paperLabel(ctx, { x: 400, y: dy + 860, w: 320, h: 380, lines: wrap(C5.text.name_card), font: 'IM Fell English', size: 64, seed: 51, rot: -4, p: pp, dir: 1 }, T); }
}
S[4] = (ctx, F, C, T, ALL) => {
  const z = lerp(1.0, 1.25, lut('C_CRASH', ramp(F, 243, 300)));
  ctx.save(); mcamera(ctx, 'S4 wood wall plaques', F, 1, 560, 1000); woodWorld(ctx, F, C, ALL[5], T); ctx.restore();
  return { blur: F < 246 ? (246 - F) * 5 : 0 };
};
S[5] = (ctx, F, C, T, ALL) => {
  const p = lut('C_TILT_OVERSHOOT', ramp(F, 301, 367));
  ctx.save(); mcamera(ctx, 'S5 tilt to painter', F, 1.246, 560, 1000); woodWorld(ctx, F, ALL[4], C, T); ctx.restore();
  return { blur: (F > 301 && F < 313 ? 6 : 0) + (F > 366 ? (F - 366) * 6 : 0) };
};

S[6] = (ctx, F, C, T) => {                       // PEERS on parchment map
  const z = lerp(1.0, 1.058, ramp(F, 371, 446));
  ctx.save(); mcamera(ctx, 'S6 parchment map', F, 1, 540, 960); ctx.drawImage(TEX.parchment, 0, 0);
  const peers = C.text.peers || ['TITIAN', 'RAPHAEL', 'VELAZQUEZ'], pos = [[200, 330], [880, 330], [560, 1520]];
  ctx.save(); ctx.strokeStyle = hexA(T.ink, .8); ctx.lineWidth = 4;
  pos.forEach(([x, y], i) => { const q = ramp(F, 376 + i * 4, 392 + i * 4); ctx.beginPath(); ctx.moveTo(540, 900); ctx.lineTo(lerp(540, x, q), lerp(900, y, q)); ctx.stroke(); }); ctx.restore();
  pos.forEach(([x, y], i) => { ctx.save(); ctx.globalAlpha = ramp(F, 378 + i * 4, 392 + i * 4); ctx.filter = 'grayscale(1) sepia(.5) contrast(1.2)';
    const pi = img(`6.peer${i + 1}`);
    if (pi) { ctx.translate(x, y); ctx.rotate((i - 1) * .04); tornPath(ctx, -130, -170, 260, 340, 70 + i, 9); ctx.save(); ctx.clip(); drawCover(ctx, pi, -130, -170, 260, 340); ctx.restore(); }
    else character(ctx, `6.peer${i + 1}`, { x, y: y + 150, h: 320 }, T, F);
    ctx.restore();
    paperLabel(ctx, { x, y: y + 190, w: 230, h: 80, lines: [peers[i]], font: 'Cinzel', size: 40, seed: 60 + i, p: ramp(F, 386 + i * 6, 398 + i * 6), dir: 1 }, T); });
  character(ctx, '6.char_a', { x: 560, y: 1250, h: 900 }, T, F, RIG.at(ANIM.a6, F));
  paperLabel(ctx, { x: 560, y: 1200, w: 380, h: 140, lines: wrap(C.text.name_card).slice(0, 2), font: 'Cinzel', size: 48, seed: 66, p: ramp(F, 380, 396), dir: 1 }, T);
  ctx.restore();
  return { blur: F < 392 ? (392 - F) * 1.2 : 0 };
};

S[7] = (ctx, F, C, T) => {                       // SCARCITY: works burn onto a dark gallery wall, plaque on the hero
  const z = lerp(1.0, 1.10, easeOut(ramp(F, 447, 519)));
  ctx.save(); mcamera(ctx, 'S7 gallery', F, 1, 540, 1000); ctx.drawImage(TEX.plaster, 0, 0); ctx.fillStyle = 'rgba(20,10,4,.35)'; ctx.fillRect(0, 0, W, H);
  spotlights(ctx, [150, 540, 930], T, .35);
  const works = [[230, 820, 230, 330], [560, 470, 260, 380], [850, 770, 280, 330], [300, 1560, 330, 210], [830, 1460, 320, 380]];
  works.forEach(([x, y, w, h], i) => { const q = ramp(F, 456 + i * 4, 470 + i * 4); if (q <= 0) return; ctx.save(); ctx.translate(x, y);
    burnReveal(ctx, w, h, q, 70 + i, b => { b.fillStyle = '#1A120A'; b.fillRect(0, 0, w, h); const im = img(`7.work${i + 1}`); if (im) drawCover(b, im, 0, 0, w, h);
      else { b.fillStyle = shade(T.parchmentLight, .9); b.fillRect(8, 8, w - 16, h - 16); b.fillStyle = hexA(T.ink, .5); b.fillRect(w * .3, h * .25, w * .4, h * .5); } }, '#0A0502'); ctx.restore(); });
  const hq = ramp(F, 452, 466); if (hq > 0) { ctx.save(); ctx.translate(540, 1060);
    burnReveal(ctx, 520, 640, hq, 77, b => { b.translate(260, 320); giltFrame(b, { x: 0, y: 0, w: 520, h: 640, key: '7.hero' }, T); }, '#0A0502'); ctx.restore(); }
  paperLabel(ctx, { x: 540, y: 1240, w: 460, h: 110, lines: [C.text.plaque], font: 'Cinzel', size: 54, color: T.red, seed: 78, p: ramp(F, 488, 500) }, T);
  ctx.restore(); return {};
};

S[8] = (ctx, F, C, T) => {                       // EVENT: year drops in, hero frame stolen by gloved hands, sign burns; then villain twin
  if (F < 628) {
    const z = F < 576 ? lerp(1.0, 1.0 / 1.22, ramp(F, 532, 575)) : lerp(1 / 1.22, 1 / 1.05, easeOut(ramp(F, 576, 600)));
    ctx.save(); if (F < 576) mcamera(ctx, 'S8a swing-in 1911', F, 1, 540, 900); else mcamera(ctx, 'S8b sign', F, .79, 540, 1000); ctx.fillStyle = T.shadow; ctx.fillRect(-400, -400, W + 800, H + 800);
    ctx.drawImage(TEX.plaster, 0, 0); const sp = ctx.createRadialGradient(540, 960, 100, 540, 960, 700); sp.addColorStop(0, 'rgba(0,0,0,0)'); sp.addColorStop(1, 'rgba(8,4,2,.85)');
    ctx.fillStyle = sp; ctx.fillRect(-400, -400, W + 800, H + 800);
    // "in 1911": tokens drop in one per held step
    const yr = String(C.text.year || 'in|1911').split('|'); ctx.font = `900 250px 'Playfair Display'`; ctx.fillStyle = T.titleInk; ctx.textBaseline = 'alphabetic';
    const glyphs = [yr[0] + ' ', ...yr[1].split('')], times = [528, 540, 544, 548, 552, 556, 560];
    const total = glyphs.reduce((s, g) => s + ctx.measureText(g).width, 0); let gx = 540 - total / 2;
    glyphs.forEach((g, i) => { const q = easeOut(ramp(F, times[i] || 560, (times[i] || 560) + 4)); ctx.globalAlpha = q; ctx.fillText(g, gx, 620 - (1 - q) * 60); gx += ctx.measureText(g).width; });
    ctx.globalAlpha = 1; if (F >= 528) pin(ctx, 590, 430, T);
    if (F < 584) { // frame swing-in, then gloved hands pull it out
      const sw = easeOut(ramp(F, 520, 540)), out = easeInOut(ramp(F, 568, 584));
      const fx = lerp(-200, 560, sw), fy = lerp(1150, 1150, sw) + out * 1200, rot = lerp(-35, 0, sw) + Math.sin(held(F) / 4) * (1 - sw) * 4;
      if (F >= 528) strings(ctx, 590, 430, [[fx - 200, fy - 330], [fx + 200, fy - 330]], T);
      const hp = easeOut(ramp(F, 556, 566)), gi = img('8.glove');
      if (gi && hp > 0) { const gw = 1000, gh = gw * gi.naturalHeight / gi.naturalWidth; ctx.save(); ctx.translate(fx, fy); ctx.rotate(rot * Math.PI / 180);
        ctx.drawImage(gi, -gw / 2, -330 - gh * .05 + (1 - hp) * 900, gw, gh); ctx.restore(); }
      giltFrame(ctx, Object.assign({ x: fx, y: fy, w: 520, h: 660, key: '8.char_b', rot }, bAlive('b8', F, wave(F, 540, 568, 4, 12))), T);
      if (!gi) [-1, 1].forEach(sd => { ctx.save(); ctx.translate(fx + sd * lerp(700, 290, hp), fy + 80); ctx.scale(-sd, 1); ctx.fillStyle = '#16110D'; ctx.beginPath(); ctx.ellipse(60, 0, 200, 70, 0, 0, 7); ctx.fill(); ctx.restore(); });
    } else { // hanging sign "from / the louvre"
      strings(ctx, 590, 430, [[380, 820], [800, 820]], T);
      ctx.save(); ctx.translate(590, 920); ctx.fillStyle = T.goldDark; ctx.fillRect(-250, -110, 500, 220); ctx.fillStyle = T.slate; ctx.fillRect(-235, -95, 470, 190);
      burnReveal(ctx, 460, 180, ramp(F, 588, 600), 81, b => { const L = wrap(C.text.place); b.textAlign = 'center'; b.font = `italic 400 70px 'Playfair Display'`; b.fillStyle = T.red; b.fillText(L[0], 230, 75);
        b.font = `400 78px 'Playfair Display'`; b.fillStyle = T.titleInk; b.fillText(L[1] || '', 230, 150); }, T.redSmall);
      ctx.restore();
    }
    ctx.restore(); return {};
  }
  // villain shot: dark gallery, B&W twin carries the frame in
  const z = lerp(1.0, 1.12, easeOut(ramp(F, 650, 688)));
  ctx.save(); mcamera(ctx, 'S8c thief gallery', F, 1, 540, 1000); ctx.fillStyle = '#1E1A14'; ctx.fillRect(0, 0, W, H); spotlights(ctx, [540], T, .45);
  [[80, 820], [1000, 820]].forEach(([x, y]) => giltFrame(ctx, { x, y, w: 240, h: 300, key: '8.wall_art' }, T));
  ctx.fillStyle = '#2A170C'; ctx.fillRect(0, 1180, W, 260); ctx.fillStyle = T.shadow; ctx.fillRect(0, 1440, W, 480);
  const wx = lerp(-200, 420, easeOut(ramp(F, 632, 650)));
  const walk = F < 652 ? 1 : 0, ph = (F - 632) / 9 * Math.PI;
  character(ctx, '8.villain', { x: wx, y: 1560 - walk * Math.abs(Math.sin(ph)) * 14, h: 1100, tone: 'bw' }, T, F,
    Object.assign(RIG.at(ANIM.v8, F), { legL: walk * 11 * Math.sin(ph), legR: -walk * 11 * Math.sin(ph), root: walk * 2 * Math.sin(ph) }));
  if (!img('8.villain')) giltFrame(ctx, { x: wx + 230, y: 1250, w: 300, h: 380, key: '8.char_b', rot: -28 }, T);
  ctx.restore(); return {};
};

S[9] = (ctx, F, C, T) => {                       // PAYOFF: title stack + hero assembles from tiles + red stamp + torn label
  const z = lerp(1.0, 1.314, lut('C_PUSH_EASE', ramp(F, 689, 761)));
  ctx.save(); mcamera(ctx, 'S9 most famous', F, 1, 540, 900); ctx.drawImage(TEX.parchment, 0, 0);
  const L = wrap(C.text.title);                    // "THE MOST|FAMOUS|PAINTING|ON EARTH"
  ctx.fillStyle = T.ink; ctx.textAlign = 'center'; ctx.font = `700 100px 'Cinzel'`; ctx.fillText(L[0], 540, 400);
  ctx.fillRect(140, 365, 160, 3); ctx.fillRect(780, 365, 160, 3);
  ctx.font = `700 84px 'Cinzel'`; ctx.fillText(L[2], 540, lerp(620, 660, easeOut(ramp(F, 712, 724))));
  const st = ramp(F, 712, 722); if (st > 0) { ctx.save(); ctx.translate(540, 540); const s = lerp(1.3, 1, easeOut(st)); ctx.scale(s, s); ctx.globalAlpha = clamp(st * 2);
    ctx.font = `900 190px 'Playfair Display'`; ctx.fillStyle = T.red; ctx.fillText(L[1], 0, 0); ctx.restore(); }
  // hero tiles
  const cols = 5, rows = 6, fw = 560, fh = 700, r = rng(91);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const d = r(), q = easeOut(clamp((ramp(F, 689, 722) - d * .5) / .5)); if (q <= 0) continue;
    ctx.save(); ctx.globalAlpha = q; ctx.beginPath(); const tx = 540 - fw / 2 + i * fw / cols, ty = 1250 - fh / 2 + j * fh / rows;
    ctx.rect(tx + (1 - q) * (r() - .5) * 80, ty + (1 - q) * (r() - .5) * 80, fw / cols + 1, fh / rows + 1); ctx.clip();
    giltFrame(ctx, { x: 540, y: 1250, w: fw, h: fh, key: '9.hero' }, T); ctx.restore(); }
  paperLabel(ctx, { x: 540, y: 780, w: 420, h: 110, lines: [L[3] || ''], font: 'Cinzel', size: 60, seed: 93, p: ramp(F, 738, 746), dir: 1 }, T);
  ctx.restore();
  return { flash: F >= 760 ? ramp(F, 760, 764) : 0 };
};

S[10] = (ctx, F, C, T, ALL, BR) => {             // CTA: reference motion (stamp word on wood, scroll unrolls from top) with OUR brand layers
  const p = F < 800 ? lut('C_SETTLE', ramp(F, 770, 800)) * .13 : .13 + lut('C_PUSH_EASE', ramp(F, 801, 865)) * .29;
  ctx.save(); camera(ctx, 1 + p * .3, 540, lerp(960, 1300, ramp(F, 801, 865)));
  ctx.drawImage(TEX.wood, 0, 0, W, H * 2, 0, -200, W, H * 2);
  const st = ramp(F, 776, 784); if (st > 0) { ctx.save(); ctx.translate(540, F < 801 ? 640 : lerp(640, 1500, easeInOut(ramp(F, 801, 830)))); const s = lerp(1.3, 1, easeOut(st)); ctx.scale(s, s);
    ctx.globalAlpha = st * .9; ctx.font = `900 150px 'Playfair Display'`; ctx.textAlign = 'center'; ctx.fillStyle = T.red; ctx.fillText(C.text.call || 'CREATORS', 0, 0); ctx.restore(); }
  const un = easeOut(ramp(F, 800, 830)), rodY = lerp(-200, 1260, un), top = 820;
  if (F >= 800) { ctx.save(); ctx.beginPath(); ctx.rect(140, top, 800, Math.max(0, rodY - top)); ctx.clip();
    ctx.drawImage(TEX.paper, 140, top, 800, 640);
    const logo = img('10.logo'); if (logo) { const lw = 560, lh = lw * (logo.naturalHeight / logo.naturalWidth); ctx.drawImage(logo, 540 - lw / 2, top + 60, lw, lh); }
    else { ctx.fillStyle = T.ink; ctx.font = `700 92px 'Cinzel'`; ctx.textAlign = 'center'; ctx.fillText((BR && BR.name) || 'edit OS', 540, top + 150); }
    const shot = img('10.screen'); if (shot) drawCover(ctx, shot, 180, top + 210, 720, 400); else { ctx.fillStyle = '#121212'; ctx.fillRect(180, top + 210, 720, 400);
      ctx.fillStyle = '#F1ECE2'; ctx.font = `600 44px 'Cinzel'`; ctx.fillText(((BR && BR.tagline) || ['BIG', 'IDEAS.']).join(' '), 540, top + 430); }
    ctx.restore();
    [190, 890].forEach(x => { ctx.save(); const g = ctx.createLinearGradient(x - 40, 0, x + 40, 0); g.addColorStop(0, '#6A4A22'); g.addColorStop(.5, '#D9B77A'); g.addColorStop(1, '#6A4A22');
      ctx.fillStyle = g; ctx.fillRect(x - 40, rodY - 760, 80, 760 + 60); ctx.fillStyle = T.goldDark; ctx.fillRect(x - 50, rodY + 40, 100, 50); ctx.restore(); }); }
  ctx.restore(); return { fromWhite: 1 - ramp(F, 766, 772) };
};

// ---------- section table (reference frames) ----------
const SECTIONS = [[1, 0, 42], [2, 43, 110], [3, 111, 236], [4, 237, 300], [5, 301, 370], [6, 371, 446], [7, 447, 519], [8, 520, 688], [9, 689, 766], [10, 767, 912]];

// ---------- frame ----------
const OFF = { a: null };
// Rule 15: textures/overlays measured on the reference (director/02 + TEXTURE table in HANDOFF).
// Vignette: mean radial luma profile of the reference (r in half-frame units, oval) → multiply.
const VIG = [[0, 0], [.5, 0], [.55, .09], [.65, .11], [.75, .16], [.85, .24], [.95, .35], [1.05, .54], [1.15, .70], [1.25, .78], [1.42, .82]];
// Per section: grain = added noise std (luma, 0-255, at 1080 px), flick = unique-frame luma flicker std, gain = RGB grade.
// measured: reference vs our ungraded render (mean RGB → gain; high-pass grain std → added grain; luma flicker std)
const TEXM_DEFAULT = {"1": {"gain": [1.35, 1.35, 1.35], "grain": 0.102, "flick": 1.47}, "2": {"gain": [1.098, 1.149, 1.28], "grain": 0.054, "flick": 0.33}, "3": {"gain": [1.125, 1.162, 1.264], "grain": 0.0, "flick": 1.24}, "4": {"gain": [1.044, 1.064, 1.143], "grain": 0.0, "flick": 0.88}, "5": {"gain": [1.188, 1.227, 1.242], "grain": 0.0, "flick": 1.41}, "6": {"gain": [1.083, 1.03, 0.947], "grain": 0.186, "flick": 1.42}, "7": {"gain": [1.115, 1.2, 1.232], "grain": 0.0, "flick": 1.25}, "8": {"gain": [1.35, 1.35, 1.348], "grain": 0.026, "flick": 1.3}, "9": {"gain": [1.008, 1.01, 0.906], "grain": 0.0, "flick": 0.8}, "10": {"gain": [1.132, 1.147, 1.168], "grain": 0.0, "flick": 0.8}};
function grade(ctx, T, F, sec) {
  const m = ((window.BP && BP.texm) || TEXM_DEFAULT)[sec] || {}, cv = BUF.vig || (BUF.vig = (() => { const c = mkCanvas(W, H), x = c.getContext('2d');
    x.translate(W / 2, H / 2); x.scale(W / 2, H / 2); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1.42);
    VIG.forEach(([r, a]) => g.addColorStop(r / 1.42, `rgba(0,0,0,${a * T.vignette / .78})`)); x.fillStyle = g; x.fillRect(-1.5, -1.5, 3, 3); return c; })());
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(cv, 0, 0);
  const fl = m.flick ? (rng(held(F) * 7 + 3)() - .5) * 2 * 1.7 * m.flick : 0;          // uniform with matching std
  if (fl > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,200,140,${fl / 255})`; ctx.fillRect(0, 0, W, H); }
  else if (fl < 0) { ctx.fillStyle = `rgba(0,0,0,${-fl / 60})`; ctx.fillRect(0, 0, W, H); }
  if (m.grain !== 0) { ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = m.grain == null ? .06 : m.grain; ctx.drawImage(TEX.grain[held(F) % 6], 0, 0, W, H); }
  ctx.restore();
}
function refFrame(t) {                           // our time → reference frame via TMAP (pairs [our_t, ref_f]); 1:1 if none
  const M = window.BP && BP.tmap; if (!M || !M.length) return t * 30;
  for (let i = 1; i < M.length; i++) if (t <= M[i][0]) { const [t0, f0] = M[i - 1], [t1, f1] = M[i]; return f0 + (f1 - f0) * (t - t0) / (t1 - t0); }
  return M[M.length - 1][1];
}
function renderFrame(t) {
  const ctx = document.getElementById('c').getContext('2d'), T = THEMES[CONTENT.theme] || THEMES.sepia;
  if (!TEX.built || TEX.theme !== CONTENT.theme) { buildTextures(T); TEX.built = 1; TEX.theme = CONTENT.theme; for (const k in BUF) delete BUF[k]; }
  const F = held(Math.floor(refFrame(t)));
  const sec = SECTIONS.find(s => F >= s[1] && F <= s[2]) || SECTIONS[SECTIONS.length - 1];
  const ALL = {}; CONTENT.sections.forEach(s => ALL[s.id] = s);
  OFF.a = OFF.a || mkCanvas(W, H); const o = OFF.a.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.filter = 'none'; o.globalAlpha = 1;
  o.fillStyle = T.shadow; o.fillRect(0, 0, W, H);
  const fx = S[sec[0]](o, F, ALL[sec[0]] || { text: {} }, T, ALL, CONTENT.brand) || {};
  // measured colour grade per section: c' = c * gain (per channel), boost via an additive tinted copy
  const gm = (((window.BP && BP.texm) || TEXM_DEFAULT)[sec[0]] || {}).gain;
  if (gm) { o.setTransform(1, 0, 0, 1, 0, 0); const up = gm.map(v => Math.max(0, v - 1)), dn = gm.map(v => Math.min(1, v));
    if (up.some(v => v > 0)) { OFF.b = OFF.b || mkCanvas(W, H); const b = OFF.b.getContext('2d'); b.globalCompositeOperation = 'copy'; b.drawImage(OFF.a, 0, 0);
      b.globalCompositeOperation = 'multiply'; b.fillStyle = `rgb(${up.map(v => Math.round(255 * v)).join(',')})`; b.fillRect(0, 0, W, H);
      o.globalCompositeOperation = 'lighter'; o.drawImage(OFF.b, 0, 0); }
    if (dn.some(v => v < 1)) { o.globalCompositeOperation = 'multiply'; o.fillStyle = `rgb(${dn.map(v => Math.round(255 * v)).join(',')})`; o.fillRect(0, 0, W, H); }
    o.globalCompositeOperation = 'source-over'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = fx.blur ? `blur(${fx.blur}px)` : 'none'; ctx.drawImage(OFF.a, 0, 0); ctx.filter = 'none';
  grade(ctx, T, F, sec[0]);
  const wf = Math.max(fx.flash || 0, fx.fromWhite || 0); if (wf > 0) { ctx.fillStyle = hexA(T.flash, wf); ctx.fillRect(0, 0, W, H); }
}
let CONTENT = { theme: 'sepia', sections: [] };
window.IMG = {};
async function load(bp, content) {
  window.BP = bp || {}; CONTENT = content;
  const jobs = [];
  for (const s of content.sections) for (const [k, src] of Object.entries(s.assets || {})) if (src) jobs.push([`${s.id}.${k}`, src]);
  await Promise.all(jobs.map(([k, src]) => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = src; IMG[k] = i; })));
  await Promise.all(["700 40px 'Cinzel'", "40px 'Special Elite'", "700 40px 'Courier Prime'", "40px 'IM Fell English'", "900 40px 'Playfair Display'", "italic 400 40px 'Playfair Display'", "40px 'Uncial Antiqua'"].map(f => document.fonts.load(f)));
  return (bp && bp.meta && bp.meta.our_duration) || 30.4;
}
window.PALETTE = { load, renderFrame, THEMES, SECTIONS };
