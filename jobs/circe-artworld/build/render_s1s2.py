#!/usr/bin/env python3
"""circe-artworld preview renderer, S1-S2 (ref f0-119). Frame = pure function of f (reference frame index).
usage: python3 -I render_s1s2.py <job_dir> <out_frames_dir> [--w 960]
Camera, durations and dup pattern are read from director/frames.json (measured on the reference)."""
import sys, os, json, math, random, argparse
from PIL import Image, ImageDraw, ImageFilter, ImageChops
ap=argparse.ArgumentParser(); ap.add_argument('job'); ap.add_argument('out'); ap.add_argument('--w',type=int,default=960)
a=ap.parse_args(); W=a.w; H=W*9//16; K=W/476.0   # K = our px per reference panel px
R=json.load(open(os.path.join(a.job,'director/frames.json')))
A=os.path.join(a.job,'assets/flow')
os.makedirs(a.out,exist_ok=True)
PAPER=(241,240,236); INK=(18,17,16)

import numpy as np
def unsparkle(im):
    """remove the Flow/Gemini sparkle. Measured on the 2560x1440 Flow stills: a 4-point star, astroid |x|^.7+|y|^.7<=R^.7,
    R=48px, centre 193+48 px in from the right and bottom edges (scales with width).
    1) detect: search +-0.25%w around the expected spot (inside-minus-ring luma contrast); else keep the expected spot.
    2) fill: try source offsets in 7 directions at 2..4 radii, score by ring match (RGB SSD + variance mismatch),
       copy the best with the ring mean-colour shift, feathered."""
    w,h=im.size; s=w/2560.0; R=48*s; P=.7
    a=np.asarray(im.convert('RGB')).astype(np.float32); g=a.mean(2)
    ex,ey=w-(193+48)*s+.5*s, h-(193+48)*s+.5*s
    r=int(R*1.6); yy,xx=np.mgrid[-r:r+1,-r:r+1]
    star=(np.abs(xx)**P+np.abs(yy)**P)<=R**P; ring0=((np.abs(xx)**P+np.abs(yy)**P)<=(R*1.35)**P)&~star
    best=(-1e9,ex,ey); sr=max(2,int(.0025*w))
    for cy in range(int(ey)-sr,int(ey)+sr+1):
        for cx in range(int(ex)-sr,int(ex)+sr+1):
            win=g[cy-r:cy+r+1,cx-r:cx+r+1]
            if win.shape!=star.shape: continue
            sc=win[star].mean()-win[ring0].mean()
            if sc>best[0]: best=(sc,cx,cy)
    cx,cy=(best[1],best[2]) if best[0]>4 else (int(round(ex)),int(round(ey)))
    rr=int(R*1.9); Y,X=np.mgrid[-rr:rr+1,-rr:rr+1]; dd=np.abs(X)**P+np.abs(Y)**P
    m=Image.fromarray(((dd<=R**P)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2*int(4*s)+1)) \
        .filter(ImageFilter.GaussianBlur(3*s))
    m=np.asarray(m).astype(np.float32)/255.
    hard=m>0.02; ring=(np.asarray(Image.fromarray((hard*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2*int(14*s)+1)))>0)&~hard
    def patch(x,y):
        if x-rr<0 or y-rr<0 or x+rr+1>w or y+rr+1>h: return None
        return a[y-rr:y+rr+1,x-rr:x+rr+1]
    tgt=patch(cx,cy)
    if tgt is None: return im
    tr=tgt[ring]; cands=[]
    for ux,uy in ((-1,0),(0,-1),(-.7,-.7),(-.7,.7),(.7,-.7),(1,0),(0,1)):
        for k in (2,2.5,3,3.5,4):
            sx,sy=int(round(cx+ux*k*R)),int(round(cy+uy*k*R)); src=patch(sx,sy)
            if src is None: continue
            if abs(sx-cx)<2*R and abs(sy-cy)<2*R: continue
            sr_=src[ring]; sc=((sr_-tr)**2).mean()+3*((sr_.std(0)-tr.std(0))**2).sum()
            cands.append((sc,src))
    if not cands: return im
    sc,src=min(cands,key=lambda c:c[0])
    fill=np.clip(src+(tr.mean(0)-src[ring].mean(0)),0,255)
    out=a.copy(); out[cy-rr:cy+rr+1,cx-rr:cx+rr+1]=tgt*(1-m[...,None])+fill*m[...,None]
    return Image.fromarray(out.round().astype(np.uint8))

