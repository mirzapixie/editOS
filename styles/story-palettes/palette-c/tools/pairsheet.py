# usage: python3 -I pairsheet.py ref.mp4 ours_dir out.jpg  -> ours (left) | ref (right) pairs, 6 per row
import sys, glob, os, subprocess, io
from PIL import Image, ImageDraw
ref, od, out = sys.argv[1:4]
fs = sorted(glob.glob(os.path.join(od, 'f_*.png'))); tw, th = 180, 320; cols = 6
sheet = Image.new('RGB', (cols * tw * 2 + cols * 6, ((len(fs) + cols - 1) // cols) * th), 'black'); d = ImageDraw.Draw(sheet)
for k, f in enumerate(fs):
    n = int(os.path.basename(f)[2:7]); x = (k % cols) * (tw * 2 + 6); y = (k // cols) * th
    sheet.paste(Image.open(f).convert('RGB').resize((tw, th)), (x, y))
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', ref, '-vf', f'select=eq(n\\,{n})', '-vframes', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'])
    sheet.paste(Image.open(io.BytesIO(b)).convert('RGB').resize((tw, th)), (x + tw, y))
    d.rectangle([x, y, x + 70, y + 14], fill='black'); d.text((x + 2, y + 2), f'f{n}', fill='yellow')
sheet.save(out, quality=85); print(out, sheet.size)
