#!/usr/bin/env python3
"""Breakdown step 3: colours measured on pixels, never guessed.

usage: python3 -I colours.py <video or image> --frame F [--at x,y ...] [--box x0,y0,x1,y1 ...] [--top 8]
  --at    hex of the 7x7 median around a point (full-res px). Read edge, +20 px and +60 px to measure a glow.
  --box   median hex of a region, plus its darkest/brightest 5 % (gradients: card edge → core)
  --top   the N main colours of the whole frame (k-means), with their share
"""
import argparse, subprocess, cv2, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('--frame', type=int, default=0)
ap.add_argument('--at', nargs='*', default=[]); ap.add_argument('--box', nargs='*', default=[]); ap.add_argument('--top', type=int, default=0)
a = ap.parse_args()
im = cv2.imread(a.src)
if im is None:
    cap = cv2.VideoCapture(a.src); cap.set(cv2.CAP_PROP_POS_FRAMES, a.frame); ok, im = cap.read()
    if not ok: raise SystemExit('cannot read frame')
rgb = im[..., ::-1]; hx = lambda c: '#%02x%02x%02x' % tuple(int(v) for v in c)
for p in a.at:
    x, y = map(int, p.split(',')); c = np.median(rgb[max(0, y-3):y+4, max(0, x-3):x+4].reshape(-1, 3), 0); print(f'at {x},{y}: {hx(c)}')
for b in a.box:
    x0, y0, x1, y1 = map(int, b.split(',')); r = rgb[y0:y1, x0:x1].reshape(-1, 3); L = r.mean(1); o = np.argsort(L); n = max(1, len(o) // 20)
    print(f'box {b}: median {hx(np.median(r, 0))}  dark {hx(np.median(r[o[:n]], 0))}  bright {hx(np.median(r[o[-n:]], 0))}')
if a.top:
    s = cv2.resize(rgb, (135, 240), interpolation=cv2.INTER_AREA).reshape(-1, 3).astype(np.float32)
    _, lab, cen = cv2.kmeans(s, a.top, None, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_MAX_ITER, 30, .5), 4, cv2.KMEANS_PP_CENTERS)
    share = np.bincount(lab.ravel(), minlength=a.top) / len(lab)
    for i in np.argsort(-share): print(f'{hx(cen[i])}  {share[i]:.0%}')
