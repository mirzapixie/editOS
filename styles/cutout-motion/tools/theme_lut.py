#!/usr/bin/env python3
"""theme_lut.py — one theme, one colour (Sarath 2026-12-06). Builds a 3D LUT (.cube) that puts EVERY beat of a film into
the same palette: neutrals become the theme's ink→paper ramp, and only hues near the accent survive, recoloured to the
theme's single accent. usage: python3 theme_lut.py themes.json <theme> out.cube"""
import json, sys, colorsys, numpy as np
T = json.load(open(sys.argv[1]))[sys.argv[2]]; N = 33
hx = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
ink, mid, paper, acc = hx(T['ink']), hx(T['mid']), hx(T['paper']), hx(T['accent'])
keep = T['keep_hues']   # [[from_deg, to_deg], ...] hues (of the source) that become the accent
def ramp(l):   # ink → mid → paper with a soft S-curve
    l = np.clip(l, 0, 1); l = l * l * (3 - 2 * l) * T.get('contrast', .35) + l * (1 - T.get('contrast', .35))
    return ink + (mid - ink) * (l / .5) if l < .5 else mid + (paper - mid) * ((l - .5) / .5)
lines = [f'TITLE "{sys.argv[2]}"', f'LUT_3D_SIZE {N}']
for b in range(N):
    for g in range(N):
        for r in range(N):
            R, G, B = r / (N - 1), g / (N - 1), b / (N - 1)
            h, l, s = colorsys.rgb_to_hls(R, G, B); y = .2126 * R + .7152 * G + .0722 * B
            base = ramp(y); hd = h * 360
            w = 0.0
            for a0, a1 in keep:
                d = 0 if (a0 <= hd <= a1 if a0 <= a1 else (hd >= a0 or hd <= a1)) else min(abs(hd - a0) % 360, abs(hd - a1) % 360, 360 - abs(hd - a0) % 360, 360 - abs(hd - a1) % 360)
                w = max(w, np.clip(1 - d / 8, 0, 1))
            w *= np.clip((s - T.get('sat_from', .42)) / .25, 0, 1) * np.clip((l - .08) / .15, 0, 1) * np.clip((.97 - l) / .1, 0, 1)
            # accent keeps the source's lightness, so a dark red stays dark and a bright red stays bright
            ah, al, as_ = colorsys.rgb_to_hls(*acc); ac = np.array(colorsys.hls_to_rgb(ah, np.clip(al + (l - .5) * .6, .12, .85), as_))
            o = base * (1 - w) + ac * w
            lines.append(' '.join(f'{v:.5f}' for v in np.clip(o, 0, 1)))
open(sys.argv[3], 'w').write('\n'.join(lines) + '\n'); print('wrote', sys.argv[3])
