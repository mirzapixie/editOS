'use strict';
// shared engine for the retro-finance recreate. Canvas 1080x1920. Reference is 720x1280 @16 fps → K = 1.5 px scale.
const W = 1080, H = 1920, K = 1.5, DEG = Math.PI / 180, RF = 16;
const CV = document.getElementById('m'); let X = CV.getContext('2d');
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, u) => a + (b - a) * u;
const lin = (Kf, t) => { if (t <= Kf[0][0]) return Kf[0][1]; for (let i = 0; i < Kf.length - 1; i++) if (t <= Kf[i + 1][0]) { const u = (t - Kf[i][0]) / (Kf[i + 1][0] - Kf[i][0]); return Kf[i][1] + (Kf[i + 1][1] - Kf[i][1]) * u } return Kf[Kf.length - 1][1] };
const linN = (Kf, t) => Kf[0].slice(1).map((_, j) => lin(Kf.map(r => [r[0], r[j + 1]]), t));
const eOut = u => 1 - Math.pow(1 - clamp(u), 3), eIn = u => Math.pow(clamp(u), 3), eIO = u => { u = clamp(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2 };
const eBack = (u, s = 1.7) => { u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
// damped spring 0→1 (overshoot), w = rad/s, z = damping
const spring = (t, w = 18, z = .45) => t <= 0 ? 0 : 1 - Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(1 - z * z) * t);
const IMG = {};
function loadImages(map) { return Promise.all(Object.entries(map).map(([k, src]) => new Promise((res, rej) => { const i = new Image(); i.onload = () => { IMG[k] = i; const sp = (window.SPEC && SPEC.img && SPEC.img[k]); if (sp) { SLOTS.img[k] = sp } slotImage(k, i, 'center').then(c => { IMG[k] = c; res() }, rej) }; i.onerror = () => rej(new Error('img ' + src)); i.src = src }))) }
// draw an image centred at (x,y) with width w (height from aspect), rotation r (deg), alpha a
function drawImg(im, x, y, w, r = 0, a = 1, h) { if (!im) return; h = h || w * im.height / im.width; X.save(); X.globalAlpha *= a; X.translate(x, y); X.rotate(r * DEG); X.drawImage(im, -w / 2, -h / 2, w, h); X.restore() }
// cover-fit an image into the frame with zoom s about (cx,cy) frame point, offset (ox,oy)
function cover(im, s = 1, ox = 0, oy = 0, r = 0, a = 1) { const sc = Math.max(W / im.width, H / im.height) * s; const w = im.width * sc, h = im.height * sc; X.save(); X.globalAlpha *= a; X.translate(W / 2 + ox, H / 2 + oy); X.rotate(r * DEG); X.drawImage(im, -w / 2, -h / 2, w, h); X.restore() }
function shadowed(fn, blur = 30, dx = 0, dy = 14, col = 'rgba(0,0,0,.45)') { X.save(); X.shadowColor = col; X.shadowBlur = blur; X.shadowOffsetX = dx; X.shadowOffsetY = dy; fn(); X.restore() }
// text with optional stroke/shadow; opts: font, size, fill, stroke, sw, align, track (px), shadow [blur,dx,dy,col], skew
function text(str, x, y, o = {}) {
  X.save(); X.translate(x, y); if (o.r) X.rotate(o.r * DEG); if (o.sc) X.scale(o.sc, o.sc * (o.sy || 1)); X.globalAlpha *= (o.a ?? 1);
  X.font = `${o.weight || ''} ${o.size || 80}px ${o.font || 'Anton'}`; X.textBaseline = o.base || 'alphabetic'; X.textAlign = o.align || 'center';
  if ('letterSpacing' in X) X.letterSpacing = (o.track || 0) + 'px';
  if (o.shadow) { X.shadowBlur = o.shadow[0]; X.shadowOffsetX = o.shadow[1]; X.shadowOffsetY = o.shadow[2]; X.shadowColor = o.shadow[3] }
  if (o.stroke) { X.lineJoin = 'round'; X.lineWidth = o.sw || 8; X.strokeStyle = o.stroke; X.strokeText(str, 0, 0); X.shadowColor = 'transparent' }
  X.fillStyle = o.fill || '#fff'; X.fillText(str, 0, 0); X.restore()
}
function measure(str, o) { X.save(); X.font = `${o.weight || ''} ${o.size}px ${o.font}`; if ('letterSpacing' in X) X.letterSpacing = (o.track || 0) + 'px'; const w = X.measureText(str).width; X.restore(); return w }
// film grain + vignette + slight paper wash; seeded per frame so grain flickers at 16 fps like the reference
let GR = null;
function makeGrain() { GR = []; for (let k = 0; k < 6; k++) { const c = document.createElement('canvas'); c.width = 540; c.height = 960; const g = c.getContext('2d'), d = g.createImageData(540, 960); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() - .5) * 120; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 } g.putImageData(d, 0, 0); GR.push(c) } }
function grain(t, amt = .10) { if (!GR) makeGrain(); const k = Math.floor(t * RF) % GR.length; X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = amt; X.drawImage(GR[k], 0, 0, W, H); X.restore() }
function vignette(amt = .55, inner = .45) { const g = X.createRadialGradient(W / 2, H / 2, H * inner * .5, W / 2, H / 2, H * .78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${amt})`); X.fillStyle = g; X.fillRect(0, 0, W, H) }
// burned-in caption pill (reference: white bold sans on dark 60% pill, centre y≈905/1280 → 1357)
function caption(str, y = 1357, o = {}) { if (!str) return; X.save(); X.font = `700 ${o.size || 40}px Inter`; const w = X.measureText(str).width; const ph = (o.size || 40) * 1.32, pw = w + 26; X.fillStyle = o.bg || 'rgba(30,30,30,.62)'; rr(W / 2 - pw / 2, y - ph / 2, pw, ph, 8); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(str, W / 2, y + 2); X.restore() }
function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath() }
// caption track: [[t, 'text'], ...] → text current at t
const capAt = (track, t) => { let s = ''; for (const [tt, str] of track) if (t >= tt) s = str; return s };
// off-screen layer helper
function layer(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')] }
// motion-blur render: average n sub-frames over shutter (fraction of a 16-fps frame)
let ACC = null;
function renderMB(draw, t, n = 1, shutter = .5) {
  if (n <= 1) { draw(t); return }
  if (!ACC) ACC = layer(); const [ac, ax] = ACC; ax.clearRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { draw(t - shutter / RF * (i / (n - 1) - .5)); ax.globalAlpha = 1 / (i + 1); ax.drawImage(CV, 0, 0) }
  X.clearRect(0, 0, W, H); X.drawImage(ac, 0, 0)
}
const step16 = t => Math.floor(t * RF + 1e-6) / RF;   // hold on reference frame grid
