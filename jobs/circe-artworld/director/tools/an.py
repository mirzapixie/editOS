import numpy as np, glob, json, wave
from PIL import Image
fs=sorted(glob.glob('/tmp/pf/f*.png'))
def load(p,s=1.0):
    im=Image.open(p).convert('RGB'); return im
def gray(im,w=238,h=135): return np.asarray(im.convert('L').resize((w,h),Image.BILINEAR)).astype(np.float32)
def phase(a,b):
    A=np.fft.fft2(a-a.mean()); B=np.fft.fft2(b-b.mean())
    R=A*np.conj(B); R/=np.abs(R)+1e-6; r=np.fft.ifft2(R).real
    y,x=np.unravel_index(np.argmax(r),r.shape); pk=r.max()
    h,w=a.shape
    if y>h//2:y-=h
    if x>w//2:x-=w
    return x,y,pk
def zoom_est(a,b):
    # scale s such that b ~ a scaled by s about centre (b = next frame)
    h,w=a.shape; best=(1.0,-1)
    ca=a[h//6:-h//6,w//6:-w//6]
    for s in np.arange(0.90,1.101,0.005):
        im=Image.fromarray(b).resize((int(round(w/s)),int(round(h/s))),Image.BILINEAR)
        bb=np.asarray(im); H,W=bb.shape; y0=(H-h)//2+h//6; x0=(W-w)//2+w//6
        cb=bb[y0:y0+ca.shape[0],x0:x0+ca.shape[1]]
        if cb.shape!=ca.shape: continue
        x=ca-ca.mean(); y=cb-cb.mean(); c=(x*y).sum()/np.sqrt((x*x).sum()*(y*y).sum()+1e-6)
        if c>best[1]: best=(s,c)
    return best
rows=[]; prev=None; prevrgb=None
for i,p in enumerate(fs):
    im=load(p); rgb=np.asarray(im.resize((119,68))).astype(np.float32)
    g=gray(im); hsv=np.asarray(im.resize((119,68)).convert('HSV')).astype(np.float32)
    r={'f':i,'t':round(i*1001/30000,3),'luma':round(float(g.mean()),1),'sat':round(float(hsv[...,1].mean()),1),
       'rgb':'#%02x%02x%02x'%tuple(int(v) for v in rgb.reshape(-1,3).mean(0)),
       'sharp':round(float(np.abs(np.diff(g,axis=1)).mean()),2)}
    if prev is not None:
        d=float(np.abs(g-prev).mean()); r['diff']=round(d,2); r['dup']=d<0.6
        x,y,pk=phase(prev,g); r['dx']=int(x)*2; r['dy']=int(y)*2; r['pk']=round(float(pk),3)
        s,c=zoom_est(prev,g); r['zoom']=round(float(s),3); r['zc']=round(float(c),3)
    rows.append(r); prev=g
json.dump(rows,open('/mnt/project-files/breakdowns/wa_20261213_0103/frames.json','w'))
# audio onsets
w=wave.open('/tmp/a.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
sr=16000; hop=int(sr*1001/30000)
e=np.array([np.sqrt((a[i*hop:(i+1)*hop]**2).mean()+1e-12) for i in range(len(a)//hop)])
db=20*np.log10(e+1e-9)
# spectral flux onset
win=1024; fl=[]; prevS=None
for i in range(len(a)//hop):
    seg=a[i*hop:i*hop+win]
    if len(seg)<win: seg=np.pad(seg,(0,win-len(seg)))
    S=np.abs(np.fft.rfft(seg*np.hanning(win)))
    fl.append(0 if prevS is None else float(np.maximum(S-prevS,0).sum())); prevS=S
fl=np.array(fl); th=np.median(fl)+1.5*fl.std()
on=[i for i in range(1,len(fl)-1) if fl[i]>th and fl[i]>=fl[i-1] and fl[i]>=fl[i+1]]
json.dump({'db':[round(float(x),1) for x in db],'onsets':on,'flux':[round(float(x),2) for x in fl]},open('/mnt/project-files/breakdowns/wa_20261213_0103/audio.json','w'))
print(len(rows),'onsets',on)
