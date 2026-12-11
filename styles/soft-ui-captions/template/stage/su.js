// "Soft UI captions" stage: one continuous shot with the camera curve measured from the reference reel,
// flat caption blocks beside / above the head, and light UI cards. Pure function of time: window.SCENE.frame(t).
let NSRC = 1177, END = 39.27;   // replaced at load by assets/clip.json (written by prep.py)
const $ = (id) => document.getElementById(id);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
function bez(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t, sy = (t) => ((ay * t + by) * t + cy) * t, dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let i = 0; i < 8; i++) { const d = dx(t); if (Math.abs(d) < 1e-6) break; t -= (sx(t) - x) / d; } return sy(cl(t)); };
}
const DRIFTE = bez(.45, 0, .55, 1), SNAP = bez(.16, 1, .3, 1), ENTER = bez(.5, 0, 0, 1), INOUT = bez(.45, 0, .2, 1), OUT = bez(.2, .8, .2, 1), LIN = (x) => cl(x);
function spring(t, f = 2.3, z = .45) { if (t <= 0) return 0; const w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); }
const ui = $('ui');
function mk(cls, css, html = '', parent = ui) { const d = document.createElement('div'); d.className = cls; d.style.cssText = css; d.innerHTML = html; parent.appendChild(d); return d; }
// show(el, opacity, {x,y,s,sx,sy,r,b})
function show(el, op, o = {}) {
  el.style.opacity = cl(op); if (op <= 0) { el.style.visibility = 'hidden'; return; } el.style.visibility = 'visible';
  el.style.transform = `translate(${o.x || 0}px,${o.y || 0}px) rotate(${o.r || 0}deg) scale(${(el.k || 1) * (o.s ?? 1) * (o.sx ?? 1)},${(el.k || 1) * (o.s ?? 1) * (o.sy ?? 1)})`;
  el.style.filter = o.b > .2 ? `blur(${o.b}px)` : 'none';
}
// enter from blur (dur) and leave (fade .12 s) helper: returns [opacity, e]
const io = (t, a, out, dur = .28) => [cl((t - a) / .08) * (1 - cl((t - out) / .12)), SNAP(cl((t - a) / dur))];

// ---------------- camera: (time, scale, shift x, shift y, ease into this key). Measured on the reference, x4 to 1080 px ----------------
// screen = scale * source + shift. A key with ease 'cut' is a hard jump.
const CAM = [
  [0.0, 1.000, 0, 0], [0.2, 1.000, 0, 0], [1.0, 1.100, -14, -34, OUT], [1.7, 1.100, -14, -34], [2.6, 1.109, -104, -45, INOUT],
  [5.4, 1.118, -110, -49], [6.4, 1.171, -127, -78, INOUT], [7.767, 1.199, -143, -96], [7.8, 1.109, -59, -102, 'cut'],
  [13.2, 1.052, -27, -45], [14.0, 1.000, 0, 0, INOUT], [21.8, 1.071, -38, -60], [22.8, 1.175, -96, -61, INOUT], [24.8, 1.156, -85, -38],
  [25.0, 1.156, -85, -38], [25.8, 1.047, -26, -37, INOUT], [29.4, 1.024, -11, -14], [29.6, 1.024, -11, -14], [30.4, 1.104, -54, -98, INOUT],
  [32.6, 1.123, -65, -112], [32.8, 1.123, -65, -112], [33.4, 1.180, -96, -165, INOUT], [36.0, 1.213, -113, -203], [END, 1.240, -128, -236],
];
function camOf(t) {
  let i = CAM.length - 2; for (let k = 0; k < CAM.length - 1; k++) if (t < CAM[k + 1][0]) { i = k; break; }
  const a = CAM[i], b = CAM[i + 1]; if (b[4] === 'cut') return a;
  const p = (b[4] || LIN)(cl((t - a[0]) / (b[0] - a[0])));
  return [t, lerp(a[1], b[1], p), lerp(a[2], b[2], p), lerp(a[3], b[3], p)];
}

