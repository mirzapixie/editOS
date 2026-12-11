#!/usr/bin/env python3
"""Frame-to-frame camera tracker -> camera.json for camera_sections.py.
usage: python3 -I camera_track.py source.mp4 camera.json
ORB features + estimateAffinePartial2D between consecutive frames (zoom %, dx, dy in native px)."""
import cv2, json, math, sys
cap = cv2.VideoCapture(sys.argv[1]); orb = cv2.ORB_create(1500)
bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
prev = None; out = []; f = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY); kp, de = orb.detectAndCompute(g, None)
    if prev is not None and de is not None and prev[1] is not None:
        m = bf.match(prev[1], de)
        if len(m) >= 8:
            import numpy as np
            a = np.float32([prev[0][x.queryIdx].pt for x in m]); b = np.float32([kp[x.trainIdx].pt for x in m])
            M, inl = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=3)
            if M is not None:
                s = math.hypot(M[0, 0], M[1, 0]); n = int(inl.sum())
                out.append(dict(f=f, zoom_pct=(s - 1) * 100, dx=float(M[0, 2]), dy=float(M[1, 2]), inliers=n,
                                outlier=n < 40))
            else: out.append(dict(f=f, outlier=True))
        else: out.append(dict(f=f, outlier=True))
    prev = (kp, de); f += 1
json.dump(dict(per_frame=out), open(sys.argv[2], 'w'))
print(f'{f} frames tracked -> {sys.argv[2]}')
