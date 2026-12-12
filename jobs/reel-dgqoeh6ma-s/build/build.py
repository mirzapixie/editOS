#!/usr/bin/env python3
"""Recreate of reel DgQoeH6Ma_S (Jobs 'passion' kinetic captions). 1080x1080, 30 fps.
Usage: python3 build.py <job_dir> [--out out.mp4] [--from F --to F]
job_dir holds: assets.json (asset -> {file, crop:[x,y,w,h] or null, inpaint:[[x,y,w,h],...], in:sec}),
               words.json  ([{w,start,end}] of the VO audio file, e.g. from faster-whisper),
               the VO media named by assets.json["VO"]["file"].
Needs python3, numpy, Pillow, ffmpeg. Fonts: env FONT_S (small words) / FONT_K (key words)."""
import json, os, sys, subprocess, difflib, re, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

W = H = 1080; FPS = 30
NAVY = (12, 17, 124); PAPER = (241, 242, 247); WHITE = (255, 255, 255); BLACK = (0, 0, 0)
FONT_S = os.environ.get("FONT_S", "/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf")
FONT_K = os.environ.get("FONT_K", "/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf")

QUOTE = ("People say you have to have a lot of passion for what you're doing and it's totally true and the reason "
         "is because it's so hard that if you don't any rational person would give up Oftentimes it's the ones that "
         "are successful loved what they did so they could persevere when it got really tough and the ones that "
         "didn't love it quit because they're sane right who would want to put up with this stuff if you don't love it").split()

def norm(w): return re.sub(r"[^a-z']", "", w.lower().replace("’", "'"))

def align(words):
    """map QUOTE index -> (start_f, end_f) using the transcript; gaps interpolated."""
    tw = [norm(x["w"]) for x in words]; qw = [norm(x) for x in QUOTE]
    m = {}
    for a, b, n in difflib.SequenceMatcher(None, qw, tw, autojunk=False).get_matching_blocks():
        for k in range(n): m[a + k] = words[b + k]
    known = sorted(m)
    out = []
    for i in range(len(QUOTE)):
        if i in m: s, e = m[i]["start"], m[i]["end"]
        else:
            lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
            s0 = m[lo]["end"] if lo is not None else 0; s1 = m[hi]["start"] if hi is not None else s0 + .3
            n = (hi if hi is not None else i + 1) - (lo if lo is not None else -1)
            f = (i - (lo if lo is not None else -1)) / n; s = s0 + (s1 - s0) * f; e = s + .15
        out.append((s, e))
    return out

