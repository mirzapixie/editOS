import cv2, numpy as np, json, sys
D='/tmp/r2work/full/%04d.png'
N=307
orb=cv2.ORB_create(4000, fastThreshold=7)
bf=cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
def feats(i):
    g=cv2.imread(D%(i+1),0)
    H,W=g.shape
    m=np.zeros_like(g); m[int(H*0.40):int(H*0.97), int(W*0.08):int(W*0.92)]=255  # chair, legs, shoes, floor
    k,d=orb.detectAndCompute(g,m); return k,d
ref=int(sys.argv[1]) if len(sys.argv)>1 else 24
kr,dr=feats(ref)
out=[]
for i in range(N):
    k,d=feats(i)
    if d is None or len(k)<20: out.append(dict(f=i,ok=False));continue
    ms=bf.match(dr,d)
    if len(ms)<15: out.append(dict(f=i,ok=False));continue
    p0=np.float32([kr[m.queryIdx].pt for m in ms]); p1=np.float32([k[m.trainIdx].pt for m in ms])
    M,inl=cv2.estimateAffinePartial2D(p0,p1,method=cv2.RANSAC,ransacReprojThreshold=3)
    if M is None: out.append(dict(f=i,ok=False));continue
    s=float(np.hypot(M[0,0],M[1,0]))
    # position of frame centre point of ref mapped
    cx,cy=360,640
    X=M@np.array([cx,cy,1.0])
    out.append(dict(f=i,ok=True,scale=round(s,4),dx=round(float(X[0]-cx),1),dy=round(float(X[1]-cy),1),inl=int(inl.sum()),n=len(ms)))
json.dump(out,open('/tmp/r2work/cam_ref%d.json'%ref,'w'))
for o in out:
    if o['f']%2==0: print(o)
