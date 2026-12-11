// Palette C · 2D mesh rig for Flow cut-outs (rule 13: characters move like the reference).
// A cut-out is covered by a grid mesh; each vertex is skinned to bones (linear blend, Gaussian falloff by distance to the
// bone segment, limited to the bones of the body region it sits in). A pose = angle per bone (+ root move/breath).
// Triangles are drawn with per-triangle affine texture mapping, so the frame stays a pure function of t.
'use strict';
const RIG = (() => {
  const inPoly = (u, v, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > v) !== (yj > v) && u < (xj - xi) * (v - yi) / (yj - yi) + xi) c = !c; } return c; };
  function segDist(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
  const cache = new Map();
  function build(im, def) {
    const k = def.id; if (cache.has(k)) return cache.get(k);
    const iw = im.naturalWidth, ih = im.naturalHeight, nx = def.grid?.[0] || 18, ny = def.grid?.[1] || Math.round(18 * ih / iw);
    // alpha occupancy per cell (skip empty cells)
    const c = document.createElement('canvas'); c.width = nx * 4; c.height = ny * 4; const x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height);
    const A = x.getImageData(0, 0, c.width, c.height).data, occ = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let s = 0; for (let yy = 0; yy < 4; yy++) for (let xx = 0; xx < 4; xx++) s += A[(((j * 4 + yy) * c.width) + i * 4 + xx) * 4 + 3];
      occ.push(s > 40); }
    const B = def.bones, idx = Object.fromEntries(B.map((b, i) => [b.name, i])), sig = (def.sigma || .05) * ih;
    const verts = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const u = i / nx, v = j / ny, px = u * iw, py = v * ih;
      let elig = def.default; for (const r of def.regions || []) if (r.polys.some(P => inPoly(u, v, P))) { elig = r.bones; break; }
      let w = elig.map(n => { const b = B[idx[n]]; const d = segDist(px, py, b.joint[0] * iw, b.joint[1] * ih, b.tip[0] * iw, b.tip[1] * ih); return Math.exp(-((d / sig) ** 2)) + 1e-6; });
      const s = w.reduce((a, b) => a + b, 0); w = w.map(q => q / s);
      verts.push({ px, py, bi: elig.map(n => idx[n]), w });
    }
    const R = { iw, ih, nx, ny, occ, verts, B, idx }; cache.set(k, R); return R;
  }
  // bone world matrices for a pose: [a,b,c,d,e,f] (canvas convention)
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const rotAbout = (deg, x, y, sy = 1) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    // T(x,y) · R · S(1,sy) · T(-x,-y)
    return mul(mul([1, 0, 0, 1, x, y], [c, s, -s, c, 0, 0]), mul([1, 0, 0, sy, 0, 0], [1, 0, 0, 1, -x, -y])); };
  function matrices(R, pose) {
    const M = []; R.B.forEach((b, i) => { const a = pose[b.name] || 0, jx = b.joint[0] * R.iw, jy = b.joint[1] * R.ih;
      let m = rotAbout(a, jx, jy, b.name === R.B[0].name ? 1 + (pose.breath || 0) : 1);
      if (i === 0) m = mul([1, 0, 0, 1, (pose.dx || 0) * R.iw, (pose.dy || 0) * R.ih], m);
      M[i] = b.parent ? mul(M[R.idx[b.parent]], m) : m; }); return M;
  }
  function tri(ctx, im, s, d) {
    const [x0, y0, x1, y1, x2, y2] = s, [u0, v0, u1, v1, u2, v2] = d;
    const den = x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1); if (!den) return;
    const a = (u0 * (y1 - y2) + u1 * (y2 - y0) + u2 * (y0 - y1)) / den, c = (u0 * (x2 - x1) + u1 * (x0 - x2) + u2 * (x1 - x0)) / den;
    const e = (u0 * (x1 * y2 - x2 * y1) + u1 * (x2 * y0 - x0 * y2) + u2 * (x0 * y1 - x1 * y0)) / den;
    const b = (v0 * (y1 - y2) + v1 * (y2 - y0) + v2 * (y0 - y1)) / den, dd = (v0 * (x2 - x1) + v1 * (x0 - x2) + v2 * (x1 - x0)) / den;
    const f = (v0 * (x1 * y2 - x2 * y1) + v1 * (x2 * y0 - x0 * y2) + v2 * (x0 * y1 - x1 * y0)) / den;
    const cx = (u0 + u1 + u2) / 3, cy = (v0 + v1 + v2) / 3, g = 1.2;            // expand clip ~1px to hide seams
    const ex = (u, v) => { const L = Math.hypot(u - cx, v - cy) || 1; return [u + (u - cx) / L * g, v + (v - cy) / L * g]; };
    const p0 = ex(u0, v0), p1 = ex(u1, v1), p2 = ex(u2, v2);
    ctx.save(); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.closePath(); ctx.clip();
    ctx.transform(a, b, c, dd, e, f); ctx.drawImage(im, 0, 0); ctx.restore();
  }
  // draw rigged cut-out: bottom-centre at (0,0) of current transform, height h px
  function draw(ctx, im, def, pose, h) {
    const R = build(im, def), M = matrices(R, pose), s = h / R.ih, ox = -R.iw / 2;
    const P = R.verts.map(v => { let X = 0, Y = 0; v.bi.forEach((b, k) => { const m = M[b], w = v.w[k]; X += w * (m[0] * v.px + m[2] * v.py + m[4]); Y += w * (m[1] * v.px + m[3] * v.py + m[5]); });
      return [(X + ox) * s, (Y - R.ih) * s]; });
    const W1 = R.nx + 1;
    for (let j = 0; j < R.ny; j++) for (let i = 0; i < R.nx; i++) { if (!R.occ[j * R.nx + i]) continue;
      const a = j * W1 + i, b = a + 1, c = a + W1, d = c + 1, V = R.verts;
      tri(ctx, im, [V[a].px, V[a].py, V[b].px, V[b].py, V[d].px, V[d].py], [...P[a], ...P[b], ...P[d]]);
      tri(ctx, im, [V[a].px, V[a].py, V[d].px, V[d].py, V[c].px, V[c].py], [...P[a], ...P[d], ...P[c]]); }
  }
  // keyframes: [[F, {bone: deg, ...}], ...] → pose at F (smoothstep between keys)
  function at(keys, F) {
    if (!keys || !keys.length) return {}; if (F <= keys[0][0]) return keys[0][1]; const L = keys[keys.length - 1]; if (F >= L[0]) return L[1];
    let i = 1; while (keys[i][0] < F) i++; const [f0, a] = keys[i - 1], [f1, b] = keys[i], p = (F - f0) / (f1 - f0), e = p * p * (3 - 2 * p);
    const o = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => o[k] = (a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * e); return o;
  }
  return { draw, at, build };
})();

