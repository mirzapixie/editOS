// Palette A · "Cut-out documentary" engine (recreated from reel 1, [reference]
// Frame = pure function of t. 1080x1920. Animated on twos (15 unique poses/s) like the reference.
// Every number marked "ref" was measured on the 720x1280 / 15 fps reference (canvas px = ref px x 1.5).
// Content (topic words, beat times, asset files) comes from CONTENT (content.*.json). Missing assets fall back
// to procedural placeholders, so a topic renders before its assets are gathered.
'use strict';
const W = 1080, H = 1920, RF = 15;           // reference unique fps
const THEMES = {
  paper: {   // measured on the reference pixels
    paper: '#DFDED3', paperEdge: '#C9C6BC', ink: '#242421', inkSoft: '#2A2A2A', grey: '#9A9A9A',
    sky0: '#79ACD1', sky1: '#BBD2E8', grass: '#6E7B3A', sand: '#B59C78', road: '#2F2D2B', roadLine: '#E9E6DE', roadEdge: '#C98A2A',
    label: '#F8F8F8', scribbleTan: '#B79E68', scribbleYellow: '#E8D21E', underline: '#C6B60E',
    grid: '#E3E3E3', gridLine: 'rgba(0,0,0,.07)', banner: '#7A1A1E', emblem: '#F2C21B',
    notebook: '#ECEDEF', notebookLine: 'rgba(60,90,160,.25)', margin: 'rgba(210,60,60,.55)', photoFrame: '#C8282A',
    tag: '#E8D52E', tagInk: '#3A3320', blueInk: '#2B3DBE', marker: '#151515',
    subtitle: '#E8D62A', monoInk: '#1E1E1E', monoHi: '#E3DD3A', stackBg: '#ECECE9', stackEdge: '#898989',
    box: '#9E1C14', boxText: '#FFC34B', black: '#000000', sepia: [0.95, 0.85, 0.7],
  },
};
let TH = THEMES.paper, C = null, IMGS = {};

// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
function lut(L, k) { // progress LUT sampled evenly over k in [0,1]
  k = clamp(k) * (L.length - 1); const i = Math.floor(k), f = k - i;
  return i >= L.length - 1 ? L[L.length - 1] : lerp(L[i], L[i + 1], f);
}
function lutF(L, f0, f, step = 2) { // LUT stored one value per `step` ref frames from ref frame f0
  return lut(L, (f - f0) / (step * (L.length - 1)));
}
const easeOut = k => 1 - Math.pow(1 - clamp(k), 3);
function rng(seed) { let s = (seed * 9301 + 49297) % 233280; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function spring(k, over = .15) { k = clamp(k); return 1 - Math.cos(k * Math.PI * 1.5) * Math.exp(-k * 5) * (1 + over) + 0 * over; }

// ---- measured curves (2-frame LUTs, ref) ----
const CURVES = {
  C_ROAD_IN:   [0, .74, .93, 1.05, 1.095, 1.134, 1.126, 1.0],                                   // S2a road strip rise
  C_PULLBACK:  [0, .036, .096, .232, .604, .893, .96, .982, .996, 1, 1],                         // S2b from ref f50, scale-tracked on the car (x0.72)
  C_NAMEPUSH:  [0, .247, .354, .437, .504, .56, .605, .651, .704, .779, .82],                    // S3 push
  C_LOGOPUNCH: [0, .713, .988, 1.111, 1.208, 1.228, 1.229, 1.229, 1.228, 1.223, 1.203, 1.153, 1], // S4 zoom
  C_CRASHIN:   [0.0, 0.084, 0.142, 0.162, 0.196, 0.218, 0.229, 0.24, 0.266, 0.273, 0.288, 0.285, 0.298, 0.31, 0.312, 0.315, 0.342, 0.342, 0.357, 0.389, 0.484, 0.595, 0.702, 0.782, 0.839, 0.839, 0.881, 0.901, 0.92, 0.928, 0.928, 0.951, 0.966, 0.978, 0.998, 0.998, 0.998, 1.0, 1.0], // S7: per ref frame, scale-tracked on the face (x1.597 total)
  C_CARD_IN:   [0, .633, .756, .85, .92, .965, 1],                                               // S8 card 1
  C_CARD_SWAP: [0, .752, 1.131, 1.042, .999, 1],                                                 // S8 card 2
  C_DOORPUSH:  [0, .366, .542, .671, .771, .847, .906, .95, .981, .996, 1],                      // S9 zoom x2.05
  C_SHUTTER:   [0, .25, .42, .56, .70, .80, .88, .95, 1],                                        // S9 shutter roll-up (per ref frame)
  C_POP:       [0, .7, 1.12, 1.0],                                                               // pops (per ref frame)
};

// ---------- grain / paper ----------
let GRAIN = null;
function makeGrain() {
  const g = document.createElement('canvas'); g.width = 540; g.height = 960;
  const x = g.getContext('2d'), d = x.createImageData(540, 960), r = rng(7);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - .5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0); return g;
}
function grain(ctx, rf, a = .07) {
  ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'overlay';
  const ox = (rf * 137) % 540, oy = (rf * 311) % 960;
  ctx.translate(-ox * 2, -oy * 2); ctx.scale(2, 2);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) ctx.drawImage(GRAIN, i * 540, j * 960);
  ctx.restore();
}
function vignette(ctx, a = .35, c = '#000') {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, c);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function paperBg(ctx, col = TH.paper, edge = TH.paperEdge) {
  const g = ctx.createRadialGradient(W / 2, H * .55, H * .2, W / 2, H * .55, H * .8);
  g.addColorStop(0, col); g.addColorStop(1, edge); ctx.fillStyle = g; withGrade(ctx, () => ctx.fillRect(0, 0, W, H));
}

// ---------- text ----------
function font(px, fam = 'Arial, Helvetica, sans-serif', w = '400') { return `${w} ${px}px ${fam}`; }
const FONT_SANS = 'Arimo, Arial, "Liberation Sans", Helvetica, sans-serif';
const FONT_HAND = 'Kalam, Caveat, cursive';
const FONT_MONO = '"Ubuntu Mono", "DejaVu Sans Mono", monospace';
const FONT_COMIC = 'Bangers, Kalam, cursive';
function typed(str, t, t0, cps) { if (t < t0) return ''; return str.slice(0, Math.floor((t - t0) * cps + 1)); }
function fitFont(ctx, txt, fam, weight, maxW, maxPx) {
  let px = maxPx; ctx.font = font(px, fam, weight);
  const w = ctx.measureText(txt).width; if (w > maxW) px = Math.floor(px * maxW / w);
  return px;
}

// ---------- assets ----------
function img(slot) { const im = IMGS[slot]; return im && im.complete && im.naturalWidth ? im : null; }
function drawCover(ctx, im, x, y, w, h) {
  const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), iw = im.naturalWidth * s, ih = im.naturalHeight * s;
  withGrade(ctx, () => ctx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih));
}
function drawContain(ctx, im, cx, by, h) { // cut-outs: anchored bottom-centre, height h
  const s = h / im.naturalHeight; withGrade(ctx, () => ctx.drawImage(im, cx - im.naturalWidth * s / 2, by - h, im.naturalWidth * s, h));
}


