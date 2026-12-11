#!/usr/bin/env python3
"""Breakdown step 2a: frame-to-frame camera of the reference (scale + pan), every frame.

usage: python3 -I cam_track.py <video> <track.json> [--method orb|lk|ecc] [--half] [--mask x0,y0,x1,y1] [--from F --to F]
  --method orb  ORB + RANSAC similarity (default; palettes 6, reel 2). Best on textured rooms.
           lk   good features + LK optical flow + RANSAC (palette 4). Best on smooth faces / soft walls.
           ecc  ECC affine on a 270x480 copy (palette 5). Best on flat graphics with few corners.
  --mask   fractions of the frame to take features from (e.g. 0.08,0.40,0.92,0.97 = chair/floor, not the moving text).
           Keep moving words, cards and the talking person OUT of the mask when you can: track the world, not the actors.
Writes per_frame [{f, s, tx, ty, inl, zoom_pct, dx, dy, outlier}] where frame f = s*frame(f-1) + (tx, ty) in full-res px.
zoom_pct/dx/dy are the same step about the frame centre (the house camera.json format, read by camera_sections.py).
Fails on hard cuts and heavy blur (outlier: true): camera_luts.py fills those, then confirm on the sheets.
"""
import argparse, json, cv2, numpy as np

ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('out')
ap.add_argument('--method', default='orb', choices=['orb', 'lk', 'ecc']); ap.add_argument('--half', action='store_true')
ap.add_argument('--mask'); ap.add_argument('--from', dest='f0', type=int, default=0); ap.add_argument('--to', dest='f1', type=int, default=10**9)
a = ap.parse_args()
cap = cv2.VideoCapture(a.video); W = int(cap.get(3)); H = int(cap.get(4))
k = .5 if a.half else 1.0; w, h = int(W * k), int(H * k)
mask = None
if a.mask:
    x0, y0, x1, y1 = map(float, a.mask.split(',')); mask = np.zeros((h, w), np.uint8); mask[int(h*y0):int(h*y1), int(w*x0):int(w*x1)] = 255
orb = cv2.ORB_create(3000, fastThreshold=7); bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)

def sim(A, B):
    """returns 2x3 M with B ≈ M·A (A, B grey at working size), and an inlier count"""
    if a.method == 'orb':
        ka, da = orb.detectAndCompute(A, mask); kb, db = orb.detectAndCompute(B, mask)
        if da is None or db is None or len(ka) < 20 or len(kb) < 20: return None, 0
        m = bf.match(da, db)
        if len(m) < 15: return None, 0
        p = np.float32([ka[x.queryIdx].pt for x in m]); q = np.float32([kb[x.trainIdx].pt for x in m])
    elif a.method == 'lk':
        p = cv2.goodFeaturesToTrack(A, 1500, 0.01, 8, mask=mask)
        if p is None or len(p) < 15: return None, 0
        q, st, _ = cv2.calcOpticalFlowPyrLK(A, B, p, None, winSize=(31, 31), maxLevel=4)
        p, q = p[st == 1], q[st == 1]
    else:
        s = 270 / A.shape[1]; As = cv2.resize(A, None, fx=s, fy=s).astype(np.float32) / 255; Bs = cv2.resize(B, None, fx=s, fy=s).astype(np.float32) / 255
        Mw = np.eye(2, 3, dtype=np.float32)
        try: _, Mw = cv2.findTransformECC(As, Bs, Mw, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-6), None, 5)
        except cv2.error: return None, 0
        # B(Mw·x) ≈ A(x): Mw maps A coords -> B coords (small scale)
        sc = float(np.sqrt(abs(np.linalg.det(Mw[:, :2])))); M = np.float32([[sc, 0, Mw[0, 2] / s], [0, sc, Mw[1, 2] / s]]); return M, 999
    M, inl = cv2.estimateAffinePartial2D(p, q, method=cv2.RANSAC, ransacReprojThreshold=2)
    if M is None or inl.sum() < 12: return None, 0
    return M, int(inl.sum())

out = []; prev = None; f = -1
while True:
    ok, fr = cap.read(); f += 1
    if not ok or f > a.f1: break
    if f < a.f0: continue
    g = cv2.cvtColor(cv2.resize(fr, (w, h), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    if prev is not None:
        M, n = sim(prev, g)
        if M is None: out.append(dict(f=f, outlier=True))
        else:
            s = float(np.hypot(M[0, 0], M[1, 0])); tx, ty = float(M[0, 2]) / k, float(M[1, 2]) / k
            cx, cy = W / 2, H / 2  # same step about the centre: x' - c = s(x - c) + d
            out.append(dict(f=f, s=round(s, 5), tx=round(tx, 2), ty=round(ty, 2), inl=n, inliers=n, outlier=False,
                            zoom_pct=round((s - 1) * 100, 3), dx=round(tx + (s - 1) * cx, 2), dy=round(ty + (s - 1) * cy, 2)))
    prev = g
json.dump(dict(video=a.video, size=[W, H], method=a.method, per_frame=out), open(a.out, 'w'))
bad = [o['f'] for o in out if o['outlier']]
print(f'{len(out)} steps, {len(bad)} failed (cuts/blur): {bad[:40]}{" ..." if len(bad) > 40 else ""}')
