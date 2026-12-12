import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright'); const b=await chromium.launch(); const p=await b.newPage({viewport:{width:400,height:700},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/phone.html'); await p.waitForTimeout(300); await p.locator('#p').screenshot({path:'phone.png',omitBackground:true}); await b.close();
