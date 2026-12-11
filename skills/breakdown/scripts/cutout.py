#!/usr/bin/env python3
"""Flow assets → clean plates and cut-outs (palette A, palette C, documentary).

usage: python3 -I cutout.py <in.png> <out.png|jpg> [--plate] [--no-sparkle] [--max 1600]
  default  cut-out: remove the Flow/Gemini sparkle, matte with rembg (isnet-general-use), keep the main body
           (+ parts > 3 % of it), decontaminate the edge (no light rim), crop to the subject, cap height --max px.
  --plate  background plate: remove the sparkle only, save 1200 px wide JPG.
Needs numpy, opencv-python, Pillow, and rembg (pip install rembg onnxruntime) for cut-outs.
Rules: no white borders or frames on photos/cut-outs; no logos or real brands; list every file in USED.txt.
"""
import argparse, numpy as np, cv2
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('dst'); ap.add_argument('--plate', action='store_true')
ap.add_argument('--no-sparkle', action='store_true'); ap.add_argument('--max', type=int, default=1600); a = ap.parse_args()
im = cv2.imread(a.src, cv2.IMREAD_COLOR); h, w = im.shape[:2]
def unsparkle(img):
    # Flow sparkle: semi-transparent 4-point star (astroid) about 52 px radius, centre (w-255, h-255) on 2K downloads; scale with size
    k = w / 1536 if w < 1536 else 1.0; cx, cy, R = w - 255 * k, h - 255 * k, 60 * k
    yy, xx = np.mgrid[0:h, 0:w]; m = ((np.abs(xx - cx) ** .75 + np.abs(yy - cy) ** .75) <= R ** .75).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((7, 7))); inp = cv2.inpaint(img, m, 6, cv2.INPAINT_NS).astype(np.float32)
    src = np.roll(img, int(150 * k), axis=1).astype(np.float32); hf = src - cv2.GaussianBlur(src, (0, 0), 6)  # put the texture back
    f = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 4)[..., None]; return (inp + hf * f).clip(0, 255).astype(np.uint8)
if not a.no_sparkle: im = unsparkle(im)
if a.plate:
    p = Image.fromarray(im[..., ::-1]); p = p.resize((1200, round(p.height * 1200 / p.width)), Image.LANCZOS); p.save(a.dst, quality=92); print('plate', p.size); raise SystemExit
from rembg import remove, new_session
rgba = np.array(remove(Image.fromarray(im[..., ::-1]), session=new_session('isnet-general-use'))); al = rgba[..., 3]
n, lab, st, _ = cv2.connectedComponentsWithStats((al > 40).astype(np.uint8))
if n > 1:
    big = st[1:, cv2.CC_STAT_AREA].max(); ok = np.isin(lab, [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] > big * .03]); rgba[..., 3] = np.where(ok, al, 0)
# edge decontamination: the 2-3 px rim takes the colour of the cloth just inside it (else a light line shows on dark worlds)
solid = (rgba[..., 3] > 250).astype(np.uint8); rim = (rgba[..., 3] > 0) & (cv2.erode(solid, np.ones((5, 5))) == 0)
inner = cv2.inpaint(rgba[..., :3].copy(), (rim | (rgba[..., 3] == 0)).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)
rgba[..., :3] = np.where(rim[..., None], inner, rgba[..., :3])
ys, xs = np.where(rgba[..., 3] > 10); c = Image.fromarray(rgba).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
if c.height > a.max: c = c.resize((round(c.width * a.max / c.height), a.max), Image.LANCZOS)
c.save(a.dst, optimize=True); print('cut-out', c.size)
