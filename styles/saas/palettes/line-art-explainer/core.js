// pin6 recreate. Frame = pure function of f (reference frame, 25 fps, 0..2523). Canvas 1920x1080.
// Camera-motion skill kit: one world + camera per scene, bezier kit, measured LUTs, glide on holds, depth weights, motion blur, finish pass.
// Skill frame counts are for 30 fps: multiply by 25/30 here.
const W=1920,H=1080,cv=document.getElementById('c'),out=cv.getContext('2d');
const COPY=KIT.copy({ // GUESSED copy: editable slots
  brand:'editOS',
  claim:['is','the','first','Claude-powered','editing','studio','for','creators'],
  connect:'We directly connect raw footage to finished reels',
  l1:'cost', l2:'complexity', l3:['traditional','editing'], l4:['reels','ready','every','week'],
  badge:['faster','edits','at','a','lower','cost'],
  pill:'Upload',
  t7a:'Only your best takes and strongest hooks',
  t7b:'are picked and cut into a story first edit',
  shelf:'helps creators stay consistent',
  grid:'and build a library of reels',
  c1:['When','an','edit','is','fully','approved'],
  c2:'captions, b-roll and sound design',
  c3:['which','editOS','delivers','ready','to','post'],
  every:['It’s','an','editing','studio','that','works','for','everyone'],
  smart:['The','smart','edit'], ison:'is on',
  tag:'a Claude-powered editing studio',
  foot:['Concept film for editOS. All copy is placeholder.','Motion study after a Pinterest reference.']
});
KIT.accentShift('#de0003');
const RED='#de0003',BG='#3a0013',LRED='#d0061f',CREAM='#e1e2d4',DRED='#7b0004';
const ASSETS=['01','02','03','04','05','06','07','08','09','10','11'];
const IM={};
// Pinterest images are shown as red duotone tiles: grey -> multiply red -> lifted on the maroon
function duo(im){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');
  x.filter='grayscale(1) contrast(1.25) brightness(1.05)';x.drawImage(im,0,0);x.filter='none';
  x.globalCompositeOperation='multiply';x.fillStyle='#e00008';x.fillRect(0,0,c.width,c.height);
  x.globalCompositeOperation='lighten';x.fillStyle='#3a0013';x.fillRect(0,0,c.width,c.height);return c}
const load=(k,src)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=duo(i);r()};i.onerror=()=>r();i.src=src});
window.ready=(async()=>{await Promise.all([document.fonts.load('500 40px Inter'),document.fonts.load('700 40px Inter'),document.fonts.load('400 40px Inter'),
  ...ASSETS.map((a,i)=>load('a'+i,KIT.asset('image_'+a,'../../assets/samples/sample_'+a+'.jpg')))]);})();
const SC=document.createElement('canvas');SC.width=W;SC.height=H;const g=SC.getContext('2d');
const AC=document.createElement('canvas');AC.width=W;AC.height=H;const ax=AC.getContext('2d');
const QC=document.createElement('canvas');QC.width=W/4;QC.height=H/4;const qx=QC.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const pr=(f,a,b)=>cl((f-a)/(b-a));
const lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-t,3), eo5=t=>1-Math.pow(1-t,5), ei=t=>t*t*t, eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const back=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,axx=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  return u=>{u=cl(u);let t=u;for(let i=0;i<8;i++){const x=((axx*t+bx)*t+cx)*t-u;const d=(3*axx*t+2*bx)*t+cx;if(Math.abs(d)<1e-6)break;t-=x/d}t=cl(t);return ((ay*t+by)*t+cy)*t}}
const MOVE=bez(.85,0,.15,1),ENTER=bez(.5,0,0,1),SNAP=bez(.16,1,.3,1),EXIT=bez(.7,0,.84,0);
function LUT(a){const n=a.length-1,d=[];for(let i=0;i<n;i++)d.push(a[i+1]-a[i]);
  const m=[d[0]];for(let i=1;i<n;i++)m.push(d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2);m.push(d[n-1]);
  return u=>{u=cl(u);const x=u*n,i=Math.min(n-1,Math.floor(x)),s=x-i,s2=s*s,s3=s2*s;
    return (2*s3-3*s2+1)*a[i]+(s3-2*s2+s)*m[i]+(-2*s3+3*s2)*a[i+1]+(s3-s2)*m[i+1]}}
