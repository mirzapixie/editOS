#!/usr/bin/env python3
"""Breakdown verification: ours vs the reference, in pictures and numbers.

  python3 -I compare.py sheet <ref.mp4> <ours.mp4> <out.jpg> [--frames 0,10,20 | --every 15] [--map ours=ref.json]
      ref | ours pairs, labelled, with SSIM per pair and the mean. A pair under 0.6 is flagged '!'.
      Same frame numbers by default (frame-for-frame recreate); --map gives {our_frame: ref_frame} when the timing moved.
  python3 -I compare.py video <ref.mp4> <ours.mp4> <out.mp4>
      side-by-side video, reference left, ours right, the reference audio under both (what Sarath watches).
  python3 -I compare.py seam <ref.mp4> <ours.mp4> <out.mp4> --at F [--half 15]
      the seam clip: F-15..F+15 of both, side by side, at half speed. One per section boundary.
SSIM here is the luma SSIM on a 360x640 copy: about 0.9+ is "same frame", 0.7-0.9 small offsets, < 0.6 different.
It checks layout and timing; colour and texture are checked by texture.py, sound by sfx.py.
"""
import argparse, json, subprocess, cv2, numpy as np
from PIL import Image, ImageDraw
ap = argparse.ArgumentParser(); ap.add_argument('mode', choices=['sheet', 'video', 'seam']); ap.add_argument('ref'); ap.add_argument('ours'); ap.add_argument('out')
ap.add_argument('--frames'); ap.add_argument('--every', type=int, default=15); ap.add_argument('--map'); ap.add_argument('--at', type=int); ap.add_argument('--half', type=int, default=15)
a = ap.parse_args()
def grab(v, f):
    cap = cv2.VideoCapture(v); cap.set(cv2.CAP_PROP_POS_FRAMES, f); ok, im = cap.read(); return cv2.resize(im, (360, 640), interpolation=cv2.INTER_AREA) if ok else None
def ssim(x, y):
    x = cv2.cvtColor(x, cv2.COLOR_BGR2GRAY).astype(np.float64); y = cv2.cvtColor(y, cv2.COLOR_BGR2GRAY).astype(np.float64)
    C1, C2 = (.01 * 255) ** 2, (.03 * 255) ** 2; bl = lambda z: cv2.GaussianBlur(z, (11, 11), 1.5)
    mx, my = bl(x), bl(y); sx, sy, sxy = bl(x * x) - mx * mx, bl(y * y) - my * my, bl(x * y) - mx * my
    return float((((2 * mx * my + C1) * (2 * sxy + C2)) / ((mx * mx + my * my + C1) * (sx + sy + C2))).mean())
if a.mode == 'sheet':
    n = int(cv2.VideoCapture(a.ours).get(cv2.CAP_PROP_FRAME_COUNT))
    ours_f = [int(x) for x in a.frames.split(',')] if a.frames else list(range(0, n, a.every))
    mp = {int(k): v for k, v in json.load(open(a.map)).items()} if a.map else {}
    tw, th, cols = 180, 320, 6; rows = (len(ours_f) + cols - 1) // cols
    S = Image.new('RGB', (cols * (2 * tw + 6), rows * (th + 16)), 'black'); D = ImageDraw.Draw(S); scores = []
    for i, f in enumerate(ours_f):
        rf = mp.get(f, f); r, o = grab(a.ref, rf), grab(a.ours, f)
        if r is None or o is None: continue
        s = ssim(r, o); scores.append((f, s)); x, y = (i % cols) * (2 * tw + 6), (i // cols) * (th + 16)
        S.paste(Image.fromarray(cv2.resize(r, (tw, th))[..., ::-1]), (x, y)); S.paste(Image.fromarray(cv2.resize(o, (tw, th))[..., ::-1]), (x + tw, y))
        D.text((x + 2, y + th + 2), f'ref f{rf} | ours f{f}  ssim {s:.2f}{" !" if s < .6 else ""}', fill='yellow' if s >= .6 else 'red')
    S.save(a.out, quality=85); v = [s for _, s in scores]
    print(f'{len(v)} pairs  mean SSIM {np.mean(v):.3f}  min {min(v):.3f} (f{min(scores, key=lambda q: q[1])[0]})  flagged: {[f for f, s in scores if s < .6]}')
elif a.mode == 'video':
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.ref, '-i', a.ours, '-filter_complex', '[0:v]scale=540:960,setsar=1[l];[1:v]scale=540:960,setsar=1[r];[l][r]hstack=inputs=2[v]',
                    '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', a.out], check=True); print('wrote', a.out)
else:
    fps = cv2.VideoCapture(a.ref).get(cv2.CAP_PROP_FPS) or 30; t0 = max(0, a.at - a.half) / fps; d = 2 * a.half / fps
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t0:.3f}', '-t', f'{d:.3f}', '-i', a.ref, '-ss', f'{t0:.3f}', '-t', f'{d:.3f}', '-i', a.ours, '-filter_complex',
                    '[0:v]scale=540:960,setsar=1[l];[1:v]scale=540:960,setsar=1[r];[l][r]hstack=inputs=2,setpts=2*PTS,' + f"drawtext=text='seam f{a.at}':x=10:y=10:fontcolor=yellow:fontsize=28[v]",
                    '-map', '[v]', '-an', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', a.out], check=True); print('wrote', a.out)
