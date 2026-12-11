#!/usr/bin/env python3
"""Talking head palette 3: measure the reference reel (camera LUTs, portal, pixel blobs).
usage: python3 tools/th3_measure.py ref.mp4 out_dir      (needs numpy, opencv-python-headless, ffmpeg)
Writes out_dir/cam.json   {"A": [[scale, tx, ty] for frames 0-72], "B": [... frames 167-202]}  (presenter fit)
       out_dir/portal.json [[scale, tx, ty] for frames 0-72]                                    (portal edges)
       out_dir/blobs.txt   white blobs per frame 60-169 ([x,y,w x h] at 1080x1920)
Frames where the fit fails (heavy motion blur: 0-3, 63-64, 167-169) are extrapolated by hand in the stage."""
import sys, os, json, subprocess, numpy as np, cv2
ref, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', ref, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-vf', 'scale=540:960', '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.uint8).reshape(-1, 960, 540, 3)
def body(f):
    m = (v[f].min(2) > 150).astype(np.float32); m[:240] = 0; return m   # white clothes below the text zone
def fit(f, R):
    b = body(f); ys, xs = np.where(b > 0)
    if len(xs) < 50: return None
    best = None
    for s in np.arange(0.85, 2.6, 0.01):
        w = cv2.warpAffine(R, np.float32([[s, 0, 0], [0, s, 0]]), (540, 960)); yw, xw = np.where(w > 0)
        if len(xw) < 50: continue
        dx, dy = xs.mean() - xw.mean(), ys.max() - yw.max()
        w = cv2.warpAffine(R, np.float32([[s, 0, dx], [0, s, dy]]), (540, 960)); iou = (w * b).sum() / ((w + b) > 0).sum()
        if best is None or iou > best[0]: best = (iou, s, dx * 2, dy * 2)
    return best
cam = {'A': [fit(f, body(30)) for f in range(73)], 'B': [fit(f, body(200)) for f in range(167, 203)]}
json.dump({k: [[round(x[1], 4), round(x[2], 1), round(x[3], 1)] if x else None for x in L] for k, L in cam.items()}, open(f'{out}/cam.json', 'w'))
P = []
for f in range(73):
    L = v[f].mean(2) < 14; rows = np.where(L.mean(1) > .5)[0]; cols = np.where(L[:600].mean(0) > .4)[0]
    if len(rows) < 20 or len(cols) < 20: P.append(None); continue
    top, l, r = rows.min() * 2, cols.min() * 2, cols.max() * 2; s = (r - l) / 782 if (l > 0 and r < 1078) else 1.30
    P.append([round(s, 4), round(r - s * 930, 1), round(top - s * 162, 1)])
json.dump(P, open(f'{out}/portal.json', 'w'))
with open(f'{out}/blobs.txt', 'w') as fo:
    for f in range(60, min(170, len(v))):
        m = (v[f].min(2) > 170).astype(np.uint8)
        if m.mean() > .4: fo.write(f'{f} WHITE FULL\n'); continue
        n, lab, st, cen = cv2.connectedComponentsWithStats(m)
        it = sorted((int(st[i][1]) * 2, int(st[i][0]) * 2, int(st[i][2]) * 2, int(st[i][3]) * 2) for i in range(1, n) if st[i][4] >= 4)
        fo.write(f'{f} ' + ' '.join(f'[{x},{y},{w}x{h}]' for y, x, w, h in it[:25]) + '\n')
print('wrote', out)