const C_WHIP=LUT([0,.10,.26,.52,1]),C_PUSH=LUT([0,.09,.35,.58,.72,.83,.88,.92,.97,1]),C_CRASH=LUT([0,.41,.74,.79,.80,.9,1]),
 C_PULL=LUT([0,.13,.26,.36,.45,.54,.61,.68,.73,.79,.83,.88,.91,.95,.97,.99,1]),
 C_SETTLE=LUT([0,.37,.68,.68,.83,.93,1.02,1.08,1.11,1.13,1.14,1.15,1.15,1.11,1.10,1.05,1.04,1]),
 C_VERB=LUT([0,.12,.18,.26,.39,.54,.76,1]),
 C_WORD=LUT([0,.75,.95,1]),C_RISE=LUT([0,.55,.83,.95,.98,.995,1]),C_OPEN=LUT([0,.5,.85,1]),
 C_COLLAGE=LUT([0,.38,.64,.80,.91,.91,.93,.95,.99,1.01,1.02,1.02,1.02,1.01,1]),
 C_CARDIN=LUT([0,.11,.11,.53,.99,1.08,1.11,1.15,1.12,1.10,1.09,1.07,1.06,1.05,1.03,1]),
 C_REVEAL=LUT([0,0,0,0,0,0,.07,.21,.30,.40,.48,.58,.63,.73,.80,.83,.87,.90,.92,.94,.96,.97,.98,.99,1]),
 C_POP=LUT([.435,.62,.74,.84,.896,.93,.954,.981,1]);
const spring=(t,w,z)=>t<=0?0:1-Math.exp(-z*w*t)*Math.cos(w*Math.sqrt(1-z*z)*t);
const FPS=25, sp=(f,f0,w,z)=>spring((f-f0)/FPS,w,z);
// smooth (monotone Hermite) keyframes: K=[[f,v0,v1..],...]
function ksm(K,f){let i=0;while(i<K.length-2&&f>K[i+1][0])i++;const A=K[i],B=K[i+1],u=cl((f-A[0])/(B[0]-A[0]));const P0=K[Math.max(0,i-1)],P3=K[Math.min(K.length-1,i+2)];
  return A.map((v,j)=>{if(j==0)return f;const d=B[j]-v;let m0=i>0?(B[j]-P0[j])/(B[0]-P0[0])*(B[0]-A[0]):d,m1=i<K.length-2?(P3[j]-v)/(P3[0]-A[0])*(B[0]-A[0]):d;
    if((v-P0[j])*d<=0&&i>0)m0=0;if((P3[j]-B[j])*d<=0&&i<K.length-2)m1=0;const s2=u*u,s3=s2*u;return (2*s3-3*s2+1)*v+(s3-2*s2+u)*m0+(-2*s3+3*s2)*B[j]+(s3-s2)*m1})}
