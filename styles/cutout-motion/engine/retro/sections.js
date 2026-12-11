'use strict';
// sections.js — "The patient editor" (editOS), recreate of the retro-finance reference.
// Every section takes OUR film time t (VO time). Moves keep the reference's frame counts (n/16 s); hits land on our VO words.
const END = 41.5;
const fr = n => n / RF;
const prog = (t, t0, n) => clamp((t - t0) / fr(n));
function offscreen(ctx, fn) { const s = X; X = ctx; try { fn() } finally { X = s } }
function zoomAbout(s, px, py) { X.translate(px, py); X.scale(s, s); X.translate(-px, -py) }
// cover-fit drawing of a 9:16 still (Flow stills are 1536x2752 → 1080x1935)
function plate(im, a = 1) { const s = Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s; X.save(); X.globalAlpha *= a; X.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); X.restore() }
let LA, LB, SPECK, TABLE, CARD, GRID, SKY, DARK, BLUEP, REDP;
function grabFrame() { LA[1].clearRect(0, 0, W, H); LA[1].drawImage(CV, 0, 0); return LA[0] }
// grunge: draw fn into a layer, punch speckles out, composite
function grunge(fn, amt = 1) { const [c, x] = LB; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); offscreen(x, fn); x.save(); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = amt; x.drawImage(SPECK, 0, 0, W, H); x.restore(); X.drawImage(c, 0, 0) }
// words that appear on their VO time; returns [{w, t0}] visible
const vis = (list, t) => list.filter(e => t >= e[0]);
// lay a line of words out centred at x; draw each word that is visible with an appear ramp
function wordLine(list, t, x, y, o, appear) {
  const full = list.map(e => e[1]).join(' '); const wFull = measure(full, o); let cx = x - wFull / 2; const sp = measure(' ', o);
  for (const [t0, wd] of list) { const ww = measure(wd, o); if (t >= t0) appear(wd, cx + ww / 2, y, (t - t0) * RF); cx += ww + sp }
}
// fit font size so str is w px wide
function fitSize(str, o, w) { return o.size * w / measure(str, o) }
// gold film-reel disc (stands in for the reference's coins)
function reel(x, y, r, rot = 0, tilt = 1, a = 1, blur = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(1, Math.max(.08, Math.abs(tilt))); X.globalAlpha *= a; if (blur) X.filter = `blur(${blur}px)`;
  X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = r * .3; X.shadowOffsetY = r * .12;
  X.beginPath(); X.arc(0, 0, r, 0, 7); X.fillStyle = '#7a4c10'; X.fill(); X.shadowColor = 'transparent';
  const g = X.createRadialGradient(-r * .35, -r * .4, r * .05, 0, 0, r); g.addColorStop(0, '#ffe7a6'); g.addColorStop(.45, '#d9a640'); g.addColorStop(1, '#8a5814');
  X.beginPath(); X.arc(0, 0, r * .93, 0, 7); X.fillStyle = g; X.fill();
  X.lineWidth = r * .06; X.strokeStyle = 'rgba(110,68,12,.85)'; X.beginPath(); X.arc(0, 0, r * .78, 0, 7); X.stroke();
  X.fillStyle = 'rgba(78,44,8,.9)'; for (let i = 0; i < 5; i++) { const an = i * 2 * Math.PI / 5 + .3; X.beginPath(); X.arc(Math.cos(an) * r * .46, Math.sin(an) * r * .46, r * .16, 0, 7); X.fill() }
  X.beginPath(); X.arc(0, 0, r * .1, 0, 7); X.fill(); X.restore();
}
// magnifier lens: base (already on canvas) gets blurred + darkened, inside a circle we draw `inner`, black soft ring at the rim
function lens(cx, cy, R, inner) {
  const b = grabFrame(); X.save(); X.filter = 'blur(16px) brightness(.5)'; X.drawImage(b, 0, 0); X.restore();
  X.save(); X.beginPath(); X.arc(cx, cy, R, 0, 7); X.clip(); inner();
  const e = X.createRadialGradient(cx, cy, R * .72, cx, cy, R); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,.45)'); X.fillStyle = e; X.fillRect(0, 0, W, H); X.restore();
  const g = X.createRadialGradient(cx, cy, R - 30, cx, cy, R + 130); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.2, 'rgba(6,6,6,.95)'); g.addColorStop(.55, 'rgba(10,10,10,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  X.fillStyle = g; X.beginPath(); X.arc(cx, cy, R + 130, 0, 7); X.fill();
}
// chromatic text (lens sections)
function chroma(str, x, y, o, d = 4) { text(str, x - d, y, { ...o, fill: 'rgba(255,0,40,.75)' }); text(str, x + d, y, { ...o, fill: 'rgba(0,200,255,.75)' }); text(str, x, y, o) }
// yellow poster type (S4/S9)
function yellow(str, x, y, size, o = {}) {
  X.save(); X.globalAlpha *= (o.a ?? 1); X.translate(x, y); if (o.sc) X.scale(o.sc, o.sc); X.font = `${size}px ${o.font || 'Bowlby'}`; X.textAlign = 'center'; X.textBaseline = 'alphabetic'; if ('letterSpacing' in X) X.letterSpacing = (o.track ?? -2) + 'px';
  if (o.blur) X.filter = `blur(${o.blur}px)`;
  X.shadowColor = o.sh || 'rgba(20,10,0,.85)'; X.shadowBlur = o.shb ?? 22; X.shadowOffsetY = o.shy ?? 6;
  X.lineJoin = 'round'; X.lineWidth = size * .07; X.strokeStyle = o.stroke || 'rgba(60,35,0,.95)'; X.strokeText(str, 0, 0); X.shadowColor = 'transparent';
  const g = X.createLinearGradient(0, -size * .75, 0, 0); g.addColorStop(0, o.top || '#ffd43c'); g.addColorStop(1, o.bot || '#e8a000'); X.fillStyle = g; X.fillText(str, 0, 0); X.restore();
}

// spec word lists (house times; kitcore.applySpec() swaps in the new film's words)
let L5A = [[9.94, "HE'S"], [10.09, 'BEEN']], L5B = [[12.44, 'WENT'], [12.69, 'UP']];
let L6A = [[17.58, 'BECAUSE'], [17.99, "HE'S"], [18.08, 'DONE']], L6B = [[18.37, 'THIS'], [18.5, 'BEFORE']];
let L9C = [[34.91, 'OR'], [35.0, 'DOES'], [35.19, 'HE']];
// ═════════ S1 · f0–17 · "This editor has" — tablet on a grid desk, push-in, speech bubble ═════════
const ZK1 = [[0, 1], [2, 1.06], [4, 1.17], [6, 1.21], [8, 1.27], [12, 1.29], [16, 1.36], [22, 1.38]];
function s1(t) {
  const f = t * RF; X.save(); zoomAbout(lin(ZK1, f), 536, 990);
  plate(IMG.desk); tablet(536, 990, 528, 740, -1.2, f); X.restore();
}
function tablet(cx, cy, w, h, r, f) {
  X.save(); X.translate(cx, cy); X.rotate(r * DEG);
  shadowed(() => { rr(-w / 2, -h / 2, w, h, 34); X.fillStyle = '#202022'; X.fill() }, 46, 12, 26, 'rgba(0,0,0,.55)');
  X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.16)'; rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 31); X.stroke();
  const sx = -w / 2 + 24, sy = -h / 2 + 24, sw = w - 48, sh = h - 48;
  X.save(); rr(sx, sy, sw, sh, 8); X.clip();
  let g = X.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, '#2c69d2'); g.addColorStop(.62, '#4f93e8'); X.fillStyle = g; X.fillRect(sx, sy, sw, sh);
  const gy = sy + sh * .64; g = X.createLinearGradient(0, gy, 0, sy + sh); g.addColorStop(0, '#62bd3f'); g.addColorStop(1, '#2e8a24'); X.fillStyle = g; X.fillRect(sx, gy, sw, sh);
  X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = .35; X.drawImage(GR[1], sx, sy, sw, sh); X.restore();
  const ch = sh * .70, cw = ch * IMG.caric.width / IMG.caric.height;
  shadowed(() => drawRig('car', -cw / 2 + 8, sy + sh * .93 - ch, cw, ch, f / RF), 10, 3, 5, 'rgba(0,0,0,.35)');
  if (f >= 2) { const p = eBack(prog(f / RF, 2 / RF, 2)); X.save(); X.translate(-cw / 2 - 18, sy + sh * .2); X.scale(p, p);
    X.font = '700 19px Inter'; const tw = X.measureText(TX('s1_bubble', "I'm an editor")).width; shadowed(() => { rr(-tw - 26, -17, tw + 26, 34, 17); X.fillStyle = '#fff'; X.fill() }, 6, 1, 2, 'rgba(0,0,0,.3)');
    X.beginPath(); X.moveTo(-14, 8); X.lineTo(6, 16); X.lineTo(-4, -2); X.fill(); X.fillStyle = '#1a1a1a'; X.textAlign = 'right'; X.textBaseline = 'middle'; X.fillText(TX('s1_bubble', "I'm an editor"), -13, 1); X.restore() }
  X.restore();
  X.save(); rr(sx, sy, sw, sh, 8); const gl = X.createLinearGradient(sx, sy, sx + sw, sy + sh); gl.addColorStop(0, 'rgba(255,255,255,.10)'); gl.addColorStop(.5, 'rgba(255,255,255,0)'); X.fillStyle = gl; X.fill(); X.restore();
  X.restore();
}

