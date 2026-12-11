#!/usr/bin/env python3
"""editOS Preview Studio server (stdlib only). Serves the Studio page, project media with HTTP Range (so the video
can seek), the live timeline (re-read on every poll, so Claude's patches show up without a reload) and the notes API.

usage: python3 studio/server.py <project> [--port 8765] [--no-open]   (normally: edos studio <project>)
Listens on 127.0.0.1 only.
"""
import argparse, base64, json, mimetypes, os, re, sys, time, webbrowser
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import unquote, urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "tools"))
import edos  # noqa: E402

ap = argparse.ArgumentParser(); ap.add_argument("project"); ap.add_argument("--port", type=int, default=8765)
ap.add_argument("--no-open", action="store_true"); A = ap.parse_args()
PROJ = os.path.join(ROOT, "projects", A.project)
NOTES = os.path.join(PROJ, "work", "notes.json")


def state():
    tl = edos.load_json(os.path.join(PROJ, "work", "timeline.json"))
    rb = edos.rulebook()
    notes = edos.load_json(NOTES, [])
    if not tl:
        return {"project": A.project, "timeline": None, "notes": notes}
    d = edos.derive(tl, rb)
    slim = {k: v for k, v in tl.items() if k not in ("removed", "history")}
    slim["segments"] = [{k: v for k, v in s.items() if k != "words"} for s in tl["segments"]]
    return {"project": A.project, "timeline": slim, "derived": d, "notes": notes,
            "removed": len(tl.get("removed", [])), "history": tl.get("history", [])[-8:],
            "captions_style": rb.get("captions", {}), "colors": rb.get("colors", {}), "format": rb.get("format", {})}


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send_json(self, obj, code=200):
        b = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code); self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b))); self.send_header("Cache-Control", "no-store"); self.end_headers()
        self.wfile.write(b)

    def send_file(self, path):
        if not os.path.isfile(path):
            self.send_error(404); return
        size = os.path.getsize(path); ctype = mimetypes.guess_type(path)[0] or "application/octet-stream"
        rng = self.headers.get("Range"); start, end = 0, size - 1
        m = re.match(r"bytes=(\d*)-(\d*)", rng or "")
        if m:
            if m.group(1):
                start = int(m.group(1)); end = int(m.group(2)) if m.group(2) else size - 1
            else:
                start = max(0, size - int(m.group(2)))
            end = min(end, size - 1)
            self.send_response(206); self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        else:
            self.send_response(200)
        self.send_header("Content-Type", ctype); self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1)); self.send_header("Cache-Control", "no-store"); self.end_headers()
        with open(path, "rb") as f:
            f.seek(start); left = end - start + 1
            try:
                while left > 0:
                    chunk = f.read(min(1 << 20, left))
                    if not chunk:
                        break
                    self.wfile.write(chunk); left -= len(chunk)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def do_GET(self):
        u = urlparse(self.path); path = unquote(u.path)
        if path in ("/", "/index.html"):
            return self.send_file(os.path.join(HERE, "index.html"))
        if path == "/api/state":
            return self.send_json(state())
        if path == "/api/version":
            tl = edos.load_json(os.path.join(PROJ, "work", "timeline.json"), {}) or {}
            nm = os.path.getmtime(NOTES) if os.path.exists(NOTES) else 0
            return self.send_json({"v": tl.get("version", 0), "notes": nm})
        if path.startswith("/media/"):
            full = os.path.realpath(os.path.join(PROJ, path[len("/media/"):]))
            if not full.startswith(os.path.realpath(PROJ) + os.sep):
                return self.send_error(403)
            return self.send_file(full)
        self.send_error(404)

    def read_body(self):
        n = int(self.headers.get("Content-Length", 0) or 0)
        return json.loads(self.rfile.read(n) or b"{}")

    def do_POST(self):
        path = urlparse(self.path).path; body = self.read_body()
        notes = edos.load_json(NOTES, [])
        if path == "/api/notes":
            nid = f"n{(max([int(n['id'][1:]) for n in notes] or [0]) + 1):03d}"
            note = {"id": nid, "status": "open", "created": time.strftime("%Y-%m-%d %H:%M:%S"),
                    **{k: body.get(k) for k in ("t", "seg", "src", "src_t", "box", "text", "kind")}}
            img = body.get("image")
            if img and img.startswith("data:image/"):
                os.makedirs(os.path.join(PROJ, "work", "notes"), exist_ok=True)
                fp = os.path.join(PROJ, "work", "notes", f"{nid}.jpg")
                with open(fp, "wb") as f:
                    f.write(base64.b64decode(img.split(",", 1)[1]))
                note["image"] = os.path.relpath(fp, PROJ)
            notes.append(note); edos.save_json(NOTES, notes)
            return self.send_json(note)
        m = re.match(r"/api/notes/(n\d+)$", path)
        if m:
            for n in notes:
                if n["id"] == m.group(1):
                    if body.get("delete"):
                        notes.remove(n)
                    else:
                        for k in ("text", "status"):
                            if k in body:
                                n[k] = body[k]
                    edos.save_json(NOTES, notes)
                    return self.send_json({"ok": True})
            return self.send_json({"error": "no such note"}, 404)
        self.send_error(404)


srv = ThreadingHTTPServer(("127.0.0.1", A.port), H)
url = f"http://127.0.0.1:{A.port}/"
print(f"editOS Preview Studio for '{A.project}' -> {url}  (Ctrl+C to stop)", flush=True)
if not A.no_open:
    try:
        webbrowser.open(url)
    except Exception:
        pass
try:
    srv.serve_forever()
except KeyboardInterrupt:
    pass
