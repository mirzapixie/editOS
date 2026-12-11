// Builds palettes/<id>/palette.json and palettes.json: hand-written facts (below) + the slot defaults each stage declares through KIT.
// node tools/build_manifests.mjs
import fs from 'fs'; import path from 'path'; import http from 'http'; import { fileURLToPath } from 'url';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium; try { ({ chromium } = await import('playwright')); } catch { ({ chromium } = await import('/opt/node-tools/node_modules/playwright/index.mjs')); }
const S = (id, name, from, to, job, slots = []) => ({ id, name, from, to, job, slots });
const META = [
 { id: 'mono-punch-waitlist', name: 'Mono Punch Waitlist', tagline: 'Glass search bar, a click, a 3D phone, one orange word.',
   use: 'Waitlist or sign-up teaser, 15 s',
   source: 'Accepted edit 1: waitlist v2 "Mono Punch" (accepted 2026-12-06)',
   format: { width: 1920, height: 1080, fps: 30, frames: 445 }, renderArgs: { final: [6], preview: [1] }, audio: 'audio.m4a',
   look: { world: 'Black and white glass, soft sparkles, 24-in-30 frame cadence with motion blur', fonts: ['Inter', 'Anton'], colours: { background: '#0a0a0a', text: '#ffffff', accent: '#f17c04' },
     motion: 'Mono Punch curves (MOVE, ENTER, SNAP, EXIT, DRIFT), springs, 0.2 s zoom-blur cuts, measured 3D phone pose per frame (50 mm lens)', sound: 'Kit music + SFX, mixed at -14 LUFS (taken from the accepted render)' },
   sections: [S('s1', 'Glass bar appears', 0, 23, 'Curiosity'), S('s2', 'Email types in', 24, 60, 'Viewer action', ['email']), S('s3-5', 'Button close-up, cursor click, push through the glass', 61, 119, 'The click', ['button']),
     S('s6', 'New world, play tile', 120, 140, 'Release'), S('s7', 'Title slam', 141, 212, 'The ask', ['title_1', 'title_2', 'title_big', 'title_3']),
     S('s8', '3D phone drops in', 213, 256, 'Proof: the product', ['phone_headline', 'phone_sub', 'phone_button']), S('s9', 'Phone swings, benefit line', 257, 320, 'Benefit', ['line2_1', 'line2_2', 'line2_3', 'line2_accent']),
     S('s10', 'Logo mark squash and lockup pop', 321, 444, 'Brand', ['logo_mark', 'logo_lockup'])],
   labels: { email: 'Email typed into the bar', button: 'Button label', title_1: 'Title, small word 1', title_2: 'Title, small word 2', title_big: 'Title, big slam word', title_3: 'Title, last small word',
     line2_1: 'Benefit line, word 1', line2_2: 'Benefit line, word 2 (flips in)', line2_3: 'Benefit line, word 3', line2_accent: 'Benefit line, accent word', phone_headline: 'Phone screen headline (2 lines)', phone_sub: 'Phone screen sub-line', phone_button: 'Phone screen button',
     accent: 'Accent colour (the one coloured word and the bar on the phone)', logo_mark: 'Logo mark (square-ish PNG, transparent)', logo_lockup: 'Logo lockup for a dark background (wide PNG, transparent)' },
   gaps: ['The phone body, glass bar and tiles stay black and white; only the accent colour changes.', 'The soundtrack is cut to the default timing and copy; it is only added to full-length renders.', 'Phone motion blur is heavier than the reference; "Grow" is a spring scale, not a per-letter flip.', 'Long words can overflow: keep the big title word near 8 letters and each benefit word near 5.'] },
 { id: 'glow-3d-launch', name: 'Glow 3D Launch', tagline: 'Dark glow field, problem colour turns into product colour, 3D glass badge and UI cards.',
   use: 'Product launch film with a problem-to-product story, 41 s',
   source: 'Accepted edit 2: pin 3 v0.5 "3D orange" (accepted 2026-12-06)',
   format: { width: 1920, height: 1080, fps: 30, frames: 1235 }, renderArgs: { final: [], preview: [] }, audio: null,
   look: { world: 'Black world with one moving light source and bokeh dust; act 1 in the problem colour, act 2 in the product colour', fonts: ['Inter'], colours: { background: '#080808', problem: '#f2bd2b', product: '#ff7a1a' },
     motion: 'Radar wipe, rewind flicker, pixel glitch, scatter-assemble wordmark, three.js 3D shots (badge, UI cards, table) with Mono Punch curves and springs, rack focus through bloom', sound: 'None yet (silent)' },
   sections: [S('s1', 'Timeline scrub with the problem title', 0, 95, 'Name the task'), S('s2', 'Dial sweep: cost lines wipe in', 96, 191, 'The pain'), S('s3', 'Flash, glitch, wordmark assembles', 192, 259, 'Introduce the brand', ['brand_a', 'brand_b']),
     S('s4', '3D glass badge, typed words', 260, 391, 'Hero object'), S('s5', 'Rack focus to the product card', 392, 476, 'Show the product'), S('s6', 'Feature line, sources card', 477, 566, 'Feature 1'),
     S('s7', 'Word chain and letter spread', 567, 699, 'Speed', ['spread_word']), S('s8', 'Score gauges and the inline toggle', 700, 839, 'Quality'), S('s9', 'Decode line, mark, table card', 840, 967, 'Feature 3'),
     S('s10', 'Big type pan, closing lines, end card with button', 968, 1234, 'Close and CTA')],
   labels: { brand_a: 'Wordmark, first part (white)', brand_b: 'Wordmark, second part (product colour)', spread_word: 'Short word that spreads on the tree (3 letters is best)', problem: 'Problem colour (act 1)', product: 'Product colour (act 2, 3D objects, pills)' },
   textGroups: 'textgroups.json',
   gaps: ['Silent.', 'The glass is a tinted gloss, not true refraction; card angles and sections 1 to 3 are timed by eye.', 'The UI cards are drawn mock screens: their labels are slots, but a real screenshot slot is not built yet.', 'The end-card mark is three drawn bars, not a logo image slot.', 'Typed lines scale their typing speed to the new length; very long lines can overflow the frame.'] },
 { id: 'glass-ai-promo', name: 'Glass AI Promo', tagline: 'Purple neon to light glass: prompt bubble, neon counter, glass cards, logo resolve.',
   use: 'AI product promo with a prompt-to-result story, 26 s',
   source: 'Accepted edit 3: pin 5 AI promo v2 "camera motion" (accepted 2026-12-06)',
   format: { width: 1920, height: 1080, fps: 60, frames: 1558 }, renderArgs: { final: [false], preview: [true] }, audio: null,
   look: { world: 'Deep purple gradient with magenta neon, cutting to a light blue glass world', fonts: ['Outfit'], colours: { accent: '#8214eb', neon: '#ff3bf5', light: '#eaf6ff' },
     motion: 'One world and one camera per scene, measured curves (whip, push, crash, rise), glide on every hold, depth blur by layer, motion blur in the fast ranges, bloom + vignette + grain finish', sound: 'None yet (silent)' },
   sections: [S('s1', 'Giant glowing word pans past', 0, 69, 'Hook', ['big']), S('s2-3', 'Promise types in, then punches in', 70, 235, 'Promise', ['l1', 'l2']), S('s4', 'Helper line with orb', 236, 340, 'Name the helper', ['s4', 's4hero']),
     S('s5', 'Light world, glass ask card', 341, 415, 'Product enters', ['ask']), S('s6', 'Prompt bubble types, Generate button', 416, 559, 'The ask', ['bubble', 'gen']),
     S('s7', 'Star flash, word cloud', 560, 803, 'The machine works', ['cloud']), S('s8', 'Slam word and neon counter', 804, 961, 'Result', ['boost']),
     S('s9', 'Glass cards stack, mini card burst, typed word', 962, 1187, 'Proof', ['cards', 'typed']), S('s10', 'Widget cards, mark spins in, lockup resolves', 1188, 1557, 'Brand', ['logo_mark', 'logo_lockup'])],
   labels: { big: 'Giant opening word', l1: 'Promise, line 1', l2: 'Promise, line 2 (neon)', s4: 'Helper line (one word per beat)', s4hero: 'Which word gets the orb (0 = first)', ask: 'Ask card text', bubble: 'Prompt bubble (4 lines)', gen: 'Button label',
     cloud: 'Word cloud phrase', boost: 'Slam word before the counter', typed: 'Typed word in the card burst', cards: 'Six glass card headlines (2 lines each)', accent: 'Accent colour (turns the whole colour scheme)',
     logo_mark: 'Logo mark (PNG, transparent)', logo_lockup: 'Logo lockup for a light background (wide PNG, transparent)' },
   gaps: ['Silent.', 'The sample card images are Pinterest screen captures used as placeholders: replace them with your own before publishing.', 'The counter runs 100 to 302 (not a slot yet).', 'The accent colour turns every colour by the same hue step, so the light scenes change too.', 'Neon rings are thinner and glass cards flatter than the reference.'] },
 { id: 'line-art-explainer', name: 'Line Art Explainer', tagline: 'One red line draws the whole story across maroon, white and cream scenes.',
   use: 'Voice-over style explainer, 101 s',
   source: 'Accepted edit 4: pin 6 "Beehive" v1 (accepted 2026-12-06)',
   format: { width: 1920, height: 1080, fps: 25, frames: 2524 }, renderArgs: { final: [false], preview: [true] }, audio: null,
   look: { world: 'Flat line art: maroon ground with red lines, white and cream scenes between rounded-tile wipes', fonts: ['Inter'], colours: { accent: '#de0003', ground: '#3a0013', cream: '#e1e2d4' },
     motion: 'Four worlds, one camera each; the line leads every move; tile wipes with a red rim; glide on holds, motion blur only in the fast ranges; bloom + vignette + grain finish', sound: 'None yet (the reference has voice-over and music; ours is silent)' },
   sections: [S('s1', 'Badge and wordmark open', 0, 79, 'Brand open', ['brand']), S('s2', 'Line travels, claim lands, screen outline draws', 80, 267, 'Claim', ['claim']), S('s3', 'Hub with spokes', 268, 473, 'How it connects', ['connect']),
     S('s4', 'White scene: four line icons', 474, 764, 'The problem set', ['l1', 'l2', 'l3', 'l4']), S('s5', 'Badge with staircase words', 765, 887, 'The offer', ['badge']),
     S('s6', 'Glass card with pill, ghost stack', 888, 1179, 'The action', ['pill']), S('s7', 'Line types, cursor rewrites it', 1180, 1329, 'How it works', ['t7a', 't7b']),
     S('s8', 'People, shelf, library grid', 1330, 1755, 'Who it helps', ['shelf', 'grid']), S('s9', 'Cream scene: three lines', 1756, 1984, 'The promise', ['c1', 'c2', 'c3']),
     S('s10', 'Closing line, lens, logo, small print', 1985, 2523, 'Close', ['every', 'smart', 'ison', 'tag', 'foot'])],
   labels: { brand: 'Brand name', claim: 'Claim after the brand name (one word per beat)', connect: 'Hub caption', l1: 'Icon label 1', l2: 'Icon label 2', l3: 'Icon label 3', l4: 'Icon label 4', badge: 'Offer (staircase words)', pill: 'Pill button label',
     t7a: 'Typed line', t7b: 'Rewritten line', shelf: 'Shelf caption', grid: 'Grid caption', c1: 'Cream scene, line 1', c2: 'Cream scene, line 2', c3: 'Cream scene, line 3', every: 'Closing line', smart: 'Sign-off, first part', ison: 'Sign-off, joining words', tag: 'Tagline under the logo', foot: 'Small print (2 lines)',
     accent: 'Accent colour (turns the whole colour scheme)' },
   gaps: ['Silent: it is built for a voice-over that does not exist yet.', 'Every section keeps the default length, so a new script has to fit the same beats.', 'The sample tiles are Pinterest screen captures used as placeholders: replace them with your own before publishing.', 'The badge is drawn in code and always shows an E; there is no logo image slot yet.', 'Seams 6 to 7 and 7 to 8 start about 6 frames later than the reference.'] },
];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const p = path.join(KIT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const br = await chromium.launch({ args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const index = [];
for (const m of META) { const dir = path.join(KIT, 'palettes', m.id);
  const pg = await br.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/palettes/${m.id}/stage.html`); await pg.evaluate(() => window.ready);
  const defaults = await pg.evaluate(() => KIT.defaults); await pg.close();
  const tg = m.textGroups ? JSON.parse(fs.readFileSync(path.join(dir, m.textGroups), 'utf8')) : null;
  if (tg) for (const s of m.sections) if (tg[s.id]) s.text = tg[s.id];
  const pal = { kit: 'editos-palette-kit', version: '0.1', id: m.id, name: m.name, tagline: m.tagline, use: m.use, source: m.source, status: 'accepted edit, ported to slots (v0.1)',
    stage: 'stage.html', format: { ...m.format, duration: +(m.format.frames / m.format.fps).toFixed(2), aspect: '16:9' }, renderArgs: m.renderArgs, audio: m.audio, preview: 'preview.mp4', poster: 'poster.jpg',
    look: m.look, sections: m.sections,
    slots: { note: 'Every default is placeholder copy guessed during the recreate, unless the label says otherwise. "copy" = named text slots, "text" = whole lines swapped wherever the film draws them, "colors" = hex, "assets" = image files.',
      labels: m.labels, defaults },
    knownGaps: m.gaps };
  if (m.id === 'glow-3d-launch' && fs.existsSync(path.join(dir, 'pieces.json'))) pal.pieces = 'pieces.json';
  fs.writeFileSync(path.join(dir, 'palette.json'), JSON.stringify(pal, null, 1));
  index.push({ id: m.id, name: m.name, tagline: m.tagline, use: m.use, duration: pal.format.duration, fps: m.format.fps, aspect: '16:9', sound: !!m.audio, path: `palettes/${m.id}/palette.json`,
    slotCount: Object.keys(defaults.copy).length + Object.keys(defaults.text).length + Object.keys(defaults.colors).length + Object.keys(defaults.assets).length });
  console.log(m.id, index.at(-1).slotCount, 'slots'); }
await br.close(); srv.close();
fs.writeFileSync(path.join(KIT, 'palettes.json'), JSON.stringify({ kit: 'editos-palette-kit', version: '0.1', palettes: index }, null, 1));