// ═════════ S3 · f64–136 · "footage. That's more footage than a whole film studio shoots." ═════════
const S3T = 3.66, SLIDE = 5.22, CARDT = 6.60;
let STACK3 = [[[5.53, 'THAN'], [5.66, 'A']], [[5.75, 'WHOLE']], [[6.00, 'FILM']], [[6.21, 'STUDIO']]];
function s3(t) {
  const u = (t - S3T) * RF;
  if (t >= SLIDE) { X.save(); zoomAbout(1 + .045 * clamp((t - SLIDE) / 2), 540, 960); X.drawImage(TABLE, 0, 0); X.restore(); stack3(t); card3(t) }
  if (u < 3) s2(t);
  if (t < SLIDE + fr(4)) {   // film-strip fan swings in about the left-middle, drifts, then slides off down-right
    const ang = u < 3 ? mix(-75, 0, eOut(u / 3)) : 4 * clamp((u - 3) / 26), z = 1 + .07 * clamp((u - 3) / 26);
    const sp = eIn(prog(t, SLIDE, 4)); X.save(); X.translate(sp * 1150, sp * 1700); X.translate(0, 960); X.rotate(ang * DEG); X.scale(z, z);
    shadowed(() => X.drawImage(IMG.fan, -20, -1075, 1200, 2150), 50, 10, 20, 'rgba(0,0,0,.6)'); X.restore();
  }
}
function stack3(t) {
  const o = { font: 'ArchivoBlack', size: 122, track: -3 };
  grunge(() => STACK3.forEach((ln, i) => wordLine(ln, t, 548, 820 + i * 130, o, (wd, x, y, k) => {
    const a = clamp(.35 + k * .65); text(wd, x, y, { ...o, fill: '#f4f4f2', a, shadow: [14, 0, 8, 'rgba(0,10,40,.55)'] })
  })), .9);
}
function card3(t) {
  if (t < CARDT) return; const p = eOut(prog(t, CARDT, 6)), set = spring(t - CARDT, 20, .55);
  X.save(); X.translate(mix(-520, 520, p), mix(1000, 930, p)); X.rotate(mix(14, -4.5, set) * DEG);
  shadowed(() => X.drawImage(CARD, -350, -440), 40, 12, 22, 'rgba(0,0,0,.5)'); X.restore();
}