function klin(K,f){let i=0;while(i<K.length-2&&f>K[i+1][0])i++;const A=K[i],B=K[i+1],u=cl((f-A[0])/(B[0]-A[0]));return A.map((v,j)=>v+(B[j]-v)*u)}
// camera: screen = (world-(cx,cy))*s + centre
function camera(s,cx,cy){g.translate(W/2,H/2);g.scale(s,s);g.translate(-cx,-cy)}
const font=(w,s)=>{g.font=w+' '+s+'px Inter';g.letterSpacing=(-s*.035).toFixed(2)+'px'};
const blurOn=px=>{g.filter=px>.6?`blur(${px.toFixed(1)}px)`:'none'};
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
// ---------- polylines (stroke draw-on by arc length)
function plen(P){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return L}
function pathPart(P,a,b){if(b<=a)return false;const L=P._L||(P._L=plen(P)),T=L[L.length-1],la=a*T,lb=b*T;let st=false;
  for(let i=1;i<P.length;i++){if(L[i]<la||L[i-1]>lb)continue;const sg=L[i]-L[i-1]||1,u0=cl((la-L[i-1])/sg),u1=cl((lb-L[i-1])/sg);
    if(!st){g.moveTo(lerp(P[i-1][0],P[i][0],u0),lerp(P[i-1][1],P[i][1],u0));st=true}g.lineTo(lerp(P[i-1][0],P[i][0],u1),lerp(P[i-1][1],P[i][1],u1))}return st}
function strokePart(P,a,b){g.beginPath();if(pathPart(P,a,b))g.stroke()}
function ptAt(P,u){const L=P._L||(P._L=plen(P)),T=L[L.length-1],l=cl(u)*T;let i=1;while(i<P.length-1&&L[i]<l)i++;const sg=L[i]-L[i-1]||1,k=(l-L[i-1])/sg;
  return [lerp(P[i-1][0],P[i][0],k),lerp(P[i-1][1],P[i][1],k),Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0])]}
const arc=(cx,cy,r,a0,a1,n=48)=>Array.from({length:n+1},(_,i)=>{const a=lerp(a0,a1,i/n);return [cx+r*Math.cos(a),cy+r*Math.sin(a)]});
function rrp(x,y,w,h,r,n=10){const P=[];const c=[[x+w-r,y+r,-Math.PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,Math.PI/2],[x+r,y+r,Math.PI]];
  P.push([x+r,y]);for(const [cx,cy,a0] of c)for(let i=0;i<=n;i++){const a=a0+i/n*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}P.push([x+r,y]);return P}
