// suitref.js — v3 walk-in that copies the REFERENCE (pin, section 4) instead of a real walk:
// a fast cut-out slide (~1550 px/s) with ONE step, the stride plants on landing, the body brakes hard into place with a
// tiny overshoot, then the camera pulls out (scale 1.32 → 1). Curves are the measured reference curves
// (../analysis/ref_s4_walkin.json), shifted so the reference's "cut" moment (2.62 s) lands on our VO word CUT.
// Needs Rig + SuitWalk.
'use strict';
const SuitRef = (() => {
  const { SK, LANE, legPose, lowest } = SuitWalk, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = Rig.smooth;
  // measured reference keys (reference time, 1080-px screen units)
  const CX = [[2.15, 1833], [2.30, 1600], [2.45, 1368], [2.60, 1135], [2.75, 902], [2.817, 799], [2.883, 701], [2.95, 644], [3.017, 605], [3.083, 579],
    [3.15, 561], [3.217, 555], [3.283, 553], [3.35, 552], [6.0, 552]];
  const BALL = [[0, 819], [2.883, 813], [2.95, 795], [3.017, 783], [3.083, 750], [3.15, 729], [3.217, 705], [3.283, 669], [3.35, 660], [3.417, 636],
    [3.483, 633], [3.55, 630], [3.617, 624], [3.683, 621], [6.0, 621]];
  // monotone cubic (Fritsch–Carlson) through keys
  function mono(K) {
    const n = K.length, d = [], m = new Array(n);
    for (let i = 0; i < n - 1; i++) d.push((K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue } const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b; if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i] } }
    return T => { if (T <= K[0][0]) return K[0][1] + m[0] * (T - K[0][0]); if (T >= K[n - 1][0]) return K[n - 1][1];
      let i = 0; while (K[i + 1][0] < T) i++; const h = K[i + 1][0] - K[i][0], u = (T - K[i][0]) / h;
      return (2 * u ** 3 - 3 * u * u + 1) * K[i][1] + (u ** 3 - 2 * u * u + u) * h * m[i] + (-2 * u ** 3 + 3 * u * u) * K[i + 1][1] + (u ** 3 - u * u) * h * m[i + 1] };
  }
  const cx = mono(CX), ball = mono(BALL);
  function makePlan(O) {
    const shift = O.refCut - O.cut;                 // reference time = our time + shift
    const R = t => t + shift, s = O.s;
    const xAt = t => O.Xe + (cx(R(t)) - 552);
    const camS = t => ball(R(t)) / 621;
    // legs: ONE step. φ goes −0.5 → 0 between entry (ref 2.45) and the stride plant (ref 2.88); before that the legs keep
    // the same cadence; legs pass each other at ref ≈ 2.70 like the reference.
    const T0 = 2.666, T1 = 2.92, slope = 0.5 * 1.5 / (T1 - T0);
    const phi = t => { const T = R(t); if (T >= T1) return 0; if (T <= T0) return -0.5 - slope * (T0 - T); const u = (T - T0) / (T1 - T0); return -0.5 + 0.5 * (1 - Math.pow(1 - u, 1.5)) };
    const PY = SuitWalk.JP.pelvis[1], laneW = { A: (LANE.A - PY) * s, B: (LANE.B - PY) * s };
    // springs at 240 Hz from the measured x curve: pelvis leans with speed, chest takes the brake, head lags
    const hz = 240, dt = 1 / hz, A0 = O.T0, N = Math.ceil((O.T1 - A0) / dt) + 1, lp = new Float64Array(N), ch = new Float64Array(N), nd = new Float64Array(N);
    const c = { x: 0, v: 0 }, n = { x: 0, v: 0 };
    for (let i = 0; i < N; i++) {
      const t = A0 + i * dt, v = (xAt(t + 0.01) - xAt(t - 0.01)) / 0.02, a = (xAt(t + 0.02) - 2 * xAt(t) + xAt(t - 0.02)) / 0.0004;
      lp[i] = 0;
      const tg = 0.087 * clamp(-v / 1500, 0, 1);                                     // sliding fast → leans BACK ≈5°, upright as he lands
      let ac = 110 * (tg - c.x) - 2 * 0.38 * Math.sqrt(110) * c.v; c.v += ac * dt; c.x += c.v * dt; ch[i] = c.x;
      const tn = -0.55 * (ch[i] + lp[i]);
      ac = 160 * (tn - n.x) - 2 * 0.45 * Math.sqrt(160) * n.v; n.v += ac * dt; n.x += n.v * dt; nd[i] = n.x - tn;
    }
    const smp = (Arr, t) => { const f = (t - A0) / dt, i = clamp(Math.floor(f), 0, N - 2), u = clamp(f - i, 0, 1); return Arr[i] * (1 - u) + Arr[i + 1] * u };
    const tEnd = O.T1 - 0.3;                                                         // breathing/sway are zero on the last frame
    // v4.1 (Sarath, 2026-12-05): the reference man stands leaning back and leans back further on the beat ("a DECISION").
    // Measured on the reference (ECC rotation of the upper body): starts 3.21 s (our time), peak +6.5 deg at 3.47, settles +5 deg, held to the
    // cut. Fit: damped step t0 3.21, wn 14.5, zeta 0.35.
    const beatLean = t => { const B = O.beat; if (!B) return 0; const u = t - B.t0; if (u <= 0) return 0;
      const z = B.zeta, w = B.wn, wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + z / Math.sqrt(1 - z * z) * Math.sin(wd * u)) };
    function pose(t) {
      const bl = beatLean(t), ph = phi(t), l = smp(lp, t) + (O.leanP || 0) + bl * (O.beat ? O.beat.pelvis : 0), lc = smp(ch, t), hold = smooth(0, 1, (R(t) - 3.3) / 0.4);
      const lcS = (O.leanC || 0) + bl * (O.beat ? O.beat.chest : 0);           // standing back-lean (chest) + beat lean-back
      const br = Math.sin(2 * Math.PI * (t - tEnd) / 2.4), sw = 0;   // hold: a very subtle breath, no sway
      const P = { root: { x: 0, y: 0, s }, j: { pelvis: { r: l } } };
      legPose(P, ph, l);
      const sol = Rig.solve(SK, P), a = lowest(sol, 'A'), b = lowest(sol, 'B');
      const C = cam(t); P.root.x = C.ax + (xAt(t) - C.ax) / C.S;                     // measured curve is on screen (after the camera)
      P.root.y = O.Ye + Math.min(laneW.A - a.p[1], laneW.B - b.p[1]);
      P.j.chest = { r: lc + lcS + 0.0025 * br * hold };
      // head flop after the landing (reference 3.14–3.55): loose head swings ≈8° toward the chainsaw, back past upright, settles
      const tf = R(t) - 3.14, flop = tf > 0 ? -0.14 * Math.exp(-tf / 0.16) * Math.sin(2 * Math.PI * tf / 0.40) : 0;
      P.j.neck = { r: -0.55 * (lc + smp(lp, t)) - (O.headComp || 0) * (l - smp(lp, t) + lcS) + smp(nd, t) - 0.003 * br * hold + 0.004 * sw * hold + flop };
      return P;
    }
    // camera: scale about an anchor 114 px (ref) above the ball centre, like the reference pull-out
    const cam = t => { const S = camS(t); return { S, ax: O.ballX, ay: O.ballY - 114 * O.ballR / 310 } };
    const speed = t => Math.abs(xAt(t + 0.01) - xAt(t - 0.01)) / 0.02;
    const shadowK = t => smooth(2.64, 2.90, t);                                       // ground shadow fades in as he lands
    return { pose, phi, xAt, cam, R, speed, shadowK, beatLean };
  }
  return { makePlan, cx, ball, CX, BALL };
})();