// ═════════ S4 · f137–190 · "But he's not posting it. For nearly three years," ═════════
let L4A = [[7.39, 'BUT'], [7.55, 'HE'], [7.60, 'IS'], [7.65, 'NOT']]; let L4B = [[7.86, 'POSTING'], [8.13, 'IT']];
function s4(t) {
  if (t < 8.70) {
    { const u = clamp((t - 7.39) / 1.3); photoRig(t, 1.24 + .02 * u, 1.24 + .065 * u, [771, 1000]) }
    const g = X.createLinearGradient(0, 1050, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); X.fillStyle = g; X.fillRect(0, 1050, W, 870);
    const o = { font: 'Bowlby', size: 100, track: -2 }; o.size = fitSize('BUT HE IS NOT', o, 1000); const o2 = { ...o, size: o.size * .98 };
    const ap = (wd, x, y, k) => { const a = clamp((k + .6) / 2.2), s = mix(1.22, 1, eOut(k / 2.4)); yellow(wd, x, y, o.size, { a, sc: s, blur: k < 1 ? 5 : 0 }) };
    wordLine(L4A, t, 540, 1322, o, ap); wordLine(L4B, t, 540, 1434, o2, ap);
  } else if (t < 9.45) { const N = +TX('s4_n', 3), ts = [8.70, 8.95, 9.20].slice(0, N); let i = 0; while (i + 1 < N && t >= ts[i + 1]) i++; counter(t, i + 1, ts[i]) }
  else years4(t);
}
const CNT = { 1: { bg: ['#e2481d', '#8f2810'], ink: '#0b0b0b', line: '#0b0b0b', word: 'one', dig: '#0b0b0b' }, 2: { bg: ['#444347', '#1f1e21'], ink: '#d9d9d9', line: '#cc3218', word: 'two', dig: '#cfcfcf' }, 3: { bg: ['#141316', '#060508'], ink: '#e33917', line: '#d8361a', word: 'three', dig: '#e33917' } };
function counter(t, n, t0) {
  const c = CNT[n], k = (t - t0) * RF; const g = X.createRadialGradient(540, 860, 80, 540, 960, 1250); g.addColorStop(0, c.bg[0]); g.addColorStop(1, c.bg[1]); X.fillStyle = g; X.fillRect(0, 0, W, H);
  const s = mix(1.1, 1, eOut(k / 3)); X.save(); zoomAbout(s, 540, 960);
  const wo = { font: 'Rubik', size: 104, track: -3, fill: c.ink }; const ww = measure(c.word, wo);
  text(c.word, 540, 690, wo); X.fillStyle = c.line; X.fillRect(150, 650, 540 - ww / 2 - 30 - 150, 10); X.fillRect(540 + ww / 2 + 30, 650, 930 - (540 + ww / 2 + 30), 10);
  text(String(n), 560, 1180, { font: 'ArchivoBlack', size: 500, fill: c.ink, track: -10 });
  for (let i = 0; i < 4; i++) { const x = 70 + (i % 2) * 104, y = 860 + Math.floor(i / 2) * 104; X.fillStyle = i < n ? c.ink : 'rgba(0,0,0,.28)'; X.globalAlpha = i < n ? 1 : .6; X.fillRect(x, y, 92, 92); X.globalAlpha = 1 }
  for (let i = 0; i < n; i++) text(String(i + 1), 945, 900 + i * 180, { font: 'ArchivoBlack', size: 92, fill: c.dig });
  X.restore();
}
function years4(t) {
  const g = X.createRadialGradient(540, 900, 100, 540, 960, 1200); g.addColorStop(0, '#f6f6f4'); g.addColorStop(1, '#b4b4b2'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  const k = (t - 9.45) * RF; X.save(); zoomAbout(mix(1.12, 1, eOut(k / 4)), 540, 1000);
  const N = +TX('s4_n', 3), nb = N === 3 ? ['1', '2'] : N === 2 ? ['1', '3'] : ['2', '3'];
  text(nb[1], 860, 1150, { font: 'ArchivoBlack', size: 400, fill: '#cfcfcf', track: -10 });
  text(nb[0], 330, 1150, { font: 'ArchivoBlack', size: 430, fill: '#111', track: -10 });
  text(String(N), 640, 1165, { font: 'ArchivoBlack', size: 470, fill: '#e33917', track: -10, shadow: [16, 6, 8, 'rgba(0,0,0,.25)'] });
  text(TX('s4_years', 'THREE YEARS'), 540, 1290, { font: 'ArchivoBlack', size: Math.min(104, fitSize(TX('s4_years', 'THREE YEARS'), { font: 'ArchivoBlack', size: 104, track: -2 }, 960)), fill: '#121212', track: -2 });
  X.restore();
}

// ═════════ S5 · f191–280 · "he's been studying, even as short-form views went up 80%." ═════════
const COIN5 = [[9.80, [1180, 240], [-200, 900], 120, 2.6], [9.86, [-150, 300], [1250, -100], 70, 3.1], [9.92, [1150, 1300], [700, -200], 95, 2.2], [10.05, [-180, 1350], [900, -150], 150, 2.0], [10.3, [1200, 700], [-200, 1600], 60, 3.4], [10.55, [300, -150], [1100, 1500], 110, 2.4], [10.8, [-160, 600], [1250, 300], 80, 2.9]];
function coins(t, list, dur = 1.6) { for (const [t0, a, b, r, sp] of list) { const u = (t - t0) / dur; if (u < 0 || u > 1) continue; reel(mix(a[0], b[0], u), mix(a[1], b[1], u), r, u * 3, Math.cos((t - t0) * sp * 3), 1, r > 110 ? 3 : 1) } }
function studio5(t, z) { X.save(); zoomAbout(z, 540, 1000); plate(IMG.studio) }
const BRD = { s: .72, pin: [650, 20] }, PIN5 = [540, -150];
function board5(t) {
  const τ = t - 11.26, drop = eOut(prog(t, 11.26, 3)); const ang = 16 * Math.exp(-3.4 * τ) * Math.cos(2 * Math.PI * 1.25 * τ + .2);
  X.save(); X.translate(PIN5[0], mix(-1500, PIN5[1], drop)); X.rotate(ang * DEG); X.scale(BRD.s, BRD.s); X.translate(-BRD.pin[0], -BRD.pin[1]);
  shadowed(() => X.drawImage(IMG.board, 0, 0), 40, 16, 26, 'rgba(0,0,20,.5)'); X.restore();
  return ang;
}
function boardText5(t, ang) {
  X.save(); X.translate(PIN5[0], PIN5[1]); X.rotate(ang * DEG); X.translate(-PIN5[0], -PIN5[1]);
  const a = TX('s5_boardA', 'SHORT-FORM'), b = TX('s5_boardB', 'VIEWS'), sa = Math.min(112, fitSize(a, { font: 'ArchivoBlack', size: 112 }, 820)), sb = Math.min(230, fitSize(b, { font: 'ArchivoBlack', size: 230, track: -6 }, 820)), na = Math.floor(clamp((t - 11.86) * RF + 1, 0, a.length)), nb = Math.floor(clamp((t - 12.15) * RF + 1, 0, b.length));
  grunge(() => { if (na > 0) text(a.slice(0, na), 540 - measure(a, { font: 'ArchivoBlack', size: sa }) / 2, 790, { font: 'ArchivoBlack', size: sa, align: 'left', fill: '#f2f2ee', shadow: [10, 0, 6, 'rgba(0,0,0,.6)'] });
    if (nb > 0) text(b.slice(0, nb), 540 - measure(b, { font: 'ArchivoBlack', size: sb, track: -6 }) / 2, 1040, { font: 'ArchivoBlack', size: sb, track: -6, align: 'left', fill: '#f8f8f4', shadow: [12, 0, 8, 'rgba(0,0,0,.6)'] }) }, .55);
  X.restore();
}
function s5(t) {
  const u = (t - 9.80) * RF, z = mix(1.24, 1, eOut(u / 5)) * (1 - .012 * clamp((t - 10.2) / 1));
  studio5(t, z);
  if (t < 11.26 + fr(1)) { const wk = clamp((t - 9.80) / 1.46), mh = 1520 * (1 + .07 * wk), mw = mh * IMG.stand.width / IMG.stand.height, ph = (t - 9.80) * 2 * Math.PI * .95;
    const bob = -12 * Math.abs(Math.sin(ph)), sway = 1.3 * Math.sin(ph), fx = 540 + 10 * Math.sin(ph), fy = 1770 + 40 * wk;
    X.save(); X.translate(fx, fy); X.rotate(sway * DEG); X.translate(-fx, -fy); shadowed(() => drawRig('std', fx - mw / 2, fy - mh + bob, mw, mh, t, { amp: .7, counter: -sway }), 30, 0, 12, 'rgba(0,0,30,.45)'); X.restore() }
  X.restore();
  coins(t, COIN5);
  if (t < 11.26) { const o = { font: 'ArchivoBlack', size: 108, track: -2 }, sh = [18, 0, 8, 'rgba(0,10,40,.7)'];
    wordLine(L5A, t, 540, 975, o, (wd, x, y, k) => text(wd, x, y, { ...o, sc: mix(1.25, 1, eOut(k / 2)), a: clamp(k / 1.5 + .4), shadow: sh }));
    if (t >= 10.26) { const k = (t - 10.26) * RF; const sw5 = TX('s5_word', 'STUDYING'); text(sw5, 540, 1118, { font: 'ArchivoBlack', size: Math.min(156, fitSize(sw5, { font: 'ArchivoBlack', size: 156, track: -4 }, 980)), track: -4, sc: mix(1.25, 1, eOut(k / 2)), a: clamp(k / 1.5 + .4), shadow: sh }) } }
  if (t >= 11.26 && t < 12.44 + fr(5)) { const ang = board5(t); boardText5(t, ang) }
  if (t >= 12.44) {
    const p = eOut(prog(t, 12.44, 4)); const cx = mix(1250, 540, p), cy = mix(520, 960, p);
    lens(cx, cy, 880, () => {
      X.save(); zoomAbout(1.45, 540, 880); X.translate(540 - cx, 960 - cy); plate(IMG.studio);
      X.save(); X.translate(PIN5[0], PIN5[1]); X.scale(BRD.s, BRD.s); X.translate(-BRD.pin[0], -BRD.pin[1]); shadowed(() => X.drawImage(IMG.board, 0, 0), 40, 16, 26, 'rgba(0,0,20,.5)'); X.restore(); X.restore();
      X.save(); X.translate(cx - 540, cy - 960);
      const o = { font: 'ArchivoBlack', size: 128, track: 2 }; wordLine(L5B, t, 540, 745, o, (wd, x, y) => chroma(wd, x, y, { ...o, shadow: [10, 0, 6, 'rgba(0,0,0,.6)'] }, 4));
      if (t >= 12.86) { const pc = t >= 13.16, n5 = TX('s5_num', '80'), str = pc ? n5 + TX('s5_unit', '%') : n5, k = (t - 12.86) * RF; const ro = { font: 'ArchivoBlack', size: Math.min(380, fitSize(TX('s5_num', '80') + TX('s5_unit', '%'), { font: 'ArchivoBlack', size: 380, track: -8 }, 900)), track: -8, fill: '#e3262b', sc: mix(1.2, 1, eOut(k / 2)), shadow: [20, 0, 10, 'rgba(60,0,0,.6)'] }; chroma(str, 540, 1130, ro, 5) }
      X.restore();
    });
  }
}

// ═════════ S6 · f281–361 · "So while everyone else is posting, he's waiting. Why? Because he's done this before." ═════════
function s6(t) {
  X.save(); zoomAbout(1.02 + .025 * clamp((t - 14.06) / 3), 540, 960); plate(IMG.mat0);
  handLayer(IMG.hand_grabL, [0, 143, 862, 1460], t, 14.30, 15.50, [-700, -620], { rot: 18, nin: 7 });
  handLayer(IMG.hand_grabR, [706, 111, 1536, 1460], t, 14.55, 15.58, [760, -160], { rot: -14, nin: 7 });
  handLayer(IMG.hand_rest, [500, 1582, 1107, 2752], t, 15.78, 0, [60, 980], { press: 1, lift: -30, nin: 7, rot: -6 });
  X.restore();
  if (t < 16.86) return;
  const p = eOut(prog(t, 16.86, 4)), q = eOut(prog(t, 17.58, 3)), drift = clamp((t - 17.8) / 1.4);
  const R = mix(840, 1010, q), cx = 540, cy = mix(1500, 960, p);
  const m = mix(1.2, 1.9, q) * (1 - .03 * drift), ty = mix(1150, 1640, q) - 30 * drift;
  lens(cx, cy, R, () => {
    X.save(); X.translate(540 + (cx - 540) * .3, ty + (cy - 960) * .5); X.scale(m, m); X.translate(-561, -1309); plate(IMG.palm);
    X.save(); X.translate(561, 1309); X.rotate(-3 * DEG); shadowed(() => { X.fillStyle = '#d8191b'; X.fillRect(-150, -56, 300, 112); X.lineWidth = 5; X.strokeStyle = '#1a0606'; X.strokeRect(-150, -56, 300, 112) }, 10, 2, 5, 'rgba(0,0,0,.45)');
    yellow(TX('s6_sticker', 'WHY'), 0, 36, Math.min(98, fitSize(TX('s6_sticker', 'WHY'), { font: 'Bowlby', size: 98, track: 2 }, 260)), { font: 'Bowlby', top: '#ffc21c', bot: '#ff7a00', shb: 4, shy: 3, track: 2 }); X.restore(); X.restore();
    if (t >= 17.58) { const o = { font: 'ArchivoBlack', size: 84, track: -1 };
      const ap = (wd, x, y, k) => { const u = clamp(k / 3); text(wd, x, y, { ...o, fill: `rgb(${mix(150, 248, u)},${mix(150, 248, u)},${mix(150, 248, u)})`, a: clamp(.3 + u), shadow: [12, 0, 6, 'rgba(0,0,0,.65)'] }) };
      wordLine(L6A, t, 540, 930, o, ap); wordLine(L6B, t, 540, 1014, o, ap) }
  });
}

// ═════════ S7 · f362–415 · "In 2016 and 2020, he waited," ═════════
const Y7 = [[19.21, 1288], [19.21 + fr(3), 1120], [19.21 + fr(6), 1080], [19.21 + fr(9), 1060], [19.21 + fr(15), 1045], [20.29, 1040], [20.29 + fr(3), 940], [20.29 + fr(6), 852], [20.29 + fr(9), 840], [21.03, 832]];
function yearBox(str, x, y, w, h, k) { X.save(); X.translate(x + w / 2, y); const s = mix(1.08, 1, eOut(k / 2)); X.scale(s, s);
  shadowed(() => { X.fillStyle = '#1d3f22'; X.fillRect(-w / 2, -h / 2, w, h) }, 12, 3, 6, 'rgba(0,0,30,.5)'); X.lineWidth = 3; X.strokeStyle = '#0d2512'; X.strokeRect(-w / 2, -h / 2, w, h);
  text(str, 0, h * .33, { font: 'Caslon', size: 176, fill: '#f3a9e3', track: -6 }); X.restore() }
function s7(t) {
  if (t < 21.03) {
    X.drawImage(BLUEP, 0, 0); const y1 = lin(Y7, t);
    text('In', 330, y1 + 70, { font: 'Caslon', size: 190, fill: '#f2f2f6', track: -4, shadow: [8, 0, 4, 'rgba(0,0,40,.35)'] });
    if (t >= 19.40) yearBox(TX('s7_year1', '2016'), 448, y1, 440, 220, (t - 19.40) * RF);
    if (t >= 20.29) { const k = (t - 20.29) * RF, y2 = y1 + mix(330, 290, eOut(k / 6)) + mix(120, 0, eOut(k / 3));
      text('And', 300, y2 + 70, { font: 'Caslon', size: 190, fill: '#f2f2f6', track: -4, a: clamp(k / 2 + .3), shadow: [8, 0, 4, 'rgba(0,0,40,.35)'] });
      if (t >= 20.53) yearBox(TX('s7_year2', '2020'), 512, y2, 440, 220, (t - 20.53) * RF) }
  } else damask7(t, 1);
  if (t >= 21.03) heWaited(t);
}
function damask7(t, zs) {
  X.save(); zoomAbout(1 + .05 * clamp((t - 21.03) / 1.2), 540, 960); plate(IMG.damask);
  const fw = 660, fh = fw * IMG.frame.height / IMG.frame.width, fx = 534 - fw / 2, fy = 950 - fh / 2, k = fw / IMG.frame.width;
  const ox = fx + 294 * k, oy = fy + 311 * k, ow = (1039 - 294) * k, oh = (2044 - 311) * k;
  X.save(); X.beginPath(); X.rect(ox - 4, oy - 4, ow + 8, oh + 8); X.clip(); const sw = 860, sx = 1536 / 2 - sw / 2, sh = sw * oh / ow; X.drawImage(IMG.suit, sx, 470, sw, sh, ox - 4, oy - 4, ow + 8, oh + 8); X.restore();
  shadowed(() => X.drawImage(IMG.frame, fx, fy, fw, fh), 40, 10, 22, 'rgba(0,0,0,.6)');
  X.restore();
}
function heWaited(t) { if (t >= 21.89 + fr(6)) return; const o = { font: 'ArchivoBlack', size: 112, track: -2 }; const A7 = TX('s7_a', 'HE'), B7 = TX('s7_b', 'WAITED'); const ww = measure(A7 + ' ' + B7, o), x0 = 540 - ww / 2, hw = measure(A7 + ' ', o);
  text(A7, x0, 1548, { ...o, align: 'left', shadow: [14, 0, 6, 'rgba(0,0,0,.7)'] });
  if (t >= 21.2) { const u = clamp((t - 21.2) * RF / 4); X.save(); X.beginPath(); X.rect(x0 + hw, 1400, (ww - hw) * clamp(u * 1.6 + .2), 220); X.clip();
    text(B7, x0 + hw, 1548, { ...o, align: 'left', fill: `rgb(${mix(170, 250, u)},${mix(170, 250, u)},${mix(170, 250, u)})`, shadow: [14, 0, 6, 'rgba(0,0,0,.7)'] }); X.restore() } }

// ═════════ S8 · f416–530 · "then posted big when the trends exploded. And now, short-form is at 230% of long-form." ═════════
function pixWord(str, x, y, size, o = {}) { X.save(); X.globalAlpha *= (o.a ?? 1); if (o.w) { X.font = `700 100px PixelB`; size = 100 * o.w / X.measureText(str).width } X.font = `700 ${size}px PixelB`; if ('letterSpacing' in X) X.letterSpacing = '0px'; const w = X.measureText(str).width;
  if (o.box !== false) { X.fillStyle = o.boxc || 'rgba(24,24,24,.9)'; X.fillRect(x - w / 2 - size * .16, y - size * .86, w + size * .32, size * 1.02) }
  X.textAlign = 'center'; X.fillStyle = o.fill || '#f4f4f4'; if (o.glow) { X.shadowColor = o.glow; X.shadowBlur = 18 } X.fillText(str, x, y); X.restore() }
function s8(t) {
  if (t < 22.72) {   // film-strip ring zoom-out around the portrait
    const p = eOut(prog(t, 21.89, 6)), rx = mix(700, 440, p), ry = mix(1100, 600, p);
    X.save(); zoomAbout(mix(1.55, 1.0, p), 540, 960); plate(IMG.ring); X.restore();
    X.save(); X.beginPath(); X.ellipse(540, 960, rx, ry, 0, 0, 7); X.clip(); X.save(); zoomAbout(mix(1, .86, p), 540, 960); damask7(21.89, 1); X.restore();
    X.save(); X.translate(540, 960); X.scale(1, ry / rx); const g = X.createRadialGradient(0, 0, rx * .6, 0, 0, rx); g.addColorStop(0, 'rgba(40,0,0,0)'); g.addColorStop(1, 'rgba(30,0,0,.85)'); X.fillStyle = g; X.fillRect(-rx, -rx, 2 * rx, 2 * rx); X.restore(); X.restore();
    const k2 = prog(t, 22.2, 2), th = [mix(210, 240, eOut(k2)), mix(1040, 810, eOut(k2))];
    pixWord(TX('s8_w1', 'THEN'), th[0], th[1], 0, { w: 300 });
    if (t >= 22.2) pixWord(TX('s8_w2', 'POSTED'), 680, 840, 0, { w: 400, a: clamp((t - 22.2) * RF / 1.5 + .3) });
    if (t >= 22.45) { const k = (t - 22.45) * RF; X.save(); X.translate(530, 1060); X.scale(mix(1.3, 1, eOut(k / 2)), mix(1.3, 1, eOut(k / 2))); pixWord(TX('s8_w3', 'BIG'), 0, 0, 0, { w: 380 }); X.restore() }
    return;
  }
  if (t < 25.70) {
    X.drawImage(DARK, 0, 0);
    if (t < 24.43) {
      const s2 = t >= 23.19, lift = eOut(prog(t, 23.75, 6)) * 34;
      if (!s2) pixWord(TX('s8_when', 'WHEN'), 330, 975, 0, { w: 330, box: false, fill: `rgba(170,170,170,${clamp((t - 22.72) * RF / 3 + .4)})` });
      else { pixWord(TX('s8_when', 'WHEN') + ' ' + TX('s8_line2', 'TRENDS'), 540, 935 - lift, 0, { w: 800, box: false, fill: '#f0f0f0' });
        if (t >= 23.55) { const k = (t - 23.55) * RF, fl = k < 3 ? (Math.floor(k) % 2 ? .45 : 1) : 1; pixWord(TX('s8_hot', 'EXPLODED'), 540, 1075 - lift * 1.4, 0, { w: 640, box: false, fill: k < 3 ? '#9a1010' : '#e8141c', a: fl, glow: 'rgba(255,0,0,.35)' }) } }
    } else {
      const two = t >= 24.99, p = eOut(prog(t, 24.99, 4)), y1 = mix(990, 905, p);
      X.save(); X.font = '700 130px PixelB'; const nw = X.measureText('NOW').width; X.restore();
      const amp = measure('&', { font: 'PixelB', size: 64, weight: 700 }), lx = 540 - (amp + 18 + nw) / 2;
      text('&', lx + amp / 2, y1, { font: 'PixelB', weight: 700, size: 64, fill: '#ededed' }); text('NOW', lx + amp + 18 + nw / 2, y1, { font: 'PixelB', weight: 700, size: 130, fill: '#ededed' });
      if (two) { const k = (t - 24.99) * RF; pixWord(TX('s8_topic', 'SHORT-FORM'), 540, 1080, 0, { w: 840, box: false, fill: '#f4f4f4', a: clamp(k / 2 + .4) });
        if (t >= 25.2) { const w = 840; X.fillStyle = '#e0141c'; X.fillRect(540 - w / 2, 1112, w * eOut(prog(t, 25.2, 4)), 9) } }
    }
    return;
  }
  // green grid: 2 0 0 → 230 PERCENT, stamp slides up
  X.drawImage(GRID, 0, 0);
  const gp = eOut(prog(t, 27.03, 6)), dr = clamp((t - 27.4) / 0.95);
  const gs = mix(1, .86, gp), gx = mix(540, 450, gp), gy = mix(1000, 650, gp) - 70 * dr;
  X.save(); X.translate(gx, gy); X.scale(gs, gs); X.translate(-540, -1000);
  const NUM8 = String(TX('s8_num', '230')).padStart(3, '0').slice(-3), digs = [NUM8[0], '0', '0'];
  for (let i = 0; i < 3; i++) { const t0 = 25.85 + fr(i * 2); if (t < t0) continue; const k = (t - t0); let dy = -170 * (1 - spring(k, 24, .5));
    let d = digs[i]; if (i > 0 && t >= 26.40) d = NUM8[i]; if (i === 1 && t >= 26.40) { dy += 60 * Math.sin(Math.PI * clamp((t - 26.40) * RF / 3)) }
    digitBox(d, 290 + i * 250, 960 + dy) }
  if (t >= 26.92) { const P = TX('s8_unit', 'PERCENT'), n = Math.floor(clamp((t - 26.92) * RF + 1, 0, P.length)); text(P.slice(0, n), 175, 1275, { font: 'ArchivoBlack', size: 140, align: 'left', fill: '#e9e9e6', track: -1, shadow: [14, 0, 7, 'rgba(0,20,0,.6)'] }) }
  X.restore();
  if (t >= 26.95) { const p = eOut(prog(t, 26.95, 6)); const sy = mix(2350, 1360, p) - 40 * dr;
    X.save(); X.translate(250, sy + 150); X.rotate(-9 * DEG); const hw = 220, hh = hw * 900 / 673; const [ha] = headMotion(t, BEATS, 2); X.rotate(ha * 1.6 * DEG); shadowed(() => X.drawImage(IMG.car_head, 0, 0, 673, 900, -hw / 2, -hh / 2, hw, hh), 14, 4, 8, 'rgba(0,0,0,.45)'); X.restore();
    X.save(); X.translate(640, sy); X.rotate(15 * DEG); const w = 700, h = w * IMG.stamp.height / IMG.stamp.width; shadowed(() => X.drawImage(IMG.stamp, -w / 2, -h / 2, w, h), 30, 8, 16, 'rgba(0,0,0,.5)'); X.restore() }
}
function digitBox(d, x, y) { X.save(); X.translate(x, y); shadowed(() => { X.fillStyle = '#d6262a'; X.fillRect(-118, -150, 236, 300) }, 20, 6, 10, 'rgba(0,0,0,.45)');
  X.lineWidth = 6; X.strokeStyle = '#3a0a0a'; X.strokeRect(-118, -150, 236, 300); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.85)'; X.strokeRect(-104, -136, 208, 272);
  text(d, 0, 100, { font: 'Pixel', weight: 700, size: 300, fill: '#fafafa' }); X.restore() }

