#!/usr/bin/env python3
"""prep picked Flow images: remove Flow sparkle (inpaint), cut-outs via rembg (isnet), trim; plates -> jpg 1200w.
usage: prep_assets.py raw_dir out_dir"""
import sys, os, numpy as np, cv2
from PIL import Image
raw, out = sys.argv[1:3]
PICK = {'s1_bg':1,'s1_hero':1,'s1_prop_a':1,'s1_prop_b':1,'s2_object':1,'s2_sky':1,'s3_portrait':1,'s4_emblem':1,'s4_hand_fist':1,
        's4_hand_open':1,'s4_prop':1,'s5_photo':1,'s6_street':1,'s6_walker':1,'s7_plate':1,'s8_photo_a':1,'s8_photo_b':1,'s9_door':1,'s9_reveal':1,'s10_plate':1}
CUT = {'s1_hero','s1_prop_a','s1_prop_b','s2_object','s4_emblem','s4_hand_fist','s4_hand_open','s4_prop','s6_walker'}
from rembg import remove, new_session
sess = new_session('isnet-general-use')
STAR = cv2.copyMakeBorder(cv2.imread(os.path.join(os.path.dirname(__file__), 'star_mask.png'), 0), 6, 6, 6, 6, cv2.BORDER_CONSTANT, value=0)
os.makedirs(out + '/cutouts', exist_ok=True); os.makedirs(out + '/plates', exist_ok=True)
for slot, k in PICK.items():
    im = cv2.imread(f'{raw}/{slot}_opt{k}.png'); h, w = im.shape[:2]
    m = np.zeros((h, w), np.uint8); st = cv2.dilate(STAR, np.ones((13, 13), np.uint8)); y0, x0 = h - 307 - 6, w - 307 - 6
    m[y0:y0 + st.shape[0], x0:x0 + st.shape[1]] = st
    im = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
    pil = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))
    if slot in CUT:
        rgba = np.array(remove(pil, session=sess)); a = rgba[..., 3]
        n, lab, st, _ = cv2.connectedComponentsWithStats((a > 40).astype(np.uint8))
        if n > 1:
            keep = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); big = st[keep, cv2.CC_STAT_AREA]
            ok = np.isin(lab, [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] > big * .03]); rgba[..., 3] = np.where(ok, a, 0)
        ys, xs = np.where(rgba[..., 3] > 10); c = Image.fromarray(rgba).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
        if c.height > 1600: c = c.resize((round(c.width * 1600 / c.height), 1600), Image.LANCZOS)
        c.save(f'{out}/cutouts/{slot}.png', optimize=True); print('cut', slot, c.size)
    else:
        if slot.startswith('s8_photo'):  # drop the printed paper border (rule 10: no borders)
            pil = pil.crop((int(w * .06), int(h * .04), int(w * .94), int(h * .96)))
        pil = pil.resize((1200, round(pil.height * 1200 / pil.width)), Image.LANCZOS); pil.save(f'{out}/plates/{slot}.jpg', quality=92); print('plate', slot, pil.size)
