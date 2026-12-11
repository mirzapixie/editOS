# Builds the EditOS reveal assets (reference "Hyper Visuals" style reveal): letter mask, inner rim, contour points for edge glints
import cv2, numpy as np, json, sys
B = sys.argv[1]  # img/brand folder
W, H = 1536, 1024
m = np.zeros((H, W), np.float32)
for f, (x, y) in [('ink_Edit.png', (360, 340)), ('ink_OS.png', (700, 300))]:
    a = cv2.imread(f'{B}/{f}', -1)[..., 3].astype(np.float32) / 255
    h, w = a.shape; m[y:y+h, x:x+w] = np.maximum(m[y:y+h, x:x+w], a)
e = cv2.cvtColor(cv2.imread(f'{B}/cta_E.png'), cv2.COLOR_BGR2GRAY)
eb = (e > 120).astype(np.uint8)
eb = cv2.morphologyEx(eb, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(eb)
keep = np.zeros_like(eb)
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] > 120: keep[lab == i] = 1
ef = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), .8)
h, w = ef.shape; m[380:380+h, 900:900+w] = np.maximum(m[380:380+h, 900:900+w], ef)
m = np.clip(m, 0, 1)
def rgba(alpha):
    o = np.zeros((H, W, 4), np.uint8); o[..., :3] = 255; o[..., 3] = (np.clip(alpha, 0, 1) * 255).astype(np.uint8); return o
cv2.imwrite(f'{B}/cta_mask.png', rgba(m))
mb = (m > .5).astype(np.uint8)
er = cv2.erode(mb, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
rim = cv2.GaussianBlur((mb - er).astype(np.float32), (0, 0), .7) * m
cv2.imwrite(f'{B}/cta_rim.png', rgba(rim * 1.4))
cs, _ = cv2.findContours(mb, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
cs = sorted(cs, key=lambda c: -len(c))
out = []
for c in cs:
    if len(c) < 160: continue
    p = c[:, 0, :][::4]
    out.append(p.astype(int).tolist())
json.dump(out, open(f'{B}/cta_contours.json', 'w'), separators=(',', ':'))
print('contours', len(out), sum(len(c) for c in out), 'mask px', int(mb.sum()))
