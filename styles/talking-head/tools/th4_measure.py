#!/usr/bin/env python3
"""Talking head palette 4: measure the reference reel DgVOTNLs27H.
usage: python3 -I tools/th4_measure.py frames_dir out.json   (frames_dir = every frame as 001.jpg.., ffmpeg -vsync 0 -q:v 2 %03d.jpg)
Camera: similarity transform (scale, tx, ty) of every presenter frame against a hold frame (f20 for section 1, f165 for section 5),
from LK optical flow on good features + RANSAC. Frames 1/3/5/7 (white silhouette strobe) and 0 (heavy blur) are fixed by hand
in the stage. White-section element boxes (capsule, cards, text) were read with simple colour masks per frame."""
import cv2, numpy as np, json, sys
D=sys.argv[1].rstrip('/')+'/' 
def g(f): return cv2.cvtColor(cv2.imread(D+'%03d.jpg'%(f+1)),cv2.COLOR_BGR2GRAY)
def rel(a,b):
    A,B=g(a),g(b)
    p=cv2.goodFeaturesToTrack(A,1500,0.01,8)
    q,st,_=cv2.calcOpticalFlowPyrLK(A,B,p,None,winSize=(31,31),maxLevel=4)
    m,inl=cv2.estimateAffinePartial2D(p[st==1],q[st==1],method=cv2.RANSAC,ransacReprojThreshold=2)
    s=np.hypot(m[0,0],m[1,0]); return m,s,inl.mean()
out={}
for rng,ref in [((0,39),20),((150,180),165)]:
    res={}
    for f in range(*rng):
        try: m,s,q=rel(ref,f); res[f]=[round(s,4),round(m[0,2],1),round(m[1,2],1),round(float(q),2)]
        except Exception as e: res[f]=None
    out[ref]=res
    for f,v in res.items(): print(f,v)
json.dump(out,open(sys.argv[2],'w'))