// ═════════ S9 · f531–665 · "That's very high. So he's sitting on footage, waiting. The real question is: does the trend fade first, or does he start editing?" ═════════
function s9(t) {
  if (t < 29.68) return high9(t);
  if (t < 31.0) return sitting9(t);
  if (t < 32.03) return waiting9(t);
  return question9(t);
}
function high9(t) {
  X.drawImage(REDP, 0, 0);
  const st = t < 28.5 ? 1 : t < 28.9 ? 2 : 3, ts = [28.33, 28.5, 28.9][st - 1], p = eOut(prog(t, ts, 4));
  const T = { 1: [1060], 2: [852, 1060], 3: [692, 912, 1188] }, prev = { 1: [1200], 2: [1060, 1300], 3: [852, 1060, 1420] };
  const words = TX('s9_high', ['THAT’S', 'VERY', 'HIGH']), widths = [760, 830, 770];
  for (let i = 0; i < st; i++) { const y = mix(prev[st][i], T[st][i], st === 1 ? eOut(prog(t, 28.33, 6)) : p); const o = { font: 'Bowlby', size: 100, track: -2 }, sz = fitSize(words[i], o, widths[i]) * (i === 0 ? 1 : 1.0);
    const k = (t - [28.33, 28.5, 28.9][i]) * RF; yellow(words[i], 540, y + sz * .36, sz, { sc: mix(1.15, 1, eOut(k / 2)), stroke: 'rgba(110,40,0,.0)', sh: 'rgba(90,0,0,.55)', shb: 10, shy: 10, top: '#ffcf2e', bot: '#f0a500' }) }
}
const LID = { x: 467, y: 239, w: 597, h: 393 }, CUT = [771, 560, 340, 70];
function sitting9(t) {
  const sk = 1080 / 1536, oy = (1920 - 2752 * sk) / 2; X.save(); zoomAbout(1 + .05 * clamp((t - 29.68) / 1.3), 540, 900); X.translate(0, 230);
  X.save(); X.scale(1, -1); X.drawImage(IMG.blueman, 0, 0, 1536, 150, 0, -oy, 1080, 240); X.restore();
  if (t < 30.0) plate(IMG.blueman);
  else {
    plate(IMG.bluemanP); const cx = CUT[0] * sk, cy = CUT[1] * sk + oy, rx = CUT[2] * sk, ry = CUT[3] * sk;
    const op = eOut(prog(t, 30.0, 3));
    X.save(); X.translate(cx, cy); X.scale(1, ry / rx); const g = X.createRadialGradient(0, -rx * .2, rx * .1, 0, 0, rx); g.addColorStop(0, '#0a0404'); g.addColorStop(.88, '#24100a'); g.addColorStop(.96, '#7a4a34'); g.addColorStop(1, '#c48a68');
    X.beginPath(); X.arc(0, 0, rx * mix(.85, 1, op), 0, 7); X.fillStyle = g; X.fill(); X.restore();
    if (t >= 30.4) { const p = eOut(prog(t, 30.4, 6)), dw = 250, dh = dw * IMG.drives.height / IMG.drives.width, rise = mix(0, 300, p);
      X.save(); X.beginPath(); X.rect(0, 0, W, cy); X.ellipse(cx, cy, rx * .92, ry * .92, 0, 0, Math.PI); X.clip(); shadowed(() => X.drawImage(IMG.drives, cx - dw / 2, cy + 20 - rise, dw, dh), 20, 0, 8, 'rgba(0,0,0,.5)'); X.restore() }
    const lp = eOut(prog(t, 30.0, 5)), bob = 6 * Math.sin((t - 30.3) * 4);
    X.save(); X.translate(cx, cy - mix(0, 285, lp) + (lp > .99 ? bob : 0)); X.rotate(mix(0, -9, lp) * DEG); X.translate(-cx, -cy);
    shadowed(() => X.drawImage(IMG.bluemanL, LID.x * sk, LID.y * sk + oy, LID.w * sk, LID.h * sk), 24, 0, 18, 'rgba(0,0,30,.5)'); X.restore();
  }
  X.restore();
  const o = { font: 'Bowlby', size: 100, track: -2 }; const SL = TX('s9_sit', ['SO HE’S', 'SITTING', 'ON FOOTAGE']), lines = [[29.68, SL[0], 1260, 620], [30.0, SL[1], 1390, 640], [30.4, SL[2], 1530, 780]];
  for (const [t0, s, y, w] of lines) if (t >= t0) { const k = (t - t0) * RF, sz = fitSize(s, o, w); yellow(s, 540, y, sz, { sc: mix(1.2, 1, eOut(k / 2)), a: clamp(k / 1.5 + .35), top: '#ffcf2e', bot: '#e89a00' }) }
}
function waiting9(t) {
  X.drawImage(DARK, 0, 0); if (t < 31.22) return; const k = (t - 31.22) * RF, sc = mix(1.18, 1, eOut(k / 2)), o = { font: 'ArchivoBlack', size: 182, track: -4, sc };
  if (k < 2) { text(TX('s9_wait', 'WAITING'), 540 - 14, 1030, { ...o, fill: 'rgba(0,220,255,.7)' }); text(TX('s9_wait', 'WAITING'), 540 + 14, 1030, { ...o, fill: 'rgba(255,0,60,.8)' }) }
  text(TX('s9_wait', 'WAITING'), 540, 1030, { ...o, fill: '#e3141b', shadow: [24, 0, 0, 'rgba(255,0,0,.35)'] });
}
let Q9 = [[32.03, 'The', 760], [32.2, 'real', 900], [32.42, 'question', 1040], [32.9, 'is', 1172]];
const DROP9 = [[33.62, 470, 1330, 78], [33.80, 640, 1360, 70], [33.95, 380, 1400, 66], [34.12, 560, 1300, 82], [34.30, 700, 1420, 64], [34.48, 450, 1440, 72], [34.70, 600, 1460, 68]];
function question9(t) {
  const z = mix(1.75, 1.45, eOut(prog(t, 32.03, 6))); X.save(); X.translate(0, -60); zoomAbout(z, 540, 730); plate(IMG.clip);
  X.restore();
  for (const [t0, w, y] of Q9) if (t >= t0) { const u = clamp((t - t0) * RF / 4), o = { font: 'Mynerve', size: 150, fill: '#1b1b1b', track: -2 }, ww = measure(w, o);
    X.save(); X.beginPath(); X.rect(540 - ww / 2 - 10, y - 170, (ww + 30) * u, 230); X.clip(); text(w, 540, y, o); X.restore() }
  if (t >= 33.39) { const p = eOut(prog(t, 33.39, 4)), up = mix(620, 0, p), hw = 560, hh = hw * IMG.hand.height / IMG.hand.width;
    for (const sd of [-1, 1]) { X.save(); X.translate(540 + sd * 500, 1980 + up); X.rotate(-sd * 24 * DEG); X.scale(-sd, 1); shadowed(() => X.drawImage(IMG.hand, -hw / 2, -hh, hw, hh), 30, 0, 16, 'rgba(0,0,0,.55)'); X.restore() } }
  for (const [t0, x, y, r] of DROP9) { if (t < t0) continue; const τ = t - t0, fall = Math.min(1, τ / .42), yy = mix(-160, y, fall * fall) - (fall >= 1 ? 40 * Math.abs(Math.sin((τ - .42) * 9)) * Math.exp(-(τ - .42) * 5) : 0);
    reel(x + 30 * Math.sin(t0 * 7), yy, r, τ * 4, Math.cos(τ * 7 + t0), 1, fall < 1 ? 2 : 0) }
  if (t >= 34.91) { const k = (t - 34.91) * RF, s = mix(1.35, 1, eOut(k / 2)), sh = k < 3 ? 8 * Math.sin(k * 3) : 0;
    X.save(); X.translate(540 + sh, 1060); X.scale(s, s); shadowed(() => { X.fillStyle = '#f3b51c'; X.fillRect(-400, -240, 800, 480) }, 34, 8, 18, 'rgba(0,0,0,.55)');
    X.lineWidth = 6; X.strokeStyle = '#2a1c02'; X.strokeRect(-400, -240, 800, 480); X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(-392, -232, 784, 60);
    const o = { font: 'ArchivoBlack', size: 74, track: 0 }, ap = (wd, x, y, k, sz) => text(wd, x, y, { ...o, size: sz, fill: '#fff', a: clamp(.25 + k / 2.5), stroke: '#2a1c02', sw: 8 });
    wordLine(L9C, t, 0, -120, o, (wd, x, y, k) => ap(wd, x, y, k, 74));
    if (t >= 35.25) ap(TX('s9_card2', 'START'), 0, 30, (t - 35.25) * RF, 150); if (t >= 35.41) ap(TX('s9_card3', 'EDITING'), 0, 185, (t - 35.41) * RF, 150);
    X.restore() }
}