// ---------------- caption blocks ----------------
// z: 'A' beside the head (left, shoulder/chin height) | 'B' above the head, centred. pre/post = small italic lines, key = big word.
const ZONE = { A: { x: 30, y: 636, w: 322, fs: 120, al: 'l' }, B: { x: 540, y: 296, w: 920, fs: 150, al: 'c' } };
const BLOCKS = [
  { z: 'A', t: .20, pre: 'A few', tk: .33, key: 'Years', tp: .75, post: 'ago', out: 1.0, mosaic: 1 },
  { z: 'B', t: 3.5, pre: 'and everyone was', tk: 4.05, key: 'Buying', out: 4.36 },
  { z: 'B', t: 4.4, pre: 'without asking', pa: 'r', tk: 4.75, key: 'Why', tp: 5.05, post: "it's rising", out: 5.38 },
  { z: 'A', tk: 5.62, key: 'Prices', tp: 6.12, post: 'going up', out: 6.42 },
  { z: 'A', t: 6.5, pre: 'people', pa: 'r', tk: 6.95, key: 'Rushing', tp: 7.2, post: 'in', out: 7.767, cut: 1 },
  { z: 'B', t: 7.85, pre: 'when markets', tk: 8.3, key: 'Shake', tp: 8.42, post: 'again', pp: 'r', out: 8.55 },
  { z: 'B', t: 8.62, pre: 'gold', tk: 9.7, key: 'Steady', tp: 9.35, post: 'stays absolutely', pp: 'c', out: 10.4 },
  { z: 'B', t: 14.05, pre: "and that's", pa: 'r', tk: 14.6, key: 'Where', tp: 15.0, post: 'people slip', out: 15.5 },
  { z: 'B', tk: 15.6, key: 'Guessing', strike: [15.85, 16.6, 17.05, 'Checking', 16.8, 'start'], out: 17.95 },
  { z: 'B', t: 18.0, pre: 'and', tk: 18.55, key: 'Checking', tp: 18.95, post: "doesn't mean", pp: 'r', out: 19.7 },
  { z: 'B', tk: 19.8, key: 'Doubt', kd: .5, tp: 20.05, post: 'you just', pp: 'l', out: 20.9 },
  { z: 'B', t: 21.0, pre: 'and', pa: 'c', out: 21.7 },
  { z: 'A', t: 21.85, pre: 'It means', tk: 23.0, key: 'Proof', tp: 22.5, post: 'asking for', pp: 'r', out: 23.9 },
  { z: 'A', t: 24.0, pre: 'the real', tk: 24.8, key: 'Hallmark', tp: 24.4, post: 'and the bill', pp: 'r', out: 25.45 },
  { z: 'A', t: 25.6, pre: 'and keep', tk: 26.0, key: 'Tracking', out: 26.8 },
  { z: 'A', t: 26.85, pre: 'the', tk: 26.95, key: 'Price', tp: 27.25, post: 'every day', pp: 'r', out: 27.9 },
  { z: 'A', t: 28.05, pre: 'through', out: 28.75 },
  { z: 'A', t: 28.85, pre: 'and', out: 29.45 },
  { z: 'B', tk: 29.7, key: 'Sometimes', kd: .45, t: 30.6, pre: 'you need to', pa: 'c', out: 31.9 },
  { z: 'B', t: 32.0, pre: 'and just', tk: 32.95, key: 'Wait', tp: 32.5, post: 'for the dip', pp: 'r', out: 33.9, dy: -52 },
  { z: 'B', t: 35.0, pre: 'comment', pa: 'r', tk: 35.3, key: 'We reply.', out: 99 },
];
const words = (s) => s.split(' ').map((w) => `<span>${w}</span>`).join('');
function buildBlocks() {
  for (const b of BLOCKS) {
    const Z = ZONE[b.z], el = mk('cb', `top:${Z.y + (b.dy || 0)}px;${Z.al === 'c' ? `left:${Z.x}px;align-items:center` : `left:${Z.x}px`}`);
    b.el = el; const pa = b.pa || 'l', pp = b.pp || (pa === 'l' ? 'r' : 'l');
    const inner = mk('', 'display:flex;flex-direction:column;position:relative', '', el);
    b.preEl = mk('sm ' + pa, `min-height:50px;${pa === 'l' ? 'margin-left:6px' : pa === 'r' ? 'margin-right:6px' : ''}`, b.pre ? words(b.pre) : '', inner);
    if (b.key) {
      b.keyEl = mk('key c', `font-size:${Z.fs}px`, `<span class="kt">${[...b.key].map((ch) => `<span class="lt">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')}</span>`, inner);
      if (b.strike) { b.stEl = mk('strike', '', '', b.keyEl); b.key2 = mk('key c', `font-size:${Z.fs}px;position:absolute;left:50%;top:100%`, b.strike[3], inner); b.sm2 = mk('sm', 'position:absolute;right:100%;top:100%;margin:-78px 14px 0 0', b.strike[5], inner); }
    }
    b.postEl = mk('sm ' + pp, pp === 'l' ? 'margin-left:6px' : pp === 'r' ? 'margin-right:6px' : '', b.post ? words(b.post) : '', inner);
    // fit the key to the zone width
    if (b.key) { const w = b.keyEl.getBoundingClientRect().width; if (w > Z.w) { const fs = Math.floor(Z.fs * Z.w / w); b.keyEl.style.fontSize = fs + 'px'; if (b.key2) b.key2.style.fontSize = fs + 'px'; } }
    if (b.key) { b.F = parseFloat(b.keyEl.style.fontSize); b.lts = [...b.keyEl.querySelectorAll('.lt')]; if (b.sm2) b.sm2.style.margin = `${-b.F * .72}px 16px 0 0`; }
    if (Z.al === 'c') el.style.transform = 'translateX(-50%)';
    if (b.mosaic) { b.mos = []; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 26; i++) b.mos.push({ el: mk('mos', `left:${-30 + rnd() * 370}px;top:${-10 + rnd() * 170}px;width:${[30, 46, 62][i % 3]}px;height:${[30, 46, 62][i % 3]}px;background:${['#1b1b1b', '#555', '#999', '#c9c9c9'][i % 4]}`, '', inner), a: .30 + rnd() * .34 }); }
  }
}
const grey = (p) => { const v = Math.round(lerp(150, 17, cl(p))); return `rgb(${v},${v},${v})`; };
function drawWords(el, t, t0, vis) {
  if (!el.children.length) return;
  [...el.children].forEach((w, i) => { const u = t - (t0 + i * .09); w.style.opacity = vis * cl(u / .07); w.style.color = grey(u / .16); });
}
function drawBlock(b, t) {
  const first = Math.min(b.t ?? 99, b.tk ?? 99, b.tp ?? 99);
  if (t < first - .001 || t > b.out + .13) { b.el.style.visibility = 'hidden'; return; }
  b.el.style.visibility = 'visible';
  const vis = b.cut ? (t < b.out ? 1 : 0) : 1 - cl((t - b.out + .1) / .1);
  b.el.style.setProperty('--sc', vis * cl((t - first) / .15));
  if (b.pre) drawWords(b.preEl, t, b.t, vis);
  if (b.post) drawWords(b.postEl, t, b.tp, vis);
  if (b.key) {
    const u = t - b.tk, kd = b.kd || .22, e = SNAP(cl(u / .25)); let op = vis * cl(u / .06), col = grey(u / kd), ty = 0;
    if (b.mosaic) { op = vis * (u < 0 ? 0 : u < .1 ? .45 : u < .2 ? .8 : 1); for (const m of b.mos) m.el.style.opacity = (t > m.a && t < m.a + .13) ? vis : 0; }
    if (b.strike) {
      const [ts, tu, t2, , tsm] = b.strike; b.stEl.style.transform = `scaleX(${ENTER(cl((t - ts) / .25))})`;
      const up = INOUT(cl((t - tu) / .3)); ty = -up * b.F * 1.14; const v = Math.round(lerp(17, 150, Math.max(up, cl((t - ts - .2) / .4) * .55))); col = `rgb(${v},${v},${v})`;
      const u2 = t - t2, e2 = SNAP(cl(u2 / .25)); b.key2.style.opacity = vis * cl(u2 / .06); b.key2.style.color = grey(u2 / .22); b.key2.style.transform = `translate(-50%,${-b.F * 1.09 + 4 * (1 - e2)}px) scale(${1.05 - .05 * e2})`;
      b.sm2.style.opacity = vis * cl((t - tsm) / .1);
    }
    if (!b.mosaic) b.lts.forEach((l, i) => { const lu = u - i * .022, le = SNAP(cl(lu / .28)); l.style.opacity = cl(lu / .06); l.style.transform = `translateY(${18 * (1 - le)}px)`; l.style.filter = lu < .25 ? `blur(${6 * (1 - le)}px)` : 'none'; });
    b.keyEl.style.opacity = b.mosaic ? op : vis * (u >= 0 ? 1 : 0); b.keyEl.style.color = col;
    b.keyEl.style.transform = `translateY(${ty}px) scale(${1.05 - .05 * e})`; b.keyEl.style.filter = 'none';
  }
}