// ---------- cut-out walk rig (rule 13: reference rig = side-profile puppet, hips/knees/shoulders, 15-frame cycle on ref frames) ----------
// spec (image px of the cut-out): parts = polygons cut from ONE cut-out, each pixel in exactly one part; pivots at joints.
let RIGC = null;
function rot(p, c, a) { const s = Math.sin(a), k = Math.cos(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k]; }
function walkPose(R, ph) { // ph 0 = the drawing's own pose; canvas rotation + swings a foot/hand backward (left)
  const d = Math.PI / 180, c = Math.cos(ph), sn = Math.sin(ph), A = (R.armSwing ?? 12) * d, K = (R.knee ?? 28) * d;
  return {
    far:  { hip: R.farLeg.rest * d * ((R.legSwing ?? 1) * c - 1),  knee: K * Math.max(0, sn) },   // knee bends on the forward swing
    near: { hip: R.nearLeg.rest * d * ((R.legSwing ?? 1) * c - 1), knee: K * Math.max(0, -sn) },
    nearArm: -A * (1 - c), farArm: -A * .6 * (1 - c) };  // far arm only swings forward of its drawn pose (it hides behind the chest)                         // arms opposite to the same-side leg
}
function drawRig(ctx, im, R, ph, cx, by, h) {
  const P = walkPose(R, ph), s = h / im.naturalHeight, w = im.naturalWidth, ih = im.naturalHeight, M = 160;
  if (!RIGC) RIGC = document.createElement('canvas'); RIGC.width = w + 2 * M; RIGC.height = ih + M; const o = RIGC.getContext('2d');
  o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, RIGC.width, RIGC.height);
  const path = (q) => { q.forEach((p, i) => i ? o.lineTo(p[0], p[1]) : o.moveTo(p[0], p[1])); o.closePath(); };
  const rotAt = (c, a) => { o.translate(c[0], c[1]); o.rotate(a); o.translate(-c[0], -c[1]); };
  const part = (q, xf, y0 = -1e4, y1 = 1e4) => { o.save(); xf(); o.beginPath(); path(q); o.clip(); o.beginPath(); o.rect(-M, y0, w + 2 * M, y1 - y0); o.clip(); o.drawImage(im, 0, 0); o.restore(); };
  const foot = (lg, pp) => rot(rot(lg.foot, lg.hip, pp.hip), rot(lg.knee, lg.hip, pp.hip), pp.knee);
  const fy = Math.max(foot(R.farLeg, P.far)[1], foot(R.nearLeg, P.near)[1]), dy = R.ground - fy; // lower foot stays planted
  o.translate(M, M + dy);
  const leg = (lg, pp) => { part(lg.poly, () => rotAt(lg.hip, pp.hip), -1e4, lg.knee[1] + 24);
    part(lg.poly, () => { rotAt(lg.hip, pp.hip); rotAt(lg.knee, pp.knee); }, lg.knee[1] - 2, 1e4); };
  part(R.farArm.poly, () => rotAt(R.farArm.pivot, P.farArm));
  leg(R.farLeg, P.far); leg(R.nearLeg, P.near);
  o.save(); o.beginPath(); o.rect(0, 0, w, R.hipY); path(R.farArm.poly); o.clip('evenodd'); o.drawImage(im, 0, 0);
  o.globalCompositeOperation = 'destination-out'; o.beginPath(); path(R.nearArm.poly); o.fill();
  o.globalCompositeOperation = 'source-over'; o.beginPath(); path(R.nearArm.poly); o.clip(); o.fillStyle = R.suit || '#17171a'; o.beginPath(); path(R.nearArm.poly.map(q => rot(q, R.nearArm.pivot, P.nearArm)).map(([x, y]) => [x + (R.backInset ?? 30), y])); o.fill(); // fill only what the swung arm still covers o.restore(); // torso behind the near arm
  part(R.nearArm.poly, () => rotAt(R.nearArm.pivot, P.nearArm));
  ctx.save(); ctx.filter = (ctx.filter && ctx.filter !== 'none' ? ctx.filter + ' ' : '') + GF;
  ctx.drawImage(RIGC, cx - (w / 2 + M) * s, by - (ih + M) * s, RIGC.width * s, RIGC.height * s); ctx.restore();
}