def img(name, tint=(180,160,130)):
    for ext in ('.jpg','.png'):
        p=os.path.join(A,name+ext)
        if os.path.exists(p): return unsparkle(Image.open(p).convert('RGB'))
    im=Image.new('RGB',(1920,1080),tint); d=ImageDraw.Draw(im)   # stand-in until Flow output arrives
    for i in range(0,1080,6): d.line([(0,i),(1920,i)],fill=tuple(max(0,c-int(30*i/1080)) for c in tint))
    d.text((40,40),'STAND-IN '+name,fill=(0,0,0)); return im

def cam(src, scale, cx=0.5, cy=0.5, dx=0, dy=0):
    """crop src around (cx,cy) at zoom 'scale' (1 = fit width), shift dx,dy in output px"""
    sw,sh=src.size; base=max(W/sw,H/sh)*scale
    nw,nh=int(sw*base),int(sh*base); im=src.resize((nw,nh),Image.LANCZOS)
    x=int(cx*nw-W/2-dx); y=int(cy*nh-H/2-dy); x=min(max(x,0),nw-W); y=min(max(y,0),nh-H)
    return im.crop((x,y,x+W,y+H))

def hblur(im, px):
    if px<=0: return im
    acc=None; n=max(3,int(px/3))
    for i in range(n):
        s=int(-px/2+px*i/(n-1)); sh=ImageChops.offset(im,s,0)
        acc=sh if acc is None else Image.blend(acc,sh,1/(i+1))
    return acc

def vignette(im, k):
    if k<=0: return im
    m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
    d.ellipse((-W*0.15,-H*0.25,W*1.15,H*1.25),fill=255); m=m.filter(ImageFilter.GaussianBlur(W*0.12))
    dark=Image.blend(im,Image.new('RGB',(W,H),(20,14,10)),k)
    return Image.composite(im,dark,m)

# ---------- S1: ink mark ">_" (ours; the reference ident is not reused) ----------
def ink_frame(f):
    im=Image.new('RGB',(W,H),PAPER); d=ImageDraw.Draw(im); rnd=random.Random(f)
    P=lambda x,y:(x*K,y*K)
    cx,cy=237,135
    if f<3 or f>=47: return im
    if f<9:   # specks
        s=1+ (f-3)*0.8
        for x0 in (232,262):
            d.line([P(x0,156),P(x0+1,156+s*2.5)],fill=INK,width=max(2,int(1.6*K)))
        return im.filter(ImageFilter.GaussianBlur(0.4*K))
    if f<17:  # diagonal strokes shooting down-left + flag forming
        t=(f-9)/8
        L=40+50*t
        lay=Image.new('RGB',(W,H),PAPER); dl=ImageDraw.Draw(lay)
        dl.line([P(250,140),P(250-L*0.6,140+L*0.75)],fill=INK,width=int((2+3*t)*K))
        dl.polygon([P(244,150),P(256,140),P(252,156)],fill=INK)
        if f>=13: dl.line([P(262,128+6*(1-t)),P(280,128),P(280,134)],fill=INK,width=int(3*K))
        lay=lay.filter(ImageFilter.GaussianBlur(0.6*K))
        halo=hblur(lay.filter(ImageFilter.GaussianBlur(5*K)),int(30*K))
        return ImageChops.darker(hblur(lay,int(10*K*(1-t)+4)),Image.blend(Image.new('RGB',(W,H),PAPER),halo,0.6))
    if f<23:  # bracket + pixel-stair glitch
        t=(f-17)/6
        d.line([P(228,150),P(220,160)],fill=INK,width=int(4*K))
        x=262+10*t
        for i in range(8):
            ox=(rnd.randint(-2,2) if f>=20 else 0)*K*2*(i%3)
            d.rectangle([P(x,118+i*9)[0]+ox,P(x,118+i*9)[1],P(x+4,127+i*9)[0]+ox,P(x+4,127+i*9)[1]],fill=INK)
        d.line([P(x-14,118),P(x+4,118)],fill=INK,width=int(3*K))
        return im.filter(ImageFilter.GaussianBlur(0.5*K))
    if f<27:  # collapse to centre
        t=(f-23)/4; s=1.6-0.6*t
        lay=Image.new('RGB',(W,H),PAPER); dl=ImageDraw.Draw(lay)
        Q=lambda x,y:P(cx+(x-cx)*s,cy+(y-cy)*s)
        dl.line([Q(222,121),Q(234,134),Q(222,147)],fill=INK,width=int(4*K))
        dl.line([Q(238,151),Q(254,151)],fill=INK,width=int(4*K))
        return hblur(lay.filter(ImageFilter.GaussianBlur((1.5-t)*K)),int(6*K*(1-t)))
    # f27-46: locked ">_" 32x36 ref px, slow erode (ink area 600 -> 497 measured)
    e=1-0.17*max(0,f-28)/18
    w=int(4.6*K*e)
    d.line([P(221,118),P(235,135),P(221,152)],fill=INK,width=w,joint='curve')
    d.line([P(239,152),P(253,152)],fill=INK,width=w)
    return im.filter(ImageFilter.GaussianBlur(0.35*K))

