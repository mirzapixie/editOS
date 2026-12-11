'use strict';
// blocks.js — the canvas-oneshot style as a deck of blocks that can be played in any order.
// Each block is one approved section of the editOS canvas one-shot, drawn by its untouched shotN() functions in
// "house time" (the v4 clock). A film lists blocks in its own order with film times; warp() maps film time to house
// time so every cue lands on its VO word, each move keeps its measured frame count, and the spare time goes into holds.
// Seams: a block's exit direction carries into the next block's entry (whip / crash), so a shuffled film still flows.
const BLOCKS = {
  // h0..h1 = house window, cues = house time of each word hit, exit = direction the content leaves, own = block already has its exit move
  s1:  { entry: 'zoom', h0: 0.00,  h1: 1.97,  exit: 'left', own: true,  cues: { s1_w1: 0.00, s1_w2: .20, s1_w3: .32, s1_w4: .66, s1_hero: 1.10 } },
  s2:  { entry: 'left', h0: 1.97,  h1: 5.07,  solo1: 4.78, with: 's3', exit: 'up',   own: false, free: true, cues: { s2_w1: 2.10, s2_w2: 2.34, s2_w3: 2.62, s2_hero: 2.84, s2_w4: 3.27, s2_w5: 3.70, s2_hero2: 3.80 } },
  s3:  { entry: 'any', h0: 5.07,  h1: 7.22,  exit: 'down', own: true,  cues: { s3_hero: 5.90, s3_w2: 6.36 } },
  s4:  { entry: 'down', h0: 7.22,  h1: 10.55, exit: 'left', own: true,  cues: { s4_title: 7.30, s4_c1: 8.14, s4_c2: 8.64, s4_c3: 8.86, s4_hero: 9.48, s4_w2: 9.80 } },
  s5:  { entry: 'zoom', h0: 10.55, h1: 15.62, exit: 'left', own: true,  cues: { s5_hero: 10.60, s5_c1: 12.66, s5_c2: 14.40, s5_w1: 15.32, s5_w2: 15.48 } },
  s6:  { entry: 'left', h0: 15.62, h1: 18.22, exit: 'up',   own: true,  cues: { s6_hero: 15.66, s6_w1: 16.45, s6_w2: 16.92, s6_w3: 17.20 } },
  s7:  { entry: 'up', h0: 18.22, h1: 21.55, exit: 'left', own: true,  cues: { s7_hero: 18.32, s7_w2: 18.80, s7_w3: 19.12, s7_btn: 19.45, s7_w4: 20.40, s7_w5: 20.62, s7_hero2: 21.02 } },
  s8:  { entry: 'left', h0: 21.55, h1: 25.75, exit: 'up',   own: true,  cues: { s8_v1: 21.66, s8_v2: 21.95, s8_head: 22.79, s8_w1: 23.06, s8_w2: 23.28, s8_w3: 23.46, s8_w4: 23.74, s8_w5: 24.22, s8_hero: 24.93 } },
  s9a: { entry: 'up', h0: 25.75, h1: 29.45, exit: 'up',   own: false, free: true, cues: { s9a_q: 25.80, s9a_l2: 27.72, s9a_last: 29.24 } },
  s9b: { entry: 'any', h0: 29.45, h1: 31.75, exit: 'zoom', own: true,  cues: { s9b_w1: 29.50, s9b_w2: 30.02, s9b_w3: 30.28, s9b_w4: 30.44, s9b_hero: 30.62 } },
  s10: { entry: 'zoom', h0: 31.75, h1: 34.62, exit: 'zoom', own: false, free: true, cues: { s10_v1: 32.08, s10_v2: 32.80, s10_v3: 33.78 } },
  cta: { entry: 'zoom', h0: 34.62, h1: 38.2667, exit: 'none', own: true, cues: { cta_logo: 34.78, cta_a: 36.25, cta_b: 37.20 } } };
const HOUSE_ORDER = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9a', 's9b', 's10', 'cta'];
let PLAY = [];   // [{id, f0, f1, A:[[house, film],...]}]
// one segment: 'head' = the move right after the anchor plays 1:1 then the rest holds; 'tail' = hold first, the last part 1:1 into the end
function seg(d, dv, dn, mode) {
  if (dn <= 1e-6) return dv; const m = Math.min(dv, dn) * .75;
  if (mode === 'tail') { const r = dn - d; return r <= m ? dv - r : (dv - m) * (d / (dn - m)) }
  return d <= m ? d : m + (d - m) * (dv - m) / (dn - m) }
function warpBlock(b, tf) {
  const A = b.A; if (tf <= A[0][1]) return A[0][0];
  for (let i = 0; i < A.length - 1; i++) { const [v0, n0] = A[i], [v1, n1] = A[i + 1]; if (tf > n1) continue;
    return v0 + seg(tf - n0, v1 - v0, n1 - n0, i === A.length - 2 && A.length > 2 ? 'tail' : 'head') }
  return A[A.length - 1][0] }