// ---------- procedural placeholders (used until real assets are gathered) ----------
const PH = {
  person(ctx, cx, by, h, o = {}) { // simple cut-out figure, suit
    const s = h / 100; ctx.save(); ctx.translate(cx, by); ctx.scale(s, s);
    const suit = o.suit || '#2a2a2e', skin = o.skin || '#c9a58a', ph = o.phase || 0;
    const legA = o.walk ? Math.sin(ph) * 22 : 0;
    ctx.lineCap = 'round';
    // legs
    ctx.strokeStyle = suit; ctx.lineWidth = 9;
    [[-4, legA], [4, -legA]].forEach(([dx, a]) => {
      ctx.save(); ctx.translate(dx, -48); ctx.rotate(a * Math.PI / 180);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 46); ctx.stroke();
      ctx.fillStyle = '#111'; ctx.fillRect(-4, 44, 13, 5); ctx.restore();
    });
    // torso
    ctx.fillStyle = suit; ctx.beginPath(); ctx.moveTo(-14, -82); ctx.quadraticCurveTo(0, -88, 14, -82);
    ctx.lineTo(12, -45); ctx.lineTo(-12, -45); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#eee'; ctx.beginPath(); ctx.moveTo(-3, -84); ctx.lineTo(3, -84); ctx.lineTo(0, -70); ctx.fill();
    // arms
    ctx.strokeStyle = suit; ctx.lineWidth = 7;
    [[-14, o.walk ? -legA : 8], [14, o.walk ? legA : -8]].forEach(([dx, a]) => {
      ctx.save(); ctx.translate(dx, -80); ctx.rotate(a * Math.PI / 180);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.stroke();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, 33, 3.5, 0, 7); ctx.fill(); ctx.restore();
    });
    // head
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, -95, 8, 10, 0, 0, 7); ctx.fill();
    ctx.fillStyle = o.hair || '#1b1b1b'; ctx.beginPath(); ctx.ellipse(0, -101, 8.5, 5, 0, Math.PI, 0); ctx.fill();
    if (o.glasses) { ctx.fillStyle = '#000'; ctx.fillRect(-7, -97, 6, 3); ctx.fillRect(1, -97, 6, 3); }
    ctx.restore();
  },
  car(ctx, x, y, w, o = {}) { // side view sports car, (x,y)=left/ground
    const s = w / 200, col = o.col || '#C81E1E'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(4, -14); ctx.lineTo(18, -24); ctx.lineTo(70, -28);
    ctx.quadraticCurveTo(100, -46, 130, -42); ctx.lineTo(196, -22); ctx.lineTo(198, -10); ctx.lineTo(4, -8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(20,20,30,.85)'; ctx.beginPath(); ctx.moveTo(82, -30); ctx.quadraticCurveTo(100, -42, 128, -39); ctx.lineTo(150, -30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(40, -22, 110, 3);
    const wheel = (cx, lift = 0) => { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(cx, -10 - lift, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(cx, -10 - lift, 8, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, -10 - lift, 3, 0, 7); ctx.fill(); };
    wheel(40, o.rearLift || 0); wheel(164, o.frontLift || 0);
    ctx.restore();
  },
  photo(ctx, x, y, w, h, o = {}) { // B&W "archive photo": backdrop + figure
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.top || '#8a8a8a'); g.addColorStop(1, o.bot || '#3a3a3a');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    if (o.figure !== false) PH.person(ctx, x + w * (o.fx || .5), y + h * 1.12, h * (o.fh || 1.0), { suit: o.suit || '#1e1e1e', skin: '#bdbdbd', hair: '#111', glasses: o.glasses });
    if (o.prop === 'engine') { ctx.fillStyle = '#ccc'; for (let i = 0; i < 6; i++) { ctx.fillRect(x + w * (.08 + i * .08), y + h * .72, w * .05, h * .1); } ctx.fillStyle = '#999'; ctx.fillRect(x + w * .05, y + h * .8, w * .55, h * .2); }
    if (o.prop === 'model') PH.car(ctx, x + w * .42, y + h * .62, w * .5, { col: '#777' });
    ctx.restore();
  },
  building(ctx, o = {}) { // S1 plate: factory front, sepia
    ctx.fillStyle = '#8b7a62'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#d9d1c2'; ctx.fillRect(0, H * .03, W, H * .34);
    ctx.fillStyle = '#efe9dc'; ctx.fillRect(0, H * .03, W, H * .05);
    ctx.fillStyle = '#3a342c'; [[.08, .13, .25, .2], [.4, .14, .16, .18], [.62, .14, .3, .12]].forEach(([a, b, c, d]) => ctx.fillRect(W * a, H * b, W * c, H * d));
    ctx.fillStyle = '#b29558'; ctx.beginPath(); ctx.moveTo(W * .48, H * .15); ctx.lineTo(W * .56, H * .15); ctx.lineTo(W * .56, H * .19); ctx.lineTo(W * .52, H * .215); ctx.lineTo(W * .48, H * .19); ctx.fill();
    const g = ctx.createLinearGradient(0, H * .37, 0, H); g.addColorStop(0, '#9e8a6e'); g.addColorStop(1, '#6d5c48'); ctx.fillStyle = g; ctx.fillRect(0, H * .37, W, H * .63);
  },
  tractor(ctx, cx, by, h) {
    const s = h / 100; ctx.save(); ctx.translate(cx, by); ctx.scale(s, s);
    ctx.fillStyle = '#d6d2c9'; ctx.fillRect(-30, -70, 55, 35); ctx.fillRect(-10, -95, 30, 28);
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(18, -32, 32, 0, 7); ctx.fill(); ctx.fillStyle = '#777'; ctx.beginPath(); ctx.arc(18, -32, 14, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(-40, -16, 16, 0, 7); ctx.fill(); ctx.restore();
  },
  sky(ctx, y0, y1) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, TH.sky0); g.addColorStop(1, TH.sky1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; const r = rng(3);
    for (let i = 0; i < 9; i++) { const cx = r() * W, cy = y0 + (y1 - y0) * (.15 + r() * .6); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(cx + k * 30 - 45, cy + (k % 2) * 8, 46, 20, 0, 0, 7); ctx.fill(); } }
  },
  street(ctx, ox) { // S6 plate: brick facade, windows, pavement; ox = pan
    ctx.fillStyle = '#5b3f37'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < H * .8; y += 22) ctx.fillRect(0, y, W, 2);
    ctx.fillStyle = '#93a7b5'; const p = ((ox % 260) + 260) % 260;
    for (let x = -260; x < W + 260; x += 260) for (let y = 60; y < H * .75; y += 330) { ctx.fillRect(x + p + 40, y, 150, 200); ctx.fillStyle = '#e8e8e8'; ctx.fillRect(x + p + 112, y, 6, 200); ctx.fillStyle = '#93a7b5'; }
    ctx.fillStyle = '#3a3634'; ctx.fillRect(0, H * .82, W, H * .18); ctx.fillStyle = '#4c4744'; ctx.fillRect(0, H * .8, W, H * .03);
  },
  lamp(ctx, x, by, h) { ctx.fillStyle = '#1e1e1e'; ctx.fillRect(x - 8, by - h, 16, h); ctx.fillRect(x - 28, by - h - 60, 56, 70); ctx.fillStyle = 'rgba(255,240,200,.4)'; ctx.fillRect(x - 20, by - h - 50, 40, 50); },
  desk(ctx) { // S7 plate: office, rival behind desk
    ctx.fillStyle = '#8f9480'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#5f6656'; ctx.fillRect(W * .55, H * .08, W * .4, H * .25);
    ctx.fillStyle = 'rgba(255,245,210,.35)'; ctx.beginPath(); ctx.moveTo(W * .5, H * .1); ctx.lineTo(W * .1, H * .6); ctx.lineTo(W * .9, H * .6); ctx.fill();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(W * .42, H * .06); ctx.lineTo(W * .58, H * .06); ctx.lineTo(W * .62, H * .1); ctx.lineTo(W * .38, H * .1); ctx.fill();
    PH.person(ctx, W * .5, H * 1.08, H * .75, { suit: '#151515', skin: '#d2c1b4', hair: '#e8e8e8', glasses: true });
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(0, H * .72, W, H * .28); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(W * .25, H * .74, W * .2, H * .03);
  },
  garage(ctx) { ctx.fillStyle = '#9a9a9a'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#5a5a5a'; ctx.fillRect(W * .15, H * .14, W * .7, H * .62);
    ctx.fillStyle = '#c4c4c4'; for (let y = H * .64; y < H; y += 90) ctx.fillRect(0, y, W, 3); ctx.fillStyle = '#e0e0e0'; ctx.fillRect(W * .38, H * .1, W * .24, H * .035);
    ctx.fillStyle = '#333'; ctx.font = font(34, FONT_SANS, '700'); ctx.textAlign = 'center'; ctx.fillText('GARAGE', W / 2, H * .127); },
  duo(ctx) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5d6a74'); g.addColorStop(.5, '#2b3035'); g.addColorStop(1, '#111'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    PH.car(ctx, W * .05, H * .55, W * .5, { col: '#d8261e' }); PH.car(ctx, W * .25, H * .58, W * .45, { col: '#c51f1a' });
    PH.person(ctx, W * .22, H * 1.02, H * .62, { suit: '#0d0d0d', hair: '#ddd', glasses: true }); PH.person(ctx, W * .76, H * 1.02, H * .64, { suit: '#3b3b3e', hair: '#1a1a1a' }); },
  emblem(ctx, cx, cy, s) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.fillStyle = TH.emblem; ctx.beginPath(); ctx.moveTo(-60, -80); ctx.lineTo(60, -80); ctx.lineTo(60, 20); ctx.quadraticCurveTo(0, 90, 0, 90); ctx.quadraticCurveTo(0, 90, -60, 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2c8a3c'; ctx.fillRect(-60, -80, 40, 12); ctx.fillStyle = '#fff'; ctx.fillRect(-20, -80, 40, 12); ctx.fillStyle = '#c62828'; ctx.fillRect(20, -80, 40, 12);
    ctx.fillStyle = '#111'; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; ctx.lineTo(Math.cos(a) * 32, -5 + Math.sin(a) * 32); } ctx.fill(); ctx.restore(); },
  key(ctx, cx, cy, s) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(.5); ctx.scale(s, s); ctx.fillStyle = '#bbb'; ctx.fillRect(-120, -8, 90, 16); ctx.fillStyle = '#c81e1e'; ctx.beginPath(); ctx.ellipse(0, 0, 55, 45, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#999'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(55, 30, 30, 0, 7); ctx.stroke(); ctx.restore(); },
  hand(ctx, x, y, s, fist) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#1b1b1d'; ctx.beginPath(); ctx.moveTo(-60, 400); ctx.lineTo(-10, 100); ctx.lineTo(90, 120); ctx.lineTo(60, 400); ctx.fill();
    ctx.fillStyle = '#f1f1f1'; ctx.fillRect(-14, 70, 106, 44); ctx.fillStyle = '#d7a48a'; ctx.beginPath(); ctx.ellipse(40, 20, 62, 70, -.2, 0, 7); ctx.fill();
    if (!fist) for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-10 + i * 25, -30); ctx.rotate(-.5 + i * .25); ctx.fillRect(-9, -95, 18, 95); ctx.restore(); }
    ctx.restore(); },
};