# ---------- S2 ----------
def ring(f):
    """lens ring passing right->left: f49 warm streak, f50 core left + grey torus, f52 core right, f53 exit"""
    im=Image.new('RGB',(W,H),(4,4,5))
    #        core x, core r, torus x, torus r, blur
    P_={49:(-0.10,0.55,0.05,0.95,60),50:(0.12,0.62,0.55,1.05,6),52:(0.62,0.33,0.62,0.60,14),53:(1.05,0.35,1.05,0.55,40)}[f]
    cx,cr,tx,tr,bl=P_
    m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
    T=tr*H; d.ellipse((tx*W-T,H/2-T,tx*W+T,H/2+T),fill=150)
    T2=T*0.62; d.ellipse((tx*W-T2,H/2-T2,tx*W+T2,H/2+T2),fill=0)
    C=cr*H; d.ellipse((cx*W-C,H/2-C,cx*W+C,H/2+C),fill=255)
    m=m.filter(ImageFilter.GaussianBlur(H*0.06))
    tone=(232,226,214) if f==49 else (226,230,234)
    im=Image.composite(Image.new('RGB',(W,H),tone),im,m)
    if f==49: im=Image.composite(im,Image.new('RGB',(W,H),(4,4,5)),Image.linear_gradient('L').rotate(90).resize((W,H)))
    r_,g_,b_=im.split()
    im=Image.merge('RGB',(ImageChops.offset(r_,int(5*K),0),g_,ImageChops.offset(b_,-int(5*K),0)))
    return hblur(im,int(bl*K))

STROBE=[(85,'s2_hands_plaster'),(88,'s2_hands_pencil'),(90,'s2_hands_engraving'),(93,'s2_hands_popart'),
        (95,'s2_hands_swirl'),(98,'s2_hands_photo'),(100,'s2_hands_sky'),(103,'s2_hands_bronze'),(105,'s2_hands_fresco_b')]
def zcum(a_,b_):   # cumulative measured zoom between frames, clamped estimates (0.9/1.1 = blur, skip)
    s=1.0
    for r in R[a_+1:b_+1]:
        z=r.get('zoom',1.0)
        if 0.9<z<1.1: s*=z
    return s

FIG=img('s2_figure_opt1'); HANDS=img('s2_hands_fresco_opt1'); WIDE=img('s2_wide_fresco_opt1')
V={n:img(n+'_opt1') for _,n in STROBE}
H0=1/zcum(72,83)            # hands start this much tighter, end at 1.0

def s2_frame(f):
    if f<54: return ring(f)
    if f==54: return hblur(cam(WIDE,1.3,0.72,0.45),int(60*K))
    if f<70:
        s=zcum(55,f); dx=sum(R[i].get('dx',0) for i in range(67,f+1))*K if f>=67 else 0
        return cam(FIG,1.0*s,0.45,0.5,dx=dx)
    if f<85:
        s=H0*zcum(72,min(f,83)); fr=cam(HANDS,s,0.5,0.5)
        return hblur(fr,int(8*K)) if f in(70,71) else fr
    if f<108:
        n=[n for g,n in STROBE if g<=f][-1]; return cam(V[n],1.0,0.5,0.5)
    # pull-back to the wide fresco with vignette (f108-119)
    s=1.75*zcum(110,f) if f>=110 else 1.9
    fr=cam(WIDE,s,0.5,0.5)
    if f<110: fr=fr.filter(ImageFilter.GaussianBlur((4 if f==108 else 7)*K))
    return vignette(fr,min(0.62,0.25+0.06*(f-108)))

prev=None
for f in range(0,120):
    if R[f].get('dup') and prev is not None: fr=prev
    else: fr=ink_frame(f) if f<49 else s2_frame(f)
    fr.save(os.path.join(a.out,f'{f:04d}.png')); prev=fr
print('frames',a.out)
