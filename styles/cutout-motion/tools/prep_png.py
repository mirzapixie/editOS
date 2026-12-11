"""Prep Flow screenshots: remove the Flow sparkle watermark, optionally cut out the background.
usage: python3 prep_png.py in.jpg out.png [--cut] [--keep-bg]
The sparkle sits at (w - m/6, h - m/6), m = min(w,h), radius about m*0.045 (same for every Flow aspect)."""
import sys, numpy as np, cv2
from PIL import Image

def dewatermark(img):
    a = np.array(img.convert('RGB'))
    h, w = a.shape[:2]; m = min(w, h)
    cx, cy, r = int(w - m/6), int(h - m/6), int(m*0.048)
    mask = np.zeros((h, w), np.uint8); cv2.circle(mask, (cx, cy), r, 255, -1)
    out = cv2.inpaint(a[:, :, ::-1], mask, 9, cv2.INPAINT_TELEA)[:, :, ::-1]
    return Image.fromarray(out)

def cutout(img):
    from rembg import remove, new_session
    s = new_session('isnet-general-use')
    rgba = remove(img, session=s, alpha_matting=True, alpha_matting_foreground_threshold=240,
                  alpha_matting_background_threshold=15, alpha_matting_erode_size=6)
    bb = rgba.getbbox()
    if bb:
        pad = 12; W, H = rgba.size
        rgba = rgba.crop((max(0, bb[0]-pad), max(0, bb[1]-pad), min(W, bb[2]+pad), min(H, bb[3]+pad)))
    return rgba

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    im = dewatermark(Image.open(src))
    if '--cut' in sys.argv: im = cutout(im)
    im.save(dst); print(dst, im.size, im.mode)
