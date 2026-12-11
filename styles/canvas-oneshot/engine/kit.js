'use strict';
// kit.js — slot helpers for the canvas-oneshot style pack (loaded before the engine core).
// TX(key, default): on-screen word from the film spec. fit helpers shrink a word only when it would leave its measured box.
window.SPEC = window.SPEC || {};
function TX(k, d) { return (SPEC.text && SPEC.text[k] != null) ? SPEC.text[k] : d }
function fitW(txt, size, fam, maxW, w = 400, it = '') { X.save(); X.font = `${it} ${w} ${size}px ${fam}`; X.letterSpacing = '0px'; const tw = X.measureText(txt).width; X.restore(); return tw > maxW ? size * maxW / tw : size }
function FITK(txt, size, fam, maxW, w, it) { return fitW(txt, size, fam, maxW, w, it) / size }
function fitRow(ws, size, maxW) { X.save(); X.font = `400 ${size}px Inter`; X.letterSpacing = (-0.03 * size) + 'px'; const s = ws.reduce((a, w) => a + X.measureText(w).width, 0) + 40 * (ws.length - 1); X.restore(); return s > maxW ? size * maxW / s : size }
function fitRowW(ws, size, maxW) { X.save(); X.font = `400 ${size}px Inter`; X.letterSpacing = '-3px'; const s = ws.reduce((a, w) => a + X.measureText(w).width, 0) + 50 * (ws.length - 1); X.restore(); return s > maxW ? size * maxW / s : size }
function F3() { return fitW(TX('s3_hero', 'Feel'), 190, 'Play', 820, 900, 'italic') }
function F5b() { return fitW(TX('s5_c2', 'TIMELINE'), 80, 'Inter', 760, 800) }
function PILLK(txt) { X.save(); X.font = '400 140px Inter'; X.letterSpacing = '-2.8px'; const tw = X.measureText(txt).width; X.restore(); return Math.min(1, 1000 / (tw + 168)) }
function VK(txt, cap, maxW) { X.save(); X.font = '400 100px Anton'; const a = X.measureText('H').actualBoundingBoxAscent; X.font = `400 ${100 * cap / a}px Anton`; X.letterSpacing = '1px'; const w = X.measureText(txt).width; X.restore(); return Math.min(1, maxW / w) }
let SZ7 = 0;
// images: spec.img maps an engine slot id to a file (relative to the page or absolute file:// URL)
async function LI(id, def) {
  const src = (SPEC.img && SPEC.img[id]) || def; const im = new Image(); im.src = src;
  try { await im.decode(); IMG[id] = im } catch (e) { console.error('LOG missing image ' + id + ' ' + src); if (/^tex_/.test(id)) return; // grey stand-in so a draft still renders
    const c = document.createElement('canvas'), cut = /^(think|build|deliver|torn|hand|bandpop)/.test(id); c.width = 600; c.height = 900; const g = c.getContext('2d');
    if (!cut) { const gr = g.createLinearGradient(0, 0, 600, 900); gr.addColorStop(0, '#8a8580'); gr.addColorStop(1, '#3a3632'); g.fillStyle = gr; g.fillRect(0, 0, 600, 900) } else if (id !== 'hand_ns') { g.fillStyle = '#555'; g.beginPath(); g.ellipse(300, 260, 120, 150, 0, 0, 6.283); g.fill(); g.fillRect(150, 400, 300, 480) }
    g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '700 60px sans-serif'; g.fillText(id, 40, 120); IMG[id] = c }
}
// procedural stand-ins for the three textures when a film does not bring its own
function makeTex() {
  const mk = (id, base, amp, a) => { if (IMG[id]) return; const c = document.createElement('canvas'); c.width = 540; c.height = 960; const g = c.getContext('2d'), d = g.createImageData(540, 960), r = rng(id.length * 13);
    for (let i = 0; i < d.data.length; i += 4) { const v = base + (r() - .5) * amp; d.data[i] = v; d.data[i + 1] = v * .97; d.data[i + 2] = v * .92; d.data[i + 3] = 255 }
    g.putImageData(d, 0, 0); g.globalAlpha = a; for (let k = 0; k < 400; k++) { g.strokeStyle = `rgba(90,80,70,${.1 + r() * .2})`; g.lineWidth = .5 + r() * 1.5; g.beginPath(); const x = r() * 540, y = r() * 960, q = r() * 6.28, l = 5 + r() * 40; g.moveTo(x, y); g.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l); g.stroke() }
    IMG[id] = c };
  mk('tex_paper', 225, 40, .6); mk('tex_orange', 200, 70, .5); mk('tex_dark', 60, 90, .8);
}
