// Writes the shot list of talking-head-edit-1 (as the stage holds it) to palettes/talking-head-edit-1/cues.json, for the sound script.
// node tools/th1_cues.mjs
import fs from 'fs'; import path from 'path'; import http from 'http'; import { fileURLToPath } from 'url';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium; try { ({ chromium } = await import('playwright')); } catch { ({ chromium } = await import('/opt/node-tools/node_modules/playwright/index.mjs')); }
const types = { '.html': 'text/html', '.js': 'text/javascript', '.webm': 'video/webm', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const p = path.join(KIT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const br = await chromium.launch({ args: ['--no-sandbox'] }); const pg = await br.newPage(); pg.on('pageerror', e => console.error('PAGE ERROR', e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/palettes/talking-head-edit-1/stage.html`); await pg.evaluate(() => window.ready);
const shots = await pg.evaluate(() => window.SHOTS); await br.close(); srv.close();
fs.writeFileSync(path.join(KIT, 'palettes/talking-head-edit-1/cues.json'), JSON.stringify(shots, null, 1)); console.log('wrote cues.json,', shots.length, 'shots');
