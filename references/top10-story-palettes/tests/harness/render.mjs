// usage: node render.mjs <stage.html> <out_dir> --dur S [--fps 30] [--step 1]
// stage.html must define window.DURATION (s) and window.renderFrame(t) that draws the frame for time t (pure function of t)
// onto a 1080x1920 <canvas id="c">, and may define window.ready (a Promise) for fonts/assets.
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path';
const [stage,out]=process.argv.slice(2); const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null};
const fps=+(arg('--fps')||30), step=+(arg('--step')||1);
fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--allow-file-access-from-files']}); const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.error('PAGE ERROR',e.message)); p.on('console',m=>{if(m.type()==='error')console.error('console',m.text())});
await p.goto('file://'+path.resolve(stage)); await p.evaluate(()=>window.ready||null);
const dur=+(arg('--dur')||await p.evaluate(()=>window.DURATION)); const n=Math.round(dur*fps);
for(let f=0;f<n;f+=step){ const t=f/fps;
  const data=await p.evaluate(t=>{window.renderFrame(t);return document.getElementById('c').toDataURL('image/jpeg',0.9)},t);
  fs.writeFileSync(path.join(out,`f${String(f).padStart(5,'0')}.jpg`),Buffer.from(data.split(',')[1],'base64'));
  // repeat for skipped frames so the mp4 keeps 30 fps timing when step>1 (on twos)
  for(let k=1;k<step&&f+k<n;k++) fs.copyFileSync(path.join(out,`f${String(f).padStart(5,'0')}.jpg`),path.join(out,`f${String(f+k).padStart(5,'0')}.jpg`));
}
await b.close(); console.log('frames',n,'dur',dur);
