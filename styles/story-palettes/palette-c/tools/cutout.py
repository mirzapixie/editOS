# usage: python3 -I cutout.py model.onnx in.png out.png [--plate]
# BiRefNet matte, largest component, edge decontamination, crop to bbox. --plate: only remove Flow sparkle (bottom-right).
import sys, numpy as np, cv2, onnxruntime as ort
model, src, dst = sys.argv[1:4]; plate = '--plate' in sys.argv
im = cv2.imread(src, cv2.IMREAD_COLOR); h, w = im.shape[:2]
def unsparkle(img):
    # sparkle sits ~2-6% in from bottom-right; inpaint a box there
    # Flow sparkle: semi-transparent 4-point star (astroid), r ~52 px, centred at (w-255, h-255) on 2K downloads
    yy, xx = np.mgrid[0:h, 0:w]; dx, dy = np.abs(xx - (w - 255)), np.abs(yy - (h - 255))
    m = ((dx ** .75 + dy ** .75) <= 60 ** .75).astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((7, 7)))
    inp = cv2.inpaint(img, m, 6, cv2.INPAINT_NS).astype(np.float32)
    # restore texture: high-frequency detail cloned from the patch 150 px to the left
    src = np.roll(img, 150, axis=1).astype(np.float32); hf = src - cv2.GaussianBlur(src, (0, 0), 6)
    f = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 4)[..., None]
    return (inp + hf * f).clip(0, 255).astype(np.uint8)
im = unsparkle(im)
if plate: cv2.imwrite(dst, im); print('plate', dst); sys.exit()
s = ort.InferenceSession(model, providers=['CPUExecutionProvider'])
x = cv2.resize(cv2.cvtColor(im, cv2.COLOR_BGR2RGB), (1024, 1024)).astype(np.float32) / 255
x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
out = s.run(None, {'input_image': x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0, 0]
a = 1 / (1 + np.exp(-out)) if out.min() < 0 or out.max() > 1 else out
a = cv2.resize(a.astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC).clip(0, 1)
n, lab, st, _ = cv2.connectedComponentsWithStats((a > .5).astype(np.uint8))
if n > 1: keep = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); a = a * cv2.dilate((lab == keep).astype(np.uint8), np.ones((25, 25)))
a = np.where(a < .04, 0, a)
# decontaminate: rim colours pulled from the solid interior (no light halo from the grey backdrop)
solid = (a > .95).astype(np.uint8); col = im.copy()
inner = cv2.inpaint(im, (1 - solid).astype(np.uint8) * 255, 5, cv2.INPAINT_TELEA)
rim = (a > 0) & (a < .95); col[rim] = inner[rim]
rgba = np.dstack([col, (a * 255).astype(np.uint8)])
ys, xs = np.where(a > .02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
cv2.imwrite(dst, rgba[y0:y1, x0:x1]); print('cut', dst, (x1 - x0, y1 - y0))
