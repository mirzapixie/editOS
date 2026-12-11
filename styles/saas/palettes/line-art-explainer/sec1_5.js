// ================= WORLD A (f 0-482): S1 logo, S2 line + claim + drawn screen, S3 hub, circles =================
const HX=6400,HY=1840;
const CAM_A=[[0,1,960,540],[70,1,960,540],[80,1,2040,540],[85,1,2530,540],[92,1,2800,540],[104,1,3000,540],[112,1,3040,540],[140,1,3340,540],[150,1,4610,540],[158,1,5700,540],[168,1,6340,540],[178,1,6400,540],[264,1.04,6426,546],[276,1,HX,HY],[300,1,HX,HY],[378,1.035,HX,HY],[396,1,HX,HY],[474,1.03,HX,HY]];
const LINE_A=(()=>{const P=[];for(let x=1130;x<=4500;x+=12){const k=eio(cl((x-2050)/520)),k2=eio(cl((x-2100)/450));P.push([x,540+166*k+126*k2*Math.sin((x-2380)/760*2*Math.PI)])}
  const y0=P[P.length-1][1];P.iWave=P.length-1;
  for(let i=1;i<=40;i++){const u=i/40;P.push([4500+800*u,y0-(y0+300)*ei(u)*.999-0*u])}P.iUp=P.length-1;
  P.push([5950,-300]);P.iLead=P.length-1;
  const O=rotP(rrp(6020,300,760,480,70),6400,540,-.1);const [sx,sy]=O[0];
  for(let i=1;i<=30;i++){const u=i/30,e=eo(u);P.push([lerp(5950,sx,u*u*.4+u*.6),lerp(-300,sy,e)])}P.iOut=P.length-1;
  for(const p of O)P.push(p);return P})();