# ---------------- edit plan (frame numbers relative to word onsets) ----------------
# shot: (start=(word, offset_f) or abs frame int, kind, asset, opts)   ends at next shot start
def plan(wf):
    w = lambda i, o=0: wf[i] + o
    S = []
    # S1 intro strobe 0..27 (ref): 2-4 frame flashes, inverted Mac, title card
    S += [(0, "img", "jobs_portrait", {}), (4, "img", "mac128k", {"invert": 1}), (8, "img", "iphone_dock", {}),
          (12, "img", "apple_campus_sign", {}), (16, "img", "macintosh_desk", {"wash": .55}),
          (20, "img", "jobs_keynote_b", {}), (24, "card", PAPER, {"title": "Steve Jobs"})]
    S += [(28, "vo", "d5", {"z": (1.0, 1.04)}),                       # S2 wide (asset d5_wide crop)
          (w(3, -3), "vo", "d5_close", {"z": (1.02, 1.08)}),
          (w(9), "card", PAPER, {}), (w(9, 11), "card", BLACK, {}),
          (w(10, 2), "vid", "broll_laptop_cozy", {"z": (1.0, 1.05)}),   # S3
          (w(13), "vid", "broll_laptop_cozy_b", {"z": (1.06, 1.1)}),
          (w(14, 15), "vo", "d5_close", {"z": (1.04, 1.1)}),           # S4
          (w(18, 1), "vid", "broll_laptop_window", {"z": (1.0, 1.04)}),  # S5
          (w(25, 4), "vid", "broll_touchscreen_night", {"z": (1.0, 1.05)}),
          (w(30, 3), "vo", "d5_close", {"z": (1.03, 1.08)}),           # S6
          (w(34, 2), "card", PAPER, {}), (w(35, 8), "card", NAVY, {}),
          (w(36, -31), "img", "jobs_keynote", {"z": (1.0, 1.05)}),      # S7
          (w(36, -10), "vo", "d5_close", {"z": (1.05, 1.1)}),
          (w(37, -1), "img", "jobs_iphone4", {"invert": 1}),
          (w(37), "img", "jobs_iphone4", {"z": (1.0, 1.05)}),
          (w(43, -4), "vid", "broll_hands_typing", {"z": (1.0, 1.05), "mblur": 6}),  # S8
          (w(50, 1), "card", NAVY, {}), (w(51, -1), "card", PAPER, {}),
          (w(52, -4), "vid", "broll_stressed_laptop", {"z": (1.0, 1.04)}),  # S9
          (w(56, 8), "vo", "d5_down", {"z": (1.02, 1.06)}),
          (w(60, 4), "vid", "broll_laptop_cafe", {"z": (1.0, 1.04)}),
          (w(63, 7), "vid", "broll_treadmill_night", {"z": (1.0, 1.04)}),
          (w(67, 10), "vo", "d5_34", {"z": (1.02, 1.07)}),            # S10
          (w(77, 4), "card", BLACK, {}), (w(80), "card", PAPER, {}),
          (w(81, 19), "vo", "d5_close", {"z": (1.03, 1.07)})]
    return S

# caption blocks: (from_f, to_f, anchor(x,y in 0..1), align, glow, lines) ; token = (word_idx, style, text_override)
# style: s small white, k key white, n small navy, K key navy, B huge white, C card huge navy, c card small dark
def captions(wf, shots_end):
    w = lambda i, o=0: wf[i] + o
    L = lambda *t: list(t)
    C = []
    C.append((w(0, -2), w(3, -3), (.80, .23), "c", "dark", [L((0, "k")), L((1, "s"))]))
    C.append((w(2, -2), w(9), (.10, .22), "l", "dark", [L((2, "s"), (3, "s")), L((4, "s"), (5, "s")), L((6, "s"), (7, "k"))]))
    C.append((w(9), w(10, 2), (.5, .5), "c", None, [L((9, "C"))]))                     # passion card
    C.append((w(10, -2), w(14, 15), (.10, .10), "l", "dark", [L((10, "s"), (11, "s")), L((12, "s")), L((13, "k"))]))
    C.append((w(14, 4), w(18, 1), (.12, .30), "l", "dark", [L((14, "s"), (15, "s")), L((16, "s"), (17, "k"))]))
    C.append((w(18, 1), w(25, 4), (.07, .20), "l", "dark", [L((18, "s"), (19, "s"), (20, "k")), L((21, "s"), (22, "s")), L((23, "s"), (24, "s"))]))
    C.append((w(25, 4), w(30, 3), (.28, .10), "c", "dark", [L((25, "B")), L((26, "s"), (27, "s"), (28, "s"), (29, "s"))]))
    C.append((w(30, 3), w(34, 2), (.05, .20), "l", "dark", [L((30, "s"), (31, "k")), L((32, "s"))]))
    C.append((w(34, 2), w(36, -31), (.45, .45), "c", None, [L((34, "c")), L((35, "C"))]))
    C.append((w(36, -4), w(37, -1), (.04, .22), "l", "dark", [L((36, "k"))]))
    C.append((w(37, 2), w(42, -1), (.80, .20), "c", "dark", [L((37, "s"), (38, "s"), (39, "k")), L((40, "s"), (41, "s"))]))
    C.append((w(42, -1), w(43, -4), (.83, .26), "c", "dark", [L((42, "k"))]))
    C.append((w(43, -4), w(50, 1), (.06, .22), "l", "dark", [L((43, "k"), (44, "s")), L((45, "s"), (46, "s")), L((47, "s"), (48, "s"), (49, "s"))]))
    C.append((w(50, 1), w(52, -4), (.5, .5), "c", None, [L((50, "Cw"))]))
    C.append((w(52, -4), w(56, 8), (.86, .20), "c", "dark", [L((51, "s"), (52, "s")), L((53, "s")), L((54, "s")), L((55, "k"))]))
    C.append((w(56, 8), w(60, 4), (.78, .22), "c", "dark", [L((56, "s"), (57, "s")), L((58, "k"), (59, "s"))]))
    C.append((w(60, 4), w(63, 7), (.72, .20), "c", "light", [L((60, "K"), (61, "n"), (62, "n"))]))
    C.append((w(63, 7), w(67, 10), (.30, .10), "c", "dark", [L((63, "B")), L((64, "s"), (65, "s"), (66, "s"))]))
    C.append((w(67, 10), w(77, 4), (.12, .10), "c", "dark", [L((67, "s")), L((68, "s"), (69, "s")), L((70, "s"), (71, "s"), (72, "s")), L((73, "s"), (74, "s")), L((75, "s"), (76, "k"))]))
    C.append((w(77, 4), w(80), (.5, .30), "c", None, [L((77, "s"), (78, "s"), (79, "s"))]))
    C.append((w(80), w(81, 19), (.45, .30), "c", None, [L((77, "c"), (78, "c"), (79, "c")), L((80, "C"), (81, "c"))]))
    return C