function buildPlay() {
  const L = SPEC.blocks;
  if (!L || !L.length) { PLAY = HOUSE_ORDER.map(id => ({ id, f0: BLOCKS[id].h0, f1: BLOCKS[id].h1, A: [[BLOCKS[id].h0, BLOCKS[id].h0], [BLOCKS[id].h1, BLOCKS[id].h1]] })); DUR = 38.2667; return }
  PLAY = L.map(b => ({ id: b.id, f0: b.f0, f1: b.f1, A: b.A })); DUR = SPEC.end ?? PLAY[PLAY.length - 1].f1;
  if (SPEC.text) { // S9a search query: line 1 + line 2 words, typed at the house times spread by characters
    const l1 = (SPEC.text.s9a_l1 || '').split(/\s+/).filter(Boolean), l2 = (SPEC.text.s9a_l2 || '').split(/\s+/).filter(Boolean);
    if (l1.length) { const sp = (ws, a, b) => { const n = ws.reduce((s, w) => s + w.length + 1, 0); let c = 0; return ws.map(w => { const t = a + (b - a) * c / n; c += w.length + 1; return t }) };
      const t1 = sp(l1, 25.80, 27.40), t2 = sp(l2, 27.72, 29.24); SQ = [...l1.map((w, i) => [w + ' ', t1[i]]), ...l2.map((w, i) => [w + (i < l2.length - 1 ? ' ' : ''), t2[i]])];
      L1_9 = l1.join(' ') } }
}
// ONE CANVAS (Sarath 2026-12-06): no visible cut between blocks. At every join the two sections sit side by side on
// the same canvas and the camera travels from one to the other in a single whip, in the direction the outgoing block
// leaves (up / down / left / right), or crashes through it (zoom). Both blocks are drawn during the join.
const JOIN = 12 / 30, JOIN_PRE = .6;   // join length, and the share of it before the boundary
function dirVec(e) { return e === 'up' ? [0, -1] : e === 'down' ? [0, 1] : e === 'left' ? [-1, 0] : e === 'right' ? [1, 0] : [0, 0] }
const C_JOIN = LUT([0, .03, .10, .24, .45, .66, .81, .90, .955, .985, 1]);   // whip: slow out, fast middle, soft landing (C_WHIP family)
function joinDir(k) { const A = BLOCKS[PLAY[k].id], B = BLOCKS[PLAY[k + 1].id]; if (A.free) return B.entry === 'any' ? 'up' : B.entry; return A.exit }
function h1Of(k) { const b = PLAY[k], B = BLOCKS[b.id], nx = PLAY[k + 1]; return (B.solo1 && !(nx && nx.id === B.with)) ? B.solo1 : B.h1 }
function joinAt(tf) { // -> null, or {k (outgoing), e (0..1)}
  for (let k = 0; k < PLAY.length - 1; k++) { const T = PLAY[k].f1, a = T - JOIN * JOIN_PRE; if (tf >= a && tf < a + JOIN) return { k, e: C_JOIN((tf - a) / JOIN) } }
  return null }
function blockAt(tf) { for (let k = 0; k < PLAY.length; k++) if (tf < PLAY[k].f1 || k === PLAY.length - 1) return k; return PLAY.length - 1 }
function houseOf(k, tf) { const b = PLAY[k], B = BLOCKS[b.id]; return Math.min(h1Of(k) - 1e-4, Math.max(B.h0, warpBlock(b, tf))) }
function houseAt(tf) { const k = blockAt(tf); return [k, houseOf(k, tf)] }
const TMP = [0, 1].map(() => Object.assign(document.createElement('canvas'), { width: W, height: H }));
function drawBlock(i, k, tf) { const c = TMP[i], x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); X = x;
  if (PLAY[k].id === 's4') darkBgScreen(); else paper({ x: 540, y: 960, z: 1 }); sceneHouse(x, houseOf(k, tf)); return c }
function scene(ctx, tf) {
  const J = joinAt(tf); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!J) { const k = blockAt(tf); X = ctx; if (PLAY[k].id === 's4') darkBgScreen(); else paper({ x: 540, y: 960, z: 1 }); sceneHouse(ctx, houseOf(k, tf)); X = ctx; return }
  const { k, e } = J, ex = joinDir(k), A = drawBlock(0, k, tf), B = drawBlock(1, k + 1, tf); X = ctx;
  if (ex === 'zoom' || ex === 'none') {   // crash through: the outgoing world flies past the lens, the next one is already behind it
    const sa = 1 + 2.2 * e, sb = .55 + .45 * e; ctx.save(); ctx.translate(540, 960); ctx.scale(sb, sb); ctx.translate(-540, -960); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = 1 - cl((e - .35) / .45); ctx.translate(540, 960); ctx.scale(sa, sa); ctx.translate(-540, -960); ctx.drawImage(A, 0, 0); ctx.restore();
  } else {   // pan: B is the next part of the same canvas, right beyond A's edge
    const [vx, vy] = dirVec(ex), D = vx ? W : H; ctx.drawImage(A, vx * D * e, vy * D * e); ctx.drawImage(B, -vx * D * (1 - e), -vy * D * (1 - e)) }
  X = ctx }
window.FILM = { houseAt, blockAt, joinAt, h1Of, get PLAY() { return PLAY } };
async function init() { await initHouse(); buildPlay(); return [0, DUR] }