// ---------- reusable motion-graphics elements (03_MOTION_GRAPHICS) ----------
function tornLabel(ctx, cx, cy, w, h, seed, txt, px, rot = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const r = rng(seed); ctx.fillStyle = TH.label; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
  ctx.beginPath(); const n = 18;
  for (let i = 0; i <= n; i++) ctx.lineTo(-w / 2 + w * i / n, -h / 2 + (r() - .5) * 14);
  for (let i = 0; i <= 6; i++) ctx.lineTo(w / 2 + (r() - .5) * 12, -h / 2 + h * i / 6);
  for (let i = n; i >= 0; i--) ctx.lineTo(-w / 2 + w * i / n, h / 2 + (r() - .5) * 16);
  for (let i = 6; i >= 0; i--) ctx.lineTo(-w / 2 + (r() - .5) * 12, -h / 2 + h * i / 6);
  ctx.fill(); ctx.shadowColor = 'transparent';
  if (txt) { ctx.fillStyle = '#111'; ctx.font = font(px, FONT_SANS); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2); }
  ctx.restore();
}
function scribbleEllipse(ctx, cx, cy, rx, ry, prog, col, lw, seed, loops = 1.6, rot = -.06) {
  if (prog <= 0) return; const r = rng(seed); ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath();
  const N = 90, end = Math.floor(N * loops * clamp(prog)); const jit = Array.from({ length: 8 }, () => r());
  for (let i = 0; i <= end; i++) { const a = -2.4 + i / N * Math.PI * 2, wob = 1 + .06 * Math.sin(a * 3 + jit[0] * 6) + i / N * .05;
    ctx.lineTo(Math.cos(a) * rx * wob, Math.sin(a) * ry * wob); }
  ctx.stroke(); ctx.restore();
}
function shadowText(ctx, txt, x, y, px, col, fam = FONT_SANS, w = '400', align = 'center', sh = 'rgba(0,0,0,.55)') {
  ctx.save(); ctx.font = font(px, fam, w); ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.shadowColor = sh; ctx.shadowBlur = px * .18; ctx.shadowOffsetY = px * .05; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore();
}
function camera(ctx, z, ax, ay, px = 0, py = 0) { ctx.translate(ax + px, ay + py); ctx.scale(z, z); ctx.translate(-ax, -ay); }
function pop(rf, f0, len = 3) { if (rf < f0) return 0; return lut(CURVES.C_POP, (rf - f0) / len); }

