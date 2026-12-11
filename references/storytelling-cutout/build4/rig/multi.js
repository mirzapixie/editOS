// multi.js — one plate, many bone chains (for photo cut-outs that come as a single image).
// The whole character stays ONE continuous mesh, so there is no cut anywhere. Each vertex picks a region
// (body / leg A / leg B / …) by an optional mask and the nearest chain, gets chain weights with a smooth blend
// across each joint, and near a region's root it blends into the parent bone (hip → pelvis), so the thigh
// top stretches like cloth instead of hinging. Triangles are sorted by region z, so the near leg can pass in
// front of the far leg inside the same mesh.
'use strict';
const RigMulti = (() => {
  const smooth = Rig.smooth;
  function polyProject(C, x, y) {
    let best = 1e9, s = 0, cum = 0; const n = C.length - 1;
    const cums = [0]; for (let k = 1; k <= n; k++) cums.push(cums[k - 1] + Math.hypot(C[k][0] - C[k - 1][0], C[k][1] - C[k - 1][1]));
    for (let k = 0; k < n; k++) {
      const ax = C[k][0], ay = C[k][1], bx = C[k + 1][0] - ax, by = C[k + 1][1] - ay, L2 = bx * bx + by * by;
      const t = ((x - ax) * bx + (y - ay) * by) / L2, tc = Math.min(1, Math.max(0, t));
      const d = Math.hypot(x - ax - bx * tc, y - ay - by * tc);
      const tt = k === 0 ? Math.min(t, 1) : k === n - 1 ? Math.max(t, 0) : tc;
      if (d < best - 1e-6) { best = d; s = cums[k] + tt * Math.sqrt(L2) }
    }
    return { d: best, s, cums };
  }
  // plane normals: [0] = first segment direction (root blend distance), [k] = split direction at inner joint k
  // ('bis' = bisector of the two segments, 'in' = incoming segment, e.g. the shin at the ankle so the trouser hem stays with the shin)
  // region.splitFn[k-1](x,y) (optional) replaces the plane at inner joint k with any signed distance (+ = distal side),
  // e.g. 'inside the shoe' so the trouser hem stays with the shin even where the shoe collar rises beside it
  function planes(C, split) {
    const u = k => { const dx = C[k + 1][0] - C[k][0], dy = C[k + 1][1] - C[k][1], l = Math.hypot(dx, dy); return [dx / l, dy / l] };
    const out = [u(0)];
    for (let k = 1; k < C.length - 1; k++) { const a = u(k - 1), b = u(k), m = (split && split[k - 1]) || 'bis';
      if (m === 'in') out.push(a); else if (m === 'out') out.push(b); else { const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); out.push([x / l, y / l]) } }
    return out;
  }
  // regions: [{name, chain:[joints], blend:[half-widths at inner joints], root:{bone, width}, mask:(x,y)=>bool, z, bias}]
  function build(sk, plate, regions, cell = 10, cellMask = null) {
    const { img, alpha } = plate, W = img.width, H = img.height, nx = Math.ceil(W / cell), ny = Math.ceil(H / cell);
    const used = new Uint8Array(nx * ny), hitA = new Uint8Array(nx * ny), pad = 2;
    for (let cy = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++) {
      let hit = 0;
      for (let y = Math.max(0, cy * cell - pad); y < Math.min(H, (cy + 1) * cell + pad) && !hit; y += 2)
        for (let x = Math.max(0, cx * cell - pad); x < Math.min(W, (cx + 1) * cell + pad); x += 2) if (alpha[(y * W + x) * 4 + 3] > 2) { hit = 1; break }
      hitA[cy * nx + cx] = hit;
      used[cy * nx + cx] = hit && (!cellMask || cellMask((cx + .5) * cell, (cy + .5) * cell)) ? 1 : 0;
    }
    const vid = new Int32Array((nx + 1) * (ny + 1)).fill(-1), verts = [], cells = [];
    const gij = [];
    const V = (i, j) => { const k = j * (nx + 1) + i; if (vid[k] < 0) { vid[k] = verts.length; verts.push([Math.min(i * cell, W), Math.min(j * cell, H)]); gij.push([i, j]) } return vid[k] };
    for (let cy = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++) if (used[cy * nx + cx]) cells.push([V(cx, cy), V(cx + 1, cy), V(cx + 1, cy + 1), V(cx, cy + 1)]);
    const n = verts.length, P = regions.map(r => r.chain.map(j => sk.joints[j].p));
    // feathered cut edges: a vertex touching a cell that has picture but was masked off fades to alpha 0 (only where
    // opts.feather(x,y) says another mesh lies underneath), so a mask cut never shows its cell staircase
    const va = new Float32Array(n).fill(1), feather = regions[0].feather;
    if (feather) for (let v = 0; v < n; v++) { const [i, j] = gij[v];
      for (let cy = j - 1; cy <= j; cy++) for (let cx = i - 1; cx <= i; cx++) { if (cx < 0 || cy < 0 || cx >= nx || cy >= ny) continue; const c = cy * nx + cx;
        if (hitA[c] && !used[c] && feather(verts[v][0], verts[v][1])) va[v] = 0 } }
    const reg = new Int16Array(n), bone = [new Int16Array(n), new Int16Array(n)], w1 = new Float32Array(n);
    const rest = new Float32Array(n * 2), uv = new Float32Array(n * 2);
    const boneNames = []; const bid = nm => { let i = boneNames.indexOf(nm); if (i < 0) { i = boneNames.length; boneNames.push(nm) } return i };
    for (let i = 0; i < n; i++) {
      const [x, y] = verts[i]; rest[2 * i] = x; rest[2 * i + 1] = y; uv[2 * i] = x / W; uv[2 * i + 1] = y / H;
      let br = 0, bd = 1e9, proj = null;
      regions.forEach((r, k) => { if (r.mask && !r.mask(x, y)) return; const p = polyProject(P[k], x, y), d = p.d + (r.bias || 0); if (d < bd) { bd = d; br = k; proj = p } });
      if (!proj) proj = polyProject(P[0], x, y);
      const r = regions[br], C = r.chain, cums = proj.cums, nseg = C.length - 1;
      let s = proj.s;
      reg[i] = br;
      let seg = 0, w = 0;
      if (r.plane) {                                       // split planes at each inner joint (no arc-length ties at the heel)
        const pl = r._planes || (r._planes = planes(P[br], r.split));
        s = (x - P[br][0][0]) * pl[0][0] + (y - P[br][0][1]) * pl[0][1];
        for (let k = 1; k < nseg; k++) { const fn = r.splitFn && r.splitFn[k - 1], h = (r.blend && r.blend[k - 1]) || 20, d = fn ? fn(x, y) : (x - P[br][k][0]) * pl[k][0] + (y - P[br][k][1]) * pl[k][1], b = smooth(-h, h, d); if (b > 0 && b < 1) { seg = k - 1; w = b; break } if (b >= 1) { seg = k; w = 0 } else break }
      } else
      for (let k = 1; k < nseg; k++) { const h = (r.blend && r.blend[k - 1]) || 20, b = smooth(cums[k] - h, cums[k] + h, s); if (b > 0 && b < 1) { seg = k - 1; w = b; break } if (b >= 1) { seg = k; w = 0 } }
      let a = bid(C[seg]), b2 = bid(C[Math.min(seg + 1, nseg - 1)]);
      if (w === 0 && seg === 0 && r.root && s < r.root.width) {         // root blend into the parent bone
        const u = smooth(r.root.from ?? -r.root.width * 0.35, r.root.width, s);
        b2 = a; a = bid(r.root.bone); w = u;
      }
      bone[0][i] = a; bone[1][i] = b2; w1[i] = w;
    }
    // triangles sorted by region z (cell's region = most common among its corners)
    const tris = [];
    for (const c of cells) {
      const rs = c.map(v => reg[v]); const cnt = {}; rs.forEach(q => cnt[q] = (cnt[q] || 0) + 1);
      const rr = +Object.keys(cnt).sort((p, q) => cnt[q] - cnt[p])[0];
      tris.push({ z: regions[rr].z || 0, i: [c[0], c[1], c[2], c[0], c[2], c[3]] });
    }
    tris.sort((p, q) => p.z - q.z);
    const idx = new Uint32Array(tris.length * 6); tris.forEach((t, k) => idx.set(t.i, k * 6));
    return { part: { plate, tint: plate.tint, alpha: 1 }, rest, uv, bone, w1, idx, n, boneNames, reg, va, pos: new Float32Array(n * 2), multi: true };
  }
  function skin(m, sol) {
    const S = m.boneNames.map(b => sol.S[b]), { rest, bone, w1, pos, n } = m;
    for (let i = 0; i < n; i++) {
      const x = rest[2 * i], y = rest[2 * i + 1], a = S[bone[0][i]], w = w1[i];
      let X = a[0] * x + a[2] * y + a[4], Y = a[1] * x + a[3] * y + a[5];
      if (w > 0) { const b = S[bone[1][i]]; X = X * (1 - w) + (b[0] * x + b[2] * y + b[4]) * w; Y = Y * (1 - w) + (b[1] * x + b[3] * y + b[5]) * w }
      pos[2 * i] = X; pos[2 * i + 1] = Y;
    }
  }
  return { build, skin };
})();
