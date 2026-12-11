import fs from 'fs';
global.window = {}; global.document = { createElement(){} };
const { THEMES, CURVES } = new Function(fs.readFileSync(process.argv[2], 'utf8') + ';return {THEMES, CURVES};')();
const c = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const bp = { meta: { job: 'palette A (reel 1)', reference: '[reference] size: [1080, 1920], fps: 30, unique_fps: 15, ref_duration: 27.07, vo: null, our_duration: c.duration },
  world: { theme: 'paper', palette: THEMES.paper, fonts: { sans: 'Arimo/Arial 400', hand: 'Kalam 700', mono: 'Ubuntu Mono 700', comic: 'Bangers' } },
  curves: CURVES, sections: c.sections };
fs.writeFileSync(process.argv[4], JSON.stringify(bp, null, 1));
