"""Step 3. Render every frame of the stage to frames/NNNNN.jpg. usage: python3 render.py [workers=4]
Frames that already exist are skipped, so delete the ones you want redone (or the whole frames/ folder)."""
import sys, os, subprocess
from common import HERE, serve, open_page, clip
OUT = os.path.join(HERE, 'frames')
if len(sys.argv) == 4 and sys.argv[1] == '--range':
    from playwright.sync_api import sync_playwright
    a, b_ = int(sys.argv[2]), int(sys.argv[3]); srv = serve()
    with sync_playwright() as p:
        br, pg = open_page(p, srv.server_address[1]); st = pg.locator('#stage')
        for n in range(a, b_ + 1):
            path = os.path.join(OUT, f'{n:05d}.jpg')
            if os.path.exists(path): continue
            pg.evaluate(f'window.SCENE.frame({n / 30})')
            open(path + '.tmp', 'wb').write(st.screenshot(type='jpeg', quality=95)); os.replace(path + '.tmp', path)
        br.close()
    srv.shutdown(); print('done', a, b_, flush=True)
else:
    n = clip()['frames']; w = int(sys.argv[1]) if len(sys.argv) > 1 else 4; os.makedirs(OUT, exist_ok=True)
    step = -(-n // w); procs = [subprocess.Popen([sys.executable, os.path.abspath(__file__), '--range', str(a), str(min(n - 1, a + step - 1))]) for a in range(0, n, step)]
    bad = [p.wait() for p in procs]; have = len([f for f in os.listdir(OUT) if f.endswith('.jpg')])
    print(f'{have}/{n} frames in frames/'); sys.exit(1 if any(bad) or have < n else 0)
