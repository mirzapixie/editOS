"""Shared helpers: a local web server for stage/ and the headless browser page."""
import os, threading, http.server, functools, socketserver, json

HERE = os.path.dirname(os.path.abspath(__file__))
STAGE = os.path.join(HERE, 'stage')
CLIP = os.path.join(STAGE, 'assets', 'clip.json')


def clip():
    if not os.path.exists(CLIP): raise SystemExit('stage/assets/clip.json is missing: run "python3 prep.py" first')
    return json.load(open(CLIP))


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    s = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=STAGE))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


def open_page(p, port):
    b = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    pg.on('pageerror', lambda e: print('  pageerror:', str(e)[:300]))
    pg.goto(f'http://127.0.0.1:{port}/su.html'); pg.wait_for_function('window.READY === true', timeout=120000)
    return b, pg