const rotP=(P,cx,cy,a)=>P.map(([x,y])=>{const dx=x-cx,dy=y-cy,c=Math.cos(a),s=Math.sin(a);return [cx+dx*c-dy*s,cy+dx*s+dy*c]});
// motif: the squircle (a rounded video frame). The reference's motif is a hexagon, which is its brand shape, so it is not copied.
function sqPath(cx,cy,R,rot=0,sx=1){g.save();g.translate(cx,cy);g.rotate(rot);g.scale(sx,1);g.beginPath();g.roundRect(-R,-R,2*R,2*R,R*.46);g.restore()}
function sqFill(cx,cy,R,rot,col,sx=1){sqPath(cx,cy,R,rot,sx);g.fillStyle=col;g.fill()}
function sqStroke(cx,cy,R,rot,col,lw,sx=1){sqPath(cx,cy,R,rot,sx);g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
// editOS E glyph, drawn flat inside a badge of radius R (p = draw-on 0..1)
function eGlyph(cx,cy,R,p,col='#fff'){g.save();g.translate(cx,cy);g.fillStyle=col;const t=R*.2,x0=-R*.4,h=R*1.04;
  const a=cl(p*2.2),b1=cl(p*2.2-.5),b2=cl(p*2.2-.8),b3=cl(p*2.2-1.1);
  if(a>0){rr(x0,-h/2,t,h*a,t*.3);g.fill()}
  if(b1>0){rr(x0,-h/2,R*.82*eo(b1),t,t*.3);g.fill()}
  if(b2>0){rr(x0,-t/2,R*.62*eo(b2),t,t*.3);g.fill()}
  if(b3>0){rr(x0,h/2-t,R*.82*eo(b3),t,t*.3);g.fill()}
  g.restore()}
// ---------- backgrounds (parallax weight .6-.7)
function darkBG(f,s=1,px=0,py=0){g.fillStyle=BG;g.fillRect(0,0,W,H);
  const k=Math.pow(s,.6);g.save();g.translate(W/2,H/2);g.scale(k,k);g.translate(-W/2,-H/2);
  const bx=W*.5+((-px*.6)%2400)*.15, by=H*.5-py*.04;
  const r=g.createRadialGradient(bx,by,0,bx,by,1100);r.addColorStop(0,'rgba(110,0,24,.30)');r.addColorStop(1,'rgba(58,0,19,0)');g.fillStyle=r;g.fillRect(-W,-H,W*3,H*3);g.restore()}
// far field: soft red streaks that drift past (weight .6, blurred)
function streaks(f,px,py,al=1,n=7){g.save();blurOn(10);for(let i=0;i<n;i++){const w=300+rnd(i+3)*900,y=H*(.12+.8*rnd(i*7+1)),sp=.55+.35*rnd(i*5+2);
    let x=((rnd(i*3+9)*5200-px*sp)%5200+5200)%5200-1600;const yy=y-py*sp;
    const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(200,0,10,0)');gr.addColorStop(.5,`rgba(200,0,10,${(.22*al).toFixed(3)})`);gr.addColorStop(1,'rgba(200,0,10,0)');
    g.fillStyle=gr;g.fillRect(x,yy-5,w,10)}g.restore();g.filter='none'}
function txt(t,x,y,size,col,o={}){font(o.w||500,size);g.textAlign=o.al||'center';g.textBaseline='middle';g.fillStyle=col;g.fillText(t,x,y)}
// a line of words; returns [{w,x(center)}] laid out centred on cx
function layout(words,size,weight=500,gap=.27){font(weight,size);const ws=words.map(w=>g.measureText(w).width),sp=size*gap,tot=ws.reduce((a,b)=>a+b,0)+sp*(words.length-1);
  let x=-tot/2;return words.map((w,i)=>{const o={w,x:x+ws[i]/2,ww:ws[i]};x+=ws[i]+sp;return o}).map(o=>(o.tot=tot,o))}
// words land one by one: C_WORD, blur 10->0, x offset, optional spread that tightens
function wordsLand(words,cx,y,size,col,f,f0,step,o={}){const L=layout(words,size,o.weight||500);g.textAlign='center';g.textBaseline='middle';
  const spread=1+(o.spread||0)*(1-ENTER(pr(f,f0,f0+(o.tight||step*words.length+8))));
  L.forEach((d,i)=>{const t0=f0+i*step,wl=C_WORD(pr(f,t0,t0+5));if(wl<=0)return;g.save();g.globalAlpha*=cl(wl*1.3);blurOn((1-wl)*10);g.fillStyle=col;
    g.fillText(d.w,cx+d.x*spread+(1-wl)*(o.dx??50),y);g.restore()});g.filter='none'}
// words rise from below in a staircase (later words lower), settle on the line
function wordsRise(words,cx,y,size,col,f,f0,step,dur=14,drop=260){const L=layout(words,size);g.textAlign='center';g.textBaseline='middle';
  L.forEach((d,i)=>{const t0=f0+i*step,u=pr(f,t0,t0+dur);if(u<=0)return;const e=ENTER(u);g.save();g.globalAlpha*=cl(u*4);blurOn((1-e)*6);g.fillStyle=col;
    g.fillText(d.w,cx+d.x,y+(1-e)*drop);g.restore()});g.filter='none'}
// wipe between worlds: a huge rounded tile rises and turns into place, with a red rim (p 0..1)
function wipe(p,fill,side=1){if(p<=0)return;const e=p;g.save();
  g.translate(W/2+side*lerp(700,0,e),lerp(H+1750,H/2,e));g.rotate(side*lerp(-.62,0,e));
  g.beginPath();g.roundRect(-2100,-1700,4200,3400,420);g.fillStyle=fill;g.fill();g.lineWidth=26;g.strokeStyle=RED;g.stroke();g.restore()}
