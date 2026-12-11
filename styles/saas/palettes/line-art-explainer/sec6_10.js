// ================= WORLD C (f 884-1765): dark. S6 glass card, S7 two lines, S8 people / clip / shelf / library grid =================
const TXC=3360, PX=5760, PY=540;
const CARD_P=rrp(-360,-300,720,600,34);
function cardBody(al,img){g.save();g.globalAlpha*=al;rr(-360,-300,720,600,34);
  const gr=g.createLinearGradient(-360,0,360,0);gr.addColorStop(0,'rgba(175,0,22,.8)');gr.addColorStop(.5,'rgba(92,0,20,.5)');gr.addColorStop(1,'rgba(64,0,19,.45)');g.fillStyle=gr;g.fill();
  if(img){g.save();g.clip();g.globalAlpha*=.55;const s=Math.max(720/img.width,600/img.height);g.drawImage(img,-img.width*s/2,-img.height*s/2,img.width*s,img.height*s);g.restore()}
  g.shadowColor='rgba(255,0,20,.9)';g.shadowBlur=26;g.strokeStyle='rgba(240,10,24,.95)';g.lineWidth=3;g.stroke();g.restore()}
function person(x,y,sc,al,bl){if(al<=0)return;g.save();g.translate(x,y);g.scale(sc,sc);g.globalAlpha*=al;blurOn(bl);
  g.beginPath();g.moveTo(-90,-58);g.quadraticCurveTo(-90,-92,-52,-92);g.lineTo(-28,-92);g.lineTo(0,-50);g.lineTo(28,-92);g.lineTo(52,-92);g.quadraticCurveTo(90,-92,90,-58);
  g.lineTo(72,186);g.quadraticCurveTo(66,226,22,226);g.lineTo(-22,226);g.quadraticCurveTo(-66,226,-72,186);g.closePath();
  const gr=g.createLinearGradient(-90,0,90,0);gr.addColorStop(0,'rgba(222,0,3,.55)');gr.addColorStop(1,'rgba(123,0,4,.08)');g.fillStyle=gr;g.fill();
  g.strokeStyle='#e0000a';g.lineWidth=4/Math.max(.4,sc);g.lineJoin='round';g.stroke();g.beginPath();g.arc(0,-172,62,0,7);g.stroke();g.restore();g.filter='none'}