// ---------- sections (one per reference section; local ref frame lf, absolute time t) ----------
// Each fn(ctx, lf, t, S) — S = section content. lf counts reference frames (15/s) from the section start.
const SECTIONS = {
  // S1 · HOOK (ref f0–20): collage pops on the first VO word, torn label with the hook, ghost text drifting.
  hook(ctx, lf, t, S) {
    ctx.save(); const k = lut([0, .43, .63, .77, .86, .93, .97, 1, 1, 1, 1], lf / 20);
    camera(ctx, 1, 0, 0, 0, -280 * k);                                   // measured: plate drifts up 204 ref px (x1.37 to canvas), no zoom
    ctx.save(); ctx.translate(0, 0); camera(ctx, 1.1, W / 2, 0); img('s1_bg') ? drawCover(ctx, img('s1_bg'), 0, 0, W, H) : PH.building(ctx); ctx.restore();
    ctx.filter = 'none';
    // ghost text: big, pale, blurred, travels right/down and grows (ref f0 → f20)
    const gk = lf / 20; ctx.save(); ctx.globalAlpha = .55; ctx.filter = `blur(${2 + gk * 5}px)`;
    ctx.fillStyle = '#EDE7DB'; ctx.font = font(105 * (1 + gk * 1.6), FONT_SANS); ctx.textBaseline = 'middle';
    ctx.fillText(S.ghost, -10 + gk * 380, H * .75 + gk * 330); ctx.restore();
    ctx.save(); ctx.globalAlpha = .45; ctx.fillStyle = '#fff'; ctx.font = font(66, FONT_SANS); ctx.fillText(S.ghostSmall || '', W * .66, H * .2); ctx.restore();
    // collage: f0 hero small; f1 prop B pops; f2 collage punches in (x1.35) with prop A
    const punch = lf >= 2 ? 1.35 : 1;
    const STICK = 'sepia(.55) drop-shadow(5px 0 0 #B79E68) drop-shadow(-5px 0 0 #B79E68) drop-shadow(0 5px 0 #B79E68) drop-shadow(0 -5px 0 #B79E68) drop-shadow(0 10px 12px rgba(0,0,0,.35))';
    ctx.filter = STICK;
    ctx.save(); camera(ctx, punch, W * .5, H * .62);
    if (lf >= 1) { const s = pop(lf, 1, 2); ctx.save(); camera(ctx, s, W * .78, H * .7); img('s1_prop_b') ? drawContain(ctx, img('s1_prop_b'), W * .74, H * .72, H * .3) : PH.tractor(ctx, W * .74, H * .72, H * .3); ctx.restore(); }
    if (lf >= 0) { const s = lf >= 2 ? 1 : .8; ctx.save(); camera(ctx, s, W * .15, H * .66); img('s1_prop_a') ? drawContain(ctx, img('s1_prop_a'), W * .2, H * .7, H * .14) : PH.car(ctx, W * -.05, H * .7, W * .55, { col: '#6a6a6a' }); ctx.restore(); }
    img('s1_hero') ? drawContain(ctx, img('s1_hero'), W * .5, H * .72, H * .34) : PH.person(ctx, W * .5, H * .72, H * .34, { suit: '#e4e0d8', skin: '#cdb59c' });
    ctx.filter = 'none'; ctx.restore();
    // torn label: "One" at f3, full at f5 (VO word 2); scribble drawn f3→f6; label rises & tilts by f20
    if (lf >= 3) {
      const words = S.label.split(' '), shown = lf >= 5 ? S.label : words[0];
      const ly = H * .465 - 50 * (lf - 3) / 17, rot = -.05 * (lf - 3) / 17;
      tornLabel(ctx, W * .53, ly, lf >= 5 ? 620 : 300, 140, 11, shown, 82, rot);
      scribbleEllipse(ctx, W * .55, ly + 10, 380, 115, (lf - 3) / 3, TH.scribbleTan, 7, 5, 2.1, rot);
    }
    ctx.restore(); grain(ctx, lf, .09); vignette(ctx, .35);
  },
  // S2 · ESTABLISH (ref f21–72): road strip rises (overshoot), hero object hops, landscape wipes up,
  // words fade in one by one, tag pops, camera pulls back 21 % and the title word gets a yellow scribble.
  establish(ctx, lf, t, S, T) {
    const f = lf + 21; paperBg(ctx);
    ctx.save();
    const pb = f < 50 ? 0 : lutF(CURVES.C_PULLBACK, 50, f);
    camera(ctx, 1 - .28 * pb, W / 2, H * .56, 0, -60 * pb);
    const roadK = lutF(CURVES.C_ROAD_IN, 21, Math.min(f, 35)), roadY = lerp(H * .78, H * .49, roadK); // road centre
    // landscape wipes up from road line f33→f36
    const land = clamp((f - 33) / 3);
    if (land > 0) { const top = lerp(roadY - 60, -200, land);
      ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, roadY - 60 - top + 2); ctx.clip();
      if (img('s2_sky')) { const sk = img('s2_sky'), sh2 = W * 1.3 * sk.naturalHeight / sk.naturalWidth; withGrade(ctx, () => ctx.drawImage(sk, -W * .15, roadY - 60 - sh2 * (S.skyHorizon || .74), W * 1.3, sh2)); ctx.restore(); } else { PH.sky(ctx, -200, roadY - 120);
      ctx.fillStyle = TH.sand; ctx.fillRect(0, roadY - 140, W, 80); ctx.fillStyle = TH.grass;
      for (let x = 0; x < W; x += 14) { ctx.beginPath(); ctx.moveTo(x, roadY - 120); ctx.lineTo(x + 7, roadY - 175 - (x * 7 % 30)); ctx.lineTo(x + 14, roadY - 120); ctx.fill(); }
      ctx.restore(); } }
    // road strip
    ctx.fillStyle = TH.road; ctx.fillRect(-200, roadY - 70, W + 400, 140);
    ctx.fillStyle = TH.roadLine; for (let x = -200 + ((f * 9) % 120); x < W + 200; x += 120) ctx.fillRect(x, roadY - 4, 60, 7);
    ctx.fillStyle = TH.roadEdge; ctx.fillRect(-200, roadY + 58, W + 400, 6);
    // hero object: hop. front lifts f25→f34 (rotation about rear wheel), lands f36, settles
    const lift = f < 25 ? 0 : f < 34 ? Math.sin((f - 25) / 9 * Math.PI * .5) * .14 : f < 37 ? .14 * (1 - (f - 34) / 3) : 0;
    const bounce = f >= 36 && f < 42 ? Math.sin((f - 36) / 6 * Math.PI) * 10 : 0;
    ctx.save(); ctx.translate(W * .06, roadY + 15 - bounce); ctx.rotate(-lift);
    img('s2_object') ? drawContain(ctx, img('s2_object'), W * .45, 8, 300) : PH.car(ctx, 0, 0, W * .88, { frontLift: f >= 25 && f < 36 ? 20 : 0 });
    ctx.restore();
    // tag over object (pops f47→f54, grows)
    if (f >= 47) { const s = easeOut((f - 47) / 7); tornLabel(ctx, W * .6, roadY - 190, 300 * s + 30, 60 * s + 10, 3, s > .3 ? S.tag : '', 40 * s, -.02); }
    // words: line1 one word per VO hit (grey→ink in 2 frames); f51 replaced by the big word
    ctx.textBaseline = 'middle';
    if (f >= 38 && f < 51) { ctx.font = font(112, FONT_SANS); let x = W * .065;
      S.line1.forEach((w, i) => { const t0 = T(S.line1Times[i]); if (f >= t0) { ctx.fillStyle = f - t0 < 2 ? TH.grey : TH.inkSoft; ctx.fillText(w, x, H * .66); } x += ctx.measureText(w + ' ').width; }); }
    if (f >= 51) { ctx.fillStyle = TH.inkSoft; ctx.font = font(150, FONT_SANS); ctx.textAlign = 'center'; ctx.fillText(S.big, W / 2, H * .67); ctx.textAlign = 'left'; }
    ctx.restore();
    // title + small word + yellow scribble (screen space, after pull-back) f60→
    if (f >= 60) { ctx.fillStyle = '#151515'; ctx.font = font(200, FONT_SANS); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(S.title, W * .5, H * .27); const tw = ctx.measureText(S.title).width; ctx.font = font(44, FONT_SANS); ctx.fillText(S.titleSmall, W * .5 - tw / 2 + 10, H * .235); ctx.textAlign = 'left';
      scribbleEllipse(ctx, W * .5, H * .27, 420, 140, (f - 60) / 6, TH.scribbleYellow, 10, 8, 1.15, -.08); }
    grain(ctx, f, .06); vignette(ctx, .18);
  },
  // S3 · NAME (ref f73–93): full-bleed archive portrait, slow push, name typed + yellow underline draws with it.
  name(ctx, lf, t, S) {
    ctx.save(); camera(ctx, 1 + (S.push || 0) * lutF(CURVES.C_NAMEPUSH, 0, lf), W / 2, H * .35);   // ref: no zoom (face scale 1.00 ± .01)
    ctx.filter = 'grayscale(1) contrast(1.1)';
    img('s3_portrait') ? drawCover(ctx, img('s3_portrait'), 0, 0, W, H) : PH.photo(ctx, 0, 0, W, H, { top: '#9a9a9a', bot: '#4b4b4b', fh: 1.0, fx: .52, glasses: true });
    ctx.restore();
    const shown = typed(S.name, lf, 1, 1.7 / 1); const k = shown.length / S.name.length;
    shadowText(ctx, shown, W * .5 - (1 - k) * 0, H * .49, 66, '#ffffff', FONT_SANS, '400', 'center');
    ctx.save(); ctx.font = font(66, FONT_SANS); const fw = ctx.measureText(S.name).width; ctx.restore();
    ctx.strokeStyle = TH.underline; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
    const x0 = W / 2 - fw / 2 - 10, x1 = x0 + (fw + 20) * k; ctx.moveTo(x0, H * .515 + 6); ctx.quadraticCurveTo((x0 + x1) / 2, H * .515 - 4, x1, H * .515 + 2); ctx.stroke();
    grain(ctx, lf, .1); vignette(ctx, .3);
  },
  // S4 · SETUP (ref f94–118): grid paper, prop, caption typed, banner wipes, emblem pops, hand slams & grabs.
  setup(ctx, lf, t, S) {
    paperBg(ctx, TH.grid, '#BDBDBD');
    ctx.strokeStyle = TH.gridLine; ctx.lineWidth = 2; for (let x = 0; x < W; x += 54) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 54) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.save(); camera(ctx, 1 + .23 * lutF(CURVES.C_LOGOPUNCH, 0, lf), W / 2, H * .45);
    const jig = (lf >> 0) % 2 ? 3 : -3;
    img('s4_prop') ? drawContain(ctx, img('s4_prop'), W * .5 + jig, H * .62, H * .17) : PH.key(ctx, W * .5 + jig, H * .55, 1.3);
    if (lf >= 9) { const s = pop(lf, 9, 3); img('s4_emblem') ? (ctx.save(), camera(ctx, s, W / 2, H * .3), drawContain(ctx, img('s4_emblem'), W / 2, H * .4, H * .22), ctx.restore()) : PH.emblem(ctx, W / 2, H * .31, 2.3 * s); }
    if (lf >= 5) { const k = clamp((lf - 5) / 7); ctx.save(); ctx.beginPath(); ctx.rect(W * .18, 0, W * .64 * k, H); ctx.clip();
      ctx.fillStyle = TH.banner; ctx.save(); ctx.translate(W / 2, H * .385); ctx.rotate(-.03); ctx.fillRect(-W * .33, -85, W * .66, 170);
      ctx.fillStyle = '#fff'; ctx.font = font(140, FONT_HAND, '700'); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(S.banner, 0, 8); ctx.restore(); ctx.restore(); }
    ctx.restore();
    const cap = lf < 5 ? S.caption.split(' ')[0].slice(0, 3) : S.caption;
    shadowText(ctx, cap, W * .5, H * .75, 140, '#1d1d1d', FONT_SANS, '400', 'center', 'rgba(0,0,0,.35)');
    if (lf >= 13) { const k = easeOut((lf - 13) / 4), fist = lf >= 20;
      img(fist ? 's4_hand_fist' : 's4_hand_open') ? drawContain(ctx, img(fist ? 's4_hand_fist' : 's4_hand_open'), lerp(-200, W * .52, k), lerp(H * 1.4, H * 1.05, k), H * .8)
        : PH.hand(ctx, lerp(-200, W * .47, k), lerp(H * 1.2, H * .37, k), 1.6, fist); }
    grain(ctx, lf, .06); vignette(ctx, .45);
  },
  // S5 · PROBLEM (ref f119–154): notebook page slides up with framed photo, notes, highlighter tag typed,
  // focus pulse, black marker circle.
  problem(ctx, lf, t, S) {
    paperBg(ctx, TH.grid, '#BDBDBD');
    PH.emblem(ctx, W / 2, H * .17, 1.1); ctx.fillStyle = TH.banner; ctx.fillRect(W * .25, H * .2, W * .5, 90);
    const k = lf < 4 ? lut([0, .55, .85, 1.08, 1], lf / 4) : 1, py = lerp(H, H * .24, k);
    const blur = lf >= 14 && lf <= 18 ? Math.sin((lf - 14) / 4 * Math.PI) * 6 : 0;
    ctx.save(); ctx.filter = blur ? `blur(${blur}px)` : 'none'; ctx.translate(0, py - H * .24); camera(ctx, 1 + .03 * clamp((lf - 14) / 6), W / 2, H * .6);
    ctx.fillStyle = TH.notebook; ctx.save(); ctx.rotate(-.025); ctx.beginPath(); ctx.moveTo(-40, H * .24);
    for (let x = -40; x < W + 80; x += 30) ctx.lineTo(x, H * .24 + ((x * 7) % 19)); ctx.lineTo(W + 80, H + 200); ctx.lineTo(-40, H + 200); ctx.fill();
    ctx.strokeStyle = TH.notebookLine; ctx.lineWidth = 2; for (let y = H * .3; y < H; y += 56) { ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(W + 80, y); ctx.stroke(); }
    ctx.strokeStyle = TH.margin; ctx.beginPath(); ctx.moveTo(W * .12, H * .24); ctx.lineTo(W * .12, H + 200); ctx.stroke(); ctx.restore();
    // side notes (blue) + ghost mirrored text
    ctx.fillStyle = TH.blueInk; ctx.font = font(58, FONT_SANS); (S.notes || []).forEach((l, i) => ctx.fillText(l, W * .8, H * .54 + i * 62));
    // framed photo
    const fx = W * .17, fy = H * .5, fw = W * .55, fh = W * .5; ctx.fillStyle = '#fff'; ctx.fillRect(fx - 10, fy - 10, fw + 20, fh + 20);
    img('s5_photo') ? (ctx.save(), ctx.beginPath(), ctx.rect(fx, fy, fw, fh), ctx.clip(), drawCover(ctx, img('s5_photo'), fx, fy, fw, fh), ctx.restore()) : PH.photo(ctx, fx, fy, fw, fh, { figure: false, top: '#bbb', bot: '#555' });
    ctx.strokeStyle = TH.photoFrame; ctx.lineWidth = 16; ctx.strokeRect(fx, fy, fw, fh);
    ctx.fillStyle = 'rgba(20,20,20,.85)'; ctx.font = font(78, FONT_SANS); (S.overlay || []).forEach((l, i) => ctx.fillText(l, fx + 20, fy + 110 + i * 82));
    // highlighter tag typed f122→f125
    if (lf >= 3) { ctx.save(); ctx.translate(W * .36, H * .8); ctx.rotate(-.04); ctx.fillStyle = TH.tag; ctx.fillRect(-190, -70, 420, 140);
      ctx.fillStyle = TH.tagInk; ctx.font = font(124, FONT_HAND, '700'); ctx.textBaseline = 'middle'; ctx.fillText(typed(S.tag, lf, 3, 1.5), -160, 8); ctx.restore(); }
    ctx.restore();
    // marker circle f136→f140 (on the VO word)
    if (lf >= 17) scribbleEllipse(ctx, fx + fw * .45, fy + fh * .48, fw * .6, fh * .55, (lf - 17) / 4, TH.marker, 8, 21, 1.25, -.4);
    grain(ctx, lf, .06); vignette(ctx, .4);
  },
  // S6 · ACTION (ref f155–194): street plate pans right 710 px linear (measured), walker on twos with bob.
  action(ctx, lf, t, S) {
    const pan = -710 * (lf / 39);
    if (img('s6_street')) { ctx.save(); ctx.translate(pan, 0); drawCover(ctx, img('s6_street'), 0, 0, W + 720, H); ctx.restore(); } else PH.street(ctx, pan);
    if (!img('s6_street')) PH.lamp(ctx, W * .9 + pan * .8 + 300, H * .82, H * .45);
    const ph = lf * Math.PI / 4, bob = Math.abs(Math.sin(ph)) * 18, wx = W * .42 + lf * 2.2;
    img('s6_walker') ? (ctx.save(), ctx.filter = 'drop-shadow(0 12px 10px rgba(0,0,0,.4))', (C.rigs && C.rigs.s6_walker) ? drawRig(ctx, img('s6_walker'), C.rigs.s6_walker, 2 * Math.PI * (lf - (C.rigs.s6_walker.phase0 ?? 3)) / (C.rigs.s6_walker.cycle || 15), wx, H * (C.rigs.s6_walker.groundY || .875), H * .8) : (ctx.translate(wx, H * .875 - bob), drawContain(ctx, img('s6_walker'), 0, 0, H * .8)), ctx.restore()) : PH.person(ctx, wx, H * .84 - bob, H * .62, { walk: true, phase: ph, suit: '#141416' });
    if (!img('s6_street')) PH.lamp(ctx, W * 1.3 + pan * 1.5, H * 1.02, H * .9);       // foreground lamp: faster parallax
    grain(ctx, lf, .07); vignette(ctx, .3);
  },
  // S7 · RESPONSE (ref f195–241): crash-in push x1.39 in two stages, foreground lamp parallax + blur,
  // comic bubble pops on the quote, anger mark one frame later.
  response(ctx, lf, t, S) {
    const z = 1 + .597 * lutF(CURVES.C_CRASHIN, 0, lf, 1);
    ctx.save(); camera(ctx, z, W * (S.faceX || .53), H * (S.faceY || .3));
    img('s7_plate') ? drawCover(ctx, img('s7_plate'), 0, 0, W, H) : PH.desk(ctx);
    // talk (rule 13): jaw cut-out drops by the mouth openness measured on the reference, per ref frame
    if (img('s7_plate') && S.jaw && S.talk) { const k = lf - (S.talkFrom ?? 23), op = k >= 0 && k < S.talk.length ? S.talk[k] : 0;
      if (op > 0.05) { const [mx, my, jw, jh, mw] = S.jaw, d = op * (S.jawPx || 12), X = mx * W, Y = my * H;
        ctx.save(); ctx.fillStyle = '#0a0706'; ctx.beginPath(); ctx.ellipse(X, Y + d / 2, mw * W / 2, d / 2 + 1, 0, 0, 7); ctx.fill(); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(X - jw * W / 2, Y + d); ctx.lineTo(X + jw * W / 2, Y + d); ctx.ellipse(X, Y + d, jw * W / 2, jh * H, 0, 0, Math.PI); ctx.closePath(); ctx.clip();
        ctx.translate(0, d); drawCover(ctx, img('s7_plate'), 0, 0, W, H); ctx.restore(); } }
    ctx.restore();
    // foreground desk lamp: faster parallax + defocus (ref); Flow cut-out s7_fg_lamp, placeholder only without a plate
    if (img('s7_fg_lamp')) { ctx.save(); camera(ctx, 1 + (z - 1) * 1.8, W * .4, H * .7); ctx.filter = `blur(${(4 + 6 * lutF(CURVES.C_CRASHIN, 0, lf, 1)).toFixed(1)}px)`;
      drawContain(ctx, img('s7_fg_lamp'), W * (S.lampX || .32), H * (S.lampY || .78), H * (S.lampH || .3)); ctx.restore(); }
    else if (!img('s7_plate')) { ctx.save(); camera(ctx, 1 + (z - 1) * 1.8, W * .4, H * .7); ctx.filter = 'blur(6px)'; ctx.fillStyle = '#1c1c1c';
      ctx.beginPath(); ctx.ellipse(W * .3, H * .62, 170, 120, -.3, 0, 7); ctx.fill(); ctx.fillRect(W * .3, H * .6, W * .5, 26); ctx.restore(); }
    if (lf >= 23) { const s = pop(lf, 23, 3); const fx = S.faceX || .53, fy = S.faceY || .3; ctx.save(); ctx.translate(W * (S.bubbleX ?? fx - .25), H * (S.bubbleY ?? fy - .13)); ctx.scale(s, s);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 170, 120, 0, 0, 7); ctx.moveTo(120, 70); ctx.lineTo(200, 120); ctx.lineTo(80, 95); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#111'; ctx.font = font(48, FONT_COMIC); ctx.textAlign = 'center'; S.bubble.forEach((l, i) => ctx.fillText(l, 0, -40 + i * 50)); ctx.restore(); }
    if (lf >= 24) { ctx.save(); ctx.translate(W * (S.angerX ?? (S.faceX || .53) + .1), H * (S.angerY ?? (S.faceY || .3) - .11)); ctx.strokeStyle = '#d8231f'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.arc(30, 30, 22, Math.PI, Math.PI * 1.5); ctx.stroke(); } ctx.restore(); }
    grain(ctx, lf, .07); vignette(ctx, .35);
  },
  // S8 · REVERSAL (ref f242–288): black, rounded archive card slides in, yellow subtitle typed;
  // second card swaps in with overshoot at the measured frame, subtitle continues.
  reversal(ctx, lf, t, S) {
    ctx.fillStyle = TH.black; ctx.fillRect(0, 0, W, H);
    const swap = S.swapAt;                                 // ref frames after section start
    const card = (slot, x, opts) => { const cw = W * .8, ch = H * .6, cx = W * .1 + x, cy = H * .2;
      ctx.save(); ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 70); ctx.clip(); ctx.filter = 'grayscale(1) contrast(1.15)';
      img(slot) ? drawCover(ctx, img(slot), cx, cy, cw, ch) : PH.photo(ctx, cx, cy, cw, ch, opts); ctx.filter = 'none'; grain(ctx, lf, .12); ctx.restore(); };
    if (lf < swap) card('s8_photo_a', -128 * (1 - lutF(CURVES.C_CARD_IN, 0, lf)), { top: '#8d8d8d', bot: '#4d4d4d', fh: .95, suit: '#e8e8e8' });
    else card('s8_photo_b', -350 * (1 - lutF(CURVES.C_CARD_SWAP, swap, lf)), { top: '#e0e0e0', bot: '#777', fh: 1.0, fx: .35, prop: 'model' });
    const full = S.lines.join('\n'), shown = typed(full, lf, 1, 1.0).split('\n');
    ctx.save(); ctx.font = font(80, FONT_SANS); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    shown.forEach((l, i) => { const y = H * (shown.length > 1 || lf >= swap + 3 ? .66 : .73) + i * 88; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 6; ctx.strokeText(l, W / 2, y); ctx.fillStyle = TH.subtitle; ctx.fillText(l, W / 2, y); });
    ctx.restore();
  },
  // S9 · PAYOFF (ref f289–326): garage plate, push x2.05 into the door while the shutter rolls up, reveal plate,
  // mono text typed 2 chars/frame, last word in yellow.
  payoff(ctx, lf, t, S) {
    const z = 1 + 1.05 * lutF(CURVES.C_DOORPUSH, 0, lf);
    const DR = S.door || (img('s9_door') ? [.166, .325, .681, .465] : [.15, .14, .7, .62]);
    ctx.save(); camera(ctx, z, W * (DR[0] + DR[2] / 2), H * (DR[1] + DR[3] * .45));
    img('s9_door') ? drawCover(ctx, img('s9_door'), 0, 0, W, H) : PH.garage(ctx);
    const dx = W * DR[0], dy = H * DR[1], dw = W * DR[2], dh = H * DR[3];
    ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, dh); ctx.clip(); ctx.filter = 'grayscale(1)';
    img('s9_reveal') ? drawCover(ctx, img('s9_reveal'), dx, dy, dw, dh) : PH.photo(ctx, dx, dy, dw, dh, { top: '#a5a5a5', bot: '#6a6a6a', fx: .7, fh: .9, prop: 'engine', suit: '#8a8a8a' });
    ctx.filter = 'none'; const sh = lut(CURVES.C_SHUTTER, (lf - 1) / 8);
    if (img('s9_door')) { ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, dh * (1 - sh)); ctx.clip(); ctx.translate(0, -dh * sh); drawCover(ctx, img('s9_door'), 0, 0, W, H); ctx.restore(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(dx, dy + dh * (1 - sh), dw, 10); }
    else { ctx.fillStyle = '#4b4b4b'; ctx.fillRect(dx, dy, dw, dh * (1 - sh)); ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let y = dy; y < dy + dh * (1 - sh); y += 14) ctx.fillRect(dx, y, dw, 3); }
    ctx.restore(); ctx.restore();
    // text (screen space): line 1 from f293, pause, line 2 from f306; hero word highlighted
    ctx.font = font(78, FONT_MONO, '700'); ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(235,235,235,.95)'; ctx.shadowBlur = 18;
    const l1 = typed(S.lines[0], lf, 4, 2), l2 = typed(S.lines[1] + ' ' + S.hero, lf, S.line2At, 2);
    ctx.fillStyle = TH.monoInk; ctx.fillText(l1, W * .11, H * .33);
    const base = S.lines[1] + ' '; ctx.fillText(l2.slice(0, base.length), W * .11, H * .37);
    if (l2.length > base.length) { ctx.fillStyle = TH.monoHi; ctx.fillText(l2.slice(base.length), W * .11 + ctx.measureText(base).width, H * .37); }
    grain(ctx, lf, .08); vignette(ctx, .35);
  },
  // S10 · CLOSER (ref f327–405): (a) grey card, bold mono stack, each word blur-fades in on its VO word,
  // lines fitted to the same width; (b) hard cut to the duo plate, red box pops at right then snaps centre, typed.
  closer(ctx, lf, t, S) {
    if (lf < S.cutAt) {
      paperBg(ctx, TH.stackBg, TH.stackEdge);
      ctx.save(); camera(ctx, 1 + .096 * clamp((lf - 18) / 5), W / 2, H * .5, 0, 0);
      const ys = [.24, .40, .565, .72], mw = W * .84;
      S.stack.forEach((w, i) => { const a = S.stackAt[i]; if (lf < a) return; const k = clamp((lf - a) / 2);
        const px = fitFont(ctx, w, FONT_MONO, '700', mw, i === 0 ? 230 : i === 3 ? 260 : 560);
        ctx.save(); ctx.filter = `blur(${(1 - k) * 8 + 1.2}px)`; ctx.fillStyle = k < 1 ? '#6f6f6f' : TH.ink; ctx.font = font(px, FONT_MONO, '700'); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(w, W / 2, H * ys[i]); ctx.restore(); });
      ctx.restore(); grain(ctx, lf, .12); vignette(ctx, .3);
    } else {
      const l2 = lf - S.cutAt; ctx.save(); camera(ctx, 1 + .033 * clamp(l2 / 54), W / 2, H * .45, 0, -14 * clamp(l2 / 10));
      img('s10_plate') ? drawCover(ctx, img('s10_plate'), 0, 0, W, H) : PH.duo(ctx); ctx.restore();
      if (l2 >= S.boxAt) { const atRight = l2 < S.boxAt + 3, bx = atRight ? W * .75 : W * .5, by = atRight ? H * .53 : H * .48, s = atRight ? .85 : 1;
        ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); ctx.fillStyle = TH.box; ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-W * .31, -H * .075, W * .62, H * .15, 10); ctx.fill(); ctx.stroke();
          const txt = typed(S.box.join('\n'), l2, S.boxAt + 2, 1).split('\n'); ctx.fillStyle = TH.boxText; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.font = font(66, FONT_SANS); ctx.fillText(txt[0] || '', 0, -42); ctx.font = font(96, FONT_SANS); ctx.fillText(txt[1] || '', 0, 36); ctx.restore(); }
      grain(ctx, lf, .06); vignette(ctx, .3);
    }
  },
};

