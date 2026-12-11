import cv2, json, sys, numpy as np
cap=cv2.VideoCapture(sys.argv[1]); prev=None; out=[]; f=0
orb=cv2.ORB_create(1500); bf=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True)
while True:
    ok,fr=cap.read()
    if not ok: break
    g=cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY); kp,ds=orb.detectAndCompute(g,None)
    if prev is not None and ds is not None and prev[1] is not None:
        m=bf.match(prev[1],ds)
        if len(m)>20:
            a=np.float32([prev[0][x.queryIdx].pt for x in m]); b=np.float32([kp[x.trainIdx].pt for x in m])
            M,inl=cv2.estimateAffinePartial2D(a,b,ransacReprojThreshold=2)
            if M is not None:
                s=float(np.hypot(M[0,0],M[1,0])); out.append(dict(f=f,zoom_pct=(s-1)*100,dx=float(M[0,2]+(s-1)*360),dy=float(M[1,2]+(s-1)*640),inliers=int(inl.sum()),outlier=False))
            else: out.append(dict(f=f,outlier=True))
        else: out.append(dict(f=f,outlier=True))
    prev=(kp,ds); f+=1
json.dump({"per_frame":out},open(sys.argv[2],'w'))