// ---------- rig definitions per cut-out (joints marked by eye on grid sheets; u,v = fraction of image w,h) ----------
const RIGS = {
  maker_full: { id: 'maker_full', grid: [16, 38], sigma: .05, default: ['root', 'chest'],
    bones: [{ name: 'root', joint: [.48, .62], tip: [.47, .32] }, { name: 'chest', parent: 'root', joint: [.47, .32], tip: [.45, .18] },
      { name: 'head', parent: 'chest', joint: [.45, .18], tip: [.43, .05] },
      { name: 'armR', parent: 'chest', joint: [.70, .21], tip: [.76, .36] }, { name: 'foreR', parent: 'armR', joint: [.76, .36], tip: [.66, .42] }],
    regions: [{ polys: [[[.62, .33], [.86, .33], [.86, .45], [.6, .45]], [[.62, .1], [1, .0], [1, .2], [.7, .36], [.63, .33]]], bones: ['foreR', 'armR'] },
      { polys: [[[.66, .17], [.86, .17], [.86, .33], [.68, .33]]], bones: ['armR', 'chest'] },
      { polys: [[[.2, 0], [.72, 0], [.68, .195], [.24, .195]]], bones: ['head', 'chest'] }] },
  maker_bench: { id: 'maker_bench', grid: [16, 34], sigma: .05, default: ['root', 'chest'],
    bones: [{ name: 'root', joint: [.55, .66], tip: [.6, .4] }, { name: 'chest', parent: 'root', joint: [.6, .4], tip: [.56, .27] },
      { name: 'head', parent: 'chest', joint: [.56, .27], tip: [.4, .1] }, { name: 'hands', parent: 'chest', joint: [.58, .5], tip: [.28, .47] }],
    regions: [{ polys: [[[0, .37], [.52, .35], [.58, .58], [0, .58]]], bones: ['hands', 'chest'] },
      { polys: [[[.18, 0], [.78, 0], [.74, .29], [.32, .3], [.18, .24]]], bones: ['head', 'chest'] }] },
  maker_bust: { id: 'maker_bust', grid: [16, 28], sigma: .06, default: ['root', 'chest'],
    bones: [{ name: 'root', joint: [.5, .9], tip: [.5, .55] }, { name: 'chest', parent: 'root', joint: [.5, .55], tip: [.5, .34] },
      { name: 'head', parent: 'chest', joint: [.5, .34], tip: [.5, .08] }],
    regions: [{ polys: [[[.2, 0], [.8, 0], [.76, .36], [.26, .36]]], bones: ['head', 'chest'] }] },
  auctioneer: { id: 'auctioneer', grid: [16, 32], sigma: .05, default: ['root', 'chest'],
    bones: [{ name: 'root', joint: [.4, .5], tip: [.4, .3] }, { name: 'chest', parent: 'root', joint: [.4, .3], tip: [.4, .15] },
      { name: 'head', parent: 'chest', joint: [.4, .15], tip: [.4, .02] }, { name: 'garm', parent: 'chest', joint: [.07, .28], tip: [.07, .1] },
      { name: 'legL', parent: 'root', joint: [.34, .55], tip: [.3, .95] }, { name: 'legR', parent: 'root', joint: [.48, .55], tip: [.6, .95] }],
    regions: [{ polys: [[[0, .02], [.17, .02], [.17, .26], [0, .26]]], bones: ['garm', 'chest'] },
      { polys: [[[.26, 0], [.54, 0], [.54, .155], [.26, .155]]], bones: ['head', 'chest'] },
      { polys: [[[.15, .74], [.41, .74], [.41, 1], [.12, 1]]], bones: ['legL', 'root'] },
      { polys: [[[.41, .74], [.66, .74], [.78, 1], [.41, 1]]], bones: ['legR', 'root'] }] },
};
window.RIG = RIG; window.RIGS = RIGS;
