#!/usr/bin/env python3
"""Skin-first grade as a 3D LUT (.cube), measured on Sarath's clip VID_20261211_071445_136_bsl.mp4.
usage: python3 -I skin_grade.py out.cube
Colour theory behind it:
 1. Neutral first: the white wall reads cool (B 230 / G 226 / R 216) -> white balance gains so the wall is neutral grey-white.
 2. Hierarchy: the face must be the warmest, brightest, most "alive" area. Measured skin sits at V 43-58 % (under the wall at 90 %),
    so a skin-qualified lift (+~20 %) and a small saturation boost (45 % -> ~53 %), hue held on the skin-tone line (~22 deg).
 3. The red jersey (sat 90 %) is the loudest colour in frame and fights the face: its saturation and value are pulled down a little.
 4. Complementary contrast: skin = orange, so the cool side gets a hint of teal (low-sat shadows / the wall's shade), which also
    matches palette 9's teal accent (#07feda) and keeps the yellow keywords reading warm.
 5. Gentle S-curve with highlight roll-off (the wall must not clip harder), blacks lifted to ~2 %.
"""
import sys, numpy as np, colorsys
N = 33
g = np.linspace(0, 1, N)
B, G, R = np.meshgrid(g, g, g, indexing='ij')         # .cube order: R fastest
rgb = np.stack([R, G, B], -1).reshape(-1, 3)
# 1 white balance (from the wall)
# white balance and exposure are done per frame before the LUT (tools/balance.py), the wall drifts warmer over the take
rgb = np.clip(rgb, 0, 1)
# HSV per entry (vectorised)
mx = rgb.max(1); mn = rgb.min(1); d = mx - mn + 1e-9
r, gg, b = rgb.T
h = np.where(mx == r, ((gg - b) / d) % 6, np.where(mx == gg, (b - r) / d + 2, (r - gg) / d + 4)) * 60
h = np.where(mx - mn < 1e-6, 0, h); s = np.where(mx > 0, (mx - mn) / (mx + 1e-9), 0); v = mx
def bump(x, c, w):                                  # smooth window 1 at c, 0 beyond +-w
    return np.clip(1 - (np.abs(x - c) / w) ** 2, 0, 1)
hd = ((h + 180) % 360) - 180                         # -180..180, red at 0
skin = bump(hd, 22, 16) * bump(s, 0.45, 0.32) * bump(v, 0.5, 0.42)      # skin tones
redq = np.clip((s - 0.68) / 0.15, 0, 1) * bump(hd, 0, 14)              # the saturated red jersey
# 2 skin: lift, sat, hue towards 21 deg
v = v * (1 + 0.20 * skin) + 0.02 * skin
s = s * (1 + 0.17 * skin) * 1.06                   # + a little global vibrance
hd = hd + (21 - hd) * 0.35 * skin
# 3 red jersey calmer
s = s * (1 - 0.12 * redq); v = v * (1 - 0.06 * redq)
h = hd % 360
s = np.clip(s, 0, 1); v = np.clip(v, 0, 1)
# back to RGB
c = v * s; x = c * (1 - np.abs((h / 60) % 2 - 1)); m = v - c
k = (h // 60).astype(int) % 6
tab = [(c, x, 0 * c), (x, c, 0 * c), (0 * c, c, x), (0 * c, x, c), (x, 0 * c, c), (c, 0 * c, x)]
out = np.zeros_like(rgb)
for i, (a1, a2, a3) in enumerate(tab):
    sel = k == i; out[sel] = np.stack([a1, a2, a3], -1)[sel]
out += m[:, None]
# 4 teal hint in low-sat shadows/mids (not on skin)
lum = out @ np.array([0.2126, 0.7152, 0.0722]); sat = out.max(1) - out.min(1)
tq = np.clip(1 - sat / 0.25, 0, 1) * bump(lum, 0.35, 0.35) * (1 - skin)
out += tq[:, None] * np.array([-0.012, 0.004, 0.010])
# 5 S-curve with roll-off, black lift
def curve(y):
    y = np.clip(y, 0, 1)
    s_ = y - 0.035 * np.sin(2 * np.pi * y)                                            # S-curve: deeper shadows, brighter upper mids
    s_ = np.where(s_ > 0.90, 0.90 + (s_ - 0.90) * 0.85, s_)                           # highlight roll-off
    return 0.012 + 0.988 * s_
out = curve(out)
out = np.clip(out, 0, 1)
with open(sys.argv[1], 'w') as f:
    f.write('TITLE "th9 skin-first grade"\nLUT_3D_SIZE %d\n' % N)
    for p in out: f.write('%.6f %.6f %.6f\n' % tuple(p))
print('wrote', sys.argv[1])
