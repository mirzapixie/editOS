#!/usr/bin/env python3
"""prep_assets.py: film src images -> engine-ready images + the img map in idea.json.
usage: python3 -I prep_assets.py <film_dir>
idea.json "img_src": {engine_slot: "src/file.jpg"}. Photos are resized (long side 1600) to img/<slot>.jpg.
Cut-out slots (think / build / deliver, the s10 cards) get their background removed with rembg (isnet-general-use),
are cropped to the figure and saved as img/<slot>.png (the engine adds the white sticker edge itself).
Needs: pip install "rembg[cpu]" pillow; the model in ~/.u2net (github.com/danielgatis/rembg releases)."""
import sys, os, json
from PIL import Image
d = sys.argv[1]; idea_p = os.path.join(d, 'idea.json'); idea = json.load(open(idea_p))
CUT = {'think', 'build', 'deliver'}; os.makedirs(os.path.join(d, 'img'), exist_ok=True); sess = None; img = idea.get('img', {})
for slot, rel in idea.get('img_src', {}).items():
    p = os.path.join(d, rel)
    if not os.path.exists(p): print('missing', rel); continue
    im = Image.open(p).convert('RGB')
    if idea.get('flow_watermark', True):   # Flow puts a small sparkle ~60 px in from the bottom-right corner: crop it off
        w, h = im.size; c = int(min(w, h) * .11); im = im.crop((0, 0, w - c, h - c)) if slot in CUT else im.crop((c // 2, c // 2, w - c, h - c))
    im.thumbnail((1600, 1600))
    if slot in CUT:
        from rembg import remove, new_session
        sess = sess or new_session('isnet-general-use')
        cut = remove(im, session=sess)   # keep the source framing: the engine places cut-outs by the v4 image box
        # the engine draws cut-outs at fixed widths: pad to the v4 figure proportions (head near the top)
        out = os.path.join('img', slot + '.png'); cut.save(os.path.join(d, out))
    else:
        out = os.path.join('img', slot + '.jpg'); im.save(os.path.join(d, out), quality=90)
    img[slot] = '../films/' + os.path.basename(os.path.abspath(d)) + '/' + out; print(slot, '<-', rel)
idea['img'] = img; json.dump(idea, open(idea_p, 'w'), indent=1); print('img map written:', len(img), 'slots')
