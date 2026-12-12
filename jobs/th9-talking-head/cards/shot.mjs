import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright'); const b=await chromium.launch(); const p=await b.newPage({viewport:{width:800,height:1400}});
await p.goto('file://'+process.cwd()+'/cards.html'); await p.waitForTimeout(400);
for(const id of ['c1','c2','c3','c4','c5','c6','c7']) await p.locator('#'+id).screenshot({path:id+'.jpg',quality:92,type:'jpeg'}); await b.close();
