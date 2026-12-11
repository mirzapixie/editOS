# Split a black-background brand/CTA image into additive animation layers (Edit, OS, diag line, slash, E mark, corner swooshes, glow)
# plus "ink" versions (dark Edit, orange OS) for light backgrounds.
# usage: python3 -I brand_layers.py <brand_master.jpg> <out_dir>   (geometry below is for the EditOS master; re-measure for a new mark)
import numpy as np, json, sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H, W, _ = a.shape
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def segdist(p, q):
    p = np.array(p, np.float32); q = np.array(q, np.float32); d = q - p; L2 = (d ** 2).sum()
    t = np.clip(((xx - p[0]) * d[0] + (yy - p[1]) * d[1]) / L2, 0, 1)
    return np.hypot(xx - (p[0] + t * d[0]), yy - (p[1] + t * d[1]))
DIAG = ((190, 682), (1338, 312)); SLASH = ((950, 52), (884, 888))
dd, ds = segdist(*DIAG), segdist(*SLASH)
lum = a.max(-1); sat = a.max(-1) - a.min(-1)
lineY = lambda x: 682 + (x - 190) * (312 - 682) / (1338 - 190)
lab = np.full((H, W), 'glow', dtype=object)
lab[(xx < 540) & (yy < 340)] = 'swTL'
lab[(xx > 940) & (yy > 740)] = 'swBR'
lab[dd < 120] = 'diag'
lab[ds < 90] = 'slash'
lab[(ds < 90) & (dd < 60)] = 'slash'
lab[(dd < 30)] = 'diag'
lab[ds < 24] = 'slash'
E = (xx > 925) & (xx < 1115) & (yy > 395) & (yy < 615) & (ds > 20) & (dd > 22) & (lum > 30)
lab[E] = 'E'
OS = (xx >= 706) & (xx < 905) & (yy > 300) & (yy < lineY(xx) - 10) & (ds > 22)
lab[OS & (lum > 25)] = 'OS'
ED = (xx > 365) & (xx < 706) & (yy > 340) & (yy < 625) & (sat < 90) & ((lum > 50) | (yy < lineY(xx) - 16))
lab[ED & (lum > 20)] = 'Edit'
boxes = {'Edit': (360, 340, 712, 630), 'OS': (700, 300, 910, 520), 'diag': (150, 250, 1400, 760), 'slash': (820, 0, 1030, 980),
         'E': (900, 380, 1130, 630), 'swTL': (0, 0, 560, 360), 'swBR': (930, 720, 1536, 1024), 'glow': (0, 0, 1536, 1024)}
meta = {}
total = np.zeros_like(a)
for k, (x0, y0, x1, y1) in boxes.items():
    m = (lab == k)
    lay = np.where(m[..., None], a, 0)
    total += lay
    crop = lay[y0:y1, x0:x1]
    Image.fromarray(crop.clip(0, 255).astype(np.uint8)).save(f'{out}/cta_{k}.png', optimize=True)
    meta[k] = [x0, y0]
print('max recon err', np.abs(total - a).max())
# ink versions for light paper (alpha from luminance)
for k, col in (('Edit', (18, 18, 18)), ('OS', None)):
    x0, y0, x1, y1 = boxes[k]
    m = (lab == k)[y0:y1, x0:x1]; c = a[y0:y1, x0:x1]
    al = np.clip((c.max(-1) - 70) / 120, 0, 1) * m * (yy[y0:y1, x0:x1] < lineY(xx[y0:y1, x0:x1]) - 6)
    rgb = np.zeros_like(c); rgb[:] = col if col else 0
    if not col: rgb = np.where(m[..., None], c / np.maximum(c.max(-1, keepdims=True), 1) * 235, 0)
    rgba = np.dstack([rgb, al * 255]).clip(0, 255).astype(np.uint8)
    Image.fromarray(rgba, 'RGBA').save(f'{out}/ink_{k}.png', optimize=True)
json.dump(meta, open(f'{out}/cta_meta.json', 'w'))
print(meta)
