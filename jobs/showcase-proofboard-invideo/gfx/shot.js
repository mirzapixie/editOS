const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const l of ['bg','band','ui','cards','playhead','cta']){await p.goto('file:///tmp/sc/gfx/board.html#'+l);await p.evaluate(l=>document.body.className=l,l);await p.waitForTimeout(300);
await p.screenshot({path:`/tmp/sc/gfx/${l}.png`,omitBackground:l!=='bg'});}
await p.goto('file:///tmp/sc/gfx/board.html');await p.evaluate(()=>document.body.className='bg band ui cards playhead cta');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/sc/gfx/all.png'});await b.close()})();