const GRID=[[232,220,272,220],[232,472,272,396],[544,220,268,400],[544,652,568,216],[848,220,264,400],[1152,220,264,260],[1152,512,264,356],[1456,220,264,648]];
function sC(f){
  const whip1=2400*C_VERB(pr(f,1158,1184)), whip2=2400*MOVE(pr(f,1306,1330));
  const cx=960+whip1+whip2+(f<1158?-14*pr(f,896,1158):-14);
  const S=(1+.05*pr(f,896,1160))*(f>=1184?1+.025*pr(f,1186,1306):1)/(f>=1184?1.05:1)*(f>=1330?1:1);
  const S8=f>=1330?(1+.03*pr(f,1340,1410))*(1+.03*pr(f,1440,1500))*(1+.02*pr(f,1545,1650))*(1+.03*pr(f,1704,1756)):1;
  const cy=540;
  darkBG(f,S*S8,cx,cy);
  if(f>1150&&f<1340)streaks(f,cx*1.2,0,pr(f,1154,1166)*(1-pr(f,1322,1338)),5);
  g.save();camera(S*S8,cx,cy);g.lineCap='round';g.lineJoin='round';
  // ---------- S6 card (hero) + ghost stack with Pinterest images (far field, blurred by depth)
  if(f<1190){const a=eo(pr(f,904,936)),bob=Math.sin(f*.05)*5;
    const base=()=>{g.translate(1080,600+bob);g.transform(.97,-.17,0,.88,0,0)};
    // glow on the floor
    g.save();g.globalAlpha=a*.6;const rg=g.createRadialGradient(900,900,0,900,900,420);rg.addColorStop(0,'rgba(222,0,3,.5)');rg.addColorStop(1,'rgba(222,0,3,0)');g.fillStyle=rg;g.fillRect(400,480,1000,840);g.restore();
    for(let k=4;k>=1;k--){const e=ENTER(pr(f,998+k*3,1030+k*3));if(e<=0)continue;const w=1-.08*k;g.save();g.translate((cx-960)*(1-w),0);base();g.translate(-98*k*e,-10*k*e);g.scale(1-.035*k,1-.035*k);
      blurOn(Math.abs(w-1)*14*2.2+2);cardBody((.62-.11*k)*cl(e*2),IM['a'+(k*2)]);g.restore();g.filter='none'}
    g.save();base();const sc=lerp(.9,1,a);g.scale(sc,sc);g.globalAlpha=a;blurOn((1-a)*12);cardBody(1);g.filter='none';
    // rim light travelling round the card
    const u=(f*.0045)%1;g.strokeStyle='rgba(255,170,170,.85)';g.lineWidth=3;g.shadowColor='#ff2030';g.shadowBlur=18;strokePart(CARD_P,u,Math.min(1,u+.1));g.shadowBlur=0;
    // pill + label
    const pp=eo(pr(f,900,930));g.strokeStyle='rgba(255,205,205,.75)';g.lineWidth=2;strokePart(rrp(-300,-226,600,54,27,8),0,pp);
    g.save();g.globalAlpha=a*pr(f,944,956);txt(COPY.pill,70,-198,25,'#fff');g.restore();
    const dp=back(pr(f,1032,1040));if(dp>0){g.fillStyle=RED;g.beginPath();g.arc(92,-150,6*dp,0,7);g.fill()}
    for(let i=0;i<13;i++){const d=eo(pr(f,1048+i*3,1060+i*3));if(d<=0)continue;g.strokeStyle='rgba(255,70,70,.42)';g.lineWidth=2;g.beginPath();g.moveTo(-292,-112+i*27);g.lineTo(-292+(584-((i*37)%5)*34)*d,-112+i*27);g.stroke()}
    // cursor (near plane): squircle outline
    const cp=back(pr(f,1070,1079));if(cp>0){const [,ux,uy]=ksm([[1072,150,-92],[1100,162,-40],[1130,84,62],[1160,-110,112],[1180,-236,204]],f);
      g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=14;g.shadowOffsetY=8;sqStroke(ux,uy,34*cp,.1+(f-1072)*.004,'rgba(255,232,232,.95)',2.6);g.restore()}
    g.restore();
    // far field curve that leads the whip
    if(f>1140){g.save();blurOn(7);g.globalAlpha=.6*pr(f,1142,1156);g.strokeStyle='#c8000c';g.lineWidth=7;strokePart(arc(2500,1150,1100,-2.6,-1.1,40),0,eo(pr(f,1142,1176)));g.restore();g.filter='none'}
  }
  // ---------- S7 lines (hero plane text in the world)
  if(f>=1180&&f<1334){const size=96,col='#d2000f',y=524;font(500,size);g.textAlign='left';g.textBaseline='middle';
    const A=COPY.t7a,B=COPY.t7b,wA=g.measureText(A).width,wB=g.measureText(B).width;
    const xs=(T,x0)=>{const o=[];let x=x0;for(const ch of T){o.push(x);x+=g.measureText(ch).width-size*.035}return o};
    const XA=xs(A,TXC-wA/2),XB=xs(B,TXC-wB/2);
    const n=B.length*eio(pr(f,1234,1264));
    const xb=i=>XB[i]+Math.max(0,7-(n-i))*12;
    const curX=n>0&&n<B.length?xb(Math.min(B.length-1,Math.floor(n)))+46:(n<=0?-1e9:1e9);
    if(n<B.length)for(let i=0;i<A.length;i++){if(XA[i]<curX+18)continue;const al=pr(f,1186+i*.9,1193+i*.9);if(al<=0)continue;g.save();g.globalAlpha=al*.95;if(al<1)blurOn((1-al)*9);g.fillStyle=col;g.fillText(A[i],XA[i],y);g.restore()}
    if(n>0){const words=B.split(' ');let wi=0;const sc=ENTER(pr(f,1290,1304)),out=pr(f,1311,1326);
      const AMP=[-62,18,-88,44,-120,-30,72,-150,58,-80];
      for(let i=0;i<Math.min(B.length,Math.ceil(n));i++){if(B[i]==' '){wi++;continue}const age=n-i;g.save();g.globalAlpha=cl(.35+age/7)*.95*(1-out);
          if(out>0)blurOn(out*14);g.fillStyle=col;g.fillText(B[i],TXC+(xb(i)-TXC)*(1+.22*sc),y+AMP[wi%10]*sc);g.restore()}
      if(n<B.length){sqStroke(curX,y,36,f*.02,'rgba(255,60,60,.9)',2.6)}}
    g.filter='none';
  }
  // ---------- S8
  if(f>=1318){const X=PX,Y=PY;
    // people row (depth: clones are far field, smaller, softer)
    if(f<1440){const ex=EXIT(pr(f,1410,1438)),ang=.95*ex,al=1-pr(f,1424,1438);g.save();g.translate(X,Y+1900);g.rotate(ang);g.translate(-X,-(Y+1900));
      const OFF=[250,440,590,700],SCS=[.72,.52,.38,.27];
      for(let k=3;k>=0;k--){const e=ENTER(pr(f,1366+k*6,1388+k*6));if(e<=0)continue;for(const sd of[-1,1])person(X+sd*OFF[k]*e,Y+20+ (1-SCS[k])*40*e,lerp(1,SCS[k],e),al*e*(1-.17*k),(k+1)*1.5*e)}
      const m=ENTER(pr(f,1324,1342));person(X,Y+20+(1-m)*40,lerp(.9,1,m),al*m,(1-m)*10);g.restore()}
    // clip card ("wallet" in the reference)
    if(f>=1424&&f<1520){const mo=eio(pr(f,1500,1518));const cyc=Y+20;
      const ring=ENTER(pr(f,1424,1440));g.strokeStyle='#e0000a';g.lineWidth=4;g.beginPath();g.arc(X+lerp(240,0,ring),cyc+lerp(-10,0,ring),lerp(54,40,ring)*(1-mo),0,7);g.globalAlpha=cl(ring*3)*(1-mo);g.stroke();g.globalAlpha=1;
      const bd=C_CARDIN(pr(f,1438,1462));if(bd>0){g.save();g.globalAlpha=cl(bd*2)*(1-mo);blurOn((1-cl(bd))*14);g.translate(-300*(1-bd),0);
        const gr=g.createLinearGradient(X-210,0,X+110,0);gr.addColorStop(0,'rgba(222,0,3,.85)');gr.addColorStop(1,'rgba(123,0,4,.12)');g.fillStyle=gr;rr(X-210,cyc-86,320,172,18);g.fill();g.strokeStyle='#e0000a';g.lineWidth=3;g.stroke();
        g.beginPath();g.moveTo(X-150,cyc);g.lineTo(X-120,cyc);g.moveTo(X+120,cyc);g.lineTo(X+150,cyc);g.stroke();g.restore();g.filter='none'}
      const od=eo(pr(f,1446,1466));g.strokeStyle='#e0000a';g.lineWidth=3.2;
      g.save();g.translate(X,cyc);g.rotate(.5*mo);const rw=lerp(520,380,mo),rh=lerp(260,380,mo);strokePart(rrp(-rw/2,-rh/2,rw,rh,lerp(6,170,mo),8),0,od);g.restore();
      g.save();blurOn(4);g.globalAlpha=.7*pr(f,1440,1452)*(1-pr(f,1496,1506));g.lineWidth=5;const j=ENTER(pr(f,1462,1478));
      g.beginPath();g.moveTo(X-lerp(280,220,j),cyc-lerp(176,150,j));g.lineTo(X-lerp(170,-220,j),cyc-lerp(176,150,j));g.moveTo(X+lerp(10,-160,j),cyc-lerp(220,176,j));g.lineTo(X+lerp(130,160,j),cyc-lerp(220,176,j));g.stroke();g.restore();g.filter='none'}
    // shelf: squircle + clip bars
    if(f>=1512&&f<1690){const cyc=Y+20,inn=eo(pr(f,1512,1524)),toSq=ENTER(pr(f,1656,1682)),gone=pr(f,1650,1668);
      const R=lerp(190,217,toSq),rad=lerp(.46,.02,toSq),wb=.5*(1-inn)+.25*Math.sin(Math.PI*pr(f,1650,1676));
      if(f<1684){g.save();g.translate(X-4*toSq,lerp(cyc,Y,toSq));g.rotate(wb);g.globalAlpha=inn;g.beginPath();g.roundRect(-R,-R,2*R,2*R,R*rad);
        const gr=g.createLinearGradient(-R,-R,R,R);gr.addColorStop(0,'rgba(123,0,4,0)');gr.addColorStop(1,'rgba(222,0,3,.16)');g.fillStyle=gr;g.fill();g.strokeStyle='#e0000a';g.lineWidth=4;g.stroke();g.restore()}
      const BX=[-556,-404,-256,254,400,552];
      BX.forEach((bx,i)=>{const left=i<3,ord=left?2-i:i-3,e=C_CARDIN(pr(f,1518+ord*3,1542+ord*3));if(e<=0||gone>=1)return;
        const lean=left?[.2,.2,.12][i]*sp(f,1586+(2-i)*2,11,.5):0;
        g.save();g.globalAlpha=cl(e*2)*(1-gone);blurOn((1-cl(e))*14+gone*10);g.translate(X+bx+(left?-1:1)*(300*(1-e)+gone*120)+(left?[70,44,14][i]*cl(lean*6):0),cyc+240);g.rotate(lean);
        const gr=g.createLinearGradient(0,-480,0,0);gr.addColorStop(0,'rgba(222,0,3,.42)');gr.addColorStop(1,'rgba(123,0,4,.03)');g.fillStyle=gr;rr(-45,-480,90,480,10);g.fill();g.strokeStyle='#d8000a';g.lineWidth=3;g.stroke();g.restore();g.filter='none'});}
    // library grid: frame opens from the square, tiles (Pinterest images, duotone) arrive near -> hero
    if(f>=1684){const op=ENTER(pr(f,1684,1708)),w=lerp(434,1592,op),h=lerp(434,776,op);g.strokeStyle='#e0000a';g.lineWidth=3;g.strokeRect(X-4-w/2,Y-h/2,w,h);
      const gr=g.createLinearGradient(X-w/2,Y-h/2,X+w/2,Y+h/2);gr.addColorStop(0,'rgba(123,0,4,0)');gr.addColorStop(1,`rgba(222,0,3,${.3*(1-op)})`);g.fillStyle=gr;g.fillRect(X-4-w/2,Y-h/2,w,h);
      GRID.forEach(([x,y,tw,th],i)=>{const t0=1704+i*1.6,e=eio(pr(f,t0,t0+28));if(e<=0)return;const cxx=X-960+x+tw/2,cyy=Y-540+y+th/2,sc=lerp(1.14,1,e);
        g.save();g.translate(cxx,cyy);g.scale(sc,sc);g.globalAlpha=cl(e*1.6);blurOn((1-e)*16);rr(-tw/2,-th/2,tw,th,14);g.save();g.clip();
        const im=IM['a'+((i*4+1)%11)];if(im){const s=Math.max(tw/im.width,th/im.height)*(1.08-.06*pr(f,t0,1756));g.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s)}
        const og=g.createLinearGradient(-tw/2,-th/2,tw/2,th/2);og.addColorStop(0,'rgba(58,0,19,.5)');og.addColorStop(1,'rgba(160,0,8,.25)');g.fillStyle=og;g.fillRect(-tw/2,-th/2,tw,th);g.restore();
        g.strokeStyle='rgba(232,0,10,.85)';g.lineWidth=2.5;g.stroke();g.restore();g.filter='none'});}
  }
  g.restore();
  // screen layer captions
  if(f>=1582&&f<1662){g.save();g.globalAlpha=.92*(1-pr(f,1650,1661));wordsLand(COPY.shelf.split(' '),960,172,52,'#c9000d',f,1584,2,{spread:.2,tight:18,dx:30});g.restore()}
  if(f>=1682){g.save();g.globalAlpha=.92;wordsLand(COPY.grid.split(' '),960,98,52,'#c9000d',f,1684,2,{spread:.2,tight:20,dx:30});g.restore()}
}
// ================= WORLD D (f 1755-2523): cream lines, flow lines into the dark, S10 squircle + end card =================
const TX=4400,TY=-1500,EDGE=3250;
const FLOW=[-2,-1,0,1,2].map(i=>{const P=[];for(let x=1700;x<=3300;x+=20){const u=(x-1700)/1600;P.push([x,542+i*16+i*260*u*u*u])}return P});
const STEM_H=(()=>{const P=[];for(let x=3300;x<=4150;x+=25)P.push([x,542]);for(const p of arc(4150,292,250,Math.PI/2,0,30))P.push(p);return P})();
function sD(f){
  const K=ksm([[1755,960,540],[1946,960,540],[1965,1650,540],[1980,3130,540],[1990,4400,107],[2000,4400,-160],[2032,TX,TY+20],[2070,TX,TY+20],[2090,TX,TY]],f);
  const push=C_PUSH(pr(f,2070,2092)),S=f<2066?(1+.02*pr(f,1766,1936)):(1+1.95*push)*(1+.045*pr(f,2090,2200));
  const down=420*C_WHIP(pr(f,2204,2216));
  const cx=K[1],cy=K[2]+down;
  // background plane: dark everywhere, cream sheet on the left with a soft edge
  darkBG(f,S,cx,cy);
  if(f<2000){const ex=(EDGE-cx)*S+W/2;if(ex>-200){g.fillStyle=CREAM;g.fillRect(0,0,Math.min(W,ex),H);if(ex<W+200){const gr=g.createLinearGradient(ex,0,ex+110,0);gr.addColorStop(0,CREAM);gr.addColorStop(1,'rgba(225,226,212,0)');g.fillStyle=gr;g.fillRect(ex-1,0,112,H)}}}
  g.save();camera(S,cx,cy);g.lineCap='round';g.lineJoin='round';
  if(f<2000){const col='#d2001a',size=76;
    if(f<1823)wordsLand(COPY.c1,960,524,size,col,f,1762,4,{spread:.5,tight:36,dx:40});
    else{const up=ENTER(pr(f,1868,1890));txt(COPY.c2,960,524-30*up,size,col);g.textAlign='center';wordsRise(COPY.c3,960,524+58,size,col,f,1870,3,15,130)}
    // highlight bar: wipes on from the left, leaves to the right (SNAP family, 4-frame feel stretched to the reference)
    if(f>=1808&&f<1846){const x0=230,x1=1700,r=f<1823?lerp(x0,x1,ENTER(pr(f,1808,1823))):lerp(x1,2300,eo(pr(f,1823,1834))),l=f<1823?x0:lerp(x0,2300,ENTER(pr(f,1822,1838)));g.fillStyle=RED;g.fillRect(l,524-41,Math.max(0,r-l),82)}
    // flow lines
    const hd=pr(f,1946,1984);if(hd>0){g.strokeStyle='#d2001a';g.lineWidth=3;FLOW.forEach((P,i)=>{const h=cl(hd*1.25-Math.abs(i-2)*.05);strokePart(P,i==2?0:Math.max(0,h-.55),h)})}
  }
  // stem: runs right, turns up, becomes the stick
  if(f>=1968){const fade=1-pr(f,2076,2090);if(fade>0){g.save();g.globalAlpha=fade;g.strokeStyle='#e0000a';g.lineWidth=3.4/Math.sqrt(S);g.shadowColor='rgba(255,0,20,.7)';g.shadowBlur=10;
    strokePart(STEM_H,0,pr(f,1968,1989));if(f>=1988){const yh=Math.max(TY,cy+lerp(250,60,pr(f,1988,1998)));g.beginPath();g.moveTo(4400,292);g.lineTo(4400,Math.min(292,yh));g.stroke()}g.restore()}}
  // ---------- S10 squircle, dot ring (w .9), gradient tile (far, w .8)
  if(f>=2022&&f<2216){const pop=back(pr(f,2026,2037)),al=pr(f,2070,2088),rot=Math.PI/2*ENTER(pr(f,2160,2198))+Math.sin(f*.04)*.02;
    if(al>0){const kf=Math.pow(S,-.2),rg=-Math.PI/2*ENTER(pr(f,2160,2198));
      g.save();g.translate(TX,TY);g.scale(kf,kf);g.rotate(rg);g.globalAlpha=al;g.beginPath();g.roundRect(-150,-235,480,470,150);const gr=g.createLinearGradient(-150,0,330,0);gr.addColorStop(0,'rgba(123,0,4,0)');gr.addColorStop(.45,'rgba(123,0,4,.35)');gr.addColorStop(1,'rgba(214,0,6,.98)');g.fillStyle=gr;g.fill();g.restore();
      const kr=Math.pow(S,-.1);g.save();g.translate(TX,TY);g.scale(kr,kr);g.rotate((f-2064)*.004);
      for(let i=0;i<24;i++){const a=i/24*6.283,far=i%2;g.save();g.globalAlpha=al*(far?.5:1)*cl((al*14-i*.4));blurOn(far?2.2:0);g.fillStyle=far?'#b00008':'#f00008';g.beginPath();g.arc(Math.cos(a)*134,Math.sin(a)*134,far?9:7,0,7);g.fill();g.restore()}
      g.restore();g.filter='none'}
    g.save();g.shadowColor='rgba(222,0,3,.6)';g.shadowBlur=24;sqFill(TX,TY,80*pop,rot,RED);g.restore()}
  g.restore();
  // ---------- screen layer: closing lines and lockup
  if(f>=2198&&f<2352){const col='#d2000f';const lx=ksm([[2262,-150],[2275,110],[2300,1540],[2318,1690],[2330,1620],[2340,1075],[2350,-160]],f)[1];g.save();
    g.save();if(f>=2322){g.beginPath();g.rect(0,0,Math.max(0,lx),H);g.clip()}wordsRise(COPY.every,960,536,68,col,f,2200,3,30,520);g.restore();
    // lens squircle rolls across the line (near plane): magnifies and softens what is under it
    if(f>=2260&&f<2352){const R=100,rr2=lx*.0035;g.save();sqPath(lx,536,R,rr2);g.save();g.clip();
      const rg=g.createRadialGradient(lx-20,516,10,lx,536,R*1.3);rg.addColorStop(0,'rgba(140,0,22,.8)');rg.addColorStop(1,'rgba(80,0,20,.8)');g.fillStyle=rg;g.fillRect(lx-R*1.5,536-R*1.5,R*3,R*3);
      g.translate(lx,536);g.scale(1.35,1.35);g.translate(-lx,-536);blurOn(2.5);if(f<2322)wordsRise(COPY.every,960,536,68,'#ff2a2a',f,2200,3,30,520);g.restore();g.filter='none';
      g.strokeStyle='rgba(255,70,70,.55)';g.lineWidth=2.5;g.stroke();g.restore()}
    g.restore();g.filter='none'}
  if(f>=2344&&f<2396){const ex=EXIT(pr(f,2383,2393));g.save();g.globalAlpha=1-ex;g.translate(0,-70*ex);if(ex>0)blurOn(ex*10);wordsLand(COPY.smart,960,536,82,'#d2000f',f,2346,5,{spread:.6,tight:34,dx:40});g.restore();g.filter='none'}
  if(f>=2386){const gl=1+.03*pr(f,2420,2523);g.save();g.translate(960,540);g.scale(gl,gl);g.translate(-960,-540);
    const sl=ENTER(pr(f,2404,2422));font(700,78);const bw=g.measureText(COPY.brand).width;const wx=lerp(936,872,sl);
    // "is on" (red) slides under the badge
    g.save();g.globalAlpha=1-pr(f,2408,2418);clipWord(COPY.ison,lerp(900,800,sl),540,72,'#d2000f',C_RISE(pr(f,2388,2400)),0,'right');g.restore();
    font(700,78);g.save();g.beginPath();g.rect(0,440,W,170);g.clip();g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';const ws=lerp(1.8,1,eo(pr(f,2390,2407)));g.translate(wx,543);g.scale(ws,ws);g.fillText(COPY.brand,0,(1-C_RISE(pr(f,2388,2400)))*100);g.restore();
    const bp=pr(f,2408,2424);if(bp>0){const sc=C_POP(bp);logoBadge(812,540,40*sc,-.5*(1-eo(bp)),pr(f,2412,2428))}
    g.save();g.globalAlpha=.85;font(500,19);g.letterSpacing='0px';g.textAlign='left';g.textBaseline='middle';const tg=COPY.tag,n=Math.floor(tg.length*pr(f,2424,2444));g.fillStyle='#fff';g.fillText(tg.slice(0,n),874,592);g.restore();
    g.save();g.globalAlpha=.55*eo(pr(f,2436,2452));COPY.foot.forEach((l,i)=>{font(400,16);g.letterSpacing='0px';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e06a6a';g.fillText(l,960,944+i*24)});g.restore();
    g.restore()}
}