const SHAPE_A=rotP(rrp(6020,300,760,480,70),6400,540,-.1);
const uI=i=>{const L=LINE_A._L||(LINE_A._L=plen(LINE_A));return L[i]/L[L.length-1]},uX=x=>uI(Math.round((x-1130)/12));
let HEAD_A,TAIL_A;
function lineA(f){
  HEAD_A=HEAD_A||[[52,0],[66,uX(1420)],[80,uX(2300)],[85,uX(2720)],[96,uX(3500)],[110,uX(4040)],[140,uX(4300)],[146,uX(4500)],[154,uI(LINE_A.iUp)],[156,uI(LINE_A.iLead)],[168,uI(LINE_A.iOut)],[205,1]];
  TAIL_A=TAIL_A||[[96,0],[120,uX(2700)],[140,uX(3600)],[150,uX(4500)],[158,uI(LINE_A.iUp)],[162,uI(LINE_A.iLead)],[190,uI(LINE_A.iOut)]];
  if(f<52)return;const h=klin(HEAD_A,f)[1],t=klin(TAIL_A,f)[1],uo=uI(LINE_A.iOut);
  g.lineCap='round';g.lineJoin='round';
  // glow underneath (soft red ribbon), then the bright core
  const a=Math.max(t,h-.09),b=Math.min(h,uo);
  if(b>t){g.save();blurOn(9);g.strokeStyle='rgba(222,0,3,.55)';g.lineWidth=20;g.beginPath();if(pathPart(LINE_A,Math.max(t,b-.05),b)){g.translate(0,14);g.stroke()}g.restore();g.filter='none';
    g.strokeStyle='rgba(255,205,205,.6)';g.lineWidth=2.6;strokePart(LINE_A,t,Math.min(a,b));
    g.strokeStyle='rgba(255,236,236,.96)';g.lineWidth=3;strokePart(LINE_A,Math.min(a,b),b)}
}
function logoBadge(cx,cy,R,rot,p){sqFill(cx,cy,R,rot,RED);eGlyph(cx,cy,R*.92,p)}
function sA(f){
  const [,S,cx,cy]=ksm(CAM_A,f);
  darkBG(f,S,cx,cy);
  if(f>70&&f<270)streaks(f,cx,cy,pr(f,72,84)*(1-pr(f,170,200)));
  if(f>=255&&f<300){g.save();blurOn(10);g.globalAlpha=.5*(1-pr(f,280,298));for(let i=0;i<9;i++){const x=120+i*215+rnd(i)*60,y=((rnd(i+4)*1600-(cy-540)*.8)%1600+1600)%1600-260;
    const gr=g.createLinearGradient(0,y,0,y+420);gr.addColorStop(0,'rgba(200,0,10,0)');gr.addColorStop(.5,'rgba(200,0,10,.3)');gr.addColorStop(1,'rgba(200,0,10,0)');g.fillStyle=gr;g.fillRect(x,y,8,420)}g.restore();g.filter='none'}
  g.save();camera(S,cx,cy);
  // ---- S1: red field collapses into the badge, E draws, lockup shrinks left, wordmark rises
  if(f<96){
    const K=ksm([[11,2300,960,.5],[14,520,960,.3],[18,232,960,.06],[21,200,960,0],[24,196,960,0],[34,210,960,0],[40,140,880,0],[44,90,850,0],[48,60,830,0],[52,45,820,0],[60,40,800,0]],f);
    logoBadge(K[2],540,K[1],K[3],pr(f,19,32));
    if(f>=38){font(700,78);g.textAlign='left';g.textBaseline='middle';const full=g.measureText(COPY.brand).width;
      g.save();g.beginPath();g.rect(K[2]+K[1],480,full+80,104);g.clip();let x=K[2]+K[1]+16;
      for(let i=0;i<COPY.brand.length;i++){const ch=COPY.brand[i],u=C_RISE(pr(f,38+i*3.2,48+i*3.2));g.fillStyle='#fff';g.fillText(ch,x,542+(1-u)*86);x+=g.measureText(ch).width-2.7}
      g.restore()}
  }
  lineA(f);
  // ---- S2: claim sits above the wave (hero plane), words land spaced then tighten
  if(f>=78&&f<165){g.save();g.globalAlpha=.92;wordsLand(COPY.claim,3040,524,54,'#c9000d',f,76,1.7,{spread:.3,tight:30,dx:40});g.restore()}
  // ---- drawn screen: outline traced by the line, fill fades up, play cut-out lands
  if(f>=170&&f<276){const uo=uI(LINE_A.iOut),h=klin(HEAD_A,f)[1],po=cl((h-uo)/(1-uo));
    const fa=eo(pr(f,200,215));
    if(fa>0){g.save();g.globalAlpha=fa;g.beginPath();pathPart(SHAPE_A,0,1);const gr=g.createLinearGradient(6050,300,6780,800);gr.addColorStop(0,'#5a000c');gr.addColorStop(1,'#c80006');g.fillStyle=gr;
      g.shadowColor='rgba(222,0,3,.5)';g.shadowBlur=40;g.fill();g.restore();
      const tp=sp(f,208,18,.5);if(tp>0){g.save();g.translate(6400,540);g.rotate(-.1);g.scale(tp,tp);g.beginPath();g.moveTo(-58,-92);g.lineTo(96,0);g.lineTo(-58,92);g.closePath();g.lineJoin='round';g.lineWidth=26;g.strokeStyle=BG;g.fillStyle=BG;g.globalAlpha=.85;g.stroke();g.fill();g.restore()}}
    g.save();g.strokeStyle='#e8000a';g.lineWidth=3.2;g.shadowColor='rgba(255,0,10,.8)';g.shadowBlur=14;strokePart(SHAPE_A,0,po);g.restore()}
  // ---- near plane (w 1.3): two soft squircles pass during the tilt down
  if(f>=258&&f<282){[[5800,1180,90],[7020,1120,80]].forEach(([x,y,r],i)=>{const X=cx+(x-cx)*1.3,Y=cy+(y-cy)*1.6;g.save();blurOn(8);const gr=g.createLinearGradient(0,Y-r,0,Y+r);gr.addColorStop(0,DRED);gr.addColorStop(1,'#e80006');sqFill(X,Y,r,.2-i*.5,gr);g.restore()});g.filter='none'}
  // ---- S3 hub
  if(f>=258&&f<398){
    const R=ksm([[262,300],[272,252],[284,240],[300,100],[378,100],[390,64],[398,60]],f)[1];
    const rot=-.35*(1-sp(f,268,12,.6))+(f>300?(f-300)*.0035:0);
    const hy=HY-210*ENTER(pr(f,386,398));
    for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2+rot,Ls=(R+190*ENTER(pr(f,286+i*2,300+i*2)))*(1-EXIT(pr(f,376,388)));
      if(Ls>R+4){g.strokeStyle='#d8000a';g.lineWidth=3.2;g.beginPath();g.moveTo(HX+Math.cos(a)*R*.9,HY+Math.sin(a)*R*.9);g.lineTo(HX+Math.cos(a)*Ls,HY+Math.sin(a)*Ls);g.stroke();
        const cr=36*back(pr(f,296+i*2,306+i*2))*(1-pr(f,378,386));if(cr>1){const ex=HX+Math.cos(a)*(Ls+cr),ey=HY+Math.sin(a)*(Ls+cr);g.beginPath();g.arc(ex,ey,cr,0,7);g.fillStyle=BG;g.fill();g.stroke();
          const tp=back(pr(f,346+i*3,356+i*3));if(tp>0){g.save();g.translate(ex,ey);g.scale(tp,tp);g.beginPath();g.moveTo(-9,-14);g.lineTo(15,0);g.lineTo(-9,14);g.closePath();g.fillStyle='#d8000a';g.fill();g.restore()}}}}
    const fa=1-pr(f,388,398);
    g.save();const gr=g.createLinearGradient(HX,hy-R,HX,hy+R);gr.addColorStop(0,`rgba(123,0,4,${fa})`);gr.addColorStop(1,`rgba(232,0,6,${fa})`);
    g.shadowColor='rgba(222,0,3,.45)';g.shadowBlur=30*fa;sqFill(HX,hy,R,rot,gr);g.restore();
    sqStroke(HX,hy,R,rot,`rgba(255,70,70,${.55*fa+.9*(1-fa)})`,3)}
  // ---- circles: pyramid -> people bars -> diamond -> stacks
  if(f>=394&&f<482){
    const A=[[0,-200],[-70,-108],[70,-108],[-140,-16],[0,-16],[140,-16],[0,120]], B=[[0,-132],[-70,-40],[70,-40],[-138,52],[0,52],[138,52],[0,188]];
    const m=ENTER(pr(f,430,448)),st=eo(pr(f,465,474));
    const bars=ENTER(pr(f,408,420))*(1-EXIT(pr(f,428,438)));
    if(bars>0)for(let i=0;i<3;i++){const x=HX+(i-1)*140,y=HY+30;g.save();const gr=g.createLinearGradient(0,y,0,y+190);gr.addColorStop(0,'rgba(222,0,3,.75)');gr.addColorStop(1,'rgba(123,0,4,.15)');
      g.fillStyle=gr;rr(x-46,y,92,190*bars,22);g.fill();g.strokeStyle='#d8000a';g.lineWidth=3;g.stroke();g.restore()}
    g.strokeStyle='#e0000a';
    A.forEach((p,i)=>{const t0=i==0?394:396+i*1.5,pop=i==6?back(pr(f,440,450)):(i==0?1:back(pr(f,t0,t0+8)));if(pop<=0)return;
      let x=lerp(p[0],B[i][0],m),y=lerp(p[1],B[i][1],m),r=(i==0?lerp(60,36,ENTER(pr(f,404,418))):36)*pop;
      if(st>0){const col=i%3==0?0:(i%3==1?-1:1);x=lerp(x,col*88,st);y=lerp(y,-120+Math.floor(i/3)*90,st)}
      g.lineWidth=lerp(4,8,m);
      if(st>0){for(let k=5;k>=0;k--){g.globalAlpha=(k==0?1:.35*(1-k/6))*st+(k==0?1-st:0);g.save();g.translate(HX+x,HY+y+k*34*st);g.scale(1,lerp(1,.5,st));g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.restore()}g.globalAlpha=1}
      else{g.beginPath();g.arc(HX+x,HY+y,r,0,7);g.stroke()}});
  }
  g.restore();
  // ---- screen layer: red field at the open, top line for the hub
  if(f<12.5){g.fillStyle=RED;g.fillRect(0,0,W,H)}
  if(f>=268&&f<310){g.save();g.globalAlpha=.92*(1-pr(f,300,309));wordsLand(COPY.connect.split(' '),960,104,52,'#c9000d',f,270,1.4,{spread:.15,tight:16,dx:30});g.restore()}
}
// ================= WORLD B (f 472-896): white. S4 four line icons, S5 badge =================
const C0=[960,430],C1=[960,1830];
const HOOK=(()=>{const P=[];for(let i=0;i<=30;i++){const t=i/30,a=1-t;P.push([a*a*a*955+3*a*a*t*880+3*a*t*t*840+t*t*t*840,a*a*a*-10+3*a*a*t*120+3*a*t*t*150+t*t*t*300])}return P})();
const BPATH=(()=>{const P=[];for(let i=0;i<=30;i++){const t=i/30,a=1-t;P.push([a*a*a*1090+3*a*a*t*1150+3*a*t*t*1250+t*t*t*1400,a*a*a*800+3*a*a*t*960+3*a*t*t*990+t*t*t*992])}P.push([1960,992]);return P})();
const TANGLE=[[-90,-70,120,90],[-40,-110,110,120],[10,-60,130,80],[-110,-20,100,110],[-30,-10,150,90],[40,-120,90,150],[-70,30,120,80],[20,10,110,110],[-10,-90,80,170],[60,-30,90,90]].map(([x,y,w,h])=>rrp(x+20,y,w,h,14,5));
function clipWord(t,x,y,size,col,p,drop=0,al='center'){if(p<=0&&!drop)return;font(500,size);g.save();g.beginPath();g.rect(0,y-size*.72,W,size*1.36);g.clip();g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;
  g.fillText(t,x,y+(drop?p:(1-p))*size*1.3);g.restore()}
