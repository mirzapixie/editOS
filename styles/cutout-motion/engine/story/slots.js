'use strict';
// slots.js — cut-out motion graphics: text & image slots for the story pages (and the retro engine's images).
// URL ?slots=<urlencoded JSON> {text:{original word: new word}, img:{key: path relative to the page}}
// A swapped word keeps the original word's on-screen width (auto-fit), so every layout and move stays as tuned.
// A swapped image is contain-fitted into the ORIGINAL image's canvas (bottom-centred), so pivots, rigs and limbs still line up.
window.SLOTS = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('slots') || '{}') } catch (e) { return {} } })();
SLOTS.text = SLOTS.text || {}; SLOTS.img = SLOTS.img || {};
window.SW = w => (SLOTS.text[w] != null ? SLOTS.text[w] : w);
// returns [word, size] — size shrunk so the new word is no wider than 1.12 × the original
window.SWfit = (ctx, w, size, fam, track = 0) => {
  const n = SW(w); if (n === w) return [w, size];
  const mw = s => { ctx.save(); ctx.font = `${s}px ${fam}`; let x = 0; for (const ch of s === size ? n : n) x += ctx.measureText(ch).width + track; ctx.restore(); return x };
  ctx.save(); ctx.font = `${size}px ${fam}`; let wo = 0, wn = 0; for (const ch of w) wo += ctx.measureText(ch).width + track; for (const ch of n) wn += ctx.measureText(ch).width + track; ctx.restore();
  return [n, wn > wo * 1.12 ? size * wo * 1.12 / wn : size];
};
window.slotImage = (key, orig, anchor = 'bottom') => {
  const p = SLOTS.img[key]; if (!p) return Promise.resolve(orig);
  return new Promise((r, j) => { const i = new Image(); i.onload = () => {
    const c = document.createElement('canvas'); c.width = orig.width; c.height = orig.height; const x = c.getContext('2d');
    const s = Math.min(orig.width / i.width, orig.height / i.height), w = i.width * s, h = i.height * s;
    x.drawImage(i, (orig.width - w) / 2, anchor === 'center' ? (orig.height - h) / 2 : orig.height - h, w, h); r(c) };
    i.onerror = () => j(new Error('slot img ' + p)); i.src = p });
};
