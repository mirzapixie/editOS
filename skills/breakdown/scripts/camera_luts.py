#!/usr/bin/env python3
"""Breakdown step 2b: per-shot camera tables + 2-frame LUTs from cam_track.py output.

usage: python3 -I camera_luts.py <track.json> <shots.json> <out.json>
shots.json = [{"name": "A presenter", "a": 0, "b": 61, "anchor": 30, "fill": {"1": [0.86, 75, 110]}}, ...]
  a, b    first/last frame of the shot (one shot = one camera; a hard cut starts a new shot)
  anchor  the frame that is "camera 1.0" (a hold frame where the layout is at rest); world = that frame's pixels
  fill    optional hand values [s, tx, ty] for steps the tracker lost (blur, strobe); read them off the sheets
Output per shot: cam [[f, S, X, Y, filled]] with screen = S*world + (X, Y) in full-res px,
zoom % / pan over the shot, and lut_2f: the dominant move as 0..1 progress every 2 frames. Use the table as-is in the
stage (CAM_A, CAM_B...). Never swap it for a named ease. Lost steps with no fill are interpolated from neighbours and
flagged (filled=1): check those frames by eye.
"""
import json, math, sys
tr = json.load(open(sys.argv[1])); shots = json.load(open(sys.argv[2]))
step = {o['f']: [o['s'], o['tx'], o['ty']] for o in tr['per_frame'] if not o.get('outlier')}
out = {}
for sh in shots:
    a, b, anc = sh['a'], sh['b'], sh.get('anchor', sh['a']); fill = {int(k): v for k, v in sh.get('fill', {}).items()}
    st, flag = {}, {}
    known = [f for f in range(a + 1, b + 1) if f in step or f in fill]
    for f in range(a + 1, b + 1):
        if f in fill: st[f] = fill[f]; flag[f] = 1
        elif f in step: st[f] = step[f]; flag[f] = 0
        else:  # interpolate the step from the nearest good neighbours
            lo = max([x for x in known if x < f], default=None); hi = min([x for x in known if x > f], default=None)
            src = [st.get(lo) or step.get(lo) or fill.get(lo), step.get(hi) or fill.get(hi)]
            src = [x for x in src if x]
            st[f] = [sum(x[i] for x in src) / len(src) for i in range(3)] if src else [1, 0, 0]; flag[f] = 1
    C = {anc: [1.0, 0.0, 0.0]}
    for f in range(anc + 1, b + 1): s, tx, ty = st[f]; S, X, Y = C[f - 1]; C[f] = [S * s, s * X + tx, s * Y + ty]
    for f in range(anc, a, -1): s, tx, ty = st[f]; S, X, Y = C[f]; C[f - 1] = [S / s, (X - tx) / s, (Y - ty) / s]
    cam = [[f, round(C[f][0], 4), round(C[f][1], 1), round(C[f][2], 1), flag.get(f, 0)] for f in range(a, b + 1)]
    W, H = tr.get('size', [1080, 1920])
    # dominant move: zoom if the scale changes > 3 %, else the bigger pan of the frame centre
    centre = [((W / 2 - X) / S, (H / 2 - Y) / S) for _, S, X, Y, _ in cam]
    lz = [math.log(c[1] / cam[0][1]) for c in cam]; px = [c[0] - centre[0][0] for c in centre]; py = [c[1] - centre[0][1] for c in centre]
    ser, kind = (lz, 'zoom') if abs(lz[-1]) > .03 or max(map(abs, lz)) > .03 else ((px, 'pan_x') if abs(px[-1]) >= abs(py[-1]) else (py, 'pan_y'))
    end = ser[-1] if abs(ser[-1]) > 1e-9 else (max(ser, key=abs) or 1e-9)
    lut = [round(ser[i] / end, 3) for i in range(0, len(ser), 2)]
    out[sh['name']] = dict(frames=[a, b], anchor=anc, zoom_pct=round((cam[-1][1] / cam[0][1] - 1) * 100, 1),
                           pan=[round(px[-1]), round(py[-1])], filled=[c[0] for c in cam if c[4]], lut_of=kind, lut_2f=lut, cam=cam)
    print(f"{sh['name']:24s} f{a}-{b} anchor {anc}  S {cam[0][1]}→{cam[-1][1]}  zoom {out[sh['name']]['zoom_pct']:+.1f}%  "
          f"pan ({px[-1]:+.0f},{py[-1]:+.0f})  filled {len(out[sh['name']]['filled'])}  LUT[{kind}] {lut}")
json.dump(out, open(sys.argv[3], 'w'), indent=1)