// ═════════ S10 · f666–754 · "Editors, edit it all on editOS." — sky world, phone flies in with the editOS mark (reference's own CTA move) ═════════
const POP = [[0, .435], [2, .62], [4, .74], [6, .84], [8, .896], [10, .93], [12, .954], [14, .968], [16, .981], [18, .989], [20, .995], [22, .998], [24, 1]];
function s10(t) {
  const τ = t - 36.38; X.save(); zoomAbout(1.0 + .03 * clamp(τ / 5), 540, 900); X.drawImage(SKY, 0, 0);
  // floating props (stand-ins for the reference's camera / computer)
  X.save(); X.translate(250 + 10 * Math.sin(τ * 1.3), 360 + 14 * Math.sin(τ * 1.1)); X.rotate((-14 + 2 * Math.sin(τ)) * DEG); const sw = 430, sh = sw * IMG.stamp.height / IMG.stamp.width; shadowed(() => X.drawImage(IMG.stamp, -sw / 2, -sh / 2, sw, sh), 30, 10, 22, 'rgba(20,40,80,.35)'); X.restore();
  X.save(); X.translate(860 + 8 * Math.sin(τ * 1.5), 1380 + 12 * Math.sin(τ * 1.2)); X.rotate((16 + 2 * Math.sin(τ * .8)) * DEG); const dw = 230, dh = dw * IMG.drives.height / IMG.drives.width; X.drawImage(IMG.drives, -dw / 2, -dh / 2, dw, dh); X.restore();
  X.restore();
  const k = τ * RF; text('EDITORS', 540, 1010, { font: 'ArchivoBlack', size: 168, track: -4, fill: '#e8323a', a: clamp(k / 3 + .25), sc: mix(1.08, 1, eOut(k / 4)), shadow: [16, 0, 8, 'rgba(80,0,0,.35)'] });
  const o = { font: 'ArchivoBlack', size: 82, track: -1 }; wordLine([[37.12, 'EDIT'], [37.43, 'IT'], [37.5, 'ALL'], [37.88, 'ON']], t, 540, 1128, o, (wd, x, y, kk) => text(wd, x, y, { ...o, fill: '#151515', a: clamp(kk / 2 + .3) }));
  if (t >= 37.95) phone10(t);
  // foreground cloud wisp drifting across the phone
  // (foreground wisp removed in v2)
}
function phone10(t) {
  const u = (t - 37.95) * RF, p = eOut(clamp(u / 6)), set = spring(t - 37.95, 14, .5), fl = t - 38.4;
  const x = mix(1500, 600, p), y = mix(1700, 1000, p) + 10 * Math.sin(fl * 1.6), r = mix(42, 9, set) + 1.2 * Math.sin(fl * 1.1), s = mix(1.25, 1, p);
  const pw = 560, ph = 1150; X.save(); X.translate(x, y); X.rotate(r * DEG); X.scale(s, s);
  shadowed(() => { rr(-pw / 2, -ph / 2, pw, ph, 78); X.fillStyle = '#0c0c0e'; X.fill() }, 60, 20, 40, 'rgba(10,30,70,.45)');
  X.lineWidth = 6; X.strokeStyle = '#3a3b40'; rr(-pw / 2 + 3, -ph / 2 + 3, pw - 6, ph - 6, 76); X.stroke(); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.25)'; rr(-pw / 2 + 7, -ph / 2 + 7, pw - 14, ph - 14, 72); X.stroke();
  const sx = -pw / 2 + 20, sy = -ph / 2 + 20, sw = pw - 40, sh = ph - 40; X.save(); rr(sx, sy, sw, sh, 60); X.clip(); X.fillStyle = '#0a0b0a'; X.fillRect(sx, sy, sw, sh);
  // editOS mark pops in on "edit O S" (38.13) with the brand pop curve, lit additively
  const pf = (t - 38.13) * 30;
  if (pf >= 0) { const ps = lin(POP, pf), ls = .40 * ps, flash = clamp(1 - pf / 8);
    X.save(); X.translate(0, -70); X.scale(ls, ls); X.translate(-764, -512);
    for (const kk of ['glow', 'diag', 'slash', 'Edit', 'OS', 'E', 'swTL', 'swBR']) { const im = IMG['cta_' + kk]; X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = kk === 'glow' ? clamp(pf / 10) : 1; X.drawImage(im, CTA_OFF[kk][0], CTA_OFF[kk][1]); X.restore() }
    X.restore();
    if (flash > 0) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(0, -70, 10, 0, -70, 360); g.addColorStop(0, `rgba(255,200,140,${.8 * flash})`); g.addColorStop(1, 'rgba(255,120,30,0)'); X.fillStyle = g; X.fillRect(sx, sy, sw, sh); X.restore() }
    const ta = clamp((t - 38.7) * RF / 5), tb = clamp((t - 39.1) * RF / 5);
    X.save(); X.font = '700 46px Inter'; X.textAlign = 'left'; const a1 = X.measureText('BIG ').width, a2 = X.measureText('IDEAS.').width, b1 = X.measureText('BUILT ').width, b2 = X.measureText('FASTER.').width;
    X.globalAlpha = ta; X.fillStyle = '#fff'; X.fillText('BIG ', -(a1 + a2) / 2, 210); X.fillStyle = '#ff7a1a'; X.fillText('IDEAS.', -(a1 + a2) / 2 + a1, 210);
    X.globalAlpha = tb; X.fillStyle = '#fff'; X.fillText('BUILT ', -(b1 + b2) / 2, 272); X.fillStyle = '#ff7a1a'; X.fillText('FASTER.', -(b1 + b2) / 2 + b1, 272); X.restore() }
  // notch + glass sheen
  X.fillStyle = '#000'; rr(-70, sy + 18, 140, 34, 17); X.fill();
  const gl = X.createLinearGradient(sx, sy, sx + sw, sy + sh); gl.addColorStop(0, 'rgba(255,255,255,.10)'); gl.addColorStop(.35, 'rgba(255,255,255,0)'); X.fillStyle = gl; X.fillRect(sx, sy, sw, sh);
  X.restore(); X.restore();
}
const CTA_OFF = { Edit: [360, 340], OS: [700, 300], diag: [150, 250], slash: [820, 0], E: [900, 380], swTL: [0, 0], swBR: [930, 720], glow: [0, 0] };

