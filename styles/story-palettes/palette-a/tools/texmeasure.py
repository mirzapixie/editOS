import cv2, numpy as np, sys, json
secs=[(1,0,20),(2,36,72),(3,73,93),(4,94,118),(5,119,154),(6,155,194),(7,195,241),(8,242,288),(9,289,326),(10,327,350),(11,351,405)]
def load(p): im=cv2.imread(p); return cv2.resize(im,(720,1280),interpolation=cv2.INTER_AREA)
def metrics(im):
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32)
    hp=g-cv2.GaussianBlur(g,(0,0),1.5)
    b=hp[:1280//16*16,:].reshape(80,16,45,16).std(axis=(1,3))
    grain=float(np.percentile(b,25))
    h,w=g.shape; c=g[int(h*.4):int(h*.6),int(w*.4):int(w*.6)].mean()
    corners=np.mean([g[:h//10,:w//8].mean(),g[:h//10,-w//8:].mean(),g[-h//10:,:w//8].mean(),g[-h//10:,-w//8:].mean()])
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    return dict(grain=round(grain,2),vig=round(float(corners/max(c,1)),2),luma=round(float(g.mean()),1),sat=round(float(hsv[...,1].mean()),1),
                rgb=[round(float(im[...,i].mean()),1) for i in (2,1,0)])
out={}
for sid,a,b in secs:
    fr=[a+(b-a)//4,(a+b)//2,a+3*(b-a)//4]
    R=[metrics(load(f'/tmp/r1/reff/f{f:04d}.png')) for f in fr]; O=[metrics(load(f'{sys.argv[1]}/f{f:04d}.png')) for f in fr]
    avg=lambda L,k: round(float(np.mean([x[k] for x in L])),2)
    out[sid]={k:(avg(R,k),avg(O,k)) for k in ('grain','vig','luma','sat')}
    out[sid]['rgb']=(R[1]['rgb'],O[1]['rgb'])
    print(sid, out[sid])
json.dump(out,open(sys.argv[2],'w'))
