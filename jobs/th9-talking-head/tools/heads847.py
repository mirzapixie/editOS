#!/usr/bin/env python3
"""Palette 9 product, step: track the presenter's head on every frame of a talking clip (YuNet face detector, CPU).
usage: python3 -I heads.py <clip 720x1280 (footage.webm)> <heads.json>
Writes {"n": frames, "heads": [[cx, cy, w] or null per frame]} in clip pixels (720x1280), glitches dropped
(a jump of more than 150 px from the last kept head), gaps filled by the neighbours, 5-frame smoothing."""
import sys, os, json, cv2, numpy as np
clip, out = sys.argv[1:3]
d = cv2.FaceDetectorYN.create(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'face_detection_yunet_2023mar.onnx'), '', (847, 1280), 0.6, 0.3, 50)
cap = cv2.VideoCapture(clip); H = []
while True:
    ok, im = cap.read()
    if not ok: break
    im = cv2.resize(im, (847, 1280)); n, faces = d.detect(im)
    if faces is None or len(faces) == 0: H.append(None); continue
    x, y, w, h = faces[np.argmax(faces[:, 2]*faces[:, 3])][:4]; H.append([float(x+w/2), float(y+h/2), float(w)])
last = None
for i, h in enumerate(H):
    if h is None: continue
    if last is not None and np.hypot(h[0]-last[0], h[1]-last[1]) > 150: H[i] = None; continue
    last = h
idx = [i for i, h in enumerate(H) if h is not None]
if not idx: sys.exit('no face found: the product needs a talking-head clip with the face visible')
A = np.array([H[i] for i in idx]); full = np.stack([np.interp(range(len(H)), idx, A[:, k]) for k in range(3)], 1)
k = np.ones(5)/5; sm = np.stack([np.convolve(np.pad(full[:, j], 2, mode='edge'), k, 'valid') for j in range(3)], 1)
json.dump(dict(n=len(H), found=len(idx), heads=[[round(a, 1) for a in r] for r in sm]), open(out, 'w'))
print(f'{len(idx)}/{len(H)} frames with a face; median face width {np.median(A[:, 2]):.0f} px (of 847)')
