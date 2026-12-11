// node render.mjs out_dir [--frames t1,t2,...] [--nomb]   1080x1920 @ 30 fps
import {spawn} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {createRequire} from 'node:module';
const req=createRequire(process.env.PW_PKG||'/Users/mirzathaj/editing/video-director/kits/cutout-explainer-reel/node_modules/playwright/package.json');const {chromium}=req('playwright');
const args=process.argv.slice(2);const outDir=args[0];const fi=args.indexOf('--frames');const nomb=args.includes('--nomb');
const here=path.dirname(fileURLToPath(import.meta.url));fs.mkdirSync(outDir,{recursive:true});const fps=30;
const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--enable-webgl','--ignore-gpu-blocklist','--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>{console.error('PAGE ERROR',e.message);process.exitCode=1});p.on('console',m=>{if(m.type()==='error')console.error('CONSOLE',m.text())});
await p.goto(pathToFileURL(path.join(here,process.env.STAGE||'stage.html')).href);const dur=await p.evaluate(()=>init());
const nolab=!!process.env.NOLABEL;const grab=async t=>{await p.evaluate(([t,mb,nl])=>renderAt(t,nl?{mb,label:false}:{mb}),[t,!nomb,nolab]);return Buffer.from((await p.evaluate(()=>document.getElementById('m').toDataURL('image/jpeg',.95))).split(',')[1],'base64')};
if(fi>=0){for(const t of args[fi+1].split(',').map(Number))fs.writeFileSync(path.join(outDir,`t${t.toFixed(2)}.jpg`),await grab(t));await b.close();process.exit()}
if(args.includes('--cam')){const rows=[];for(let f=0;f<Math.round(dur*fps);f++)rows.push((await p.evaluate(t=>camAt(t),f/fps)).join(','));fs.writeFileSync(path.join(outDir,'cam.csv'),rows.join('\n'));await b.close();process.exit()}
const ri=args.indexOf('--range');const [r0,r1]=ri>=0?args[ri+1].split(',').map(Number):[0,dur];const F0=Math.round(r0*fps),N=Math.round(r1*fps),out=path.join(outDir,'video_silent.mp4');
const ff=spawn(process.env.FFMPEG||'/Users/mirzathaj/.local/bin/ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','15','-preset','medium','-pix_fmt','yuv420p','-r',String(fps),out],{stdio:['pipe','inherit','inherit']});
const done=new Promise((r,j)=>ff.on('close',c=>c===0?r():j(new Error('ffmpeg '+c))));
for(let f=F0;f<N;f++){const buf=await grab(f/fps);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%150===0)console.log('frame',f,'/',N)}
ff.stdin.end();await done;await b.close();console.log('wrote',out,N,'frames');