// ---------------- graphics ----------------
const G = {};
const PHOTO = [
  `<svg viewBox="0 0 196 256"><defs><linearGradient id="pa" x2="0" y2="1"><stop stop-color="#3a2a1a"/><stop offset="1" stop-color="#120c06"/></linearGradient><radialGradient id="pg" cx=".35" cy=".3"><stop stop-color="#fff3b0"/><stop offset=".5" stop-color="#f2b320"/><stop offset="1" stop-color="#a86a00"/></radialGradient></defs><rect width="196" height="256" fill="url(#pa)"/><circle cx="98" cy="120" r="62" fill="url(#pg)"/><circle cx="98" cy="120" r="48" fill="none" stroke="#8a5600" stroke-width="3" opacity=".6"/><text x="98" y="134" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="#7a4b00">24K</text><ellipse cx="98" cy="212" rx="60" ry="9" fill="#000" opacity=".45"/></svg>`,
  `<svg viewBox="0 0 196 256"><defs><linearGradient id="pb" x2="0" y2="1"><stop stop-color="#e9dcc6"/><stop offset="1" stop-color="#bfa98a"/></linearGradient><linearGradient id="pbar" x2="0" y2="1"><stop stop-color="#ffe680"/><stop offset="1" stop-color="#c98a0a"/></linearGradient></defs><rect width="196" height="256" fill="url(#pb)"/><g fill="url(#pbar)" stroke="#8a5600" stroke-width="2"><path d="M30 190 l14-34 h52 l14 34z"/><path d="M92 190 l14-34 h52 l14 34z"/><path d="M61 152 l14-34 h52 l14 34z"/></g><ellipse cx="100" cy="198" rx="78" ry="8" fill="#5a4326" opacity=".35"/></svg>`,
  `<svg viewBox="0 0 196 256"><defs><linearGradient id="pc" x2="0" y2="1"><stop stop-color="#20301f"/><stop offset="1" stop-color="#0c140c"/></linearGradient></defs><rect width="196" height="256" fill="url(#pc)"/><g stroke="#fff" opacity=".12"><path d="M20 70H176M20 120H176M20 170H176"/></g><path d="M22 196 L60 160 L88 176 L124 112 L150 128 L176 62" fill="none" stroke="#ffc83a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="176" cy="62" r="10" fill="#ffe680"/></svg>`,
];
const CHAT = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>`;
const TICK = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const USER = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/></svg>`;
const UP = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V6M6 12l6-6 6 6"/></svg>`;
function buildGraphics() {
  // shot 2: photo cards + year dial
  G.photos = [[150, 186, -5, 'g1'], [306, 232, 6, 'g3'], [30, 352, -7, 'g2']].map(([x, y, r, g], i) => ({ el: mk('photo', `left:${x}px;top:${y}px`, `<img src="assets/gold/${g}.jpg"><div class="sheen"></div>`), r, i, t: 1.0 + i * .2 }));
  const C = { x: 1262, y: 730, r: 430 }; G.C = C;
  G.dial = mk('abs', 'left:0;top:0;width:1080px;height:1920px', `<svg width="1080" height="1920" style="position:absolute;left:0;top:0"><circle id="arc" cx="${C.x}" cy="${C.y}" r="${C.r}" fill="none" stroke="#151515" stroke-width="3" pathLength="100" stroke-dasharray="100" transform="rotate(118 ${C.x} ${C.y})"/><circle id="bigdot" cx="${C.x - C.r}" cy="${C.y}" r="15" fill="#151515"/></svg>`);
  G.years = ['2024', '2025', '2026'].map((y) => ({ el: mk('abs', 'left:0;top:0;font-weight:700;letter-spacing:-.03em;white-space:nowrap;transform-origin:0 50%', y, G.dial), tick: mk('abs', 'left:0;top:0;width:9px;height:9px;border-radius:50%;background:#151515', '', G.dial) }));
  // shot 4: notification cards + counter badge
  const N = [['Gold alert #1', "Price crossed today's high.", '9:02'], ['Gold alert #2', 'Demand is up this week.', '9:40'], ['Gold alert #3', 'Everyone is buying again.', '10:15']];
  G.notes = N.map(([a, b, c], i) => ({ t: 5.35 + i * .8, el: mk('card', `left:56px;top:${196 + i * 134}px;width:650px;height:98px;transform-origin:0 0`, `<div class="ic" style="left:20px;top:21px;width:56px;height:56px">${CHAT}</div><div class="t1" style="left:94px;top:18px">${a}</div><div class="t2" style="left:94px;top:52px">${b}</div><div class="t3" style="right:26px;top:22px">${c}</div>`) }));
  G.notes.forEach((n) => { n.el.k = 1.24; }); G.badge = mk('badge', 'left:898px;top:176px', '×1'); G.badge.k = 1.2;
  // shot 6: checklist card
  G.check = mk('card', 'left:210px;top:186px;width:660px;height:150px;transform-origin:50% 0', `<div class="t1" style="left:36px;top:30px;font-size:31px">Before you buy</div><div class="t1" id="ckn" style="right:38px;top:26px;font-size:36px">1</div>`);
  G.rows = ['Check the price', 'Check the purity', 'Check the weight'].map((s, i) => ({ t: 10.85 + i * 1.0, el: mk('abs', `left:36px;top:${88 + i * 68}px;width:560px;height:50px`, `<div class="ic" style="left:0;top:4px;width:40px;height:40px">${TICK}</div><div class="t2" style="left:60px;top:8px;font-size:27px;color:#151515">${s}</div>`, G.check) }));
  G.check.k = 1.22;
  // shot 8: glass orbs
  G.orbL = mk('orb', 'left:230px;top:268px;width:118px;height:118px', USER); G.orbR = mk('orb', 'left:732px;top:268px;width:118px;height:118px', USER);
  G.orbC = mk('orb', 'left:462px;top:248px;width:156px;height:156px;font-size:38px', 'You');
  G.dotL = mk('dot', 'left:84px;top:-2px', '–', G.orbL); G.dotR = mk('dot', 'left:84px;top:-2px', '–', G.orbR);
  for (const o of [G.orbL, G.orbR, G.orbC]) o.k = 1.3;
  G.links = [[368, 438, '100% 50%'], [642, 712, '0 50%']].map(([a, b, o]) => mk('abs', `left:${a}px;top:324px;width:${b - a}px;height:4px;transform-origin:${o};background:repeating-linear-gradient(90deg,#1b1b1b 0 9px,transparent 9px 16px)`));
  // shot 5: chart card beside the head (shaky line that settles); shot 10: "the dip" chip
  G.chart = mk('card', 'left:30px;top:640px;width:340px;height:236px', `<div class="t1" style="left:26px;top:20px;font-size:28px">Gold</div><div class="t3" id="chs" style="right:24px;top:25px;font-size:21px">volatile</div><svg width="340" height="236" style="position:absolute;left:0;top:0"><polyline id="chl" fill="none" stroke="#151515" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"/><circle id="chd" r="9" fill="#151515"/><circle id="chr" r="9" fill="none" stroke="#151515" stroke-width="3"/></svg>`);
  G.dip = mk('card', 'left:30px;top:640px;width:340px;height:226px', `<div class="t1" style="left:26px;top:20px;font-size:28px">The dip</div><svg width="340" height="226" style="position:absolute;left:0;top:0"><path id="dpl" fill="none" stroke="#151515" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/><circle id="dpd" r="10" fill="#151515"/><circle id="dpr" r="10" fill="none" stroke="#151515" stroke-width="3"/></svg><div id="dpt" class="ic" style="left:118px;top:166px;width:auto;height:38px;border-radius:19px;padding:0 16px;font-weight:700;font-size:20px;transform-origin:50% 0">buy zone</div>`);
  // shot 9: widgets
  G.ring = mk('card', 'left:36px;top:196px;width:250px;height:250px;transform-origin:0 0', `<svg width="250" height="250"><g fill="none" stroke="#dcd8d4" stroke-width="13"><circle cx="125" cy="125" r="80"/><circle id="rg2" cx="125" cy="125" r="56"/><circle id="rg3" cx="125" cy="125" r="33"/></g><circle id="rgv" cx="125" cy="125" r="80" fill="none" stroke="#151515" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 125 125)"/><circle id="rgw" cx="125" cy="125" r="56" fill="none" stroke="#777" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 125 125)"/></svg><div id="rgt" class="t1" style="left:0;width:250px;top:109px;text-align:center;font-size:25px">0%</div>`);
  G.wide = mk('card', 'left:345px;top:196px;width:610px;height:250px;transform-origin:0 0', `<div class="t1" id="wt" style="left:32px;top:26px;font-size:30px">Today's rate</div><div class="t3" id="ws" style="right:32px;top:32px;font-size:22px">on track</div>`);
  G.bars = [.38, .52, .46, .7, .88].map((h, i) => mk('bar', `left:${40 + i * 78}px;height:${Math.round(h * 130)}px;${i === 4 ? 'background:#fff;box-shadow:0 0 0 3px #151515' : ''}`, '', G.wide));
  G.lrows = [['Rate check', 'Morning price noted', 'Mon'], ['Purity', 'Hallmark verified', 'Wed']].map(([a, b, c], i) => ({ t: 27.98 + i * .8, el: mk('row', `top:${78 + i * 82}px`, `<div class="ic" style="left:14px;top:13px;width:48px;height:48px">${TICK}</div><div class="t1" style="left:78px;top:10px;font-size:23px">${a}</div><div class="t3" style="left:78px;top:40px;font-size:20px;color:#555">${b}</div><div class="t3" style="right:20px;top:14px">${c}</div>`, G.wide) }));
  G.ring.k = G.wide.k = 1.14;
  // shot 11: glass input pill across the torso
  G.pill = mk('pill', 'left:190px;top:1540px;width:700px;height:112px', `<div class="ic" id="pic" style="left:22px;top:22px;width:68px;height:68px">${CHAT}</div><div id="ptx" style="position:absolute;left:112px;top:30px;font-weight:700;font-size:42px;letter-spacing:-.02em;color:#151515;white-space:pre"></div><div class="ic" id="pup" style="right:22px;top:22px;width:68px;height:68px">${UP}</div>`);
}
function drawGraphics(t) {
  // photos
  for (const p of G.photos) { const u = t - p.t, e = spring(u, 1.9, .55), ce = cl(e), out = ENTER(cl((t - 3.28) / .22)), dir = [0, 1, -1][p.i];
    show(p.el, cl(u / .08) * (1 - cl((t - 3.36) / .14)), { s: .62 + .38 * e - .12 * out, r: p.r + (1 - ce) * (dir || 1) * -16 + Math.sin(t * 1.1 + p.i * 2) * 1.3 + out * dir * 14, b: 20 * (1 - SNAP(cl(u / .28))) + 16 * out,
      x: (1 - ce) * -150 + out * (dir * 190), y: (1 - ce) * 210 + Math.sin(t * 1.7 + p.i * 1.9) * 7 - out * 150 });
    const k = cl(u / 2.4); p.el.firstChild.style.transform = `scale(${1.14 - .12 * DRIFTE(k)}) translate(${(p.i - 1) * 3 * k}%,${-3 * k}%)`;
    p.el.lastChild.style.transform = `translateX(${-130 + 260 * INOUT(cl((u - .3) / .7))}%)`; }
  // dial: arc draws, years rotate up one step at a time
  { const out = 1 - cl((t - 3.32) / .16), a = ENTER(cl((t - 2.0) / .4)), C = G.C; show(G.dial, (t >= 2.0 ? 1 : 0) * out, {});
    if (t >= 2.0 && out > 0) {
      $('arc').setAttribute('stroke-dashoffset', 100 - 34 * a); $('bigdot').setAttribute('r', 20 * spring(t - 2.12, 2.4, .5));
      const D = 12, R = D * (INOUT(cl((t - 2.5) / .28)) + INOUT(cl((t - 2.92) / .28)));
      G.years.forEach((y, i) => { const ang = 180 - i * D + R, rad = ang * Math.PI / 180, act = cl(1 - Math.abs(ang - 180) / D), u = t - (2.15 + i * .1);
        const lx = C.x + (C.r - 42) * Math.cos(rad), ly = C.y + (C.r - 42) * Math.sin(rad), v = Math.round(lerp(150, 17, act));
        const s = y.el.style; s.opacity = cl(u / .12); s.fontSize = lerp(42, 64, act) + 'px'; s.color = `rgb(${v},${v},${v})`; s.transform = `translate(${lx}px,${ly}px) translateY(-50%) rotate(${180 - ang}deg)`;
        y.tick.style.opacity = cl(u / .12) * (1 - act); y.tick.style.transform = `translate(${C.x + C.r * Math.cos(rad) - 4.5}px,${C.y + C.r * Math.sin(rad) - 4.5}px)`; });
    } }
  // notifications (leave on the hard cut at 7.767)
  const live4 = t < 7.767 ? 1 : 0;
  for (const n of G.notes) { const u = t - n.t, e = SNAP(cl(u / .3)); let bump = 0; for (const m of G.notes) if (m.t > n.t && t > m.t) bump += 9 * Math.exp(-7 * (t - m.t)) * Math.sin(20 * (t - m.t)); show(n.el, live4 * cl(u / .08), { y: -30 * (1 - e) + bump, s: .93 + .07 * e, b: 14 * (1 - e) }); }
  { const k = t >= G.notes[2].t + .1 ? 3 : t >= G.notes[1].t + .1 ? 2 : 1, u = t - (G.notes[k - 1].t + .1); G.badge.textContent = '×' + k; show(G.badge, live4 * cl((t - 5.45) / .06), { s: .5 + .5 * spring(u, 2.6, .42) }); }
  // checklist
  { const [op, e] = io(t, 10.6, 13.72), n = G.rows.filter((r) => t >= r.t).length;
    show(G.check, op, { y: -24 * (1 - e), s: .94 + .06 * e, b: 12 * (1 - e) });
    let h = 96; G.rows.forEach((r) => { const u = t - r.t, g = SNAP(cl(u / .3)); h += 68 * g; show(r.el, cl(u / .1), { x: -14 * (1 - g) }); r.el.firstChild.style.transform = `scale(${.4 + .6 * spring(u - .05, 2.6, .42)})`; });
    G.check.style.height = (h + 26) + 'px'; $('ckn').textContent = Math.max(1, n); }
  // orbs: "You" pops, stretches, splits into two
  { const out = 1 - cl((t - 25.3) / .14), u = t - 22.0, sp = INOUT(cl((t - 22.66) / .3)), st = Math.sin(Math.PI * cl((t - 22.58) / .32));
    show(G.orbC, cl(u / .06) * out, { s: spring(u, 2.2, .5) * (1 - .08 * sp), sx: 1 + .5 * st, sy: 1 - .16 * st });
    show(G.orbL, (t >= 22.68 ? 1 : 0) * out, { x: 250 * (1 - sp), s: .6 + .4 * sp }); show(G.orbR, (t >= 22.68 ? 1 : 0) * out, { x: -250 * (1 - sp), s: .6 + .4 * sp });
    const d = spring(t - 24.15, 2.6, .42); G.dotL.style.transform = G.dotR.style.transform = `scale(${d})`; }
  { const lo = (1 - cl((t - 25.3) / .14)); G.links.forEach((l) => show(l, (t >= 23.0 ? 1 : 0) * lo, { sx: ENTER(cl((t - 23.0) / .3)) })); }
  // chart card: draws shaky, shakes on "Shake", settles into a steady rise
  { const [op, e] = io(t, 7.92, 10.3), m = INOUT(cl((t - 9.4) / .55)), env = Math.exp(-3.2 * Math.max(0, t - 8.3)) * (t > 8.28 ? 1 : 0);
    show(G.chart, op, { x: -40 * (1 - e), s: .92 + .08 * e, b: 12 * (1 - e), r: -3 * (1 - e) + env * Math.sin(t * 46) * 1.2 });
    const A = [150, 96, 168, 84, 176, 110, 190, 92, 160, 120], pts = A.map((y, i) => { const x = 28 + i * 31.5, ys = 196 - i * 11.5 - Math.sin(i * .9) * 5; return [x, lerp(y + env * Math.sin(t * 52 + i * 2.3) * 12, ys, m)]; });
    $('chl').setAttribute('points', pts.map((p) => p.join(',')).join(' ')); $('chl').setAttribute('stroke-dashoffset', 100 - 100 * ENTER(cl((t - 8.0) / .5)));
    const L = pts[9], d = spring(t - 8.45, 2.4, .5), pr = (t - 9.9) % 1.1 / 1.1; $('chd').setAttribute('cx', L[0]); $('chd').setAttribute('cy', L[1]); $('chd').setAttribute('r', 9 * d);
    $('chr').setAttribute('cx', L[0]); $('chr').setAttribute('cy', L[1]); $('chr').setAttribute('r', t > 9.9 ? 9 + 22 * pr : 0); $('chr').setAttribute('opacity', t > 9.9 ? 1 - pr : 0);
    $('chs').textContent = t < 9.55 ? 'volatile' : 'steady'; }
  // dip chip: the curve draws, a dot rolls into the dip, "buy zone" pops
  { const [op, e] = io(t, 32.15, 33.8), f = (x) => 96 + 78 * Math.exp(-Math.pow((x - 170) / 62, 2)) + (x - 170) * -.06;
    show(G.dip, op, { x: -40 * (1 - e), s: .92 + .08 * e, b: 12 * (1 - e), r: -3 * (1 - e) });
    let dstr = ''; for (let x = 26; x <= 314; x += 8) dstr += (x === 26 ? 'M' : 'L') + x + ',' + f(x).toFixed(1); $('dpl').setAttribute('d', dstr); $('dpl').setAttribute('stroke-dashoffset', 100 - 100 * ENTER(cl((t - 32.22) / .45)));
    const x = lerp(26, 170, INOUT(cl((t - 32.4) / .58))), pr = cl((t - 32.98) / .5); $('dpd').setAttribute('cx', x); $('dpd').setAttribute('cy', f(x)); $('dpd').setAttribute('r', 10 * spring(t - 32.3, 2.4, .5));
    $('dpr').setAttribute('cx', 170); $('dpr').setAttribute('cy', f(170)); $('dpr').setAttribute('r', 10 + 34 * pr); $('dpr').setAttribute('opacity', t > 32.98 ? 1 - pr : 0);
    $('dpt').style.transform = `scale(${spring(t - 33.02, 2.6, .42)})`; }
  // widgets
  { const [op, e] = io(t, 25.5, 29.42), [op2, e2] = io(t, 25.58, 29.42);
    show(G.ring, op, { y: -24 * (1 - e), s: .93 + .07 * e, b: 12 * (1 - e) }); show(G.wide, op2, { y: -24 * (1 - e2), s: .93 + .07 * e2, b: 12 * (1 - e2) });
    const v = 51 * ENTER(cl((t - 25.95) / .35)) + 35 * INOUT(cl((t - 26.5) / .7));
    $('rgv').setAttribute('stroke-dasharray', `${v} 100`); $('rgw').setAttribute('stroke-dasharray', `${v * .72} 100`); $('rgt').textContent = Math.round(v) + '%';
    const sw = cl((t - 27.82) / .14); G.bars.forEach((b, i) => { b.style.transform = `scaleY(${spring(t - 26.72 - i * .07, 2.2, .5)})`; b.style.opacity = 1 - sw; });
    $('wt').textContent = t < 27.9 ? "Today's rate" : 'Regular updates'; $('ws').textContent = t < 27.9 ? 'on track' : 'this week'; $('wt').style.opacity = $('ws').style.opacity = Math.abs(1 - 2 * cl((t - 27.82) / .16));
    for (const r of G.lrows) { const u = t - r.t, g = SNAP(cl(u / .3)); show(r.el, cl(u / .1), { y: 16 * (1 - g), s: .96 + .04 * g }); } }
  G.pill.k = 1.18;
  // input pill: a glass dot grows into the bar, then "GOLD" is typed
  { const u = t - 33.2, g = INOUT(cl((u - .18) / .42)), w = lerp(112, 700, g); show(G.pill, cl(u / .1), { s: .3 + .7 * spring(u, 2.4, .5) });
    G.pill.style.width = w + 'px'; G.pill.style.left = (540 - w / 2) + 'px';
    const n = Math.floor(cl((t - 33.85) / .5) * 4.001), cur = (t > 33.75 && Math.floor(t * 2.2) % 2 === 0) || (t > 33.85 && t < 34.5) ? '|' : ' ';
    $('ptx').textContent = 'GOLD'.slice(0, n) + cur; $('ptx').style.opacity = $('pup').style.opacity = cl((u - .5) / .15); $('pic').style.opacity = cl((u - .3) / .15);
    $('pup').style.transform = `scale(${1 - .14 * Math.sin(Math.PI * cl((t - 34.75) / .25))})`; }
}

