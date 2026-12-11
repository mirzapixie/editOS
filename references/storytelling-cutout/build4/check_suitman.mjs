// node check_suitman.mjs outDir [--closeups t1,t2,...]
// 1) walkDebug numbers  2) identity pose vs the plate (final = photo)  3) mesh/mask overlay  4) sole-hull bone check
// 5) leg close-ups in rig view (red wire) at the given times (rig-pass time, 0..3.6)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { createRequire } from 'node:module';
const req = createRequire(process.env.PW_PKG || '/Users/mirzathaj/editing/video-director/kits/cutout-explainer-reel/node_modules/playwright/package.json'); const { chromium } = req('playwright');
const args = process.argv.slice(2), outDir = args[0]; fs.mkdirSync(outDir, { recursive: true });
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.error('PAGE ERROR', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()) });
await p.goto(pathToFileURL(path.join(here, 'suitman.html')).href); await p.evaluate(() => init());
const dbg = await p.evaluate(() => walkDebug()); fs.writeFileSync(path.join(outDir, 'walk_debug.json'), JSON.stringify(dbg, null, 1));
const { samples, ...head } = dbg; console.log(JSON.stringify(head, null, 1));
const save = async (name, js, arg) => { const d = await p.evaluate(js, arg); fs.writeFileSync(path.join(outDir, name), Buffer.from(d.split(',')[1], 'base64')) };
// identity pose vs plate
const st = await p.evaluate(() => {
  const P = { root: { x: O.Xe, y: O.Ye, s: O.s }, j: {} }, sol = Rig.solve(SK, P); for (const m of MESH) RigMulti.skin(m, sol); GLR.draw(MESH);
  const c1 = document.createElement('canvas'); c1.width = 1080; c1.height = 1920; const a = c1.getContext('2d'); a.drawImage(GLR.canvas, 0, 0);
  const c2 = document.createElement('canvas'); c2.width = 1080; c2.height = 1920; const q = c2.getContext('2d');
  q.setTransform(O.s, 0, 0, O.s, O.Xe - 500 * O.s, O.Ye - 1080 * O.s); q.drawImage(PL.orig || PL.img, 0, 0);
  const A = a.getImageData(0, 0, 1080, 1920).data, B = q.getImageData(0, 0, 1080, 1920).data; let sum = 0, mx = 0, cnt = 0, big = 0;
  const d = document.createElement('canvas'); d.width = 1080; d.height = 1920; const dx = d.getContext('2d'), di = dx.createImageData(1080, 1920);
  for (let i = 0; i < A.length; i += 4) { const e = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2]), Math.abs(A[i + 3] - B[i + 3]));
    if (A[i + 3] || B[i + 3]) { sum += e; cnt++; mx = Math.max(mx, e); if (e > 40) big++ } di.data[i] = Math.min(255, e * 4); di.data[i + 3] = 255 }
  dx.putImageData(di, 0, 0); window._diff = d.toDataURL('image/png');
  // sole hull bone check: nearest vertex in each leg mesh
  const hull = {}; for (const [L, mi] of [['A', 1], ['B', 0]]) { const m = MESH[mi]; hull[L] = HULL[L].map(([hx, hy]) => { let bi = -1, bd = 1e9; for (let i = 0; i < m.n; i++) { const d = Math.hypot(m.rest[2 * i] - hx, m.rest[2 * i + 1] - hy); if (d < bd) { bd = d; bi = i } }
    return m.w1[bi] === 0 ? m.boneNames[m.bone[0][bi]] : m.boneNames[m.bone[0][bi]] + '/' + m.boneNames[m.bone[1][bi]] + ':' + m.w1[bi].toFixed(2) }) }
  return { meanErr: sum / cnt, maxErr: mx, pxOver40: big, hull, verts: MESH.map(m => m.n) };
});
console.log('IDENTITY vs PLATE', JSON.stringify(st));
await save('identity_diff.png', () => window._diff);
// mesh overlay (rest): each mesh's triangles in its colour + weight colour
await save('mesh_overlay.png', () => {
  const c = document.createElement('canvas'); c.width = 926; c.height = 2185; const x = c.getContext('2d'); x.fillStyle = '#ddd'; x.fillRect(0, 0, 926, 2185); x.drawImage(PL.img, 0, 0);
  const col = ['rgba(255,0,0,', 'rgba(0,90,255,', 'rgba(0,200,0,'];
  MESH.forEach((m, k) => { x.strokeStyle = col[k] + '.55)'; x.lineWidth = 1; x.beginPath(); for (let i = 0; i < m.idx.length; i += 3) { const a = m.idx[i] * 2, b = m.idx[i + 1] * 2, d = m.idx[i + 2] * 2; x.moveTo(m.rest[a], m.rest[a + 1]); x.lineTo(m.rest[b], m.rest[b + 1]); x.lineTo(m.rest[d], m.rest[d + 1]); x.closePath() } x.stroke() });
  // weights: dot per vertex — colour by bone (pelvis grey, hip yellow, knee cyan, ankle magenta), mixed by w
  const bc = { pelvis: [120, 120, 120], hipA: [255, 200, 0], hipB: [255, 200, 0], kneeA: [0, 220, 255], kneeB: [0, 220, 255], ankleA: [255, 0, 200], ankleB: [255, 0, 200], chest: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0] };
  MESH.slice(0, 2).forEach(m => { for (let i = 0; i < m.n; i++) { const a = bc[m.boneNames[m.bone[0][i]]], b = bc[m.boneNames[m.bone[1][i]]], w = m.w1[i];
    x.fillStyle = `rgb(${a.map((v, j) => Math.round(v * (1 - w) + b[j] * w)).join(',')})`; x.fillRect(m.rest[2 * i] - 2, m.rest[2 * i + 1] - 2, 4, 4) } });
  return c.toDataURL('image/png');
});
// leg close-ups (rig view, red wire), crop follows the pelvis
const ci = args.indexOf('--closeups');
if (ci >= 0) for (const t of args[ci + 1].split(',').map(Number)) {
  await save(`legs_t${t.toFixed(2)}.png`, t => {
    const P = PLAN.pose(t), cx = P.root.x, c = document.createElement('canvas'); c.width = 1320; c.height = 1480; const x = c.getContext('2d');
    window.WIRE = 'rgba(255,40,40,.28)'; renderAt(t, { mb: false, label: false }); x.drawImage(document.getElementById('m'), cx - 330, 1010, 660, 740, 0, 0, 660, 740);
    renderAt(t, { mb: false, label: false, overlay: false }); x.drawImage(document.getElementById('m'), cx - 330, 1010, 660, 740, 660, 0, 660, 740);
    // second row: 2x zoom of the knees-to-feet band, clean
    x.drawImage(document.getElementById('m'), cx - 330, 1380, 660, 370, 0, 740, 1320, 740);
    x.font = '700 30px sans-serif'; x.fillStyle = '#000'; x.fillText(`t=${t.toFixed(2)}  φ=${phi(t).toFixed(3)}`, 20, 40); return c.toDataURL('image/png') }, t);
}
await b.close();
