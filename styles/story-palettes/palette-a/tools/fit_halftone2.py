import json, subprocess, sys, shutil, numpy as np, cv2
B='[path]'; CF=sys.argv[1]; iters=int(sys.argv[2])
secs=[(1,0,20),(2,36,72),(3,73,93),(4,94,118),(5,119,154),(6,155,194),(7,195,241),(8,242,288),(9,289,326),(10,327,350),(11,351,405)]
yy,xx=np.mgrid[-64:64,-64:64]; rr=np.hypot(yy,xx); ring=(rr>128/4.3)&(rr<128/2.7)
win=np.hanning(128)[:,None]*np.hanning(128)[None]
def band(p, ours):
    g=cv2.imread(p,0)
    if ours: g=cv2.resize(g,(720,1280),interpolation=cv2.INTER_AREA)
    g=g.astype(float); tot=0
    for (x,y) in [(150,300),(450,300),(150,800),(450,800),(300,1050)]:
        c=g[y:y+128,x:x+128]; c=c-cv2.GaussianBlur(c,(0,0),3)
        F=np.abs(np.fft.fftshift(np.fft.fft2(c*win))); v=F[ring]; tot+=(np.sort(v)[-4:].mean()-np.median(v))/(g[y:y+128,x:x+128].mean()+20)
    return tot/5
mid=lambda a,b:[a+(b-a)//3,a+2*(b-a)//3]
frames=sorted({f for _,a,b in secs for f in mid(a,b)})
ref={sid:np.mean([band(f'/tmp/r1/reff/f{f:04d}.png',False) for f in mid(a,b)]) for sid,a,b in secs}
for it in range(iters):
    c=json.load(open(B+CF)); g=c.setdefault('grade',{})
    shutil.rmtree('/tmp/r1/hfit',ignore_errors=True)
    subprocess.run(f"cd /tmp/r1/run && ROOT={B} node render.mjs /tmp/r1/hfit --content {CF} --frames "+','.join(f'{(f+.01)/15:.4f}' for f in frames),shell=True,capture_output=True)
    for sid,a,b in secs:
        o=np.mean([band(f'/tmp/r1/hfit/f{f:04d}.png',True) for f in mid(a,b)]); p=g.setdefault(str(sid),{})
        cur=p.get('ht',0)
        new = .3 if cur==0 else cur*(ref[sid]/max(o,1e-3))**1.0
        p['ht']=round(float(np.clip(new,0,3)),3); print(it,sid,'ref',round(ref[sid],1),'ours',round(o,1),'ht',cur,'->',p['ht'])
    json.dump(c,open(B+CF,'w'),indent=1)
