#!/usr/bin/env python3
"""Breakdown step 2c: where is each element on every frame (position, size), measured on pixels.

Two modes (both used in palettes 3-6 and reel 2):

  mask      colour-mask boxes per frame, per region
    python3 -I elements.py mask <video> <out.json> --rule "card:b>150&b-r>60" --rule "white:min>170" [--region card:0,0.1,1,0.6] [--every 2]
    A rule is a numpy expression over r, g, b, min, max, lum (0-255) at full resolution. Per frame you get
    [f, pixels, x0, y0, x1, y1, cx, cy] (1st-99th percentile box, so stray pixels do not move it) and the
    connected blobs (x, y, w, h) when --blobs is given (white pixel / dot sizes, palette 3).

  template  follow one object from its first frame with multi-scale template matching (scale + centre per frame)
    python3 -I elements.py template <video> <out.json> --from F --to F --box x,y,w,h [--smin .5 --smax 2.6]
    Pick a box with edges or texture (a flat box matches everywhere). Scale is relative to the first frame. Use it for a pill, a ball, a glyph, a logo: the scale of a world object
    is the camera zoom when the tracker fails (cards on white, palette 4).
Output coordinates are full-resolution pixels of the reference.
"""
import argparse, json, cv2, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('mode', choices=['mask', 'template']); ap.add_argument('video'); ap.add_argument('out')
ap.add_argument('--rule', action='append', default=[]); ap.add_argument('--region', action='append', default=[])
ap.add_argument('--every', type=int, default=1); ap.add_argument('--blobs', action='store_true'); ap.add_argument('--minpx', type=int, default=80)
ap.add_argument('--from', dest='f0', type=int, default=0); ap.add_argument('--to', dest='f1', type=int, default=10**9)
ap.add_argument('--box'); ap.add_argument('--smin', type=float, default=.5); ap.add_argument('--smax', type=float, default=2.6)
a = ap.parse_args()
cap = cv2.VideoCapture(a.video)
def frames():
    f = -1
    while True:
        ok, im = cap.read(); f += 1
        if not ok or f > a.f1: return
        if f >= a.f0 and (f - a.f0) % a.every == 0: yield f, im
res = {}
if a.mode == 'mask':
    rules = [r.split(':', 1) for r in a.rule]; regs = {k: tuple(map(float, v.split(','))) for k, v in (r.split(':', 1) for r in a.region)}
    for name, _ in rules: res[name] = []
    for f, im in frames():
        H, W = im.shape[:2]; b, g, r = [im[..., i].astype(np.int32) for i in range(3)]
        env = dict(r=r, g=g, b=b, min=np.minimum(np.minimum(r, g), b), max=np.maximum(np.maximum(r, g), b), lum=(r * 299 + g * 587 + b * 114) // 1000, np=np)
        for name, expr in rules:
            m = eval(expr, {}, env).astype(bool)
            if name in regs:
                x0, y0, x1, y1 = regs[name]; keep = np.zeros_like(m); keep[int(H*y0):int(H*y1), int(W*x0):int(W*x1)] = True; m &= keep
            ys, xs = np.nonzero(m)
            if len(xs) < a.minpx: res[name].append([f, int(len(xs))]); continue
            X0, X1 = np.percentile(xs, [1, 99]); Y0, Y1 = np.percentile(ys, [1, 99])
            row = [f, int(len(xs)), int(X0), int(Y0), int(X1), int(Y1), int((X0 + X1) / 2), int((Y0 + Y1) / 2)]
            if a.blobs:
                n, _, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8))
                row.append(sorted([[int(st[i][0]), int(st[i][1]), int(st[i][2]), int(st[i][3])] for i in range(1, n) if st[i][4] >= 4], key=lambda q: (q[1], q[0]))[:30])
            res[name].append(row)
    for name in res:
        print('==', name); print(' '.join(f'f{v[0]}:({v[6]},{v[7]} {v[4]-v[2]}x{v[5]-v[3]})' if len(v) > 2 else f'f{v[0]}:-' for v in res[name]))
else:
    x, y, w, h = map(int, a.box.split(',')); it = frames(); f0, im0 = next(it); T = cv2.cvtColor(im0, cv2.COLOR_BGR2GRAY)[y:y+h, x:x+w]
    if T.std() < 12: print(f'WARNING: box is flat (std {T.std():.1f}); pick a box with edges or texture or the match is meaningless')
    out = [[f0, 1.0, x + w / 2, y + h / 2, 1.0]]; sp = 1.0
    for f, im in it:
        g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); best = (-1, sp, 0, 0)
        for s in np.arange(max(a.smin, sp * .88), min(a.smax, sp * 1.14), .005):
            t = cv2.resize(T, (max(4, int(w * s)), max(4, int(h * s))))
            if t.shape[0] >= g.shape[0] or t.shape[1] >= g.shape[1]: continue
            r = cv2.matchTemplate(g, t, cv2.TM_CCOEFF_NORMED); _, mx, _, loc = cv2.minMaxLoc(r)
            if mx > best[0]: best = (mx, s, loc[0] + t.shape[1] / 2, loc[1] + t.shape[0] / 2)
        sp = best[1]; out.append([f, round(float(best[1]), 4), round(best[2], 1), round(best[3], 1), round(float(best[0]), 3)])
    res = dict(box=[x, y, w, h], rows=out, cols=['f', 'scale', 'cx', 'cy', 'match'])
    for r in out: print(*r)
json.dump(res, open(a.out, 'w'))
