(async () => {
const { chromium } = require('playwright');
const fs = require('fs');
const [,, out, list, scale] = process.argv;   // list: "a-b" or comma frames
const frames = list.includes('-') ? (([a, b]) => { const r = []; for (let f = a; f <= b; f += 2) r.push(f); return r; })(list.split('-').map(Number)) : list.split(',').map(Number);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: Number(scale || 1) });
p.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text()); });
p.on('pageerror', e => console.log('PAGEERR', e.message));
await p.goto('file:///tmp/w/stage.html'); await p.evaluate(() => window.ready);
fs.mkdirSync(out, { recursive: true });
const c = await p.$('#c');
for (const f of frames) { await p.evaluate(f => window.renderFrame(f), f); await c.screenshot({ path: `${out}/${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 }); }
await b.close();
})();