// ═════════ plates built once ═════════
function noiseCanvas(w, h, f) { const [c, x] = layer(w, h), d = x.createImageData(w, h); for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const p = (y * w + i) * 4, v = f(i, y); d.data[p] = v[0]; d.data[p + 1] = v[1]; d.data[p + 2] = v[2]; d.data[p + 3] = v[3] ?? 255 } x.putImageData(d, 0, 0); return c }
function paperPlate(c0, c1, grain = 26) { const [c, x] = layer(); const g = x.createRadialGradient(540, 900, 120, 540, 960, 1250); g.addColorStop(0, c0); g.addColorStop(1, c1); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const n = noiseCanvas(540, 960, () => { const v = 128 + (Math.random() - .5) * grain * 2; return [v, v, v, 255] }); x.globalCompositeOperation = 'overlay'; x.globalAlpha = .5; x.drawImage(n, 0, 0, W, H);
  x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .06})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2) } return c }
// value noise fbm
function vnoise(seed) { const P = new Float32Array(256 * 256); let s = seed; for (let i = 0; i < P.length; i++) { s = (s * 16807) % 2147483647; P[i] = s / 2147483647 }
  const sm = u => u * u * (3 - 2 * u); return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, a = P[(yi & 255) * 256 + (xi & 255)], b = P[(yi & 255) * 256 + ((xi + 1) & 255)], c = P[((yi + 1) & 255) * 256 + (xi & 255)], d = P[((yi + 1) & 255) * 256 + ((xi + 1) & 255)]; const u = sm(xf), v = sm(yf); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v } }