function clipWords(words,cx,y,size,col,f,f0,step,fo0,stepo){const L=layout(words,size);L.forEach((d,i)=>{const pin=C_RISE(pr(f,f0+i*step,f0+i*step+10));const po=fo0?EXIT(pr(f,fo0+i*stepo,fo0+i*stepo+9)):0;
    if(po>=1)return;if(po>0)clipWord(d.w,cx+d.x,y,size,col,po,1);else clipWord(d.w,cx+d.x,y,size,col,pin)})}
function arrowHead(x,y,a,s){g.beginPath();g.moveTo(x+Math.cos(a+2.6)*s,y+Math.sin(a+2.6)*s);g.lineTo(x,y);g.lineTo(x+Math.cos(a-2.6)*s,y+Math.sin(a-2.6)*s);g.stroke()}
function sB(f){
  g.fillStyle='#fff';g.fillRect(0,0,W,H);
  const off=-300*Math.exp(-(f-478)/11);
  const whip=1400*Math.pow(pr(f,518,538),2.3);
  const rec=110*ENTER(pr(f,757,774));
  const S=(1+.02*pr(f,484,520))*(f>=538?1+.012*pr(f,540,760):1)*(1+.03*pr(f,820,884));
  const cx=960,cy=540+off+whip+(f>=538?0:0)-(f>=762?0:0)+ (f>=538?0:0);
  // screen layer lines (weight .15)
  const wob=-70*Math.sin(Math.PI*pr(f,518,538));
  g.lineCap='round';g.lineJoin='round';g.strokeStyle=LRED;g.lineWidth=3;
  g.save();g.translate(0,-off*.5+wob);g.globalAlpha=1-pr(f,772,784);strokePart(HOOK,0,eo(pr(f,480,500)));g.restore();
  g.save();g.translate(0,-off*.3-wob*.6);g.rotate(.06*Math.sin(Math.PI*pr(f,518,538)));g.globalAlpha=1-pr(f,780,792);strokePart(BPATH,0,eo(pr(f,503,520)));g.restore();
  g.save();camera(S,cx,cy-rec);
  const yb=f>=762?0:0;
  // ---- cost
  if(f<540){const [x,y]=C0;const p=pr(f,477,490),rot=(f-480)*.012;g.strokeStyle=LRED;g.lineWidth=3;g.save();g.translate(x,y+10);g.scale(1.4,1.4);g.translate(-x,-y);
    const A1=arc(x,y,118,-2.8+rot,.15+rot),A2=arc(x,y,118,.35+rot,3.3+rot);strokePart(A1,0,eo(p));strokePart(A2,0,eo(pr(f,479,492)));
    if(p>.9){const e1=A1[A1.length-1],e2=A2[A2.length-1];arrowHead(e1[0],e1[1],.15+rot+Math.PI/2,26);arrowHead(e2[0],e2[1],3.3+rot+Math.PI/2,26)}
    strokePart(arc(x,y,90,-1.2,-1.2+6.283),0,eo(pr(f,480,492)));
    g.save();g.globalAlpha=pr(f,484,491);txt('$',x,y+6,124,LRED,{w:400});g.restore();g.restore();
    txt(COPY.l1,x,656,76,LRED)}
  // ---- complexity -> traditional -> reels -> badge (same spot)
  if(f>=530){const [x,y]=C1;g.strokeStyle=LRED;g.lineWidth=3;g.save();g.translate(x,y+10);g.scale(1.4,1.4);g.translate(-x,-y);
    if(f<600){const und=EXIT(pr(f,586,598));g.fillStyle=LRED;if(f>=534){g.fillRect(x-268,y+3,14,14)}
      g.beginPath();g.moveTo(x-254,y+10);g.lineTo(x-254+lerp(0,110,eo(pr(f,536,543))),y+10);g.stroke();
      TANGLE.forEach((P,i)=>{const d=eo(pr(f,540+i*4,552+i*4)),u=cl(und*1.6-i*.06);if(d<=0||u>=1)return;g.save();g.translate(x+(rnd(i+f*.0)-.5)*0,y+und*(rnd(i)-.5)*120);strokePart(P,u,d);g.restore()})}
    if(f>=594&&f<672){const col=EXIT(pr(f,650,668)),k=1-col;const d=eo(pr(f,594,612));
      g.beginPath();g.moveTo(x-150,y+130);g.lineTo(x-150,y+130-260*d*k);g.moveTo(x+150*k-150*col,y+130);g.lineTo(x+150*k-150*col,y+130-260*d*k);g.stroke();
      rr(x-170,y+130,340*d*k+14,16,8);g.stroke();
      [-80,-10,60].forEach((ry,i)=>{const dd=eo(pr(f,598+i*3,612+i*3))*k;if(dd<=0)return;g.beginPath();g.moveTo(x-150,y+ry);g.lineTo(x-150+300*dd,y+ry);g.stroke();
        const beads=[[[-110,70],[-78,102],[-46,134]],[[-20,10]],[[-130,-128],[30,-4]]][i];
        beads.forEach(([b0,b1],j)=>{const s=ENTER(pr(f,602+i*6+j*2,628+i*6+j*2));let bx=lerp(b0,b1,s)+ (f-630)*.08*(i==1?1:0);bx=lerp(bx,-30,col);const by=lerp(ry,-60,col);
          g.save();g.globalAlpha=cl(dd*3)*(1-pr(f,666,672));g.fillStyle=RED;rr(x+bx-18,y+by-12,36,24,12);g.fill();g.restore()})})}
    if(f>=668&&f<760){const ex=EXIT(pr(f,745,756)),sc=1-ex;g.save();g.translate(x,y);g.scale(sc,sc);
      [[-64,-4,-.14,670],[26,-44,.1,676]].forEach(([dx,dy,r,t0])=>{g.save();g.translate(dx,dy);g.rotate(r);const P=rrp(-46,-66,92,132,16,5),d=eo(pr(f,t0,t0+16));
        g.fillStyle='#fff';if(d>=1){g.beginPath();pathPart(P,0,1);g.fill()}strokePart(P,0,d);
        g.globalAlpha=pr(f,t0+10,t0+18);g.fillStyle=RED;rr(-46,-66,92,30,[16,16,0,0]);g.fill();g.beginPath();g.moveTo(-12,-2);g.lineTo(20,18);g.lineTo(-12,38);g.closePath();g.fill();g.restore()});
      const AR=arc(-10,-20,150,2.75,.55,40),d=eo(pr(f,682,700));strokePart(AR,0,d);if(d>.95){const e=AR[AR.length-1];arrowHead(e[0],e[1],.55-Math.PI/2,28)}
      g.restore();if(f>=752&&f<760){g.fillStyle=RED;g.beginPath();g.arc(x,y,8*pr(f,752,756),0,7);g.fill()}}
    g.restore();
    clipWords([COPY.l2],x,y+226,76,LRED,f,540,0,588,0);
    clipWords(COPY.l3,x,y+226,76,LRED,f,598,5,684,2);
    clipWords(COPY.l4,x,y+226,76,LRED,f,712,5,752,3);
    // ---- S5 badge
    if(f>=760){const R=220*sp(f,760,10,.6),ring=270*sp(f,763,10,.6),t=f-790,rot=t>0?.24*Math.exp(-t/9)*Math.sin(t*.33):0;
      sqStroke(x,y,ring,rot,LRED,3);sqFill(x,y,R,rot,RED);
      g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle='#fff';g.lineWidth=5;const sp2=(f-772)*.02,d=eo(pr(f,772,796));
      const a1=arc(0,0,R*.7,3.5+sp2,5.9+sp2,30),a2=arc(0,0,R*.7,.35+sp2,2.75+sp2,30);strokePart(a1,0,d);strokePart(a2,0,d);
      if(d>.9){let e=a1[a1.length-1];arrowHead(e[0],e[1],5.9+sp2+Math.PI/2,20);e=a2[a2.length-1];arrowHead(e[0],e[1],2.75+sp2+Math.PI/2,20)}
      g.lineWidth=3.5;strokePart(arc(-14,-10,58,-1.57,4.72),0,eo(pr(f,776,796)));
      const tp=back(pr(f,784,794));if(tp>0){g.save();g.translate(-14,-10);g.scale(tp,tp);g.beginPath();g.moveTo(-14,-24);g.lineTo(26,0);g.lineTo(-14,24);g.closePath();g.fillStyle='#fff';g.fill();g.restore()}
      const cp=back(pr(f,790,800));if(cp>0){g.beginPath();g.arc(44,40,30*cp,0,7);g.fillStyle=RED;g.fill();g.stroke();g.globalAlpha=pr(f,794,800);txt('$',44,42,34,'#fff')}
      g.restore();
      wordsRise(COPY.badge,x,y+344,64,LRED,f,786,3.5,15,260)}
  }
  g.restore();
}