DISPLAY = {"s": None}
SIZES = {"s": 46, "k": 74, "n": 40, "K": 86, "B": 150, "C": 150, "Cw": 120, "c": 62}
COLORS = {"s": WHITE, "k": WHITE, "n": NAVY, "K": NAVY, "B": WHITE, "C": NAVY, "Cw": WHITE, "c": (20, 20, 40)}

_font = {}
def font(st):
    key = st
    if key not in _font:
        path = FONT_K if st in ("k", "K", "B", "C", "Cw") else FONT_S
        _font[key] = ImageFont.truetype(path, SIZES[st])
    return _font[key]

def tok_text(i):
    t = QUOTE[i]
    if i in (13, 29, 36, 66): t += ","
    if i in (17, 35, 55): t += "."
    if i in (67, 81): t += "?"
    if i == 64: t = "'cause"
    if i == 0: t = "People"
    if i == 37: t = "it's"
    return t

_sprite = {}
def sprite(i, st, blur, color=None):
    color = color or COLORS[st]
    key = (i, st, blur, color)
    if key in _sprite: return _sprite[key]
    f = font(st); t = tok_text(i)
    x0, y0, x1, y1 = f.getbbox(t); pad = 24
    im = Image.new("RGBA", (x1 - x0 + 2 * pad, f.size + 2 * pad), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((pad - x0, pad), t, font=f, fill=color + (255,))
    if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
    _sprite[key] = (im, pad, x1 - x0)
    return _sprite[key]

def layout(block):
    _, _, (ax, ay), al, _, lines = block
    rows = []; y = ay * H
    for line in lines:
        ws = [(i, st) for i, st in line]
        gap = 14; widths = [sprite(i, st, 0)[2] for i, st in ws]
        lw = sum(widths) + gap * (len(ws) - 1); lh = max(SIZES[st] for _, st in ws)
        x = ax * W - (lw / 2 if al == "c" else 0)
        row = []
        for (i, st), wd in zip(ws, widths):
            row.append((i, st, x, y + (lh - SIZES[st]) * .78)); x += wd + gap
        rows.append(row); y += lh * 1.02
    return rows

def draw_block(frame, block, f, wf, card_bg=None):
    rows = layout(block); glow = block[4]
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    xs = [x for r in rows for _, _, x, _ in r]; ys = [y for r in rows for _, _, _, y in r]
    if glow and xs:
        cx = (min(xs) + max(x + sprite(i, st, 0)[2] for r in rows for i, st, x, _ in r)) / 2
        cy = (min(ys) + max(ys) + 60) / 2
        g = Image.new("L", (W, H), 0); rx = 320; ry = 70 + 40 * len(rows)
        ImageDraw.Draw(g).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=120 if glow == "dark" else 190)
        g = g.filter(ImageFilter.GaussianBlur(60))
        col = (0, 0, 0) if glow == "dark" else (240, 240, 236)
        frame.paste(Image.new("RGB", (W, H), col), (0, 0), g)
    for r in rows:
        for i, st, x, y in r:
            s = wf[i]; lead = 6
            if f < s - lead: continue
            if f < s: blur, a = 6, .35
            else: blur, a = (max(0, 4 - 2 * (f - s)), 1.0)
            if card_bg is not None and st in ("s", "c") and f < s: continue
            color = COLORS[st]
            if card_bg == NAVY: color = WHITE
            if card_bg == BLACK: color = WHITE if f >= s else (120, 120, 120)
            im, pad, _ = sprite(i, st, blur, color)
            if a < 1: im = im.copy(); im.putalpha(im.getchannel("A").point(lambda v: int(v * a)))
            layer.alpha_composite(im, (int(x - pad), int(y - pad)))
    if any(st in ("C", "Cw") for r in rows for _, st, _, _ in r):      # card word grows in (ref f76-86: x0.8 -> x1)
        g = 0.8 + 0.2 * ease(min(1, (f - block[0]) / 10))
        if g < 1:
            big = layer.resize((int(W * g), int(H * g)), Image.LANCZOS); layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            layer.alpha_composite(big, ((W - big.width) // 2, (H - big.height) // 2))
    frame.paste(layer, (0, 0), layer)

# ---------------- media ----------------
def cover(img, z=1.0, cx=.5, cy=.5):
    iw, ih = img.size; s = max(W / iw, H / ih) * z
    nw, nh = int(iw * s + .5), int(ih * s + .5)
    img = img.resize((nw, nh), Image.LANCZOS)
    x = int((nw - W) * cx); y = int((nh - H) * cy)
    return img.crop((x, y, x + W, y + H))

def prep(img, a):
    if a.get("crop"): x, y, w_, h_ = a["crop"]; img = img.crop((x, y, x + w_, y + h_))
    return img

def inpaint(img, rects, scale):
    for x, y, w_, h_ in rects or []:
        x, y, w_, h_ = [int(v * scale) for v in (x, y, w_, h_)]
        band = img.crop((x, max(0, y - 30), x + w_, y + h_ + 30)).filter(ImageFilter.GaussianBlur(28))
        img.paste(band.crop((0, 30 if y >= 30 else y, w_, (30 if y >= 30 else y) + h_)), (x, y))
    return img

class Video:
    def __init__(s, path): s.path = path; s.cache = {}
    def frames(s, t0, n):
        key = (round(t0, 3), n)
        if key not in s.cache:
            p = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                                "-of", "csv=p=0", s.path], capture_output=True, text=True).stdout.split("\n")[0].split(",")
            iw, ih = int(p[0]), int(p[1])
            raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(0, t0):.3f}", "-i", s.path, "-frames:v", str(n),
                                  "-vf", f"fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
            k = len(raw) // (iw * ih * 3)
            arr = np.frombuffer(raw[:k * iw * ih * 3], np.uint8).reshape(k, ih, iw, 3) if k else np.zeros((1, ih, iw, 3), np.uint8)
            s.cache = {key: arr}
        return s.cache[key]

