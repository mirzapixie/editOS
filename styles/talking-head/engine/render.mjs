#!/usr/bin/env node
// Talking head kit renderer. One command for every palette:
//   node engine/render.mjs <palette-id> [--slots my_slots.json] [--out film.mp4] [--frames 0,120 | 10:50:90] [--workers 6] [--draft] [--stills dir]
// Frames are drawn by the palette's stage (frame = pure function of the frame number), captured with Playwright, joined with ffmpeg.
import fs from 'fs'; import path from 'path'; import http from 'http'; import os from 'os'; import { fileURLToPath } from 'url'; import { spawnSync } from 'child_process';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium; try { ({ chromium } = await import('playwright')); } catch { ({ chromium } = await import('/opt/node-tools/node_modules/playwright/index.mjs')); }
const argv = process.argv.slice(2); const id = argv[0];
const opt = k => { const i = argv.indexOf('--' + k); return i < 0 ? null : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true); };
if (!id) { console.log('usage: node engine/render.mjs <palette-id> [--slots f.json] [--out f.mp4] [--frames a,b|a:b:c] [--workers n] [--draft] [--stills dir]\npalettes:', fs.readdirSync(path.join(KIT, 'palettes')).join(', ')); process.exit(1); }
const pal = JSON.parse(fs.readFileSync(path.join(KIT, 'palettes', id, 'palette.json'), 'utf8'));
const { width: W, height: H, fps } = pal.format; let N = pal.format.frames, slotAudio = null, usePreset = true;
// slots: local image paths become data URLs so the page can load them
let slots = null;
if (opt('slots')) { const sp = path.resolve(opt('slots')); const file = JSON.parse(fs.readFileSync(sp, 'utf8')); slots = file.slots || file;
  // a slots file can re-time the film (copy.timeline.dur), bring its own soundtrack ("audio") and switch the palette's preset off ("preset": false)
  if (file.preset === false || slots.preset === false) { slots.preset = false; usePreset = false; if (pal.reference) N = pal.reference.frames; }
  if (slots.copy && slots.copy.timeline && slots.copy.timeline.dur) N = Math.round(slots.copy.timeline.dur * fps);
  if (file.audio) { slotAudio = path.resolve(path.dirname(sp), file.audio); if (!fs.existsSync(slotAudio)) { console.error('audio not found:', slotAudio); process.exit(1); } }
  const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp4': 'video/mp4' };
  for (const k in (slots.assets || {})) { const v = slots.assets[k]; if (!v || /^(data:|https?:)/.test(v)) continue; const fp = path.resolve(path.dirname(sp), v);
    if (!fs.existsSync(fp)) { console.error('asset not found:', k, fp); process.exit(1); }
    slots.assets[k] = `data:${mime[path.extname(fp).toLowerCase()] || 'application/octet-stream'};base64,` + fs.readFileSync(fp).toString('base64'); } }
// frame list
let list = []; const fr = opt('frames');
if (fr && fr !== true && fr.includes(':')) list = fr.split(':').map(Number);
else { const [a, b] = fr && fr !== true ? fr.split(',').map(Number) : [0, N - 1]; for (let i = a; i <= b; i++) list.push(i); }
const draft = !!opt('draft'); const args = (draft ? pal.renderArgs.preview : pal.renderArgs.final) || [];
const workers = Math.min(+(opt('workers') || Math.min(8, os.cpus().length)), list.length);
const stills = opt('stills'); const tmp = stills && stills !== true ? path.resolve(stills) : fs.mkdtempSync(path.join(os.tmpdir(), 'kit-' + id + '-'));
fs.mkdirSync(tmp, { recursive: true });
// static server rooted at the kit
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.m4a': 'audio/mp4', '.css': 'text/css' };
const srv = http.createServer((q, r) => { const p = path.join(KIT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(KIT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  const st = fs.statSync(p), type = types[path.extname(p)] || 'application/octet-stream', rg = /bytes=(\d*)-(\d*)/.exec(q.headers.range || '');
  if (rg) { const a = rg[1] ? +rg[1] : 0, b = rg[2] ? +rg[2] : st.size - 1; r.writeHead(206, { 'content-type': type, 'content-range': `bytes ${a}-${b}/${st.size}`, 'accept-ranges': 'bytes', 'content-length': b - a + 1 }); return fs.createReadStream(p, { start: a, end: b }).pipe(r); }
  r.writeHead(200, { 'content-type': type, 'content-length': st.size, 'accept-ranges': 'bytes' }); fs.createReadStream(p).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
const br = await chromium.launch({ args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const t0 = Date.now(); let done = 0, errs = 0;
async function work(chunk) { const pg = await br.newPage({ viewport: { width: W, height: H } });
  pg.on('pageerror', e => { errs++; console.error('PAGE ERROR', e.message); }); pg.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  if (slots) await pg.addInitScript(s => { window.__KIT_SLOTS = s; }, slots);
  await pg.goto(`http://127.0.0.1:${port}/palettes/${id}/${pal.stage}`); await pg.evaluate(() => window.ready);
  for (const f of chunk) { await pg.evaluate(([f, a]) => window.renderFrame(f, ...a), [f, args]);
    await pg.screenshot({ path: path.join(tmp, `f_${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: W, height: H } });
    if (++done % 100 === 0) console.log(`${done}/${list.length} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
  await pg.close(); }
// interleave so slow ranges spread across workers
const chunks = Array.from({ length: workers }, () => []); list.forEach((f, i) => chunks[Math.floor(i / 12) % workers].push(f));
await Promise.all(chunks.map(work)); await br.close(); srv.close();
console.log(`rendered ${done} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s` + (errs ? `, ${errs} page errors` : ''));
if (stills) { console.log('stills in', tmp); process.exit(errs ? 2 : 0); }
const contiguous = list.every((f, i) => i === 0 || f === list[i - 1] + 1);
if (!contiguous) { console.log('frame list is not a range: stills kept in', tmp); process.exit(0); }
const out = path.resolve(opt('out') && opt('out') !== true ? opt('out') : `${id}.mp4`);
const full = list.length === N; const palAudio = usePreset ? (N === pal.format.frames ? pal.audio : null) : (pal.reference && pal.reference.audio);
const audio = !full ? null : slotAudio || (palAudio ? path.join(KIT, 'palettes', id, palAudio) : null);
const ff = ['-y', '-loglevel', 'error', '-framerate', String(fps), '-start_number', String(list[0]), '-i', path.join(tmp, 'f_%05d.jpg')];
if (audio) ff.push('-i', audio);
ff.push('-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart');
if (audio) ff.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
ff.push(out); const r = spawnSync('ffmpeg', ff, { stdio: 'inherit' });
if (r.status === 0) { fs.rmSync(tmp, { recursive: true, force: true }); console.log('wrote', out, audio ? '(with sound)' : '(silent)'); } else { console.error('ffmpeg failed; frames kept in', tmp); process.exit(1); }
