'use strict';
// kitcore.js — makes the v3 retro-collage engine spec-driven without touching a single move.
// Every section is still drawn in the v3 clock ("house time"). A new film gives cue times on ITS VO; warp(tn) maps
// film time → house time so each hit lands on the new word, each move keeps its frame count (played 1:1 right
// after its cue), and the spare/missing time goes into the hold before the next cue.
const SPEC = window.SPEC || {};
// house-time anchors (seconds in the v3 film). Names are what spec.cues uses.
const CUE_V3 = {
  s1: 0, s2: 1.30, s2_slam: 2.36, s2_write: 2.95,
  s3: 3.66, s3_slide: 5.22, s3_stack: 5.53, s3_card: 6.60,
  s4: 7.39, s4_hero: 7.86, s4_count1: 8.70, s4_count2: 8.95, s4_count3: 9.20, s4_years: 9.45,
  s5: 9.80, s5_word: 10.26, s5_board: 11.26, s5_boardA: 11.86, s5_lens: 12.44, s5_num: 12.86,
  s6: 14.06, s6_grab: 14.30, s6_rest: 15.78, s6_why: 16.86, s6_because: 17.58, s6_before: 18.37,
  s7: 19.21, s7_year1: 19.40, s7_and: 20.29, s7_year2: 20.53, s7_hero: 21.03,
  s8: 21.89, s8_word2: 22.20, s8_word3: 22.45, s8_when: 22.72, s8_line2: 23.19, s8_hot: 23.55, s8_now: 24.43, s8_topic: 24.99,
  s8_digits: 25.85, s8_flip: 26.40, s8_percent: 26.92,
  s9: 28.33, s9_w2: 28.50, s9_w3: 28.90, s9_sit1: 29.68, s9_sit2: 30.00, s9_sit3: 30.40, s9_wait: 31.22,
  s9_q: 32.03, s9_hands: 33.39, s9_card: 34.91, s9_card2: 35.25, s9_card3: 35.41,
  s10: 36.38, s10_line: 37.12, s10_phone: 37.95, s10_logo: 38.13, end: 41.50 };
let ANCH = null, TN = 0;
function buildWarp() {
  const c = SPEC.cues || {}; const names = Object.keys(CUE_V3).sort((a, b) => CUE_V3[a] - CUE_V3[b]);
  let A = names.map(n => [CUE_V3[n], c[n] ?? null]);
  if (!A.some(a => a[1] != null)) { ANCH = A.map(a => [a[0], a[0]]); return }
  // fill missing cues by keeping the house gap to the nearest known neighbour (scaled between two known ones)
  for (let i = 0; i < A.length; i++) if (A[i][1] == null) {
    let p = i - 1; while (p >= 0 && A[p][1] == null) p--; let q = i + 1; while (q < A.length && A[q][1] == null) q++;
    if (p >= 0 && q < A.length) A[i][1] = A[p][1] + (A[q][1] - A[p][1]) * (A[i][0] - A[p][0]) / (A[q][0] - A[p][0]);
    else if (p >= 0) A[i][1] = A[p][1] + (A[i][0] - A[p][0]); else A[i][1] = A[q][1] - (A[q][0] - A[i][0]);
  }
  for (let i = 1; i < A.length; i++) if (A[i][1] < A[i - 1][1] + .04) A[i][1] = A[i - 1][1] + .04;
  ANCH = A;
}
// film time → house time. Inside a gap: the first 75 % of the shorter span runs 1:1 (the move), the rest is the hold.
function warp(tn) {
  const A = ANCH; if (tn <= A[0][1]) return A[0][0] + (tn - A[0][1]);
  for (let i = 0; i < A.length - 1; i++) { const [v0, n0] = A[i], [v1, n1] = A[i + 1]; if (tn > n1) continue;
    const dv = v1 - v0, dn = n1 - n0, d = tn - n0, m = Math.min(dv, dn) * .75;
    return d <= m ? v0 + d : v0 + m + (d - m) * (dv - m) / (dn - m) }
  const L = A[A.length - 1]; return L[0] + (tn - L[1]);
}
const filmEnd = () => SPEC.end ?? (ANCH ? ANCH[ANCH.length - 1][1] : 41.5);
// text slots
const TX = (k, d) => (SPEC.text && SPEC.text[k] != null) ? SPEC.text[k] : d;
// word list slot: spec gives ['A','B'] (re-spread over the house times) or [[filmTime,'A'],...] (exact, warped)
function WL(k, def) {
  let s = SPEC.text && SPEC.text[k]; if (s == null) return def; if (typeof s === 'string') s = s.split(/\s+/).filter(Boolean);
  if (Array.isArray(s[0])) return s.map(([tn, w]) => [warp(tn), w]);
  if (s.length === def.length) return def.map((e, i) => [e[0], s[i], ...e.slice(2)]);
  const t0 = def[0][0], t1 = def[def.length - 1][0];
  return s.map((w, i) => [s.length < 2 ? t0 : t0 + (t1 - t0) * i / (s.length - 1), w]);
}
function applySpec() {
  buildWarp();
  if (SPEC.text && SPEC.text.s3_stack) STACK3 = SPEC.text.s3_stack.map((ln, i) => (typeof ln === 'string' ? ln.split(/\s+/) : ln)
    .map((w, j) => Array.isArray(w) ? [warp(w[0]), w[1]] : [[5.53, 5.75, 6.00, 6.21][Math.min(i, 3)] + j * .13, w]));
  L4A = WL('s4_line1', L4A); L4B = WL('s4_line2', L4B);
  L5A = WL('s5_pre', L5A); L5B = WL('s5_lens', L5B);
  L6A = WL('s6_line1', L6A); L6B = WL('s6_line2', L6B);
  L9C = WL('s9_card1', L9C);
  if (SPEC.text && SPEC.text.s9_hand) { const w = SPEC.text.s9_hand.split(/\s+/), ts = Q9.map(q => q[0]), ys = Q9.map(q => q[2]);
    Q9 = w.map((x, i) => { const u = w.length < 2 ? 0 : i / (w.length - 1); return [mix(ts[0], ts[3], u), x, mix(ys[0], ys[3], u)] }) }
  if (SPEC.beats) BEATS = SPEC.beats.map(warp);
}
