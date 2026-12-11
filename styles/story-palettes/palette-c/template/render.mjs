// usage: node render.mjs blueprint.json content.json outDir [--range a,b] [--frames t1,t2]
// Renders 1080x1920 PNG frames with Chrome; then: ffmpeg -framerate 30 -i out/f_%05d.png -c:v libx264 -pix_fmt yuv420p out.mp4
const { chromium } = await import(process.env.PW || 'playwright');
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const [bpF, ctF, out] = process.argv.slice(2); const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--allow-file-access-from-files', '--disable-web-security'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('PAGEERR', e.message)); p.on('console', m => m.type()==='error' && console.error('CONSOLE', m.text()));
await p.goto(pathToFileURL(path.resolve(path.dirname(new URL(import.meta.url).pathname), 'stage.html')).href);
const dur = await p.evaluate(([bp, ct]) => PALETTE.load(bp, ct), [JSON.parse(fs.readFileSync(bpF)), JSON.parse(fs.readFileSync(ctF))]);
let frames = [...Array(Math.round(dur * 30)).keys()];
if (arg('--range')) { const [a, c] = arg('--range').split(',').map(Number); frames = frames.filter(f => f >= a && f <= c); }
if (arg('--frames')) frames = arg('--frames').split(',').map(s => Math.round(parseFloat(s) * 30));
for (const f of frames) {
  await p.evaluate(t => PALETTE.renderFrame(t), f / 30);
  await p.locator('#c').screenshot({ path: `${out}/f_${String(f).padStart(5, '0')}.png` });
}
await b.close(); console.log(`${frames.length} frames -> ${out}`);
