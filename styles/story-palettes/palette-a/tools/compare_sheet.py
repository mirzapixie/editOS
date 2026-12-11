#!/usr/bin/env python3
"""ref vs ours stills: python3 -I compare_sheet.py <ref.mp4> <ours_dir (fNNNN.png = ref frame idx)> <out.jpg>"""
import glob, subprocess, sys
from PIL import Image, ImageDraw
ref, od, out = sys.argv[1:4]; fs = sorted(glob.glob(od + '/f*.png')); cols = min(len(fs), 8)
rows = (len(fs) + cols - 1) // cols; s = Image.new('RGB', (216 * cols, 384 * rows * 2)); d = ImageDraw.Draw(s)
for i, f in enumerate(fs):
    n = int(f[-8:-4]); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ref, '-vf', f'select=eq(n\\,{n}),scale=216:384', '-vframes', '1', '/tmp/_rf.png'])
    c, r = i % cols, (i // cols) * 2
    s.paste(Image.open('/tmp/_rf.png'), (c * 216, r * 384)); s.paste(Image.open(f).convert('RGB').resize((216, 384)), (c * 216, (r + 1) * 384))
    d.text((c * 216 + 4, r * 384 + 4), f'ref f{n}', fill='yellow'); d.text((c * 216 + 4, (r + 1) * 384 + 4), f'ours f{n}', fill='cyan')
s.save(out, quality=85)
