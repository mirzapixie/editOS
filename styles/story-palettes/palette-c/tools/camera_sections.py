#!/usr/bin/env python3
"""Editing Director, step 2: camera per shot from the house camera.json (tools/camera_breakdown.py).

usage: python3 -I camera_sections.py camera.json shots.json [out.json]
shots.json = [["5a experiences card", 268, 304], ...]  (name, first frame, last frame)
Prints per shot: zoom %, pan x/y px, frames lost by the tracker, and a 2-frame progress LUT of the dominant move
(zoom if |log zoom| > .03, else the larger pan axis). The tracker is noisy across cuts and heavy blur: confirm on sheets.
"""
import json, math, sys
cam = json.load(open(sys.argv[1])); shots = json.load(open(sys.argv[2]))
pf = {e['f']: e for e in cam['per_frame'] if e}
out = {}
for name, a, b in shots:
    lz = x = y = 0.0; rows = [(a, 0, 0, 0)]; lost = 0
    for f in range(a + 1, b + 1):
        e = pf.get(f)
        if not e or e.get('outlier') or e.get('inliers', 0) < 40: lost += 1
        else: lz += math.log(1 + e['zoom_pct'] / 100); x += e['dx']; y += e['dy']
        if (f - a) % 2 == 0: rows.append((f, lz, x, y))
    key = 1 if abs(lz) > .03 else (2 if abs(x) > abs(y) else 3)
    end = rows[-1][key] or 1e-9
    lut = [round(r[key] / end, 3) for r in rows]
    out[name] = dict(frames=[a, b], zoom_pct=round((math.exp(lz) - 1) * 100, 1), pan_x=round(x), pan_y=round(y),
                     lost=lost, lut_of=['', 'zoom', 'pan_x', 'pan_y'][key], lut_2f=lut)
    print(f"{name:28s} f{a}-{b} zoom {out[name]['zoom_pct']:+.1f}% pan ({x:+.0f},{y:+.0f}) lost {lost} LUT {lut}")
if len(sys.argv) > 3: json.dump(out, open(sys.argv[3], 'w'), indent=1)
