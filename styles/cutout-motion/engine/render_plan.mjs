// render_plan.mjs — renders a composed cut-out motion graphics film: one ffmpeg stream, one browser, beat after beat.
// node render_plan.mjs render.json out.mp4 [--frames t1,t2,...]  (frames = film times → out.mp4 is then a folder of jpgs)
// render.json: {fps, end, beats:[{id, page, query, f0, f1, engine:'retro'|'story', anchors:[[house,film],...]}]}
//   retro beats get film time directly (their spec carries the cues, kitcore warps); story beats get warp(anchors, film time).
import {spawn} from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL, fileURLToPath} from 'node:url'; import {createRequire} from 'node:module';
const req = createRequire(process.env.PW_PKG || '/opt/node22/lib/node_modules/playwright/package.json'); const {chromium} = req('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const a = process.argv.slice(2); const R = JSON.parse(fs.readFileSync(a[0], 'utf8')); const out = a[1]; const fps = R.fps || 30;
// same rule as kitcore.js: after each anchor the move plays 1:1 for 75 % of the shorter span, the rest is the hold
function warp(A, tn) { if (tn <= A[0][1]) return A[0][0] + (tn - A[0][1]);
  for (let i = 0; i < A.length - 1; i++) { const [v0, n0] = A[i], [v1, n1] = A[i + 1]; if (tn > n1) continue;
    const dv = v1 - v0, dn = n1 - n0, d = tn - n0, m = Math.min(dv, dn) * .75; return d <= m ? v0 + d : v0 + m + (d - m) * (dv - m) / (dn - m) }
  const L = A[A.length - 1]; return L[0] + (tn - L[1]) }
const b = await chromium.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--enable-webgl', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--disable-web-security']});
const p = await b.newPage({viewport: {width: 1080, height: 1920}});
p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1 }); p.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()) });
let cur = null;
async function open(B) { if (cur === B) return; await p.goto(pathToFileURL(path.join(here, B.page)).href + (B.query || '')); await p.evaluate(() => init()); cur = B }
async function grab(B, tf) { await open(B); const t = B.engine === 'retro' ? tf : warp(B.anchors, tf);
  await p.evaluate(([t, r]) => r ? renderAt(t) : renderAt(t, {mb: true, label: false, overlay: false}), [t, B.engine === 'retro']);
  const L = camFx(tf); if (L) await applyFx(L);
  return Buffer.from((await p.evaluate(() => document.getElementById('m').toDataURL('image/jpeg', .94))).split(',')[1], 'base64') }
// ── camera carry across every cut (measured on the source films: the camera's momentum crosses the cut) ──
// push : outgoing accelerates into a push-in (1→1.18, 6 f, ease-in), incoming lands punched-in and settles (1.2→1, 8 f, ease-out)
// slide: outgoing whips out (0→35 % of the frame, 6 f), incoming arrives from the other side in the SAME direction (8 f)
// every carried frame gets 7-sample motion blur along its own path; empty edges are filled by a blurred copy.
const eIn = u => u * u * u, eOut = u => 1 - Math.pow(1 - u, 3), F = 1 / fps;
function camAt(t) { let s = 1, dx = 0, dy = 0;
  for (const S of (R.seams || [])) { const NO = (S.outN ?? 6) * F, NI = (S.inN ?? 8) * F;
    const mag = S.kind === 'push' ? .18 : .35, vx = S.dir === 'x' ? -1 : 0, vy = S.dir === 'y' ? -1 : 0;
    if (t >= S.t - NO && t < S.t && !S.skipOut) { const u = eIn((t - (S.t - NO)) / NO);
      if (S.kind === 'push') s *= 1 + mag * u; else { dx += vx * mag * 1080 * u; dy += vy * mag * 1920 * u } }
    if (t >= S.t && t < S.t + NI) { const u = 1 - eOut((t - S.t) / NI);
      if (S.kind === 'push') s *= 1 + mag * 1.1 * u; else { dx -= vx * mag * 1080 * u; dy -= vy * mag * 1920 * u } } }
  return [s, dx, dy] }
const camFx = t => { const o = []; for (let i = 0; i < 7; i++) o.push(camAt(t - (i / 6) * .8 * F)); const id = o.every(([s, x, y]) => Math.abs(s - 1) < 1e-4 && Math.abs(x) < .1 && Math.abs(y) < .1); return id ? null : o };
async function applyFx(list) { await p.evaluate(L => { const c = document.getElementById('m');
  if (!window.__t) { window.__t = document.createElement('canvas'); __t.width = 1080; __t.height = 1920 }
  const t = __t.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.globalAlpha = 1; t.filter = 'none'; t.globalCompositeOperation = 'copy'; t.drawImage(c, 0, 0);
  const x = c.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
  x.filter = 'blur(40px)'; x.drawImage(__t, -216, -384, 1512, 2688); x.filter = 'none';
  L.forEach(([s, dx, dy], i) => { x.globalAlpha = 1 / (i + 1); x.setTransform(s, 0, 0, s, 540 + dx - 540 * s, 960 + dy - 960 * s); x.drawImage(__t, 0, 0) });
  x.restore() }, list) }
const beatAt = t => R.beats.find(B => t >= B.f0 && t < B.f1) || R.beats[R.beats.length - 1];
if (a.includes('--frames')) { fs.mkdirSync(out, {recursive: true});
  for (const t of a[a.indexOf('--frames') + 1].split(',').map(Number)) { const B = beatAt(t); fs.writeFileSync(path.join(out, `t${t.toFixed(2)}_${B.id}.jpg`), await grab(B, t)) }
  await b.close(); process.exit() }
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', ...(R.lut ? ['-vf', `lut3d=${R.lut}`] : []), '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', out], {stdio: ['pipe', 'inherit', 'inherit']});
const dn = new Promise((r, j) => ff.on('close', c => c === 0 ? r() : j(new Error('ffmpeg ' + c))));
const N = Math.round(R.end * fps);
for (let f = 0; f < N; f++) { const t = f / fps, B = beatAt(t); const buf = await grab(B, t); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (f % 90 === 0) console.log('frame', f, '/', N, B.id) }
ff.stdin.end(); await dn; await b.close(); console.log('wrote', out, N, 'frames');
