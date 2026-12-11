// rig.js — cut-out puppet engine.
// A character = plates (cut-out images) + marked joints + parts. Each part becomes a grid mesh clipped to its
// plate's alpha; every vertex is skinned to the bones of its chain with a smooth blend across each joint, so a
// limb bends like paper instead of hinging (no visible cut). Where a part meets another plate (shoulder, hip) the
// plate ends in a round cap centred on the joint: rotating a circle about its own centre never shows a seam.
// Pose = per-joint local rotation r (+ optional offset dx,dy in parent space). Root carries world x,y,scale.
'use strict';
const Rig = (() => {
  const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t) };
  // 2D affine [a,b,c,d,e,f]: x' = a x + c y + e, y' = b x + d y + f
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const T = (x, y) => [1, 0, 0, 1, x, y], R = r => { const c = Math.cos(r), s = Math.sin(r); return [c, s, -s, c, 0, 0] };
  const Sc = s => [s, 0, 0, s, 0, 0];
  const ap = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

  // ---------------- skeleton ----------------
  function skeleton(joints) {           // joints: {name:{p:[x,y], parent}}
    const order = [], seen = new Set();
    const visit = n => { if (seen.has(n)) return; const j = joints[n]; if (j.parent) visit(j.parent); seen.add(n); order.push(n) };
    Object.keys(joints).forEach(visit);
    return { joints, order };
  }
  // pose: {root:{x,y,s}, j:{name:{r,dx,dy}}} → {S:{name:skinMatrix}, W:{name:worldMatrix}, pos:{name:[x,y]}, rot:{name:rad}}
  function solve(sk, pose) {
    const W = {}, S = {}, pos = {}, rot = {};
    for (const n of sk.order) {
      const j = sk.joints[n], q = pose.j[n] || {}, r = q.r || 0;
      let m;
      if (!j.parent) { const o = pose.root; m = mul(mul(mul(T(o.x, o.y), R(r)), Sc(o.s || 1)), T(q.dx || 0, q.dy || 0)); rot[n] = r }
      else { const p = sk.joints[j.parent]; m = mul(mul(W[j.parent], T(j.p[0] - p.p[0] + (q.dx || 0), j.p[1] - p.p[1] + (q.dy || 0))), R(r)); rot[n] = rot[j.parent] + r }
      if (!j.parent) m = mul(m, R(0));
      W[n] = m; S[n] = mul(m, T(-j.p[0], -j.p[1])); pos[n] = ap(m, 0, 0);
    }
    return { W, S, pos, rot };
  }

  // ---------------- mesh ----------------
  function alphaOf(img) {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height).data;
  }
  // part: {plate:{img,W,H,alpha}, off:[dx,dy] plate→char, chain:[joint names], blend:[half-width at each inner joint],
  //        tint:[r,g,b], z}
  function buildPart(sk, part, cell = 8) {
    const { img, alpha } = part.plate, W = img.width, H = img.height, nx = Math.ceil(W / cell), ny = Math.ceil(H / cell);
    const used = new Uint8Array(nx * ny), pad = 2;
    for (let cy = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++) {
      let hit = 0;
      for (let y = Math.max(0, cy * cell - pad); y < Math.min(H, (cy + 1) * cell + pad) && !hit; y++)
        for (let x = Math.max(0, cx * cell - pad); x < Math.min(W, (cx + 1) * cell + pad); x++) if (alpha[(y * W + x) * 4 + 3] > 2) { hit = 1; break }
      used[cy * nx + cx] = hit;
    }
    const vid = new Int32Array((nx + 1) * (ny + 1)).fill(-1), verts = [], idx = [];
    const V = (i, j) => { const k = j * (nx + 1) + i; if (vid[k] < 0) { vid[k] = verts.length; verts.push([Math.min(i * cell, W), Math.min(j * cell, H)]) } return vid[k] };
    for (let cy = 0; cy < ny; cy++) for (let cx = 0; cx < nx; cx++) if (used[cy * nx + cx]) {
      const a = V(cx, cy), b = V(cx + 1, cy), c = V(cx + 1, cy + 1), d = V(cx, cy + 1); idx.push(a, b, c, a, c, d);
    }
    // chain polyline in char space
    const C = part.chain.map(n => sk.joints[n].p), cum = [0];
    for (let k = 1; k < C.length; k++) cum.push(cum[k - 1] + Math.hypot(C[k][0] - C[k - 1][0], C[k][1] - C[k - 1][1]));
    const nseg = C.length - 1, n = verts.length;
    const rest = new Float32Array(n * 2), uv = new Float32Array(n * 2), j0 = new Int16Array(n), j1 = new Int16Array(n), w1 = new Float32Array(n), sv = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const [px, py] = verts[i], qx = px + part.off[0], qy = py + part.off[1];
      rest[2 * i] = qx; rest[2 * i + 1] = qy; uv[2 * i] = px / W; uv[2 * i + 1] = py / H;
      let best = 1e9, s = 0;
      for (let k = 0; k < nseg; k++) {
        const ax = C[k][0], ay = C[k][1], bx = C[k + 1][0] - ax, by = C[k + 1][1] - ay, L2 = bx * bx + by * by;
        let t = ((qx - ax) * bx + (qy - ay) * by) / L2; const tc = Math.min(1, Math.max(0, t));
        const d = Math.hypot(qx - ax - bx * tc, qy - ay - by * tc);
        // beyond the chain ends, keep extrapolating so caps follow their end bone
        const tt = (k === 0 ? Math.min(t, 1) : k === nseg - 1 ? Math.max(t, 0) : tc);
        if (d < best - 1e-6) { best = d; s = cum[k] + tt * Math.sqrt(L2) }
      }
      sv[i] = s;
      // membership: past inner joint k with smooth blend of half-width blend[k-1]
      let seg = 0, w = 0;
      for (let k = 1; k < nseg; k++) {
        const h = (part.blend && part.blend[k - 1]) || 20, b = smooth(cum[k] - h, cum[k] + h, s);
        if (b > 0 && b < 1) { seg = k - 1; w = b; break }
        if (b >= 1) { seg = k; w = 0 }
      }
      j0[i] = seg; j1[i] = Math.min(seg + 1, nseg - 1); w1[i] = w;
    }
    return { part, rest, uv, j0, j1, w1, sv, idx: new Uint16Array(idx), n, bones: part.chain.slice(0, nseg), pos: new Float32Array(n * 2) };
  }
  function skin(mesh, sol) {
    const S = mesh.bones.map(b => sol.S[b]), { rest, j0, j1, w1, pos, n } = mesh;
    for (let i = 0; i < n; i++) {
      const x = rest[2 * i], y = rest[2 * i + 1], a = S[j0[i]], w = w1[i];
      let X = a[0] * x + a[2] * y + a[4], Y = a[1] * x + a[3] * y + a[5];
      if (w > 0) { const b = S[j1[i]]; X = X * (1 - w) + (b[0] * x + b[2] * y + b[4]) * w; Y = Y * (1 - w) + (b[1] * x + b[3] * y + b[5]) * w }
      pos[2 * i] = X; pos[2 * i + 1] = Y;
    }
  }

  // ---------------- WebGL renderer ----------------
  function gl(W, H) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('webgl2', { premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: true, antialias: true });
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o };
    const pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, `#version 300 es
in vec2 aPos; in vec2 aUV; in float aA; uniform vec2 uRes; out vec2 vUV; out float vA;
void main(){ vec2 c = aPos / uRes * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0.0, 1.0); vUV = aUV; vA = aA; }`));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, `#version 300 es
precision highp float; uniform sampler2D uTex; uniform sampler2D uMask; uniform float uHasMask; uniform vec3 uTint; uniform float uAlpha; in vec2 vUV; in float vA; out vec4 o;
void main(){ vec4 c = texture(uTex, vUV); float k = uHasMask > 0.5 ? texture(uMask, vUV).a : 1.0; o = vec4(c.rgb * uTint, c.a) * uAlpha * vA * k; }`));
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));
    const L = { aPos: g.getAttribLocation(pr, 'aPos'), aUV: g.getAttribLocation(pr, 'aUV'), aA: g.getAttribLocation(pr, 'aA'), uRes: g.getUniformLocation(pr, 'uRes'),
      uTex: g.getUniformLocation(pr, 'uTex'), uMask: g.getUniformLocation(pr, 'uMask'), uHasMask: g.getUniformLocation(pr, 'uHasMask'), uTint: g.getUniformLocation(pr, 'uTint'), uAlpha: g.getUniformLocation(pr, 'uAlpha') };
    const tex = new Map();
    function texOf(img) {
      if (tex.has(img)) return tex.get(img);
      const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img); g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      tex.set(img, t); return t;
    }
    const bufs = new Map();
    function draw(meshes) {
      g.viewport(0, 0, W, H); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      g.useProgram(pr); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform2f(L.uRes, W, H); g.uniform1i(L.uTex, 0); g.uniform1i(L.uMask, 1);
      for (const m of meshes) {
        let b = bufs.get(m);
        if (!b) {
          b = { p: g.createBuffer(), u: g.createBuffer(), i: g.createBuffer(), a: m.va ? g.createBuffer() : null };
          if (b.a) { g.bindBuffer(g.ARRAY_BUFFER, b.a); g.bufferData(g.ARRAY_BUFFER, m.va, g.STATIC_DRAW) }
          g.bindBuffer(g.ARRAY_BUFFER, b.u); g.bufferData(g.ARRAY_BUFFER, m.uv, g.STATIC_DRAW);
          g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, b.i); g.bufferData(g.ELEMENT_ARRAY_BUFFER, m.idx, g.STATIC_DRAW); bufs.set(m, b);
        }
        g.bindBuffer(g.ARRAY_BUFFER, b.p); g.bufferData(g.ARRAY_BUFFER, m.pos, g.DYNAMIC_DRAW);
        g.enableVertexAttribArray(L.aPos); g.vertexAttribPointer(L.aPos, 2, g.FLOAT, false, 0, 0);
        g.bindBuffer(g.ARRAY_BUFFER, b.u); g.enableVertexAttribArray(L.aUV); g.vertexAttribPointer(L.aUV, 2, g.FLOAT, false, 0, 0);
        if (L.aA >= 0) { if (b.a) { g.bindBuffer(g.ARRAY_BUFFER, b.a); g.enableVertexAttribArray(L.aA); g.vertexAttribPointer(L.aA, 1, g.FLOAT, false, 0, 0) } else { g.disableVertexAttribArray(L.aA); g.vertexAttrib1f(L.aA, 1) } }
        g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, b.i);
        // optional pixel-exact cut mask (plate-sized canvas, alpha = keep): mesh cells only need to cover it
        g.uniform1f(L.uHasMask, m.mask ? 1 : 0); if (m.mask) { g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, texOf(m.mask)) }
        g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, texOf(m.part.plate.img));
        const t = m.part.tint || [1, 1, 1]; g.uniform3f(L.uTint, t[0], t[1], t[2]); g.uniform1f(L.uAlpha, m.part.alpha ?? 1);
        g.drawElements(g.TRIANGLES, m.idx.length, m.idx instanceof Uint32Array ? g.UNSIGNED_INT : g.UNSIGNED_SHORT, 0);
      }
    }
    return { canvas: cv, draw };
  }

  // ---------------- 2-bone IK ----------------
  // hip world H, ankle target A, lengths L1 L2; bendSign +1 bends the knee toward +x when the leg points down
  function ik2(H, A, L1, L2, bendSign = 1) {
    const dx = A[0] - H[0], dy = A[1] - H[1];
    const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3), (L1 + L2) * 0.9995);
    const base = Math.atan2(dy, dx), al = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
    const a1 = base - bendSign * al, K = [H[0] + L1 * Math.cos(a1), H[1] + L1 * Math.sin(a1)];
    return { thigh: a1, shin: Math.atan2(A[1] - K[1], A[0] - K[0]), knee: K };
  }

  // ---------------- debug overlay (the "marked" character) ----------------
  function drawRigOverlay(X, meshes, sol, sk, o = {}) {
    X.save();
    if (o.wire !== false) {
      X.lineWidth = 1; X.strokeStyle = o.wireColor || 'rgba(255,255,255,.11)';
      for (const m of meshes) {
        X.beginPath(); const p = m.pos, I = m.idx;
        for (let k = 0; k < I.length; k += 3) { const a = I[k] * 2, b = I[k + 1] * 2, c = I[k + 2] * 2; X.moveTo(p[a], p[a + 1]); X.lineTo(p[b], p[b + 1]); X.lineTo(p[c], p[c + 1]); X.closePath() }
        X.stroke();
      }
    }
    const far = n => /F$/.test(n) && n !== 'pelvisF';
    X.lineWidth = 4; X.lineCap = 'round';
    for (const n of sk.order) { const j = sk.joints[n]; if (!j.parent || o.hide?.includes(n)) continue; const a = sol.pos[j.parent], b = sol.pos[n];
      X.strokeStyle = far(n) ? 'rgba(255,214,0,.45)' : 'rgba(255,214,0,.95)'; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke() }
    X.font = '600 22px Inter, sans-serif'; X.textBaseline = 'middle';
    for (const n of sk.order) {
      if (o.hide?.includes(n)) continue; const p = sol.pos[n], f = far(n), r = f ? 8 : 12;
      X.fillStyle = f ? 'rgba(255,214,0,.6)' : '#FFD600'; X.strokeStyle = '#111'; X.lineWidth = 3;
      X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.fill(); X.stroke();
      if (!f && o.labels !== false) { const lab = n.replace(/N$/, ''); X.fillStyle = '#111'; X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 5;
        const left = /^(pelvis|chest|wrist)/.test(n); X.textAlign = left ? 'right' : 'left'; const lx = p[0] + (left ? -18 : 18);
        X.strokeText(lab, lx, p[1]); X.fillText(lab, lx, p[1]) }
    }
    X.restore();
  }

  return { skeleton, solve, buildPart, skin, gl, ik2, alphaOf, drawRigOverlay, smooth, mul, T, R, ap };
})();
