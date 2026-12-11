"""Step 2. Check frames before the full render. usage: python3 frames.py <out_dir> <t> [<t> ...]   (times in seconds)
Writes <out_dir>/t_<time>.jpg at 1080x1920 and <out_dir>/sheet.png with all of them side by side."""
import sys, os
from playwright.sync_api import sync_playwright
from common import serve, open_page, clip
clip(); out = sys.argv[1]; os.makedirs(out, exist_ok=True); srv = serve(); paths = []
with sync_playwright() as p:
    b, pg = open_page(p, srv.server_address[1])
    for t in sys.argv[2:]:
        pg.evaluate(f'window.SCENE.frame({float(t)})'); path = os.path.join(out, f't_{float(t):05.2f}.jpg'); paths.append(path)
        pg.locator('#stage').screenshot(path=path, type='jpeg', quality=88)
    b.close()
srv.shutdown()
try:
    import cv2, numpy as np
    ims = [cv2.resize(cv2.imread(f), (270, 480)) for f in paths]; ims += [np.zeros_like(ims[0])] * (-len(ims) % 7)
    cv2.imwrite(os.path.join(out, 'sheet.png'), np.vstack([np.hstack(ims[k:k + 7]) for k in range(0, len(ims), 7)]))
except Exception as e: print('no sheet:', e)
print(len(paths), 'frames ->', out)
