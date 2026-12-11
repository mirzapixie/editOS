"""Test character for the cut-out rig: three plates (torso+head, arm, leg), drawn with
pinstripes so any bend shows clearly. Writes img/test_char/{torso,arm,leg}.png and joints.json.
Stand-in only: replaced by our own Flow-generated characters later."""
import json, os, numpy as np, cv2
from PIL import Image, ImageDraw

K = 3  # supersample
OUT = os.path.join(os.path.dirname(__file__), 'img', 'test_char')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

NAVY = (46, 58, 85); SKIN = (226, 180, 143); SKIN_D = (200, 150, 118); HAIR = (43, 30, 24)
WHITE = (238, 236, 230); RED = (176, 40, 36); SHOE = (24, 22, 22); LAPEL = (38, 48, 72)
# material id -> (colour, striped)
MAT = {1: (NAVY, True), 2: (SKIN, False), 3: (HAIR, False), 4: (WHITE, False), 5: (RED, False),
       6: (SHOE, False), 7: (LAPEL, True), 8: (SKIN_D, False), 9: ((20, 18, 18), False)}


def S(pts):
    return [(x * K, y * K) for x, y in pts]


def E(b):
    return [b[0] * K, b[1] * K, b[2] * K, b[3] * K]


def render(W, H, draw_fn, stripe_period=14):
    lab = Image.new('L', (W * K, H * K), 0)
    d = ImageDraw.Draw(lab)
    draw_fn(d)
    L = np.array(lab)
    a = (L > 0).astype(np.float32)
    col = np.zeros((H * K, W * K, 3), np.float32)
    xs = np.arange(W * K)[None, :] / K
    stripe = 1 + 0.38 * np.exp(-(((xs % stripe_period) - stripe_period / 2) ** 2) / (2 * 0.55 ** 2))
    for m, (c, striped) in MAT.items():
        sel = L == m
        if not sel.any():
            continue
        cc = np.array(c, np.float32)[None, None, :] * np.ones((H * K, W * K, 1), np.float32)
        if striped:
            cc = cc * stripe[..., None]
        col[sel] = cc[sel]
    # edge darkening (rounded, photographic feel) + light from upper right + grain
    dist = cv2.distanceTransform((a > 0).astype(np.uint8), cv2.DIST_L2, 5) / K
    rim = 0.72 + 0.28 * np.clip(dist / 14.0, 0, 1)
    ys = np.arange(H * K)[:, None] / K
    light = 0.92 + 0.14 * (xs / W) - 0.05 * (ys / H)
    grain = 1 + rng.normal(0, 0.035, (H * K, W * K)).astype(np.float32)
    col = col * (rim * light * grain)[..., None]
    col = np.clip(col, 0, 255)
    # premultiplied downsample
    pre = np.dstack([col * a[..., None], a * 255])
    small = cv2.resize(pre, (W, H), interpolation=cv2.INTER_AREA)
    al = small[..., 3:4]
    rgb = np.where(al > 0, small[..., :3] / np.maximum(al, 1e-6) * 255, 0)
    return np.dstack([np.clip(rgb, 0, 255), np.clip(al, 0, 255)]).astype(np.uint8)


def torso(d):
    d.polygon(S([(150, 185), (185, 185), (192, 266), (144, 266)]), fill=2)          # neck
    d.ellipse(E([108, 48, 252, 214]), fill=2)                                         # head
    d.ellipse(E([150, 120, 178, 162]), fill=8)                                        # ear
    d.polygon(S([(246, 112), (268, 150), (246, 158)]), fill=2)                        # nose
    d.polygon(S([(104, 146), (100, 92), (126, 54), (182, 38), (236, 52), (254, 84), (240, 96),
                 (204, 82), (164, 94), (142, 124), (130, 156)]), fill=3)              # hair
    d.ellipse(E([219, 114, 230, 126]), fill=9)                                        # eye
    d.line(S([(214, 104), (236, 100)]), fill=3, width=4 * K)                          # brow
    d.line(S([(228, 182), (246, 179)]), fill=8, width=3 * K)                          # mouth
    d.polygon(S([(98, 250), (92, 300), (96, 420), (104, 520), (102, 550), (216, 550), (212, 470),
                 (222, 380), (228, 300), (212, 254), (190, 238), (150, 242), (112, 244)]), fill=1)  # jacket
    d.polygon(S([(150, 236), (198, 228), (206, 264), (160, 272)]), fill=4)           # collar
    d.polygon(S([(196, 262), (207, 262), (212, 342), (202, 356), (194, 342)]), fill=5)  # tie
    d.polygon(S([(192, 238), (216, 258), (208, 334), (198, 300)]), fill=7)           # lapel
    for y in (404, 456):
        d.ellipse(E([208, y - 5, 218, y + 5]), fill=9)


def arm(d):
    d.ellipse(E([9, 9, 101, 101]), fill=1)                                            # shoulder cap
    d.polygon(S([(9, 55), (17, 215), (26, 376), (88, 376), (96, 215), (101, 55)]), fill=1)
    d.ellipse(E([30, 380, 86, 462]), fill=2)                                          # hand
    d.ellipse(E([68, 392, 96, 440]), fill=8)                                          # thumb
    d.rectangle(E([27, 368, 87, 390]), fill=4)                                        # cuff


def leg(d):
    d.ellipse(E([17, 2, 133, 118]), fill=1)                                           # hip cap
    d.polygon(S([(17, 60), (25, 265), (40, 472), (112, 472), (128, 265), (133, 60)]), fill=1)
    d.polygon(S([(38, 462), (40, 525), (52, 540), (190, 540), (195, 522), (175, 500), (130, 478),
                 (112, 462)]), fill=6)


plates = {
    'torso': (320, 560, torso, {'pelvis': [150, 520], 'chest': [154, 330], 'neck': [168, 234], 'head': [186, 60]}),
    'arm': (110, 470, arm, {'shoulder': [55, 55], 'elbow': [57, 215], 'wrist': [58, 382], 'hand': [60, 455]}),
    'leg': (200, 560, leg, {'hip': [75, 60], 'knee': [76, 265], 'ankle': [76, 478], 'toe': [185, 528]}),
}
meta = {}
for name, (W, H, fn, joints) in plates.items():
    rgba = render(W, H, fn)
    Image.fromarray(rgba, 'RGBA').save(os.path.join(OUT, f'{name}.png'))
    meta[name] = {'size': [W, H], 'joints': joints}
json.dump(meta, open(os.path.join(OUT, 'joints.json'), 'w'), indent=1)
print('ok', list(meta))
