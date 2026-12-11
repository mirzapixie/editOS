// Lists every string a palette draws (in order of first appearance): node tools/discover_texts.mjs <palette-id> [step]
// Used to build the text-map slots of a palette whose copy is inline in its stage code.
import fs from 'fs'; import path from 'path'; import http from 'http'; import { fileURLToPath } from 'url';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium; try { ({ chromium } = await import('playwright')); } catch { ({ chromium } = await import('/opt/node-tools/node_modules/playwright/index.mjs')); }
const id = process.argv[2], step = +(process.argv[3] || 1);
const pal = JSON.parse(fs.readFileSync(path.join(KIT, 'palettes', id, 'palette.json'), 'utf8'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const p = path.join(KIT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const br = await chromium.launch({ args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } }); pg.on('pageerror', e => console.error('PAGE ERROR', e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/palettes/${id}/${pal.stage}?record=1`); await pg.evaluate(() => window.ready);
const first = {};
for (let f = 0; f < pal.format.frames; f += step) { const s = await pg.evaluate(([f, a]) => { window.renderFrame(f, ...a); const r = [...KIT.seen]; return r; }, [f, pal.renderArgs.preview || []]); for (const t of s) if (!(t in first)) first[t] = f; }
await br.close(); srv.close(); console.log(JSON.stringify(first, null, 1));
