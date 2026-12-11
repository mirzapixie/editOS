# usage: python3 -I pairs_sheet.py <our_frames_dir> <ref.mp4> <out.jpg> f1 f2 ...  -> ours|ref pairs, labelled
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw
d, ref, out, fr = sys.argv[1], sys.argv[2], sys.argv[3], [int(x) for x in sys.argv[4:]]
w, h = 180, 320; cols = 6; rows = (len(fr) + cols - 1) // cols
S = Image.new('RGB', (cols * w * 2 + cols * 6, rows * h), 'black'); D = ImageDraw.Draw(S)
for i, f in enumerate(fr):
    ours = Image.open(f'{d}/f{f:05d}.png').convert('RGB').resize((w, h))
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', ref, '-vf', f'select=eq(n\\,{f}),scale={w}:{h}', '-vframes', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'])
    r = Image.frombytes('RGB', (w, h), raw)
    x, y = (i % cols) * (2 * w + 6), (i // cols) * h
    S.paste(ours, (x, y)); S.paste(r, (x + w, y)); D.rectangle([x, y, x + 70, y + 13], fill='black'); D.text((x + 2, y + 1), f'f{f} ours|ref', fill='yellow')
S.save(out, quality=85)
