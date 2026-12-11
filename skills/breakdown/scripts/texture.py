#!/usr/bin/env python3
"""Breakdown step 3b: textures and overlays as numbers (grain, vignette, brightness, saturation, tint, halftone).

usage: python3 -I texture.py <ref.mp4> <sections.json> [<ours.mp4>] [--out tex.json]
sections.json = [{"id": 1, "a": 0, "b": 20}, ...]  (the 10 sections, reference frames; ours must use the same frame numbers)
Per section (3 frames at 1/4, 1/2, 3/4) prints ref vs ours:
  grain  25th percentile of 16 px block std of the high-pass (film grain / paper noise; 0 = clean digital)
  vig    corner luma / centre luma (1.0 = flat, < 0.8 = strong vignette)
  luma, sat (HSV S mean), rgb (mean, middle frame: the tint), ht (halftone/dot-screen peak strength in the FFT ring)
Fix ours until every number sits within ~5-10 % of the reference (palette A: grade + halftone fitted this way).
"""
import argparse, json, cv2, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('ref'); ap.add_argument('sections'); ap.add_argument('ours', nargs='?'); ap.add_argument('--out')
a = ap.parse_args()
def grab(v, f):
    cap = cv2.VideoCapture(v); cap.set(cv2.CAP_PROP_POS_FRAMES, f); ok, im = cap.read()
    return cv2.resize(im, (720, 1280), interpolation=cv2.INTER_AREA) if ok else None
yy, xx = np.mgrid[-64:64, -64:64]; rr = np.hypot(yy, xx); ring = (rr > 128 / 4.3) & (rr < 128 / 2.7); win = np.hanning(128)[:, None] * np.hanning(128)[None]
def metrics(im):
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32); hp = g - cv2.GaussianBlur(g, (0, 0), 1.5)
    grain = float(np.percentile(hp.reshape(80, 16, 45, 16).std(axis=(1, 3)), 25))
    h, w = g.shape; c = g[int(h*.4):int(h*.6), int(w*.4):int(w*.6)].mean()
    corners = np.mean([g[:h//10, :w//8].mean(), g[:h//10, -w//8:].mean(), g[-h//10:, :w//8].mean(), g[-h//10:, -w//8:].mean()])
    ht = 0
    for (x, y) in [(150, 300), (450, 300), (150, 800), (450, 800), (300, 1050)]:
        p = g[y:y+128, x:x+128]; q = p - cv2.GaussianBlur(p, (0, 0), 3); F = np.abs(np.fft.fftshift(np.fft.fft2(q * win))); v = F[ring]
        ht += (np.sort(v)[-4:].mean() - np.median(v)) / (p.mean() + 20) / 5
    return dict(grain=grain, vig=float(corners / max(c, 1)), luma=float(g.mean()), sat=float(cv2.cvtColor(im, cv2.COLOR_BGR2HSV)[..., 1].mean()),
                ht=float(ht), rgb=[round(float(im[..., i].mean()), 1) for i in (2, 1, 0)])
out = {}
for s in json.load(open(a.sections)):
    fr = [s['a'] + (s['b'] - s['a']) // 4, (s['a'] + s['b']) // 2, s['a'] + 3 * (s['b'] - s['a']) // 4]
    row = {}
    for who, v in (('ref', a.ref), ('ours', a.ours)):
        if not v: continue
        M = [metrics(im) for im in (grab(v, f) for f in fr) if im is not None]
        row[who] = {k: round(float(np.mean([m[k] for m in M])), 2) for k in ('grain', 'vig', 'luma', 'sat', 'ht')}; row[who]['rgb'] = M[len(M) // 2]['rgb']
    out[s['id']] = row
    line = '  '.join(f"{k} {row['ref'][k]}" + (f"/{row['ours'][k]}{' !' if abs(row['ours'][k] - row['ref'][k]) > .1 * max(abs(row['ref'][k]), 1) else ''}" if 'ours' in row else '')
                     for k in ('grain', 'vig', 'luma', 'sat', 'ht'))
    print(f"sec {s['id']:>2}  {line}  rgb {row['ref']['rgb']}" + (f" / {row['ours']['rgb']}" if 'ours' in row else ''))
print('(ref/ours, ! = more than 10 % apart)' if a.ours else '')
if a.out: json.dump(out, open(a.out, 'w'), indent=1)
