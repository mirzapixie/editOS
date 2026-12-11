// usage: node render.mjs <outdir> [--content content.x.json] [--range a,b (ref-frame idx at 15fps)] [--frames t1,t2]
import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';
const args = process.argv.slice(2), out = args[0]; fs.mkdirSync(out, { recursive: true });
const opt = k => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
const root = process.env.ROOT || path.dirname(new URL(import.meta.url).pathname);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const port = srv.address().port;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('console', m => console.log('page:', m.text())); page.on('pageerror', e => console.log('ERR', e.message));
await page.goto(`http://127.0.0.1:${port}/index.html?render=1&content=${opt('--content') || 'content.sample.json'}`);
await page.waitForFunction('window.READY');
const dur = await page.evaluate('DURATION'); let frames;
if (opt('--frames')) frames = opt('--frames').split(',').map(Number).map(t => Math.round(t * 15));
else { const [a, b] = (opt('--range') || `0,${Math.ceil(dur * 15) - 1}`).split(',').map(Number); frames = []; for (let i = a; i <= b; i++) frames.push(i); }
const cv = await page.$('#c');
for (const f of frames) { await page.evaluate(t => renderAt(t), (f + .001) / 15); await cv.screenshot({ path: `${out}/f${String(f).padStart(4, '0')}.png` }); }
await browser.close(); srv.close(); console.log(`rendered ${frames.length} frames to ${out}`);