function buildPlates() {
  LA = layer(); LB = layer();
  SPECK = noiseCanvas(540, 960, () => { const v = Math.random(); return [0, 0, 0, v > .78 ? 255 * Math.min(1, (v - .78) / .12) : 0] });
  BLUEP = paperPlate('#2f5cc4', '#1f3f98', 34); REDP = paperPlate('#e0161a', '#8c0606', 30); DARK = paperPlate('#262628', '#121213', 22);
  // green cutting-mat grid (S8)
  { const [c, x] = layer(); x.drawImage(paperPlate('#6a8455', '#3c5030', 26), 0, 0); x.strokeStyle = 'rgba(225,240,210,.18)'; x.lineWidth = 3; for (let i = 0; i <= W; i += 72) { x.beginPath(); x.moveTo(i + 18, 0); x.lineTo(i + 18, H); x.stroke() } for (let j = 0; j <= H; j += 72) { x.beginPath(); x.moveTo(0, j + 30); x.lineTo(W, j + 30); x.stroke() }
    const g = x.createRadialGradient(540, 960, 400, 540, 960, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); x.fillStyle = g; x.fillRect(0, 0, W, H); GRID = c }
  // S3 studio-backdrop table: blue/white stripes, film reel, pens framing, gold reels, VIEWS stamp
  { const [c, x] = layer(); x.fillStyle = '#e9e8e4'; x.fillRect(0, 0, W, H); x.fillStyle = '#1d4ea6'; for (let i = -1; i < 7; i++) if (i % 2 === 0) x.fillRect(i * 190 + 40, 300, 190, H); for (let i = 0; i < 6; i++) if (i % 2) x.fillRect(i * 190 + 40 - 190, 0, 190, 300);
    x.globalCompositeOperation = 'multiply'; x.drawImage(paperPlate('#f2f2f2', '#9a9a9a', 50), 0, 0); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .25; x.drawImage(SPECK, 0, 0, W, H); x.globalCompositeOperation = 'destination-over'; x.globalAlpha = 1; x.fillStyle = '#d6d6d2'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    offscreen(x, () => {
      // dark film reel (top-left, like the reference's basket)
      X.save(); X.translate(70, 120); shadowed(() => { X.beginPath(); X.arc(0, 0, 250, 0, 7); X.fillStyle = '#2a2a2c'; X.fill() }, 40, 10, 20, 'rgba(0,0,0,.55)'); X.fillStyle = '#e9e8e4'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; X.beginPath(); X.arc(Math.cos(a) * 140, Math.sin(a) * 140, 62, 0, 7); X.fill() } X.fillStyle = '#4a4a4e'; X.beginPath(); X.arc(0, 0, 38, 0, 7); X.fill(); X.restore();
      const pen = (x0, y0, x1, y1) => { X.save(); X.translate(x0, y0); X.rotate(Math.atan2(y1 - y0, x1 - x0)); const L = Math.hypot(x1 - x0, y1 - y0); shadowed(() => { X.fillStyle = '#18181a'; rr(0, -13, L, 26, 12); X.fill() }, 14, 4, 10, 'rgba(0,0,0,.5)'); X.fillStyle = '#8d8f94'; X.fillRect(L * .62, -13, L * .1, 26); X.fillStyle = '#c9cbd0'; X.fillRect(L * .985, -5, 26, 10); X.fillStyle = 'rgba(255,255,255,.25)'; X.fillRect(8, -9, L * .55, 4); X.restore() };
      pen(250, 590, 1020, 595); pen(240, 1470, 1010, 1478); pen(222, 640, 228, 1440); pen(1000, 650, 990, 1430);
      reel(205, 640, 95, .4, 1); reel(965, 1515, 100, 1.2, 1);
      X.save(); X.translate(170, 1700); X.rotate(-12 * DEG); const sw = 420, sh = sw * IMG.stamp.height / IMG.stamp.width; shadowed(() => X.drawImage(IMG.stamp, -sw / 2, -sh / 2, sw, sh), 20, 6, 12, 'rgba(0,0,0,.45)'); X.restore();
    });
    const g = x.createRadialGradient(540, 960, 300, 540, 960, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); x.fillStyle = g; x.fillRect(0, 0, W, H); TABLE = c }
  // S3 studio-lot card (white paper, blue soundstage plan)
  { const [c, x] = layer(700, 880); x.fillStyle = '#f4f3ef'; x.fillRect(0, 0, 700, 880); x.globalCompositeOperation = 'multiply'; x.drawImage(paperPlate('#ffffff', '#d9d7d0', 30), 0, 0, 700, 880); x.globalCompositeOperation = 'source-over';
    offscreen(x, () => {
      text(TX('s3_card', 'STUDIO LOT'), 350, 96, { font: 'Caslon', size: 34, fill: '#3a3a40', track: 6 });
      const B = [[70, 170, 250, 170], [340, 160, 170, 210], [530, 190, 110, 150], [80, 370, 140, 230], [240, 400, 300, 150], [560, 380, 90, 260], [120, 640, 200, 130], [350, 590, 220, 170], [590, 680, 60, 90]];
      B.forEach(([bx, by, bw, bh], i) => { shadowed(() => { X.fillStyle = '#2c55c0'; X.fillRect(bx, by, bw, bh) }, 6, 6, 8, 'rgba(10,20,80,.55)'); X.fillStyle = '#4677e0'; X.fillRect(bx, by, bw, bh * .22); X.fillStyle = 'rgba(255,255,255,.12)'; for (let k = 8; k < bw; k += 18) X.fillRect(bx + k, by + bh * .3, 4, bh * .6); text(String(i + 1), bx + bw / 2, by + bh / 2 + 22, { font: 'ArchivoBlack', size: 52, fill: '#e9eefc' }) });
      X.strokeStyle = 'rgba(30,60,160,.5)'; X.setLineDash([10, 8]); X.lineWidth = 3; X.strokeRect(50, 140, 610, 690); X.setLineDash([]);
    }); CARD = c }
  // S10 sky with soft fbm clouds + a foreground wisp
  { const n = vnoise(7), m = vnoise(19); const fb = (f, x, y) => { let v = 0, a = .5, s = 1; for (let o = 0; o < 5; o++) { v += a * f(x * s, y * s); a *= .5; s *= 2 } return v };
    const c = noiseCanvas(270, 480, (i, j) => { const sky = [mix(78, 160, j / 480), mix(140, 200, j / 480), mix(214, 238, j / 480)]; const d = fb(n, i / 120, j / 70) - .08 * (1 - j / 480); const cl = clamp((d - .52) / .2), sh = clamp((fb(n, i / 120, (j - 6) / 70) - d) * 10 + .5);
      const wv = mix(255, 196, sh * .8); return [mix(sky[0], wv, cl), mix(sky[1], wv + 4, cl), mix(sky[2], wv + 10, cl), 255] });
    const [s, x] = layer(); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, W, H); x.globalCompositeOperation = 'overlay'; x.globalAlpha = .25; x.drawImage(paperPlate('#888', '#777', 40), 0, 0); SKY = s;
    SKY.wisp = noiseCanvas(225, 95, (i, j) => { const d = fb(m, i / 30, j / 22), e = Math.sin(Math.PI * i / 225) * Math.sin(Math.PI * j / 95); const a = clamp((d * e * 1.9 - .42) / .25); return [250, 252, 255, 255 * a] }) }
}

// ═════════ captions (reference style: 2–4 word chunks, dark pill at y 1450) ═════════
const CAPS = [[0, 'This editor has'], [1.33, '381 hours of raw'], [3.70, 'footage.'], [4.55, 'That’s more footage'], [5.53, 'than a whole'], [6.0, 'film studio'], [6.84, 'shoots.'], [7.39, 'But he’s not'], [7.86, 'posting it.'], [8.78, 'For nearly three'], [9.55, 'years,'], [9.94, 'he’s been studying,'], [11.26, 'even as'], [11.86, 'short-form views'], [12.44, 'went up 80%.'], [14.06, 'So while everyone'], [14.80, 'else is posting,'], [15.89, 'he’s waiting.'], [16.86, 'Why?'], [17.58, 'Because he’s done'], [18.37, 'this before.'], [19.21, 'In 2016 and'], [20.53, '2020,'], [21.03, 'he waited,'], [21.89, 'then posted big'], [22.72, 'when the trends exploded.'], [24.43, 'And now,'], [24.99, 'short-form is'], [25.5, 'at 230%'], [27.03, 'of long-form.'], [28.33, 'That’s very high.'], [29.68, 'So he’s sitting'], [30.4, 'on footage,'], [31.22, 'waiting.'], [32.03, 'The real question'], [32.9, 'is,'], [33.39, 'does the trend fade'], [34.25, 'first,'], [34.91, 'or does he'], [35.25, 'start editing?'], [36.38, 'Editors,'], [37.12, 'edit it all on'], [38.13, 'editOS.'], [39.3, '']];
const SECS = [[0, 1.30, s1, .55], [1.30, 3.66, s2, .62], [3.66, 7.39, s3, .5], [7.39, 9.80, s4, .45], [9.80, 14.06, s5, .5], [14.06, 19.21, s6, .45], [19.21, 21.89, s7, .5], [21.89, 28.33, s8, .45], [28.33, 36.38, s9, .45], [36.38, END, s10, .3]];
function draw(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; X.filter = 'none'; X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
  const sec = SECS.find(s => t >= s[0] && t < s[1]) || SECS[SECS.length - 1];
  X.save(); sec[2](t); X.restore();
  finish(t, sec[3]);   // v3: no burned-in caption pill (Sarath)
}
const MB = [[3.66, 3.9], [5.22, 5.5], [6.6, 6.98], [11.26, 11.48], [12.44, 12.72], [16.86, 17.12], [17.58, 17.8], [21.89, 22.3], [26.95, 27.4], [37.95, 38.27], [15.75, 16.3], [14.25, 14.75], [15.45, 15.8]];
function renderAt(tn) { TN = tn; const t = warp(tn); const mb = MB.some(([a, b]) => t >= a && t < b); if (mb) renderMB(draw, t, 7, .3); else draw(t) }
async function init() {
  const I = { caric: 'caric.png', dist: 's2_dist.png', desk: 'desk_white.jpg', fan: 'fan.jpg', stand: 'stand.png', board: 'board.png', drives: 'drives.png', stamp: 'stamp.png', frame: 'frame.png', mat0: 'mat0.jpg', grab: 'grab.jpg', rest: 'rest.jpg', palm: 'palm.jpg', studio: 'studio.jpg', ssdman: 'ssdman.jpg', damask: 'damask.jpg', suit: 'suit.jpg', blueman: 'blueman.jpg', bluemanP: 'blueman_plate.jpg', bluemanL: 'blueman_lid.png', clip: 'clip.jpg', hand: 'hand.png', ring: 'ring.jpg', car_head: 'car_head.png', car_body: 'car_body.png', std_head: 'std_head.png', std_body: 'std_body.png', ssd_head: 'ssd_head.png', ssd_body: 'ssd_body.png', ssd_plate: 'ssd_plate.jpg', hand_rest: 'hand_rest.png', hand_grabL: 'hand_grabL.png', hand_grabR: 'hand_grabR.png' };
  for (const k of ['Edit', 'OS', 'E', 'glow', 'slash', 'diag', 'swTL', 'swBR']) I['cta_' + k] = 'cta/cta_' + k + '.png';
  await loadImages(Object.fromEntries(Object.entries(I).map(([k, v]) => [k, 'img/' + v])));
  for (const f of ['150px ArchivoBlack', '90px Gloria', '100px Anton', '100px Bowlby', '100px Caslon', '700 100px Pixel', '700 100px PixelB', '100px Rubik', '100px Mynerve', '700 40px Inter']) await document.fonts.load(f);
  makeGrain(); applySpec(); prep(); buildPlates();
  return [0, filmEnd()];
}

