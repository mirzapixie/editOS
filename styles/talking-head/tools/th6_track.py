# frame-to-frame similarity (scale, rot, tx, ty) via ORB+RANSAC at half res; prints chained camera per shot
# usage: ffmpeg -i ref.mp4 -vsync 0 -q:v 2 ref6/all/%03d.jpg ; python3 tools/th6_track.py > ref6/track.txt ; python3 tools/th6_cam.py (writes ref6/cam.json, the CAM_A/C/D tables in the stage)
import cv2,numpy as np,json,sys
N=243; S=0.5
def load(f): im=cv2.imread(f'ref6/all/{f+1:03d}.jpg',0); return cv2.resize(im,None,fx=S,fy=S)
orb=cv2.ORB_create(3000); bf=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True)
prev=load(0); kp0,d0=orb.detectAndCompute(prev,None); out=[]
for f in range(1,N):
  cur=load(f); kp1,d1=orb.detectAndCompute(cur,None); r=None
  if d0 is not None and d1 is not None and len(kp0)>20 and len(kp1)>20:
    m=bf.match(d0,d1)
    if len(m)>15:
      a=np.float32([kp0[x.queryIdx].pt for x in m]); b=np.float32([kp1[x.trainIdx].pt for x in m])
      M,inl=cv2.estimateAffinePartial2D(a,b,ransacReprojThreshold=2)
      if M is not None and inl.sum()>12:
        s=float(np.hypot(M[0,0],M[1,0])); r=[round(s,4),round(float(M[0,2])/S,1),round(float(M[1,2])/S,1),int(inl.sum())]
  out.append([f]+(r or [None]*4)); kp0,d0=kp1,d1
json.dump(out,open('ref6/track.json','w'))
for o in out: print(*o)
