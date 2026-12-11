// Glow text write-on for canvas stages: the accepted `skills/glow-text` effect (refinedmotion_ After Effects tutorial,
// his settings, see skills/glow-text/RECIPE.md), ported to Canvas 2D so any stage can wrap its own text drawing in it.
//
//   GLOW.draw(ctx, t, {key, draw, sweep, blue, bloom, W, H})
//     t      seconds since the word should start writing on (< 0: nothing drawn)
//     key    a stable id for this word (caches its outline box and colour field)
//     draw   function(c) that draws the word, fully revealed, in its own look, onto canvas context c (same size as ctx)
//     sweep  seconds of the mask sweep (2.6 in the skill: word white by ~0.8 s, blue glint lingers on the last letter)
//     blue   colour strength, 1 = Colorama at Blend With Original 0% (the tutorial)
//     bloom  Deep Glow strength (1 = the skill's bloom)
//
// Layers, as in the tutorial: Glow_Base (the word, revealed by a 45 deg feathered sweep, cubic-bezier(.30,0,0,1)),
// Glow_Colored (a feathered band riding the sweep edge, coloured by Colorama on his greyscale 4-point map: indigo >
// blue > azure > teal, indigo keyed out with Linear Color Key 0% / 10%), Compound Blur (20 at 4K = 0.06 x letter
// height), Deep Glow (5-radius bloom, matched to the reel).
(function () {
  const bz = (() => { // cubic-bezier(0.30, 0, 0, 1) as a lookup table
    const N = 512, X = [], Y = [];
    for (let i = 0; i <= N; i++) { const s = i / N; X.push(3 * (1 - s) ** 2 * s * .30 + s ** 3); Y.push(3 * (1 - s) * s * s + s ** 3); }
    return u => { u = Math.max(0, Math.min(1, u)); let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (X[m] < u) lo = m; else hi = m; }
      const k = (u - X[lo]) / Math.max(1e-9, X[hi] - X[lo]); return Y[lo] + (Y[hi] - Y[lo]) * k; };
  })();
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const CACHE = {}; let T, B, C, S, Wc = 0, Hc = 0;
  function canvases(W, H) { if (W === Wc && H === Hc) return; Wc = W; Hc = H; T = mk(W, H); B = mk(W, H); C = mk(W, H); S = mk(Math.ceil(W / 8), Math.ceil(H / 8)); }
  function bbox(c, W, H) { // outline box of what was drawn (alpha > 0.05), scanned once per word
    const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return x1 < 0 ? null : [x0, y0, x1 + 2, y1 + 2];
  }
  function colourField(box) { // Colorama on his 4-point greyscale map, scaled from his 3840x2160 comp (word ~1280 px) onto this word
    const [x0, y0, x1, y1] = box, w = Math.ceil(x1 - x0) + 2, h = Math.ceil(y1 - y0) + 2, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
    const k = (x1 - x0) / 1280, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const P = [[1503, 390, 1], [1263, 741, 0], [2500, 1257, 1], [2340, 885, 0]].map(([px, py, v]) => [cx + (px - 1920) * k - x0, cy + (py - 1080) * k - y0, v]);
    const stops = [0, .30, .55, .80, 1], cols = [[72, 24, 200], [72, 24, 200], [72, 120, 200], [33, 154, 251], [112, 192, 200]], R2 = (200 * k) ** 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let a = 0, s = 0; for (const [px, py, v] of P) { const q = 1 / (((x - px) ** 2 + (y - py) ** 2) / R2 + 1e-3); a += q * v; s += q; }
      const ph = Math.min(1, Math.max(0, .25 + .75 * a / s)); let j = 0; while (j < 3 && ph > stops[j + 1]) j++;
      const f = (ph - stops[j]) / (stops[j + 1] - stops[j]), r = cols[j][0] + (cols[j + 1][0] - cols[j][0]) * f, gg = cols[j][1] + (cols[j + 1][1] - cols[j][1]) * f, b = cols[j][2] + (cols[j + 1][2] - cols[j][2]) * f;
      const keep = Math.min(1, Math.hypot(r - 72, gg - 24, b - 200) / 25.5), i = (y * w + x) * 4;  // Linear Color Key on indigo, softness 10%
      d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255 * keep;
    }
    g.putImageData(im, 0, 0); return c;
  }
  // a linear gradient along the sweep axis U = x - (y - yc): ramp stops given in U
  function sweepGrad(g, yc, uA, uB, stops) { const G = g.createLinearGradient(uA, yc, uA + (uB - uA) / 2, yc - (uB - uA) / 2);
    for (const [u, a] of stops) G.addColorStop(Math.max(0, Math.min(1, (u - uA) / (uB - uA))), `rgba(255,255,255,${a})`); return G; }

  function draw(ctx, t, o) {
    if (t < 0) return; const W = o.W || ctx.canvas.width, H = o.H || ctx.canvas.height; canvases(W, H);
    const M = ctx.getTransform(), A0 = ctx.globalAlpha, F0 = ctx.filter;   // the caller's transform, opacity and filter carry over
    const tg = T.getContext('2d'); tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.save(); tg.setTransform(M); o.draw(tg); tg.restore();
    let E = CACHE[o.key]; if (!E) { const box = bbox(T, W, H); if (!box) return; E = CACHE[o.key] = { box, field: colourField(box) }; }
    const [x0, y0, x1, y1] = E.box, tw = x1 - x0, th = y1 - y0, yc = (y0 + y1) / 2, blue = o.blue ?? 1, bloom = o.bloom ?? 1;
    const feather = .30 * tw, band = .5 * tw, sweep = o.sweep || 2.6, p = bz(t / sweep), gh = Math.min(th, 260); // Deep Glow radius is in pixels: capped for giant words
    const u0 = x0 - th / 2 - .15 * feather, u1 = x1 + th / 2 + .5 * band, edge = u0 + (u1 - u0) * p, uA = u0 - band - 2 * feather, uB = u1 + 2 * feather;
    // Glow_Base: the word behind a feathered 45 deg sweep
    const bg = B.getContext('2d'); bg.globalCompositeOperation = 'source-over'; bg.clearRect(0, 0, W, H); bg.drawImage(T, 0, 0);
    const be = edge - .35 * band; bg.globalCompositeOperation = 'destination-in';
    bg.fillStyle = sweepGrad(bg, yc, uA, uB, [[uA, 1], [be - feather / 2, 1], [be + feather / 2, 0], [uB, 0]]); bg.fillRect(0, 0, W, H);
    // Glow_Colored: colour field inside the word, inside the band that rides the edge
    const cg = C.getContext('2d'); cg.globalCompositeOperation = 'source-over'; cg.clearRect(0, 0, W, H); cg.drawImage(E.field, x0, y0);
    cg.globalCompositeOperation = 'destination-in'; cg.drawImage(T, 0, 0);
    const lf = .45 * feather, tf = .8 * feather, fade = 1 - .6 * p ** 3;
    cg.fillStyle = sweepGrad(cg, yc, uA, uB, [[uA, 0], [edge - band - tf / 2, 0], [edge - band + tf / 2, fade], [edge - lf / 2, fade], [edge + lf / 2, 0], [uB, 0]]); cg.fillRect(0, 0, W, H);
    // composite: base, the band over it (white under the band dims), Compound Blur as a soft copy of the band
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = F0;
    ctx.globalAlpha = A0; ctx.drawImage(B, 0, 0);
    ctx.globalAlpha = A0 * Math.min(1, .9 * blue); ctx.drawImage(C, 0, 0);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = A0 * .55 * blue; ctx.filter = `blur(${(.06 * th).toFixed(1)}px)`; ctx.drawImage(C, 0, 0); ctx.filter = 'none';
    // Deep Glow: bloom of the whole title, blurred on a 1/8 copy, added back; the band gets its own blue bloom
    const sg = S.getContext('2d'), sw = S.width, sh = S.height;
    const glow = (src, sig, a) => { sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, sw, sh); sg.filter = `blur(${Math.max(.5, sig / 8).toFixed(2)}px)`; sg.drawImage(src, 0, 0, sw, sh); sg.filter = 'none';
      ctx.globalAlpha = A0 * a; ctx.drawImage(S, 0, 0, W, H); };
    for (const [s, w] of [[.03, .40], [.08, .30], [.2, .20], [.5, .11], [1.1, .06]]) glow(B, s * gh, w * bloom);
    for (const [s, w] of [[.03, .40], [.08, .30], [.2, .20]]) glow(C, s * gh, w * bloom * blue * .9);
    for (const [s, w] of [[.12, .5], [.35, .35]]) glow(C, s * gh, w * blue * bloom);
    ctx.restore();
  }
  window.GLOW = { draw, ease: bz, reset: () => { for (const k in CACHE) delete CACHE[k]; } };
})();