// ═════════ v2: character rigs (head on a neck pivot, breathing body), hands, texture finish ═════════
// stressed-word onsets from the VO (nods / hand settles key off these)
let BEATS = [0.05, 0.39, 0.95, 1.33, 2.30, 2.90, 3.42, 3.70, 4.60, 4.99, 5.75, 6.21, 6.84, 7.39, 7.65, 7.86, 8.95, 9.30, 9.94, 10.26, 11.86, 12.44, 12.86, 14.42, 15.10, 15.89, 16.86, 17.58, 18.02, 18.50, 19.40, 20.53, 21.03, 22.20, 22.45, 23.19, 23.55, 24.43, 24.99, 25.85, 26.40, 26.92, 27.39, 28.50, 28.90, 30.00, 30.50, 31.22, 32.42, 33.68, 34.03, 34.25, 35.25, 35.41, 36.38, 37.12, 38.13];
const RIG = { car: { head: 'car_head', body: 'car_body', W: 673, piv: [300, 912] }, std: { head: 'std_head', body: 'std_body', W: 711, piv: [313, 392] } };
function headMotion(t, beats, seed = 0) {
  let a = 1.8 * Math.sin(2 * Math.PI * .42 * t + seed) + .8 * Math.sin(2 * Math.PI * 1.07 * t + seed * 2.3), dy = 0;
  for (const b of beats) { const u = t - b; if (u >= 0 && u < 1.0) { const k = Math.exp(-5.5 * u) * Math.sin(15 * u); a += 4.2 * k; dy += 7 * k } }
  return [a, dy];
}
// x,y = top-left of the full cutout on screen, w,h = its size; head rotates about the neck pivot, body breathes from the feet
function drawRig(r, x, y, w, h, t, o = {}) {
  const R = RIG[r], s = w / R.W, br = 1 + .008 * Math.sin(2 * Math.PI * .32 * t + (o.seed || 0));
  X.save(); X.translate(x + w / 2, y + h); X.scale(1 + (br - 1) * .4, br); X.translate(-(x + w / 2), -(y + h));
  X.drawImage(IMG[R.body], x, y, w, h);
  const [a, dy] = headMotion(t, o.beats || BEATS, o.seed || 0), px = x + R.piv[0] * s, py = y + R.piv[1] * s;
  X.save(); X.translate(px, py + dy * s * .6); X.rotate((a * (o.amp ?? 1) + (o.counter || 0)) * DEG); X.translate(-px, -py);
  X.drawImage(IMG[R.head], x, y, w, IMG[R.head].height * s); X.restore(); X.restore();
}
// S4 photo rig: background plate and person on separate layers (parallax), head nods on the neck
const CK = 1080 / 1536, COY = (1920 - 2752 * CK) / 2;
function photoRig(t, zBg, zFg, piv) {
  X.save(); zoomAbout(zBg, 540, 560); X.drawImage(IMG.ssd_plate, 0, COY, 1080, 2752 * CK); X.restore();
  X.save(); zoomAbout(zFg, 540, 560); const br = 1 + .006 * Math.sin(2 * Math.PI * .3 * t);
  X.translate(540, 1920); X.scale(1, br); X.translate(-540, -1920);
  shadowed(() => X.drawImage(IMG.ssd_body, 0, COY, 1080, 2752 * CK), 30, 0, 10, 'rgba(0,0,0,.35)');
  const [a, dy] = headMotion(t, BEATS, 1), px = piv[0] * CK, py = piv[1] * CK + COY;
  X.translate(px, py + dy * .5); X.rotate(a * .8 * DEG); X.translate(-px, -py); X.drawImage(IMG.ssd_head, 0, COY, 1080, IMG.ssd_head.height * CK); X.restore();
}
// S6 hands: cutouts enter over the mat, idle micro-motion, exit
function handLayer(im, box, t, tin, tout, from, o = {}) {
  if (t < tin) return; const pin = eOut(prog(t, tin, o.nin || 6)), pout = tout ? eIn(prog(t, tout, o.nout || 5)) : 0, u = pin - pout; if (u <= 0.001) return;
  const idle = [5 * Math.sin((t - tin) * 3.1), 4 * Math.sin((t - tin) * 2.3 + 1)], press = o.press ? 1 + .025 * Math.exp(-6 * Math.max(0, t - tin - fr(o.nin || 6))) * Math.sin(Math.max(0, t - tin - fr(o.nin || 6)) * 18) : 1;
  const dx = mix(from[0], 0, u) + idle[0] * pin, dy = mix(from[1], 0, u) + idle[1] * pin + (o.lift || 0);
  const x = box[0] * CK + dx, y = box[1] * CK + COY + dy, w = (box[2] - box[0]) * CK, h = (box[3] - box[1]) * CK;
  X.save(); X.translate(x + w / 2, y + h); X.scale(press, press); X.rotate((o.rot || 0) * (1 - u) * DEG); X.translate(-(x + w / 2), -(y + h));
  shadowed(() => X.drawImage(im, x, y, w, h), 34, 10, 22, 'rgba(0,20,10,.5)'); X.restore();
}
// texture finish: grain, dust & hairs (change every 2 frames), paper fibre, gate weave light breathing, vignette
let DUST, FIBRE;
function buildTexture() {
  DUST = []; for (let k = 0; k < 8; k++) { const [c, x] = layer(540, 960); let r = (k + 1) * 9301;
    const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(${rnd() < .5 ? '20,16,12' : '250,248,240'},${.25 + rnd() * .45})`; x.beginPath(); x.arc(rnd() * 540, rnd() * 960, .5 + rnd() * 1.6, 0, 7); x.fill() }
    for (let i = 0; i < 2; i++) { x.strokeStyle = `rgba(20,16,12,${.18 + rnd() * .2})`; x.lineWidth = .7; x.beginPath(); let px = rnd() * 540, py = rnd() * 960; x.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd() - .5) * 40; py += (rnd() - .3) * 30; x.lineTo(px, py) } x.stroke() }
    DUST.push(c) }
  const [c, x] = layer(540, 960); x.fillStyle = '#808080'; x.fillRect(0, 0, 540, 960); let r = 77; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { const v = 110 + rnd() * 40; x.strokeStyle = `rgba(${v},${v},${v},.35)`; x.lineWidth = .6; x.beginPath(); const px = rnd() * 540, py = rnd() * 960, a = rnd() * 6.28, L = 3 + rnd() * 10; x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke() }
  FIBRE = c;
}
function finish(t, vig) {
  if (!DUST) buildTexture();
  X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = .22; X.drawImage(FIBRE, 0, 0, W, H); X.restore();
  vignette(vig);
  const lb = 1 + .025 * Math.sin(TN * 7.3) * Math.sin(TN * 2.1); if (lb !== 1) { X.save(); X.globalCompositeOperation = lb > 1 ? 'screen' : 'multiply'; X.globalAlpha = Math.abs(lb - 1) * 2.2; X.fillStyle = lb > 1 ? '#fff4e0' : '#201810'; X.fillRect(0, 0, W, H); X.restore() }
  grain(TN, .12);
  X.save(); X.globalAlpha = .8; X.drawImage(DUST[Math.floor(TN * 15) % DUST.length], 0, 0, W, H); X.restore();
}
