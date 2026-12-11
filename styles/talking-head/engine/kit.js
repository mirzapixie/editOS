/* Talking head kit: shared runtime (same slot engine as the editOS palette kit). Load this BEFORE a palette's stage code.
   A palette stage declares its editable slots with defaults:
     const COPY = KIT.copy({...});            // text
     const COL  = KIT.colors({accent:'#f17c04'}); // named colours
     KIT.accentShift('#f17c04');              // optional: hue-shift every saturated canvas colour when the user changes "accent"
     KIT.textMap({'Join':'Join'});            // optional: swap whole drawn strings (for stages whose copy is inline)
     img.src = KIT.asset('logo_lockup','lockup.png');
   User values come from one "slots" object {copy:{}, colors:{}, assets:{}, text:{}}:
     - renderer: window.__KIT_SLOTS injected before load
     - picker:   stage.html?live=<palette-id> reads localStorage 'thkit:<palette-id>'
   Every stage must expose window.ready (promise) and window.renderFrame(frame, ...args). */
(function () {
  const q = new URLSearchParams(location.search);
  let ov = window.__KIT_SLOTS || null;
  if (!ov && q.get('live')) { try { ov = JSON.parse(localStorage.getItem('thkit:' + q.get('live'))); } catch (e) {} }
  ov = ov || {};
  // preset layer: a palette can ship its accepted cut as window.__KIT_PRESET (set by a preset.js loaded before this file).
  // User slots win per key; "preset": false in a slots file switches the preset off.
  const pre = (ov.preset === false ? null : window.__KIT_PRESET) || null;
  if (pre) { ov = Object.assign({}, ov); for (const g of ['copy', 'colors', 'assets', 'text']) if (pre[g] || ov[g]) ov[g] = Object.assign({}, pre[g], ov[g]); }
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  function merge(d, o) {
    if (o === undefined || o === null) return d;
    if (isObj(d)) { const r = {}; for (const k in d) r[k] = merge(d[k], isObj(o) ? o[k] : undefined); return r; }
    if (Array.isArray(d)) { if (!Array.isArray(o)) return d; return o.map((v, i) => merge(d[i] !== undefined ? d[i] : d[0], v)); }
    if (typeof d === 'number') { const n = Number(o); return isNaN(n) ? d : n; }
    return typeof o === typeof d ? o : d;
  }
  // ---- colour helpers
  function parse(c) {
    if (typeof c !== 'string') return null; let m;
    if ((m = /^#([0-9a-f]{3})$/i.exec(c))) return [...m[1]].map(h => parseInt(h + h, 16)).concat(1);
    if ((m = /^#([0-9a-f]{6})$/i.exec(c))) return [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)).concat(1);
    if ((m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.e+-]+)\s*)?\)$/i.exec(c))) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    return null;
  }
  function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
    if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
  function rgbOf(h, s, l) { const f = (p, q, t) => { t = (t % 1 + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    if (s === 0) return [l * 255, l * 255, l * 255]; const q2 = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q2; return [f(p, q2, h + 1 / 3) * 255, f(p, q2, h) * 255, f(p, q2, h - 1 / 3) * 255]; }
  const hexToRgb = h => { const p = parse(h); return p ? p.slice(0, 3) : [255, 255, 255]; };
  let dh = 0; const cache = new Map();
  function shift(c) {
    if (!dh || typeof c !== 'string') return c;
    let r = cache.get(c); if (r !== undefined) return r;
    const p = parse(c);
    if (!p) r = c; else { const [h, s, l] = hsl(p[0], p[1], p[2]);
      if (s < .12 || l < .02 || l > .985 || (s < .3 && l > .75)) r = c; /* greys, black, white and pale paper tints stay as they are */ else { const o = rgbOf(h + dh, s, l); r = `rgba(${Math.round(o[0])},${Math.round(o[1])},${Math.round(o[2])},${p[3]})`; } }
    if (cache.size > 20000) cache.clear(); cache.set(c, r); return r;
  }
  let hooked = false;
  function hookColours() { if (hooked) return; hooked = true;
    const P = CanvasRenderingContext2D.prototype;
    for (const k of ['fillStyle', 'strokeStyle', 'shadowColor']) { const d = Object.getOwnPropertyDescriptor(P, k);
      Object.defineProperty(P, k, { get: d.get, set(v) { d.set.call(this, typeof v === 'string' ? shift(v) : v); }, configurable: true }); }
    const a = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (o, c) { return a.call(this, o, shift(c)); };
  }
  // ---- text map hook
  let TM = null; const seen = new Set();
  // exact match first, then the same text with its leading/trailing spaces kept ("Reel " uses the slot "Reel")
  function tr(s) { if (!TM) return s; if (TM[s] !== undefined) return TM[s]; const t = s.trim(); return (t !== s && t && TM[t] !== undefined) ? s.replace(t, TM[t]) : s; }
  function hookText() { if (TM) return; TM = {};
    const P = CanvasRenderingContext2D.prototype;
    for (const k of ['fillText', 'strokeText', 'measureText']) { const f = P[k];
      P[k] = function (s, ...r) { if (KIT.record && typeof s === 'string') seen.add(s); return f.call(this, typeof s === 'string' ? tr(s) : s, ...r); }; }
  }
  const KIT = window.KIT = {
    overrides: ov, defaults: { copy: {}, colors: {}, assets: {}, text: {} }, record: !!q.get('record'), seen,
    live: q.get('live') || null,
    copy(d) { Object.assign(this.defaults.copy, d); return merge(d, ov.copy); },
    colors(d) { Object.assign(this.defaults.colors, d); return merge(d, ov.colors); },
    rgb: hexToRgb,
    hex3(h) { const [r, g, b] = hexToRgb(h); return (r << 16) | (g << 8) | b; },
    /* hue-shift all saturated colours drawn on any 2D canvas by (user accent hue - default accent hue) */
    accentShift(defHex, key = 'accent') { this.defaults.colors[key] = defHex; const u = ov.colors && ov.colors[key];
      if (u && parse(u) && u.toLowerCase() !== defHex.toLowerCase()) { const a = hsl(...hexToRgb(defHex)), b = hsl(...hexToRgb(u)); if (b[1] >= .12) { dh = b[0] - a[0]; hookColours(); } }
      return u || defHex; },
    shift,
    textMap(d) { hookText(); Object.assign(this.defaults.text, d); for (const k in d) { const u = ov.text && ov.text[k]; TM[k] = (typeof u === 'string') ? u : d[k]; } return TM; },
    t(s) { return tr(s); },
    asset(key, def) { this.defaults.assets[key] = def; const u = ov.assets && ov.assets[key]; return (typeof u === 'string' && u) ? u : def; },
  };
  if (KIT.record) hookText();
})();
