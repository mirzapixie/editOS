// node render.mjs page.html outDir [--frames t1,t2] [--range a,b] [--fps 30]
import {spawn} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';import pw from '/opt/node22/lib/node_modules/playwright/index.js';const {chromium}=pw;
const a=process.argv.slice(2);const page=a[0],out=a[1];fs.mkdirSync(out,{recursive:true});
const fps=+(a.includes('--fps')?a[a.indexOf('--fps')+1]:30);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files','--disable-web-security']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>{console.error('PAGE ERROR',e.message);process.exitCode=1});p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('LOG'))console.error('CONSOLE',m.text())});
const specArg=a.includes('--spec')?'?spec='+encodeURIComponent(pathToFileURL(path.resolve(a[a.indexOf('--spec')+1])).href):'';
await p.goto(pathToFileURL(path.resolve(page)).href+specArg);const [T0,T1]=await p.evaluate(()=>init());
const grab=async t=>{await p.evaluate(t=>renderAt(t),t);return Buffer.from((await p.evaluate(()=>document.getElementById('m').toDataURL('image/jpeg',.93))).split(',')[1],'base64')};
if(a.includes('--frames')){for(const t of a[a.indexOf('--frames')+1].split(',').map(Number))fs.writeFileSync(path.join(out,`t${t.toFixed(3)}.jpg`),await grab(t));await b.close();process.exit()}
const [r0,r1]=a.includes('--range')?a[a.indexOf('--range')+1].split(',').map(Number):[T0,T1];
const o=path.join(out,'video.mp4');const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p',o],{stdio:['pipe','inherit','inherit']});
const dn=new Promise((r,j)=>ff.on('close',c=>c===0?r():j(new Error('ffmpeg '+c))));
const N=Math.round((r1-r0)*fps);for(let i=0;i<N;i++){const buf=await grab(r0+i/fps);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await dn;await b.close();console.log('wrote',o,N);