def ease(t): return t * t * (3 - 2 * t)

def main():
    job = sys.argv[1]; args = sys.argv[2:]
    out = args[args.index("--out") + 1] if "--out" in args else os.path.join(job, "renders", "recreate_v1.mp4")
    A = json.load(open(os.path.join(job, "assets.json")))
    words = json.load(open(os.path.join(job, "words.json")))
    vo = A["VO"]; wt = align(words)
    t0 = wt[0][0] - 0.70                                  # reference: "People" lands at 0.70 s
    wf = [int(round((s - t0) * FPS)) for s, e in wt]
    shots = sorted(plan(wf), key=lambda x: x[0])
    total = wf[-1] + 43                             # ref: 1.3 s tail after the last word
    caps = captions(wf, total)
    fa = int(args[args.index("--from") + 1]) if "--from" in args else 0
    fb = int(args[args.index("--to") + 1]) if "--to" in args else total
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    vf = os.path.join(job, vo["file"])
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                            "-i", "-", "-ss", f"{t0 + fa / FPS:.3f}", "-i", vf, "-map", "0:v", "-map", "1:a", "-t", f"{(fb - fa) / FPS:.3f}",
                            "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-af", "apad", "-c:a", "aac", "-b:a", "192k",
                            out], stdin=subprocess.PIPE)
    vids = {}; imgs = {}
    rng = np.random.default_rng(7); grain = [rng.normal(0, 5, (H, W, 1)).astype(np.float32) for _ in range(6)]
    for f in range(fa, fb):
        k = max(j for j, s in enumerate(shots) if s[0] <= f) if f >= shots[0][0] else 0
        st, kind, src, o = shots[k]; en = shots[k + 1][0] if k + 1 < len(shots) else total
        p = (f - st) / max(1, en - st); z0, z1 = o.get("z", (1.0, 1.04)); z = z0 + (z1 - z0) * ease(min(1, p))
        card_bg = None
        if kind == "card":
            fr = Image.new("RGB", (W, H), src); card_bg = src
            if o.get("title"):
                ft = ImageFont.truetype(FONT_K, 92); d = ImageDraw.Draw(fr); tw = d.textlength(o["title"], font=ft)
                d.text(((W - tw) / 2, H / 2 - 56), o["title"], font=ft, fill=(16, 20, 60))
        elif kind == "img":
            a = A[src]
            if src not in imgs: imgs[src] = prep(Image.open(os.path.join(job, a["file"])).convert("RGB"), a)
            fr = cover(imgs[src], z)
        else:
            a = A[src]; path = os.path.join(job, a["file"])
            if path not in vids: vids[path] = Video(path)
            if kind == "vo": ts = (st / FPS + t0) + (a.get("in", 0) or 0)    # VO clip: lip sync with the voice
            else: ts = a.get("in", 0)
            arr = vids[path].frames(ts, en - st + 2)
            im = Image.fromarray(arr[min(f - st, len(arr) - 1)]); sc = 1.0
            if a.get("inpaint"): im = inpaint(im, a["inpaint"], sc)
            fr = cover(prep(im, a), z)
            if o.get("mblur") and f - st < o["mblur"]:
                r = (o["mblur"] - (f - st)) * 6
                fr = fr.filter(ImageFilter.BoxBlur(r))
        if o.get("invert"): fr = ImageOps.invert(fr.convert("L")).convert("RGB")
        if o.get("wash"): fr = Image.blend(fr, Image.new("RGB", (W, H), (250, 228, 230)), o["wash"])
        for b in caps:
            if b[0] <= f < b[1]: draw_block(fr, b, f, wf, card_bg)
        a8 = np.asarray(fr, np.float32) + grain[f % 6]
        enc.stdin.write(np.clip(a8, 0, 255).astype(np.uint8).tobytes())
    enc.stdin.close(); enc.wait(); print("wrote", out, fb - fa, "frames")

if __name__ == "__main__":
    main()
