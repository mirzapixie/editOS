// ---------- dispatch, wipes between worlds
function wipeShape(p,side){const w=lerp(1100,4400,Math.pow(p,1.5));g.translate(W/2+side*lerp(-160,0,p),lerp(H+1800,H/2,p));g.rotate(-side*lerp(.36,0,p));g.beginPath();g.roundRect(-w/2,-1700,w,3400,lerp(330,430,p))}
function wipeTo(p,side,next){if(p<=0)return;g.save();wipeShape(p,side);g.restore();g.save();g.clip();next();g.restore();
  g.save();wipeShape(p,side);g.lineWidth=28;g.strokeStyle=RED;g.stroke();g.restore()}
const reset=()=>{g.globalAlpha=1;g.filter='none';g.textAlign='left';g.letterSpacing='0px';g.shadowBlur=0;g.shadowOffsetY=0;g.shadowColor='transparent';g.globalCompositeOperation='source-over'};
const wp=(f,a,b)=>{const u=pr(f,a,b);return u*u*(3-2*u)};
function draw(f){g.setTransform(1,0,0,1,0,0);reset();
  if(f<472)sA(f);
  else if(f<486){sA(f);reset();wipeTo(wp(f,472,486),1,()=>{reset();sB(f)})}
  else if(f<885)sB(f);
  else if(f<900){sB(f);reset();wipeTo(wp(f,885,900),1,()=>{reset();sC(f)})}
  else if(f<1754)sC(f);
  else if(f<1768){sC(f);reset();wipeTo(wp(f,1754,1768),1,()=>{reset();sD(f)})}
  else sD(f);}
// the ten sections (reference frames)
const SEC=[0,80,268,474,765,888,1180,1330,1756,1985,2524];
// ---------- motion blur: 8 sub-frames in a half-frame shutter, only while things move fast
const FAST=[[10,24],[70,94],[138,178],[258,276],[376,398],[516,540],[1156,1188],[1304,1332],[1408,1440],[1936,2002],[2068,2092],[2198,2216],[2332,2348]];
const isFast=f=>FAST.some(([a,b])=>f>=a&&f<=b);
const LIGHT=f=>(f>=478&&f<892)||(f>=1760&&f<1980);
const NZ=[0,1,2,3].map(k=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const d=x.createImageData(256,256);
  for(let i=0;i<256*256;i++){const v=Math.floor(rnd(i*1.31+k*977.7)*255);d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}x.putImageData(d,0,0);return c});
// ---------- finish: bloom (soft-light 35% + screen 10%), vignette 10%, grain 7%
function finish(src,f){out.setTransform(1,0,0,1,0,0);out.globalAlpha=1;out.globalCompositeOperation='source-over';out.filter='none';out.drawImage(src,0,0);
  qx.filter='blur(6px)';qx.drawImage(src,0,0,W/4,H/4);
  out.globalCompositeOperation='soft-light';out.globalAlpha=.35;out.drawImage(QC,0,0,W,H);
  out.globalCompositeOperation='screen';out.globalAlpha=.10;out.drawImage(QC,0,0,W,H);
  out.globalCompositeOperation='source-over';out.globalAlpha=1;
  const v=out.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,W*.62);v.addColorStop(0,'rgba(20,0,5,0)');v.addColorStop(1,`rgba(20,0,5,${LIGHT(f)?.035:.10})`);out.fillStyle=v;out.fillRect(0,0,W,H);
  out.globalCompositeOperation='overlay';out.globalAlpha=.07;const n=NZ[f%4],oxn=Math.floor(rnd(f)*256),oyn=Math.floor(rnd(f+9)*256);
  for(let y=-oyn;y<H;y+=256)for(let x=-oxn;x<W;x+=256)out.drawImage(n,x,y);
  out.globalCompositeOperation='source-over';out.globalAlpha=1}
window.renderFrame=(f,nomb)=>{
  if(nomb||!isFast(f)){draw(f);finish(SC,f);return}
  const n=8;ax.setTransform(1,0,0,1,0,0);ax.globalAlpha=1;ax.clearRect(0,0,W,H);
  for(let i=0;i<n;i++){const fs=cl(f-.25+.5*(i+.5)/n,0,2523.999);draw(fs);ax.globalAlpha=1/(i+1);ax.drawImage(SC,0,0)}
  ax.globalAlpha=1;finish(AC,f)};
