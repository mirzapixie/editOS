// walk.js — walk-in planner for a side-view cut-out (facing +x).
// Feet are planted on real footsteps (no sliding): heel strike → flat → heel rise → swing arc → next heel.
// Legs are solved with 2-bone IK from the hip to the planted ankle. The body arrives with a closing half-step,
// tips forward from inertia and settles (springs = follow-through), then breathes. Pure function of t:
// all springs are integrated once at init on a fixed 240 Hz grid and sampled.
'use strict';
const Walk = (() => {
  const { smooth, ik2 } = Rig, D2R = Math.PI / 180;
  const lerp = (a, b, u) => a + (b - a) * u;
  const rot = (th, x, y) => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];

  // o: {S step (char px), Ts step time (s), x0 pelvis x at t=0, xEnd pelvis x at rest, G ground y, s scale,
  //     lead:'N'|'F' (leg that lands last in front), tMax, foot:{heel, ball, ankleH} in char px}
  function make(sk, o) {
    const s = o.s, J = sk.joints, v = o.S * s / o.Ts, Ts = o.Ts;
    const ft = o.foot || { heel: 36, ball: 75, ankleH: 62 };
    const L1 = Math.hypot(J.kneeN.p[0] - J.hipN.p[0], J.kneeN.p[1] - J.hipN.p[1]) * s;
    const L2 = Math.hypot(J.ankleN.p[0] - J.kneeN.p[0], J.ankleN.p[1] - J.kneeN.p[1]) * s;
    const restThigh = Math.atan2(J.kneeN.p[1] - J.hipN.p[1], J.kneeN.p[0] - J.hipN.p[0]);
    const restShin = Math.atan2(J.ankleN.p[1] - J.kneeN.p[1], J.ankleN.p[0] - J.kneeN.p[0]);
    const tA = (o.xEnd + 6 * s - o.S * s / 2 - o.x0) / v, tE = tA + 1.25 * Ts;
    const lead = o.lead || 'N', other = lead === 'N' ? 'F' : 'N';
    const xs = t => o.x0 + v * t;
    // footsteps
    const steps = { N: [], F: [] };
    for (let k = 14; k >= 0; k--) { const t = tA - k * Ts, leg = k % 2 === 0 ? lead : other; steps[leg].push({ t, x: xs(t) + o.S * s / 2, th: -18 * D2R, lift: 46 * s, swing: 0.8 * Ts }) }
    const front = steps[lead][steps[lead].length - 1];
    steps[other].push({ t: tA + 0.9 * Ts, x: front.x - 14 * s, th: -6 * D2R, lift: 26 * s, swing: 0.7 * Ts, final: true });
    const tStill = tA + 0.9 * Ts;
    // pelvis x: steady, then Hermite ease into xEnd with zero end velocity
    const px = t => {
      if (t <= tA) return xs(t);
      if (t >= tE) return o.xEnd;
      const D = tE - tA, u = (t - tA) / D, p0 = xs(tA), m0 = v * D, p1 = o.xEnd;
      const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u;
      return h00 * p0 + h10 * m0 + h01 * p1;
    };
    const walkAmt = t => 1 - smooth(tA, tE, t);
    const ease = u => u - Math.sin(2 * Math.PI * u) / (2 * Math.PI);

    function foot(leg, t) {
      const C = steps[leg]; let k = -1;
      for (let i = 0; i < C.length; i++) if (C[i].t <= t) k = i;
      if (k < 0) k = 0;
      const c = C[k], nx = C[k + 1], lift = nx ? nx.t - nx.swing : Infinity;
      const G = o.G, flat = [c.x, G - ft.ankleH * s];
      const heelPose = (x, th) => { const p = [x - ft.heel * s, G], r = rot(th, ft.heel * s, -ft.ankleH * s); return [p[0] + r[0], p[1] + r[1]] };
      const ballPose = (x, th) => { const p = [x + ft.ball * s, G], r = rot(th, -ft.ball * s, -ft.ankleH * s); return [p[0] + r[0], p[1] + r[1]] };
      if (t < lift) {
        const dt = t - c.t, roll = 0.16 * Ts;
        if (dt < roll) { const th = c.th * (1 - smooth(0, 1, dt / roll)); return { A: heelPose(c.x, th), th, planted: true } }
        if (nx) { const h0 = lift - 0.45 * Ts; if (t > h0) { const th = 32 * D2R * Math.pow((t - h0) / (0.45 * Ts), 1.6); return { A: ballPose(c.x, th), th, planted: true } } }
        return { A: flat, th: 0, planted: true };
      }
      const u = (t - lift) / (nx.t - lift), e = ease(u);
      const a = ballPose(c.x, 32 * D2R), b = heelPose(nx.x, nx.th);
      const th = lerp(32 * D2R, nx.th, smooth(0, 0.85, u));
      return { A: [lerp(a[0], b[0], e), lerp(a[1], b[1], e) - nx.lift * Math.pow(Math.sin(Math.PI * u), 0.9)], th, planted: false };
    }

    // pelvis height above ankle line (char px): bob while walking, rise to standing, knee-soften dip on arrival
    function hTarget(t) {
      const w = walkAmt(t), bob = 401 - 8 * Math.cos(2 * Math.PI * (t - tA) / Ts - 0.35);
      let h = lerp(410, bob, w);
      const tau = t - (tStill - 0.02);
      if (tau > 0) h += -9 * Math.exp(-4.2 * tau) * Math.sin(2 * Math.PI * 1.5 * tau);
      return h;
    }
    const hipOff = [J.hipN.p[0] - J.pelvis.p[0], J.hipN.p[1] - J.pelvis.p[1]];
    function body(t) {
      const x = px(t) + (1 - walkAmt(t)) * 3 * s * Math.sin(2 * Math.PI * Math.max(0, t - tE) / 5.2);
      let hipY = o.G - ft.ankleH * s - hTarget(t) * s;
      const fN = foot('N', t), fF = foot('F', t), hipX = x + hipOff[0] * s;
      for (const f of [fN, fF]) if (f.planted) { const dx = f.A[0] - hipX, hm = Math.sqrt(Math.max(0, ((L1 + L2) * 0.997) ** 2 - dx * dx)); hipY = Math.max(hipY, f.A[1] - hm) }
      return { x, hipY, fN, fF };
    }

    // ----- springs (follow-through), integrated once -----
    const t0 = -1.5, dt = 1 / 240, N = Math.ceil((o.tMax - t0) / dt) + 2;
    const ch = { lean: new Float32Array(N), armN: new Float32Array(N), armF: new Float32Array(N), elbN: new Float32Array(N), elbF: new Float32Array(N),
      wriN: new Float32Array(N), wriF: new Float32Array(N), neck: new Float32Array(N) };
    const acc = t => (px(t + 0.01) - 2 * px(t) + px(t - 0.01)) / 1e-4 / s;
    const thighOf = (b, f, side) => { const hx = b.x + (side === 'N' ? hipOff[0] : hipOff[0] - 10) * s; return ik2([hx, b.hipY], f.A, L1, L2, 1).thigh };
    const st = {}; const sp = (k, target, w, z) => { const S = st[k] || (st[k] = { x: target, v: 0 }); const a = w * w * (target - S.x) - 2 * z * w * S.v; S.v += a * dt; S.x += S.v * dt; return S.x };
    let prevHip = null;
    for (let i = 0; i < N; i++) {
      const t = t0 + i * dt, w = walkAmt(t), b = body(t);
      ch.lean[i] = sp('lean', 0.065 * w + Math.min(0.09, Math.max(-0.09, 0.000095 * -acc(t))), 8, 0.3);
      // arms are driven by the legs' relative swing (same-side leg forward → same-side arm back)
      const dN = Math.PI / 2 - thighOf(b, b.fN, 'N'), dF = Math.PI / 2 - thighOf(b, b.fF, 'F');
      for (const side of ['N', 'F']) {
        const rel = side === 'N' ? dN - dF : dF - dN;
        const a = sp('arm' + side, 0.04 + 0.55 * rel * w, 10.5, 0.4);
        ch['arm' + side][i] = a;
        const e = sp('elb' + side, -0.14 - 0.55 * Math.max(0, -a) - 0.06 * w, 13, 0.38); ch['elb' + side][i] = e;
        ch['wri' + side][i] = sp('wri' + side, -0.05 - 0.35 * Math.max(0, -a) + 0.25 * (e + 0.14), 9, 0.32);
      }
      const vy = prevHip == null ? 0 : (b.hipY - prevHip) / dt / s; prevHip = b.hipY;
      ch.neck[i] = sp('neck', -0.7 * ch.lean[i] + 0.0011 * vy, 12, 0.38);
    }
    const sample = (k, t) => { const f = (t - t0) / dt, i = Math.max(0, Math.min(N - 2, Math.floor(f))), u = Math.min(1, Math.max(0, f - i)); return ch[k][i] * (1 - u) + ch[k][i + 1] * u };

    // ----- pose at t -----
    function pose(t) {
      const w = walkAmt(t), b = body(t), lean = sample('lean', t), br = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / 3.2);
      const twist = 0.03 * Math.sin(Math.PI * (t - tA) / Ts) * w;
      const pelvisY = b.hipY - hipOff[1] * s;
      const P = { root: { x: b.x, y: pelvisY, s }, j: {} };
      P.j.pelvis = { r: lean };
      P.j.chest = { r: -twist * 0.6 + 0.008 * Math.sin(2 * Math.PI * t / 3.2) };
      P.j.neck = { r: sample('neck', t) + 0.012 * Math.sin(2 * Math.PI * t / 4.3) * (1 - w) };
      for (const side of ['N', 'F']) {
        P.j['shoulder' + side] = { r: sample('arm' + side, t), dy: -2.4 * br };
        P.j['elbow' + side] = { r: sample('elb' + side, t) };
        P.j['wrist' + side] = { r: sample('wri' + side, t) };
        // leg IK in world space, then back to local rotations
        const f = side === 'N' ? b.fN : b.fF, hipC = J['hip' + side].p, hx = b.x + (hipC[0] - J.pelvis.p[0]) * s, hy = pelvisY + (hipC[1] - J.pelvis.p[1]) * s;
        const pr = rot(lean, hx - b.x, hy - pelvisY), H = [b.x + pr[0], pelvisY + pr[1]];
        const k = ik2(H, f.A, L1, L2, 1);
        const thW = k.thigh - restThigh, shW = k.shin - restShin;
        P.j['hip' + side] = { r: thW - lean }; P.j['knee' + side] = { r: shW - thW }; P.j['ankle' + side] = { r: f.th - shW };
      }
      return P;
    }
    return { pose, steps, tA, tE, tStill, px, walkAmt, foot, body };
  }
  return { make };
})();