// ---------- timeline ----------
function renderAt(ctx, t) {
  const tq = Math.floor(t * RF + 1e-6) / RF;                  // on twos
  const secs = C.sections; let S = secs[secs.length - 1];
  for (const s of secs) if (tq >= s.t0 && tq < s.t1) { S = s; break; }
  const lf = Math.max(0, Math.round((tq - S.t0) * RF));         // ref-frame clock of this section
  const T = sec => Math.round((sec - S.t0) * RF) + S.refStart;  // absolute VO time → this section's ref-frame clock
  // draw the section on an offscreen layer, then apply the section's measured grade (rule 15)
  if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; }
  const G = gradeFor(S, lf); GF = gradeFilter(S, lf, G);
  const o = OFF.getContext('2d'); o.save(); o.clearRect(0, 0, W, H); o.textAlign = 'left'; o.textBaseline = 'alphabetic';
  SECTIONS[S.kind](o, Math.min(lf, S.holdFrom ?? 1e9), tq, S, T); o.restore();
  ctx.save(); ctx.clearRect(0, 0, W, H); ctx.drawImage(OFF, 0, 0);
  if (G.v > 0) vignette(ctx, G.v);
  if (G.ht > 0) { // print halftone screen measured on the reference: FFT peaks on grid axes 35°/125°, period 3.05 ref px (4.6 canvas px), 3.9 in S1 zoom (rule 15)
    const hp = G.hp || C.halftonePeriod || 4.6; if (!HT[hp]) HT[hp] = makeHalftone(hp, C.halftoneAngle || 35);
    ctx.globalCompositeOperation = 'overlay'; const np = Math.ceil(Math.min(3, G.ht)); for (let i = 0; i < np; i++) { ctx.globalAlpha = Math.min(3, G.ht) / np; ctx.drawImage(HT[hp], 0, 0); } ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}
