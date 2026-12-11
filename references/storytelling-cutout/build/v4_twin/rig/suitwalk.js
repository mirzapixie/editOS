// suitwalk.js — suit man walk planner (FK phase tables per leg, phase easing into the photo stride, sole-hull foot lock,
// lean / nod springs). Pure maths: runs in the page and in node (for tuning). Needs Rig (rig.js).
'use strict';
const SuitWalk = (() => {
  const D2R = Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = Rig.smooth;
  // ---- marked joints (plate px) ----
  const JP = {
    pelvis: [500, 1080], chest: [537, 700], neck: [542, 392], head: [509, 30],
    hipA: [432, 1118], kneeA: [440, 1559], ankleA: [276, 2038], toeA: [17, 2113],
    hipB: [573, 1118], kneeB: [583, 1507], ankleB: [781, 1914], toeB: [624, 2057],
  };
  const HULL = {
    A: [[24,2082],[42,2097],[74,2115],[103,2128],[124,2136],[151,2145],[171,2150],[187,2153],[250,2159],[274,2161],[290,2161],[314,2158],[329,2155],[342,2149],[345,2143]],
    B: [[581,2058],[591,2067],[612,2071],[627,2072],[664,2072],[690,2070],[711,2067],[730,2062],[854,2008],[866,2002],[879,1989]],
  };
  const LANE = { A: 2161, B: 2072 }, PHOTO_FOOT = { A: 6.5, B: -17 };
  const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) / D2R;
  const REST = {}; for (const L of ['A', 'B']) REST[L] = { thigh: ang(JP['hip' + L], JP['knee' + L]), shin: ang(JP['knee' + L], JP['ankle' + L]) };
  const PAR = { pelvis: null, chest: 'pelvis', neck: 'chest', head: 'neck', hipA: 'pelvis', kneeA: 'hipA', ankleA: 'kneeA', toeA: 'ankleA',
    hipB: 'pelvis', kneeB: 'hipB', ankleB: 'kneeB', toeB: 'ankleB' };
  const SK = (() => { const J = {}; for (const k in JP) J[k] = { p: JP[k], parent: PAR[k] }; return Rig.skeleton(J) })();

  // ---- phase tables, one per leg (world degrees: 90 = straight down, > 90 = forward = −x; foot + = toe up).
  // The legs are foreshortened differently in the photo (A: 441/506 px, B: 389/452 px), so each leg has its own table.
  // A p = 0 is A's photo pose (heel strike); B p = 0.5 is B's photo pose (push-off). Leg phase: A = φ, B = φ + 0.5.
  // tuned 2026-12-05 by an optimiser (steady speed, swing clearance ≥ 25 plate px, clean landing, no backward kick,
  // knee never more hyperextended than the photo); photo keys A@0 and B@0.5 fixed.
  const TABLES = {
    A: [[0, 88.96, 108.9, 6.5], [0.1, 91, 98, 1.5], [0.25, 85.5, 88, 0], [0.35, 82, 81, 0], [0.42, 83.8, 73, -1.5], [0.5, 91.53, 60.05, -4.5], [0.6, 100.5, 52.5, -8], [0.7, 108, 67, -5], [0.8, 109, 95, 5], [0.9, 99, 108, 16]],
    B: [[0, 100.5, 102.5, -0.5], [0.1, 93.5, 98.5, -2.5], [0.25, 88, 88.5, -6.5], [0.35, 87.5, 79.5, -10.5], [0.42, 88.3, 73, -15], [0.5, 88.53, 64.05, -17], [0.6, 94.5, 49.5, -15], [0.7, 102, 54.5, -9], [0.8, 108, 77, 1], [0.9, 108.5, 101.5, 10]],
  };
  function table(L, p) {                               // periodic non-uniform Catmull-Rom (Hermite, centred slopes)
    const T = TABLES[L], n = T.length; p = p - Math.floor(p);
    const key = i => { const k = ((i % n) + n) % n, w = Math.floor(i / n); return [T[k][0] + w, T[k][1], T[k][2], T[k][3]] };
    let i = 0; while (i < n - 1 && T[i + 1][0] <= p) i++;
    const a = key(i - 1), b = key(i), c = key(i + 1), d = key(i + 2), h = c[0] - b[0], u = (p - b[0]) / h;
    const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u, out = [];
    for (let q = 1; q <= 3; q++) { const m0 = (c[q] - a[q]) / (c[0] - a[0]) * h, m1 = (d[q] - b[q]) / (d[0] - b[0]) * h; out.push(h00 * b[q] + h10 * m0 + h01 * c[q] + h11 * m1) }
    return out;
  }
  function legPose(P, ph, pelvisLean) {               // local r from world angles
    for (const [L, off] of [['A', 0], ['B', 0.5]]) {
      const [th, sh, ft] = table(L, ph + off), R = REST[L];
      const dT = (th - R.thigh) * D2R, dS = (sh - R.shin) * D2R, dF = (ft - PHOTO_FOOT[L]) * D2R;
      P.j['hip' + L] = { r: dT - pelvisLean }; P.j['knee' + L] = { r: dS - dT }; P.j['ankle' + L] = { r: dF - dS };
    }
  }
  function lowest(sol, L) {
    const S = sol.S['ankle' + L]; let best = null, bi = -1;
    HULL[L].forEach((q, i) => { const p = Rig.ap(S, q[0], q[1]); if (!best || p[1] > best[1]) { best = p; bi = i } });
    return { p: best, i: bi };
  }

  function makePlan(O) {
    const OMEGA = 1 / (2 * O.Ts);
    const F = tau => tau >= O.D ? OMEGA * (tau - O.D / 2) : OMEGA * tau * tau / (2 * O.D);
    const phi = t => -F(Math.max(0, O.tL - t));
    const walkAmt = t => { const tau = O.tL - t; return tau <= 0 ? 0 : tau >= O.D ? 1 : tau / O.D };
    const s = O.s, dt = 1 / O.hz, N = Math.ceil((O.T1 - O.T0) / dt) + 1, tAt = i => O.T0 + i * dt;
    const laneW = { A: (LANE.A - 1080) * s, B: (LANE.B - 1080) * s };
    // foot lock with a double-support cross-fade: each foot keeps its own anchor (frozen while it is within G of its
    // lane, tracking while it is in the air); the root x is the weight-blend of both feet's locks, weight = nearness to
    // the lane. Rolling (lowest hull point changes) re-anchors that foot without a jump.
    const G = (O.G ?? 10) * s;
    function lock(leanP) {
      const x = new Float64Array(N), y = new Float64Array(N), who = new Int8Array(N), lowA = [], lowB = [], ank = [];
      const an = { A: null, B: null }, idx = { A: -1, B: -1 }; let rx = 0;
      for (let i = 0; i < N; i++) {
        const t = tAt(i), lp = leanP ? leanP[i] : 0, P = { root: { x: 0, y: 0, s }, j: { pelvis: { r: lp } } };
        legPose(P, phi(t), lp);
        const sol = Rig.solve(SK, P), lo = { A: lowest(sol, 'A'), B: lowest(sol, 'B') };
        const req = { A: laneW.A - lo.A.p[1], B: laneW.B - lo.B.p[1] }, ry = Math.min(req.A, req.B);
        let sw = 0, sx = 0;
        for (const L of ['A', 'B']) {
          const gap = req[L] - ry, lx = lo[L].p[0];
          if (gap >= G || an[L] === null) { an[L] = rx + lx; idx[L] = lo[L].i }                  // in the air: track
          else if (lo[L].i !== idx[L]) { const q = HULL[L][idx[L]], ox = Rig.ap(sol.S['ankle' + L], q[0], q[1])[0]; an[L] += lx - ox; idx[L] = lo[L].i }   // rolled: same lock
          const w = 1 - smooth(0, G, gap); sw += w; sx += w * (an[L] - lx);
        }
        rx = sx / sw; x[i] = rx; y[i] = ry; who[i] = req.A <= req.B ? 0 : 1;
        lowA.push([lo.A.p[0], lo.A.p[1] - laneW.A]); lowB.push([lo.B.p[0], lo.B.p[1] - laneW.B]); ank.push([sol.pos.ankleA[0], sol.pos.ankleB[0]]);
      }
      return { x, y, who, lowA, lowB, ank };
    }
    const p1 = lock(null), sig = Math.round(0.06 * O.hz), v = new Float64Array(N), vs = new Float64Array(N), acc = new Float64Array(N);
    for (let i = 1; i < N - 1; i++) v[i] = (p1.x[i + 1] - p1.x[i - 1]) / (2 * dt); v[0] = v[1]; v[N - 1] = v[N - 2];
    for (let i = 0; i < N; i++) { let a = 0, ws = 0; for (let k = -3 * sig; k <= 3 * sig; k++) { const j = clamp(i + k, 0, N - 1), w = Math.exp(-k * k / (2 * sig * sig)); a += v[j] * w; ws += w } vs[i] = a / ws }
    for (let i = 1; i < N - 1; i++) acc[i] = (vs[i + 1] - vs[i - 1]) / (2 * dt);
    // pelvis: steady walking lean only (both soles stay planted on the hold); chest: stop inertia spring; head: late, kept level
    const leanP = new Float64Array(N), chest = new Float64Array(N), nod = new Float64Array(N);
    const c = { x: 0, v: 0 }, n = { x: 0, v: 0 };
    for (let i = 0; i < N; i++) {
      const t = tAt(i), w = walkAmt(t);
      leanP[i] = (O.walkLean ?? -0.035) * smooth(0, 1, w);
      const tg = clamp(-(O.stopLean ?? 0.000028) * acc[i], -0.075, 0.075);
      let a = 70 * (tg - c.x) - 2 * 0.42 * Math.sqrt(70) * c.v; c.v += a * dt; c.x += c.v * dt; chest[i] = c.x;
      const tn = -0.55 * (chest[i] + leanP[i]);
      a = 110 * (tn - n.x) - 2 * 0.5 * Math.sqrt(110) * n.v; n.v += a * dt; n.x += n.v * dt; nod[i] = n.x - tn;
    }
    const p2 = lock(leanP);
    { const k = Math.max(1, Math.round(0.010 * O.hz)), xs = Float64Array.from(p2.x);          // 10 ms smoothing of the hand-over kink
      for (let i = 0; i < N; i++) { let a = 0, ws = 0; for (let d = -3 * k; d <= 3 * k; d++) { const j = clamp(i + d, 0, N - 1), w = Math.exp(-d * d / (2 * k * k)); a += xs[j] * w; ws += w } p2.x[i] = a / ws } }
    const xoff = O.Xe - p2.x[N - 1], yoff = O.Ye;
    const smp = (A, t) => { const f = (t - O.T0) / dt, i = clamp(Math.floor(f), 0, N - 2), u = clamp(f - i, 0, 1); return A[i] * (1 - u) + A[i + 1] * u };
    function pose(t) {
      const w = walkAmt(t), ph = phi(t), hold = 1 - smooth(0, 1, w), th = t - O.tL;
      const br = th > 0 ? Math.sin(2 * Math.PI * th / 2.4) : 0, sway = th > 0 ? Math.sin(2 * Math.PI * th / 1.2) : 0;
      const lp = smp(leanP, t), lc = smp(chest, t);
      const P = { root: { x: smp(p2.x, t) + xoff, y: smp(p2.y, t) + yoff, s }, j: {} };
      P.j.pelvis = { r: lp };
      P.j.chest = { r: lc + 0.015 * Math.sin(2 * Math.PI * ph) * w + 0.0045 * br * hold };
      P.j.neck = { r: -0.55 * (lc + lp) + smp(nod, t) - 0.003 * br * hold + 0.004 * sway * hold };
      legPose(P, ph, lp);
      return P;
    }
    function debug() {
      const out = {}, vel = i => (p2.x[i + 1] - p2.x[i - 1]) / (2 * dt);
      out.x0 = smp(p2.x, 0) + xoff;
      out.hand = []; for (let i = 2; i < N - 2; i++) if (p2.who[i] !== p2.who[i - 1]) out.hand.push([+tAt(i).toFixed(3), 'AB'[p2.who[i]], +vel(i - 2).toFixed(0), +vel(i + 1).toFixed(0)]);
      const clr = { A: 1e9, B: 1e9 }; let slide = 0, slideAt = 0, back = 0, vmin = 0, vmax = -1e9;
      for (let i = 1; i < N - 1; i++) {
        const t = tAt(i); if (t < 0 || t > O.tL) continue;
        for (const [L, lo] of [['A', p2.lowA], ['B', p2.lowB]]) {
          const gap = -(lo[i][1] + p2.y[i]) / s, ph = phi(t) + (L === 'B' ? 0.5 : 0), p = ph - Math.floor(ph);
          if (p > 0.62 && p < 0.88) clr[L] = Math.min(clr[L], gap);
          if ('AB'[p2.who[i]] !== L && gap < 4) { const vx = ((lo[i + 1][0] + p2.x[i + 1]) - (lo[i - 1][0] + p2.x[i - 1])) / (2 * dt) / s; if (Math.abs(vx) > Math.abs(slide)) { slide = vx; slideAt = t } }
        }
        if (t < O.tL - O.D) { vmin = Math.min(vmin, vel(i)); vmax = Math.max(vmax, vel(i)) }
      }
      Object.assign(out, { clearance: clr, slide: +slide.toFixed(0), slideAt: +slideAt.toFixed(3), vMin: +vmin.toFixed(0), vMax: +vmax.toFixed(0) });
      const r = P => Object.fromEntries(Object.entries(P.j).map(([k, v]) => [k, +(v.r / D2R).toFixed(3)]));
      const Pt = pose(O.tL), Pe = pose(O.T1 - 0.31);
      Object.assign(out, { rootTL: [+Pt.root.x.toFixed(2), +Pt.root.y.toFixed(2)], rootEnd: [+Pe.root.x.toFixed(2), +Pe.root.y.toFixed(2)], rEnd: r(Pe), chestMinDeg: +(Math.min(...chest) / D2R).toFixed(2) });
      return out;
    }
    return { pose, phi, walkAmt, p1, p2, N, dt, tAt, xoff, yoff, acc, chest, leanP, nod, laneW, debug };
  }
  // per-phase report: lane-relative depth of each leg's lowest sole point (plate px, + = would sink below its lane)
  function cycleReport(step = 0.05) {
    const rows = [];
    for (let ph = 0; ph <= 1.0001; ph += step) {
      const P = { root: { x: 0, y: 0, s: 1 }, j: {} }; legPose(P, ph, 0); const sol = Rig.solve(SK, P), a = lowest(sol, 'A'), b = lowest(sol, 'B');
      const dA = a.p[1] - (LANE.A - 1080), dB = b.p[1] - (LANE.B - 1080), anc = dA >= dB ? 'A' : 'B';
      rows.push({ ph: +ph.toFixed(2), pB: +((ph + .5) % 1).toFixed(2), A: +dA.toFixed(1), B: +dB.toFixed(1), anc, clr: +Math.abs(dA - dB).toFixed(1), Ax: +a.p[0].toFixed(0), Bx: +b.p[0].toFixed(0) });
    }
    return rows;
  }
  return { JP, HULL, LANE, PHOTO_FOOT, REST, SK, TABLES, table, legPose, lowest, makePlan, cycleReport };
})();
if (typeof module !== 'undefined') module.exports = SuitWalk;
