import sys
from PIL import Image, ImageDraw
out, a, b, st = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
fs = list(range(a, b+1, st)); cols = 6; rows = (len(fs)+cols-1)//cols
S = Image.new('RGB', (cols*270, rows*480), 'black'); d = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    im = Image.open(f'/tmp/rf/all/f{f:04d}.png'); x, y = (i%cols)*270, (i//cols)*480
    S.paste(im, (x, y)); d.rectangle([x, y, x+60, y+22], fill='black'); d.text((x+4, y+4), f'f{f}', fill='yellow')
S.save(out, quality=80)