const HT = {};
function makeHalftone(p, deg) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H);
  const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), k = 2 * Math.PI / p;
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) { const u = X * ca + y * sa, v = -X * sa + y * ca;
    const val = 128 + 63 * (Math.cos(u * k) + Math.cos(v * k)), i = (y * W + X) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = val; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0); return c;
}
let OFF = null, GF = '';
// grade applies to imagery and paper only (plates, cut-outs, backgrounds); type and graphics stay clean like the reference
function gradeFilter(S, lf, G) {
  const id = 'tint_' + (G.tint || [255, 255, 255]).join('_');
  if (G.tint && !document.getElementById(id)) {
    const [r, g, b] = G.tint.map(v => (v / 255).toFixed(3)); const ns = 'http://www.w3.org/2000/svg';
    let svg = document.getElementById('gradesvg'); if (!svg) { svg = document.createElementNS(ns, 'svg'); svg.id = 'gradesvg'; svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute'; document.body.appendChild(svg); }
    svg.insertAdjacentHTML('beforeend', `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0"/></filter>`);
  }
  return `brightness(${G.b}) saturate(${G.s}) contrast(${G.c || 1})` + (G.tint ? ` url(#${id})` : '');
}
function withGrade(ctx, fn) { const f = ctx.filter; ctx.filter = (f && f !== 'none' ? f + ' ' : '') + GF; fn(); ctx.filter = f; }
// per-section grade, fitted to the reference by tools/fit_grade.py (luma, saturation, corner/centre ratio, colour balance)
const GRADE = { 1: { b: 1, s: 1, v: 0 } };
function gradeFor(S, lf) {
  const key = S.kind === 'closer' ? (lf < S.cutAt ? '10' : '11') : String(S.id);
  return Object.assign({ b: 1, s: 1, v: 0, c: 1 }, (C.grade || {})[key] || {});
}
async function init(content) {
  C = content; TH = Object.assign({}, THEMES.paper, (content.themeOverrides || {})); GRAIN = makeGrain();
  const loads = Object.entries(content.assets || {}).filter(([, v]) => v).map(([k, v]) => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = v; IMGS[k] = i; }));
  await Promise.all(loads); await document.fonts.ready;
}
window.PALETTE_A = { init, renderAt, W, H, CURVES };
