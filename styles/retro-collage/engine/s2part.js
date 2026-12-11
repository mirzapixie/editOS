// ── time map: ref frame → our time (S2 starts on "three" 1.30) ──
const S2T0 = 1.30, R0 = 18;                       // ref f18 ↔ 1.30
const rt = f => S2T0 + (f - R0) / RF;              // moves keep ref frame counts
const SLAM = 2.36;                               // "eighty-one" → red 81 card (ref f32)
const WRITE0 = 2.95, WRITE1 = 3.70;              // handwriting (ref f48→f60, 12 frames)
const FAN = 3.66;                                // film-strip fan swings in (ref f61→f64)
// ── ring field (half-res 540x960) ──
let DIST, RING, RX, NOISE;
function prep() {
  const [c, x] = layer(540, 960); x.drawImage(IMG.dist, 0, 0); const d = x.getImageData(0, 0, 540, 960).data;
  DIST = new Float32Array(540 * 960); for (let i = 0; i < DIST.length; i++) DIST[i] = (d[i * 4] + d[i * 4 + 1] / 255) * 2;
  [RING, RX] = layer(540, 960);
  NOISE = new Float32Array(540 * 960); for (let i = 0; i < NOISE.length; i++) NOISE[i] = Math.random();
}
const BW = 50;                                   // band width (half-res px) measured on f40 (≈46 px at 720 ref)
function rings(t) {
  const f = (t - S2T0) * RF + R0;                  // ref-frame clock
  const burst = clamp((f - 18.6) / 2.4);         // rings fill the frame f19→f21
  const R = 7 + eOut(burst) * 900;              // reach of the ring field from the silhouette
  const ph = Math.max(0, f - 19) * 0.3;          // slow outward drift (tunnel), half-res px / ref frame
  const im = RX.createImageData(540, 960), o = im.data;
  for (let y = 0; y < 960; y++) {
    const wy = 26 * Math.sin(y / 62 + f * .05) + 10 * Math.sin(y / 23 - f * .04);
    for (let x = 0; x < 540; x++) {
      const i = y * 540 + x, d = DIST[i];
      let r, g, b;
      if (d > R) { const v = 222 - 30 * Math.hypot((x - 270) / 270, (y - 480) / 480); r = v; g = v - 2; b = v - 4 }
      else {
        const dd = d + wy * clamp(d / 40) + 9 * Math.sin(x / 41 + y / 83 + f * .03);
        const e = dd - ph, k = Math.floor((e - 9) / BW), red = d < 9 || (k & 1) === 1;
        // soft shadow on the white paper just outside each red layer (light from top-left)
        let sh = 1; if (!red) { const fr = (e - 9) - k * BW; if (fr < 9 && k > 0) sh = .74 + .26 * fr / 9; else if (k === 0 && d < 15) sh = .78 + .22 * (d - 9) / 6 }
        const n = NOISE[i] - .5;
        if (red) { const ed = Math.min((e - 9) - k * BW, BW - ((e - 9) - k * BW)); const hl = ed < 3 ? .88 : 1; r = (148 + n * 46) * hl; g = (12 + n * 10) * hl; b = (22 + n * 12) * hl } else { r = 238 + n * 16; g = 233 + n * 16; b = 226 + n * 16 }
        r *= sh; g *= sh; b *= sh;
      }
      o[i * 4] = r; o[i * 4 + 1] = g; o[i * 4 + 2] = b; o[i * 4 + 3] = 255;
    }
  }
  RX.putImageData(im, 0, 0);
}
// camera zoom about pivot, measured on head width (f18 1.00, f20 1.30, f22 1.22, f24 1.16, f28 1.08, f33 1.05, f40 1.0, f60 1.06)
const ZK = [[17.9, 1], [18, 1], [19, 1.22], [20, 1.30], [22, 1.22], [24, 1.16], [28, 1.08], [33, 1.05], [40, 1.02], [63, 1.07]];
const PIV = [540, 860];
function cam(f) { const s = lin(ZK, f); X.translate(PIV[0], PIV[1]); X.scale(s, s); X.translate(-PIV[0], -PIV[1]) }
function s2(t) {
  const f = (t - S2T0) * RF + R0;
  X.save(); cam(f);
  rings(t); X.imageSmoothingQuality = 'high'; X.drawImage(RING, -60, -108, W + 120, H + 216);
  // caricature sticker (world: centre x 540, top 614, height 710)
  const ch = 790, cw = ch * IMG.caric.width / IMG.caric.height;
  shadowed(() => drawRig('car', 540 - cw / 2, 560, cw, ch, t, { amp: 1.2 }), 18, 6, 10, 'rgba(40,0,0,.45)');
  // "300" paper label, then red "81" card slams over the "00"
  X.save(); const cy = f < 19 ? 1625 : 1372; X.translate(560, cy); X.rotate(-2 * DEG); X.scale(1.2, 1.2);
  shadowed(() => { X.fillStyle = '#f2efe9'; X.fillRect(-200, -88, 400, 168) }, 16, 4, 8, 'rgba(0,0,0,.4)');
  text(TX('s2_number', '381')[0] + '0'.repeat(TX('s2_number', '381').length - 1), 0, 52, { font: 'ArchivoBlack', size: 150, fill: '#121212', track: -6 });
  const u = (t - SLAM) * RF;                     // card: f32 enters low-right tilted 18°, lands f34, settles f36
  if (u >= 0) {
    const p = eOut(u / 2.2), set = spring(u / RF, 26, .5);
    X.save(); X.translate(mix(170, 70, p), mix(130, 22, p)); X.rotate(mix(18, 5, set) * DEG); X.scale(mix(1.25, 1, p), mix(1.25, 1, p));
    shadowed(() => { X.fillStyle = '#e4232c'; X.fillRect(-132, -100, 264, 186) }, 20, 5, 10, 'rgba(60,0,0,.5)');
    text(TX('s2_number', '381').slice(1), 0, 52, { font: 'ArchivoBlack', size: 150, fill: '#fff', track: -6 }); X.restore();
  }
  X.restore();
  // handwriting write-on (left→right reveal), yellow marker, above the head
  const w = clamp((t - WRITE0) / (WRITE1 - WRITE0));
  if (w > 0) { X.save(); X.beginPath(); X.rect(0, 0, 160 + w * 800, H); X.clip(); text(TX('s2_hand', 'hours of footage'), 548, 560, { font: 'Gloria', size: 104, fill: '#dcc626', r: -3, shadow: [6, 2, 3, 'rgba(60,40,0,.45)'] }); X.restore() }
  X.restore();
}
