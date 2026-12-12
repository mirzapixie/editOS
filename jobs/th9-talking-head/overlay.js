/* th9-talking-head v2 overlay (Sarath's plan, 12 Dec): drawn by the stage in screen space after the world, before grain.
   Frame = pure function of F. Sections (frames @30 fps):
   S1  447-525  3 reference videos burst from his chest and fan out (tracked to the chest)
   S2  525-929  SaaS: cursor marquee-selects the 3, drags them into a Claude chat; Claude answers "Your brand gets a rule book";
                user sends "Approved"; user sends the raw footage; panel slides away
   S3 1029-1107 Preview Studio window pops over him ("then it opens in preview studio")
   S4 1158-1266 his hand draws a circle and writes a note: pen tip locked to the tracked fingertip (hand.json)
   S5 1268-1464 SaaS 2 (dark): full re-render burns tokens -> crossed out -> Preview Studio plays, 0 tokens. Iris in / out.
   48.8 s onward: no overlay (talking head + kinetic captions only). */
(function () {
  const J = '/job/ovl/';
  const IM = {}; const load = (k, src) => new Promise(r => { const i = new Image(); i.onload = () => { IM[k] = i; r() }; i.onerror = () => r(); i.src = src });
  const jobs = [];
  for (let n = 1; n <= 3; n++) for (let k = 1; k <= 40; k++) jobs.push(load(`r${n}_${k}`, `${J}ref${n}/${String(k).padStart(2, '0')}.jpg`));
  for (let k = 1; k <= 48; k++) jobs.push(load(`pa${k}`, `${J}pv/a${String(k).padStart(2, '0')}.jpg`));
  for (let k = 1; k <= 60; k++) jobs.push(load(`pb${k}`, `${J}pv/b${String(k).padStart(2, '0')}.jpg`));
  let HAND = {}, HEADS = null;
  jobs.push(fetch('/job/hand.json').then(r => r.json()).then(d => HAND = d).catch(() => { }));
  jobs.push(fetch('/job/heads.json').then(r => r.json()).then(d => HEADS = d.heads).catch(() => { }));
  window.OVL_READY = Promise.all(jobs);

  // ---------- helpers
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), pr = (f, a, b) => cl((f - a) / (b - a), 0, 1), L = (a, b, t) => a + (b - a) * t;
  const eo = t => 1 - Math.pow(1 - t, 3), eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const back = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) };
  const F_ = (w, s) => `${w} ${s}px Inter`;
  function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath() }
  function cover(x, img, X, Y, w, h) { if (!img) { x.fillStyle = '#333'; x.fillRect(X, Y, w, h); return } const s = Math.max(w / img.width, h / img.height), iw = img.width * s, ih = img.height * s; x.drawImage(img, X + (w - iw) / 2, Y + (h - ih) / 2, iw, ih) }
  function refImg(n, F) { return IM[`r${n}_${1 + (Math.floor(F / 3) % 40)}`] }
  function cursor(x, X, Y, press) { x.save(); x.translate(X, Y); const s = 1.6 * (press ? .86 : 1); x.scale(s, s); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 8; x.shadowOffsetY = 3;
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 30); x.lineTo(7, 23); x.lineTo(12, 34); x.lineTo(17, 32); x.lineTo(12, 21); x.lineTo(22, 21); x.closePath(); x.fillStyle = '#111'; x.fill(); x.shadowColor = 'transparent'; x.lineWidth = 2.2; x.strokeStyle = '#fff'; x.stroke(); x.restore() }
  function chest(F) { const h = HEADS && HEADS[Math.min(HEADS.length - 1, F)]; if (!h) return null; return window.footToScreen(F, h[0], h[1] + h[2] * 1.75) }
  function text(x, s, X, Y, font, col, align) { x.font = font; x.fillStyle = col; x.textAlign = align || 'left'; x.textBaseline = 'alphabetic'; x.fillText(s, X, Y) }
  function typed(s, F, a, cps) { return s.slice(0, Math.max(0, Math.floor((F - a) * (cps || 1.2)))) }

  // ---------- S1 + start of S2: the three reference cards
  const CW = 250, CH = 444;
  function refCard(x, n, X, Y, s, rot, F, sel, a) {
    x.save(); x.globalAlpha = a; x.translate(X, Y); x.rotate(rot); x.scale(s, s);
    x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 40; x.shadowOffsetY = 18; rr(x, -CW / 2, -CH / 2, CW, CH, 26); x.fillStyle = '#fff'; x.fill(); x.shadowColor = 'transparent';
    x.save(); rr(x, -CW / 2 + 8, -CH / 2 + 8, CW - 16, CH - 16, 20); x.clip(); cover(x, refImg(n, F + n * 7), -CW / 2 + 8, -CH / 2 + 8, CW - 16, CH - 16);
    x.fillStyle = 'rgba(0,0,0,.45)'; rr(x, -CW / 2 + 18, -CH / 2 + 18, 86, 34, 17); x.fill(); text(x, `REF ${n}`, -CW / 2 + 61, -CH / 2 + 42, F_(800, 18), '#fff', 'center'); x.restore();
    x.beginPath(); x.arc(0, 0, 34, 0, 7); x.fillStyle = 'rgba(255,255,255,.85)'; x.fill(); x.beginPath(); x.moveTo(-10, -15); x.lineTo(16, 0); x.lineTo(-10, 15); x.closePath(); x.fillStyle = '#111'; x.fill();
    if (sel > 0) { x.globalAlpha = a * sel; x.lineWidth = 8; x.strokeStyle = '#07feda'; x.shadowColor = '#07feda'; x.shadowBlur = 20; rr(x, -CW / 2 - 6, -CH / 2 - 6, CW + 12, CH + 12, 30); x.stroke(); x.shadowColor = 'transparent';
      x.beginPath(); x.arc(CW / 2 - 6, -CH / 2 + 6, 26, 0, 7); x.fillStyle = '#07feda'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#06352f'; x.beginPath(); x.moveTo(CW / 2 - 18, -CH / 2 + 6); x.lineTo(CW / 2 - 9, -CH / 2 + 15); x.lineTo(CW / 2 + 7, -CH / 2 - 4); x.stroke() }
    x.restore() }
  const FAN = [[-300, 40, -.17], [0, -30, 0], [300, 40, .17]];
  let LASTCHEST = [540, 1250];
  function cardsS1(x, F) {
    const c = chest(F) || [540, 1250];
    for (let n = 0; n < 3; n++) {
      const t0 = 447 + n * 3, p = pr(F, t0, t0 + 14), b = back(p); if (p <= 0) continue;
      const [dx, dy, r] = FAN[n]; const fl = Math.sin(F / 14 + n) * 6;
      refCard(x, n + 1, c[0] + dx * b, c[1] - 60 + dy * b + fl, L(.2, 1, b), r * b, F, 0, cl(p * 3, 0, 1)) } }

  // ---------- S2: Claude chat
  const BG = '#f5f3ec', INK = '#1f1e1b', MUTE = '#8a877d', ACC = '#d97757';
  const DROP = [540, 1700];                       // the input box (screen)
  function chatChrome(x, F) {
    x.fillStyle = BG; x.fillRect(0, 0, 1080, 1920);
    x.fillStyle = '#efece3'; x.fillRect(0, 0, 1080, 170); text(x, 'Claude', 540, 118, F_(700, 44), INK, 'center');
    x.save(); x.translate(422, 104); x.strokeStyle = ACC; x.lineWidth = 6; x.lineCap = 'round'; for (let k = 0; k < 6; k++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 4); x.lineTo(0, 20); x.stroke() } x.restore();
    text(x, 'editOS skill', 540, 152, F_(500, 24), MUTE, 'center') }
  function inputBox(x, F, txt, chips, chipKind, caret) {
    x.save(); x.shadowColor = 'rgba(0,0,0,.08)'; x.shadowBlur = 30; rr(x, 50, 1560, 980, chips ? 300 : 210, 36); x.fillStyle = '#fff'; x.fill(); x.shadowColor = 'transparent'; x.lineWidth = 2; x.strokeStyle = '#e2ded2'; x.stroke(); x.restore();
    let y = 1640;
    if (chips) { y = 1740;
      if (chipKind === 'refs') for (let n = 0; n < 3; n++) { const a = cl(chips - n * .33, 0, 1) * 3; if (a <= 0) continue; x.save(); x.globalAlpha = cl(a, 0, 1); rr(x, 90 + n * 128, 1590, 110, 120, 16); x.clip(); cover(x, refImg(n + 1, F), 90 + n * 128, 1590, 110, 120); x.restore() }
      else { rr(x, 90, 1590, 520, 120, 18); x.fillStyle = '#f2efe6'; x.fill(); rr(x, 104, 1604, 92, 92, 12); x.save(); x.clip(); cover(x, IM.pa1, 104, 1604, 92, 92); x.restore();
        text(x, 'raw_footage.mp4', 216, 1640, F_(700, 30), INK); text(x, '4K · 60 fps · 1:00', 216, 1678, F_(500, 24), MUTE);
        rr(x, 216, 1692, 360, 8, 4); x.fillStyle = '#e2ded2'; x.fill(); rr(x, 216, 1692, 360 * chips, 8, 4); x.fillStyle = ACC; x.fill() } }
    text(x, txt || 'Reply to Claude…', 90, y, F_(txt ? 600 : 500, 38), txt ? INK : '#b3afa3');
    if (caret && Math.floor(F / 8) % 2 === 0) { x.font = F_(600, 38); const w = txt ? x.measureText(txt).width : 0; x.fillStyle = INK; x.fillRect(92 + w, y - 34, 3, 44) }
    x.beginPath(); x.arc(970, chips ? 1800 : 1712, 40, 0, 7); x.fillStyle = txt || chips ? ACC : '#e2ded2'; x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 6; x.lineCap = 'round'; const cy = chips ? 1800 : 1712; x.beginPath(); x.moveTo(970, cy + 16); x.lineTo(970, cy - 14); x.moveTo(956, cy - 2); x.lineTo(970, cy - 16); x.lineTo(984, cy - 2); x.stroke() }
  // messages: {t: frame it appears, h: height, draw(x, y, F)}
  function userBubble(x, y, w, h, a) { x.save(); x.globalAlpha = a; rr(x, 1030 - w, y, w, h, 34); x.fillStyle = '#e8e4d8'; x.fill(); x.restore() }
  const MSG = [
    { t: 612, h: 100, draw(x, y, F, a) { x.globalAlpha = a; text(x, typed('Hi Sarath 👋 What are we editing today?', F, 614, 1.6), 130, y + 56, F_(600, 40), INK);
        x.save(); x.translate(84, y + 42); x.strokeStyle = ACC; x.lineWidth = 5; x.lineCap = 'round'; for (let k = 0; k < 6; k++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 3); x.lineTo(0, 15); x.stroke() } x.restore(); x.globalAlpha = 1 } },
    { t: 680, h: 330, draw(x, y, F, a) { userBubble(x, y, 600, 330, a); x.globalAlpha = a; for (let n = 0; n < 3; n++) { x.save(); rr(x, 460 + n * 182, y + 22, 166, 220, 18); x.clip(); cover(x, refImg(n + 1, F), 460 + n * 182, y + 22, 166, 220); x.restore() } text(x, 'Edit my videos like these 3', 1000, y + 296, F_(600, 34), INK, 'right'); x.globalAlpha = 1 } },
    { t: 690, h: 640, draw(x, y, F, a) { x.globalAlpha = a; const s = 'Your brand gets a rule book.'; const n = Math.floor((F - 692) * 1.1);
        x.save(); x.translate(84, y + 30); x.strokeStyle = ACC; x.lineWidth = 5; x.lineCap = 'round'; x.rotate(F / 20); for (let k = 0; k < 6; k++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 3); x.lineTo(0, 15); x.stroke() } x.restore();
        text(x, s.slice(0, Math.max(0, n)), 130, y + 44, F_(800, 50), INK);
        const p = pr(F, 718, 736); if (p > 0) { x.save(); x.globalAlpha = a * p; x.translate(0, 30 * (1 - eo(p))); x.shadowColor = 'rgba(0,0,0,.08)'; x.shadowBlur = 30; rr(x, 70, y + 90, 940, 530, 30); x.fillStyle = '#fff'; x.fill(); x.shadowColor = 'transparent';
          text(x, 'RULE BOOK', 110, y + 150, F_(800, 26), MUTE); text(x, 'brand_sheet.md', 970, y + 150, F_(600, 26), ACC, 'right');
          const SW = ['#fde026', '#f7a12d', '#07feda', '#1f1e1b', '#ffffff']; SW.forEach((c, k) => { const q = eo(pr(F, 730 + k * 3, 742 + k * 3)); rr(x, 110 + k * 172, y + 180, 152, 110 * q, 16); x.fillStyle = c; x.fill(); x.lineWidth = 2; x.strokeStyle = '#e2ded2'; x.stroke() });
          [['Fonts', 'Inter 800, tight'], ['Pacing', 'fast cuts · 0.4 s'], ['Captions', '1-2 words, Difference ink'], ['Transitions', 'no hard cuts']].forEach(([k, v], i) => { const q = pr(F, 748 + i * 6, 756 + i * 6); x.globalAlpha = a * p * q;
            text(x, k, 110, y + 350 + i * 66, F_(700, 34), INK); text(x, v, 970, y + 350 + i * 66, F_(500, 32), MUTE, 'right'); x.fillStyle = '#eeeae0'; x.fillRect(110, y + 368 + i * 66, 860, 2) }); x.restore() } x.globalAlpha = 1 } },
    { t: 838, h: 120, draw(x, y, F, a) { userBubble(x, y, 330, 110, a); x.globalAlpha = a; text(x, 'Approved ✅', 1000, y + 72, F_(700, 40), INK, 'right'); x.globalAlpha = 1 } },
    { t: 891, h: 200, draw(x, y, F, a) { userBubble(x, y, 560, 190, a); x.globalAlpha = a; x.save(); rr(x, 494, y + 20, 150, 150, 16); x.clip(); cover(x, IM.pa1, 494, y + 20, 150, 150); x.restore();
        text(x, 'raw_footage.mp4', 666, y + 80, F_(700, 32), INK); text(x, '4K · 1:00 · uploaded', 666, y + 122, F_(500, 26), MUTE); x.globalAlpha = 1 } },
    { t: 902, h: 90, draw(x, y, F, a) { x.globalAlpha = a; text(x, typed('On it. Cutting pauses…', F, 903, 1.4), 130, y + 50, F_(600, 38), INK); x.globalAlpha = 1 } },
  ];
  function layout(F) { const vis = MSG.filter(m => F >= m.t); let tot = 0; vis.forEach(m => tot += m.h + 40); let y = 1520 - tot; const out = {};
    vis.forEach(m => { out[MSG.indexOf(m)] = y; y += m.h + 40 }); return out }
  const my = (F, i) => { const l = layout(F); return l[i] === undefined ? 1400 : l[i] };
  // virtual camera: KEYS = [[frame, F => [fx, fy, z]]]; glides (16 f, ease in-out) from the last focus to the next one
  function camAt(F, KEYS) { let i = 0; while (i < KEYS.length - 1 && F >= KEYS[i + 1][0]) i++;
    const cur = KEYS[i][1](F); if (i === 0) return FREE ? cur : clampCam(cur); const prev = KEYS[i - 1][1](F), t = eio(pr(F, KEYS[i][0], KEYS[i][0] + 18));
    const z = Math.exp(L(Math.log(prev[2]), Math.log(cur[2]), t)); return FREE ? [L(prev[0], cur[0], t), L(prev[1], cur[1], t), z] : clampCam([L(prev[0], cur[0], t), L(prev[1], cur[1], t), z]) }
  function clampCam(c) { const z = Math.max(1, c[2]), hw = 540 / z, hh = 960 / z; return [cl(c[0], hw, 1080 - hw), cl(c[1], hh, 1920 - hh), z] }
  function viaCam(x, src, c, alpha) { x.save(); x.globalAlpha = alpha == null ? 1 : alpha; x.translate(540, 960); x.scale(c[2], c[2]); x.translate(-c[0], -c[1]); x.drawImage(src, 0, 0, 1080, 1920); x.restore() }
  function camDraw(x, src, F, KEYS) { // with motion blur when the camera moves fast
    const a = camAt(F, KEYS), b = camAt(F - 1, KEYS); const sp = Math.hypot((a[0] - b[0]) * a[2], (a[1] - b[1]) * a[2]) + Math.abs(Math.log(a[2] / b[2])) * 900;
    if (sp < 10) { viaCam(x, src, a); return }
    const n = Math.min(3, Math.ceil(sp / 30)); viaCam(x, src, a); for (let k = 1; k < n; k++) { const c = camAt(F - .3 * k / n, KEYS); viaCam(x, src, c, .22 / k) } }
  const OCV = document.createElement('canvas'); OCV.width = 2160; OCV.height = 3840; const oc = OCV.getContext('2d');
  function fresh() { oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, 2160, 3840); oc.setTransform(2, 0, 0, 2, 0, 0); return oc }
  // SaaS rule (Sarath): while text types, the camera centre IS the caret: it glides letter by letter to the end of the line
  function caret(F, str, x0, y, font, a, cps, z) { const n = cl((F - a) * cps, 0, str.length), k = Math.floor(n); oc.save(); oc.font = font;
    const w = oc.measureText(str.slice(0, k)).width + (k < str.length ? (n - k) * oc.measureText(str[k]).width : 0); oc.restore(); return [x0 + w, y - 14, z] }
  const K2 = [[0, F => [540, 960, 1]],
    [612, F => caret(F, 'Hi Sarath 👋 What are we editing today?', 130, my(F, 0) + 56, F_(600, 40), 614, 1.6, 1.9)],
    [636, F => [300, 1660, 1.6]],
    [648, F => caret(F, 'Edit my videos like these 3', 90, 1740, F_(600, 38), 648, 1.3, 1.9)],
    [678, F => [740, my(F, 1) + 165, 1.4]],
    [690, F => caret(F, 'Your brand gets a rule book.', 130, my(F, 2) + 44, F_(800, 50), 692, 1.1, 1.8)],
    [722, F => [540, my(F, 2) + L(200, 520, eio(pr(F, 722, 784))), 1.12]],
    [790, F => [540, 1000, 1.08]],
    [800, F => caret(F, 'Approved ✅', 90, 1640, F_(600, 38), 802, .55, 2.0)],
    [836, F => [860, my(F, 3) + 55, 1.7]], [848, F => [440, 1650, 1.7]], [889, F => [760, my(F, 4) + 95, 1.55]],
    [901, F => caret(F, 'On it. Cutting pauses…', 130, my(F, 5) + 50, F_(600, 38), 903, 1.4, 1.9)],
    [914, F => [540, 960, 1]]];
  let FREE = false;   // inside the chat the camera may leave the panel (an endless chat canvas is filled behind)
  function messages(x, F) {
    const vis = MSG.filter(m => F >= m.t); let tot = 0; vis.forEach(m => tot += m.h + 40);
    // the list grows upward from above the input box; scroll eased
    const bottom = 1520; let target = bottom - tot; let y = target;
    x.save(); x.beginPath(); x.rect(0, 170, 1080, 1370); x.clip();
    vis.forEach(m => { const a = pr(F, m.t, m.t + 6); m.draw(x, y + 40 * (1 - eo(a)), F, a); y += m.h + 40 }); x.restore() }
  function chatScene(x, F) {
    chatChrome(x, F); messages(x, F);
    // input box states
    let txt = '', chips = 0, kind = 'refs', caret = false;
    if (F >= 640 && F < 680) { chips = pr(F, 640, 650); txt = typed('Edit my videos like these 3', F, 648, 1.3); caret = true }
    else if (F >= 800 && F < 838) { txt = typed('Approved ✅', F, 802, .55); caret = true }
    else if (F >= 850 && F < 891) { chips = pr(F, 852, 884); kind = 'raw'; if (F < 852) chips = 0 }
    if (kind === 'raw' && F >= 850 && F < 891) chips = Math.max(.01, chips);
    inputBox(x, F, txt, chips, kind, caret) }
  function cursorS2(F) { // [x, y, pressed]
    const K = [[525, 1150, 1950], [540, 230, 900], [562, 860, 1560], [574, 560, 1260], [600, 560, 1300], [636, 540, 1690], [652, 540, 1690], [674, 970, 1800], [690, 1000, 1830], [790, 1000, 1830], [800, 520, 1720], [832, 900, 1760], [836, 970, 1712], [848, 760, 1800], [852, 330, 1650], [884, 520, 1760], [888, 970, 1800], [910, 1150, 1950]];
    let i = 0; while (i < K.length - 2 && F >= K[i + 1][0]) i++; const [a, x0, y0] = K[i], [b, x1, y1] = K[i + 1], t = eio(pr(F, a, b));
    const press = (F >= 576 && F < 640) || (F >= 676 && F < 680) || (F >= 834 && F < 838) || (F >= 850 && F < 854) || (F >= 886 && F < 890);
    return [L(x0, x1, t), L(y0, y1, t), press] }
  function S2(x0, F) {
    const x = fresh();
    const cIn = eio(pr(F, 590, 612)), cOut = eio(pr(F, 905, 928));
    // cards on the chest before they are picked up; marquee selection
    const c = chest(Math.min(F, 578)) || [540, 1250];
    const sel = pr(F, 556, 562), grab = eo(pr(F, 578, 600)), toBox = eio(pr(F, 604, 640)), gone = pr(F, 638, 646);
    // the chat panel slides up over him (with a soft top shadow), cards stay above it
    if (cIn > 0 && cOut < 1) { x.save(); const y0 = L(1920, 0, cIn) + L(0, 1920, cOut); x.translate(0, y0); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 60; x.fillStyle = BG; x.fillRect(0, 0, 1080, 1920); x.shadowColor = 'transparent';
      chatScene(x, F); x.restore() }
    if (F < 646) for (let n = 0; n < 3; n++) { const [dx, dy, r] = FAN[n];
      const hx = c[0] + dx, hy = c[1] - 60 + dy, [cx, cy] = cursorS2(F);
      const stX = L(hx, cx + (n - 1) * 18, grab), stY = L(hy, cy + 120 + (n - 1) * 10, grab);
      refCard(x, n + 1, L(stX, DROP[0] - 200 + n * 128, toBox), L(stY, 1650, toBox), L(L(1, .7, grab), .38, toBox), L(r, (n - 1) * .08, grab), F, sel, 1 - gone) }
    if (F >= 540 && F < 562) { const p = eio(pr(F, 540, 556)); const x0 = c[0] - 470, y0 = c[1] - 340; x.save(); x.fillStyle = 'rgba(7,254,218,.12)'; x.strokeStyle = '#07feda'; x.lineWidth = 4; x.setLineDash([16, 10]);
      const w = L(10, 940, p), h = L(10, 640, p); x.fillRect(x0, y0, w, h); x.strokeRect(x0, y0, w, h); x.restore() }
    if (F >= 525 && F < 930) { const [cx, cy, pz] = cursorS2(F); cursor(x, cx, cy, pz) }
    FREE = cIn >= 1 && cOut <= 0; if (FREE) { x0.fillStyle = BG; x0.fillRect(0, 0, 1080, 1920) }
    camDraw(x0, OCV, F, K2); FREE = false }

  // ---------- S3: Preview Studio pops over him
  function studio(x, F, frames, X, Y, Wd, Hd, dark) {
    rr(x, X, Y, Wd, Hd, 30); x.fillStyle = '#0f1218'; x.fill();
    x.fillStyle = '#1a1f28'; rr(x, X, Y, Wd, 70, 30); x.fill(); x.fillRect(X, Y + 40, Wd, 30);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((c, k) => { x.beginPath(); x.arc(X + 40 + k * 32, Y + 36, 10, 0, 7); x.fillStyle = c; x.fill() });
    text(x, 'editOS · Preview Studio', X + Wd / 2, Y + 46, F_(700, 28), '#e8edf2', 'center');
    const pw = Wd - 60, ph = pw * 1.25; x.save(); rr(x, X + 30, Y + 95, pw, ph, 18); x.clip(); cover(x, frames(F), X + 30, Y + 95, pw, ph); x.restore();
    const ty = Y + 95 + ph + 30; const segs = [3, 2, 4, 2, 3, 1, 3, 2]; let sx = X + 30, tw = pw / 20;
    segs.forEach((s, k) => { rr(x, sx, ty, s * tw - 6, 54, 10); x.fillStyle = k % 2 ? '#04a894' : '#07feda'; x.fill(); sx += s * tw });
    rr(x, X + 30, ty + 66, pw, 40, 10); x.fillStyle = '#2b3340'; x.fill();
    for (let k = 0; k < 60; k++) { const h = 6 + Math.abs(Math.sin(k * 1.7) * Math.cos(k * .5)) * 26; x.fillStyle = '#9ffff2'; x.fillRect(X + 34 + k * (pw / 60), ty + 86 - h / 2, 5, h) }
    const px = X + 30 + ((F * 7) % pw); x.fillStyle = '#ffc101'; x.fillRect(px, ty - 10, 4, 126); return ty + 120 }
  function S3(x, F) {
    const a = F < 1095 ? back(pr(F, 1029, 1043)) : 1 - eio(pr(F, 1095, 1108)); if (a <= 0.001) return;
    x.save(); x.fillStyle = `rgba(0,0,0,${.4 * cl(a, 0, 1)})`; x.fillRect(0, 0, 1080, 1920);
    x.translate(540, 900); x.scale(a, a); x.rotate((1 - cl(a, 0, 1)) * -.1); x.translate(-540, -900);
    x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 70; x.shadowOffsetY = 30; rr(x, 90, 260, 900, 1290, 30); x.fillStyle = '#0f1218'; x.fill(); x.shadowColor = 'transparent';
    studio(x, F, f => IM[`pa${1 + (Math.floor((f - 1029) / 2) % 48)}`], 90, 260, 900, 1290);
    const p = pr(F, 1050, 1060); x.globalAlpha = p; rr(x, 640, 1440, 300, 60, 30); x.fillStyle = '#07feda'; x.fill(); text(x, '▶ opened · 0 s', 790, 1481, F_(800, 28), '#06352f', 'center');
    x.restore() }

  // ---------- S4: circle + note, pen tip locked to his fingertip
  const HC0 = 1158, HC1 = 1197, HN0 = 1213, HN1 = 1252, R = 95;
  function tip(F) { const h = HAND[String(Math.max(1140, Math.min(1271, F)))]; return h ? window.footToScreen(F, h[0], h[1]) : null }
  let CIRC = null;
  function trail(x, F, a, b, col, w, glow) { const pts = []; for (let f = a; f <= Math.min(F, b); f++) { const h = HAND[String(f)]; if (h) pts.push(h) }
    if (pts.length < 2) return; // footage-anchored ink: every point mapped with this frame's camera (the ink rides the footage)
    const P = pts.map(h => window.footToScreen(F, h[0], h[1])).filter(Boolean); if (P.length < 2) return;
    x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = glow; x.shadowBlur = 18; x.beginPath(); x.moveTo(P[0][0], P[0][1]);
    for (let k = 1; k < P.length - 1; k++) { const mx = (P[k][0] + P[k + 1][0]) / 2, my_ = (P[k][1] + P[k + 1][1]) / 2; x.quadraticCurveTo(P[k][0], P[k][1], mx, my_) } x.lineTo(P[P.length - 1][0], P[P.length - 1][1]); x.stroke(); x.shadowColor = 'transparent';
    const e = P[P.length - 1]; if (F <= b) { x.beginPath(); x.arc(e[0], e[1], w * .9, 0, 7); x.fillStyle = '#fff'; x.fill() } }
  function S4(x, F) {
    if (F < 1161 || F > 1268) return; const fade = 1 - pr(F, 1258, 1268);
    x.save(); x.globalAlpha = fade;
    { const pts = []; for (let f = 1161; f <= 1199; f++) { const h = HAND[String(f)]; if (h) pts.push([f, h[0], h[1]]) }
      const s0 = pts[0]; let km = 0, dm = 0; pts.forEach((p, k) => { const d = Math.hypot(p[1] - s0[1], p[2] - s0[2]); if (d > dm) { dm = d; km = k } });
      const ax = [(pts[km][1] - s0[1]) / dm, (pts[km][2] - s0[2]) / dm], nx = [-ax[1], ax[0]], W = dm * .42;
      const P = []; pts.forEach((p, k) => { if (p[0] > F) return; const u = cl(((p[1] - s0[1]) * ax[0] + (p[2] - s0[2]) * ax[1]) / dm, 0, 1), side = k <= km ? 1 : -1;
        // the pen point: the fingertip itself, plus a sideways bulge (0 at both ends of the loop)
        const off = side * W * Math.sin(Math.PI * u); P.push(window.footToScreen(F, p[1] + nx[0] * off * 0, p[2] + nx[1] * off * 0).concat([off, u])) });
      if (P.length > 1) { const sc = P[0][2]; x.strokeStyle = '#ff3b30'; x.lineWidth = 12; x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = 'rgba(255,59,48,.7)'; x.shadowBlur = 18; x.beginPath();
        const Q = P.map(p => [p[0] + nx[0] * p[3] * sc, p[1] + nx[1] * p[3] * sc]);
        // the newest point is drawn exactly on the fingertip; the bulge eases in behind the pen (over 6 frames)
        const nQ = Q.map((q, k) => { const back = Math.min(1, (Q.length - 1 - k) / 6); return [L(P[k][0], q[0], back), L(P[k][1], q[1], back)] });
        x.moveTo(nQ[0][0], nQ[0][1]); for (let k = 1; k < nQ.length - 1; k++) x.quadraticCurveTo(nQ[k][0], nQ[k][1], (nQ[k][0] + nQ[k + 1][0]) / 2, (nQ[k][1] + nQ[k + 1][1]) / 2); x.lineTo(nQ[nQ.length - 1][0], nQ[nQ.length - 1][1]); x.stroke(); x.shadowColor = 'transparent';
        if (F <= 1199) { const e = P[P.length - 1]; x.beginPath(); x.arc(e[0], e[1], 11, 0, 7); x.fillStyle = '#fff'; x.fill() } } }
    if (F >= 1214) { // "add a note": the word NOTE is written by the hand: revealed up to the furthest point the fingertip reached
      const fs = []; for (let f = 1214; f <= 1252; f++) { const h = HAND[String(f)]; if (h) fs.push(h) }
      const xs = fs.map(h => h[0]), ys = fs.map(h => h[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), yc = (Math.min(...ys) + Math.max(...ys)) / 2;
      let reach = x0; for (let f = 1214; f <= Math.min(F, 1252); f++) { const h = HAND[String(f)]; if (h) reach = Math.max(reach, h[0]) }
      const A = window.footToScreen(F, x0, yc), B = window.footToScreen(F, x1, yc), Rr = window.footToScreen(F, reach, yc); if (A && B && Rr) {
        const fsz = 120; x.font = `italic 900 ${fsz}px Inter`; const tw = x.measureText('note').width; const cx = cl((A[0] + B[0]) / 2, tw / 2 + 30, 1050 - tw / 2), cy = A[1];
        const frac = (Rr[0] - A[0]) / Math.max(1, B[0] - A[0]); x.save(); x.beginPath(); x.rect(cx - tw / 2 - 20, cy - 120, (tw + 40) * frac, 240); x.clip();
        x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 12; x.strokeStyle = '#1b1b1b'; x.strokeText('note', cx, cy);
        x.fillStyle = '#fde026'; x.shadowColor = 'rgba(253,224,38,.8)'; x.shadowBlur = 20; x.fillText('note', cx, cy); x.restore() }
      trail(x, F, 1214, 1252, 'rgba(253,224,38,.55)', 6, 'rgba(0,0,0,0)') }
    x.restore() }

  // ---------- S5: dark SaaS: full render burns tokens, preview studio plays for 0
  function S5(x, F) { let x0;
    if (F < 1268 || F >= 1466) return;
    const inP = eio(pr(F, 1268, 1284)), outP = eio(pr(F, 1440, 1466));
    const t0 = tip(1250) || [700, 700]; const R0 = L(0, 2300, inP), R1 = L(0, 2300, outP);
    x0 = x; x0.save(); x0.beginPath(); x0.arc(t0[0], t0[1], R0, 0, 7); x0.clip();
    if (R1 > 0) { x0.beginPath(); x0.rect(0, 0, 1080, 1920); x0.arc(540, 700, R1, 0, 7, true); x0.clip('evenodd') }
    x0.fillStyle = '#0b0d12'; x0.fillRect(0, 0, 1080, 1920);
    x = fresh(); x.save();
    x.fillStyle = '#0b0d12'; x.fillRect(-200, -200, 1480, 2320);
    // grid backdrop
    x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 2; for (let k = 0; k < 1080; k += 60) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 1920); x.stroke() } for (let k = 0; k < 1920; k += 60) { x.beginPath(); x.moveTo(0, k); x.lineTo(1080, k); x.stroke() }
    // part 1: re-render the whole video
    const A = pr(F, 1284, 1300), burn = pr(F, 1296, 1334), X = eo(pr(F, 1334, 1342)), away = eio(pr(F, 1346, 1362));
    if (away < 1) { x.save(); x.translate(0, -700 * away); x.globalAlpha = 1 - away;
      text(x, 'Every change =', 540, 520, F_(700, 54), 'rgba(255,255,255,.6)', 'center');
      text(x, 'full re-render', 540, 620, F_(900, 96), '#fff', 'center');
      rr(x, 120, 720, 840, 70, 35); x.fillStyle = '#1d222c'; x.fill(); rr(x, 120, 720, 840 * eio(burn), 70, 35); const G = x.createLinearGradient(120, 0, 960, 0); G.addColorStop(0, '#ff5a00'); G.addColorStop(1, '#ff2d55'); x.fillStyle = G; x.fill();
      text(x, `🔥 ${Math.floor(184000 * eio(burn)).toLocaleString('en-US')} tokens`, 540, 900, F_(800, 70), '#ff5a3c', 'center');
      if (X > 0) { x.strokeStyle = '#ff2d55'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(140, 950 - 420 * 0); x.lineTo(L(140, 940, X), L(950, 470, X)); x.stroke() }
      x.restore() }
    // part 2: preview studio plays, nothing renders
    const B = eo(pr(F, 1352, 1372));
    if (B > 0) { x.save(); x.globalAlpha = B; x.translate(0, 120 * (1 - B));
      text(x, 'Instead, it just plays', 540, 300, F_(700, 50), 'rgba(255,255,255,.65)', 'center');
      const by = studio(x, F, f => IM[`pb${1 + (Math.floor((f - 1352) / 2) % 60)}`], 120, 350, 840, 1260);
      const seg = pr(F, 1390, 1400); rr(x, 120 + 30 + 9 * (780 / 20), by - 120 - 6, 2 * (780 / 20) + 4, 66, 12); x.lineWidth = 6 * seg; x.strokeStyle = '#ffc101'; x.stroke();
      rr(x, 300, 1660, 480, 96, 48); x.fillStyle = '#07feda'; x.fill(); text(x, '▶ live · 0 tokens', 540, 1724, F_(900, 44), '#06352f', 'center');
      x.restore() }
    x.restore(); camDraw(x0, OCV, F, K5); x0.restore() }
  const K5 = [[0, F => [540, 960, 1]], [1288, F => [540, 760, 1.55]], [1300, F => [L(330, 750, eio(pr(F, 1300, 1334))), 880, 1.7]], [1334, F => [540, 760, 1.35]],
    [1352, F => [540, 420, 1.6]], [1366, F => [540, L(700, 1000, eio(pr(F, 1366, 1392))), 1.3]], [1392, F => [500, 1500, 1.9]], [1412, F => [540, 1708, 1.7]], [1432, F => [540, 960, 1]]];

  window.OVL = function (x, F, o) {
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    if (F >= 440 && F < 525) cardsS1(x, F);
    if (F >= 525 && F < 935) { if (F < 540) { /* cards keep floating while the cursor arrives */ } S2(x, F) }
    if (F >= 1029 && F < 1110) S3(x, F);
    if (F >= 1158 && F < 1270) S4(x, F);
    S5(x, F);
    x.restore() };
})();
