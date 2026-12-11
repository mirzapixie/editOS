// usage: node render.mjs <outdir> [--job job.json] [--range a,b] (frame indices, 30fps) [--frames f1,f2]
// Serves the build folder over http, renders even frames (the reel is animated on twos) to PNG.
import { createRequire } from 'module';
import { execSync } from 'child_process';
const require = createRequire((process.env.NODE_PATH || execSync('npm root -g').toString().trim()) + '/');
const { chromium } = require('playwright');
import http from 'http'; import fs from 'fs'; import path from 'path';
const args = process.argv.slice(2); const out = args[0]; fs.mkdirSync(out, { recursive: true });
const opt = k => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname)); // palette_B/
const jobRoot = opt('--root') || root;
const types = { '.html': 'text/html', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.json': 'application/json', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); let f = p.startsWith('/job/') ? path.join(jobRoot, p.slice(5)) : path.join(root, p);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const b = await chromium.launch({ args: ['--disable-web-security'] }); const pg = await b.newPage({ viewport: { width: 600, height: 1000 } });
pg.on('console', m => console.log('page:', m.text())); pg.on('pageerror', e => console.log('ERR', e.message));
const job = opt('--job');
await pg.addInitScript(j => { if (j) window.JOB_URL = j; }, job ? '/job/' + job : null);
await pg.goto(`http://127.0.0.1:${port}/build/stage.html`); await pg.evaluate(() => window.ready);
const dur = await pg.evaluate(() => window.DURATION); const N = Math.round(dur * 30);
let frames; if (opt('--frames')) frames = opt('--frames').split(',').map(Number);
else { const [a, bb] = (opt('--range') || `0,${N - 1}`).split(',').map(Number); frames = []; for (let f = a; f <= bb; f++) if (f % 2 === 0) frames.push(f); }
for (const f of frames) {
  const d = await pg.evaluate(async f => { await window.renderFrame(f / 30); return document.getElementById('c').toDataURL('image/png'); }, f);
  fs.writeFileSync(path.join(out, `f${String(f).padStart(5, '0')}.png`), Buffer.from(d.split(',')[1], 'base64'));
}
await b.close(); srv.close(); console.log('rendered', frames.length);