async function setImg(img, src) { if (!img.src.endsWith(src)) { img.src = src; try { await img.decode(); } catch (e) { } } }
window.SCENE = {
  async frame(t) {
    const n = Math.min(NSRC, Math.max(0, Math.round(t * 30))), f = String(n).padStart(4, '0');
    await setImg($('plate'), `assets/plate/f${f}.jpg`);
    const c = camOf(t); $('cam').style.transform = `translate(${c[2]}px,${c[3]}px) scale(${c[1]})`;
    BLOCKS.forEach((b) => drawBlock(b, t)); drawGraphics(t);
    $('fade').style.opacity = cl((t - (END - .72)) / .65);
    await new Promise((r) => requestAnimationFrame(() => r()));
    return true;
  },
};
(async () => {
  try { const c = await (await fetch('assets/clip.json')).json(); NSRC = c.frames - 1; END = c.end; CAM[CAM.length - 1][0] = Math.max(END, CAM[CAM.length - 2][0] + .1); } catch (e) { }
  await document.fonts.load('800 80px Inter'); await document.fonts.load('italic 500 40px Inter'); await document.fonts.ready;
  buildBlocks(); buildGraphics(); await Promise.all([...document.querySelectorAll('.photo img')].map((i) => i.decode().catch(() => { }))); window.READY = true;
})();
