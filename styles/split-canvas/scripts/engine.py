"""EditOS split-canvas engine: canvas backgrounds, type, easing, A-roll reader, frame compositor, scene renderer.
Scenes are plain functions `fn(d, npl, t)`: draw PIL shapes/text on `d` (ImageDraw on an RGBA layer, `d._image` is the layer)
and glowing strokes into `npl` (float32 RGBA array). Everything is keyed to `t` in seconds of the source clip.
"""
import sys, os, math, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 25           # FPS: set engine.FPS to the source clip's frame rate before rendering
RED, YEL, PUR, WHITE, GRN = (214, 22, 44), (255, 222, 33), (190, 60, 255), (255, 255, 255), (60, 200, 110)
_FONTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "fonts")
_cache = {}
def F(name, size):
    """Inter family by file stem, e.g. F("Inter-Bold", 40), F("InterDisplay-Black", 120)."""
    k = (name, size)
    if k not in _cache: _cache[k] = ImageFont.truetype(os.path.join(_FONTS, name + ".otf"), size)
    return _cache[k]
def S(size):
    """Italic display serif (Crimson Text Italic stand-in for the reference's condensed italic)."""
    k = ("serif", size)
    if k not in _cache: _cache[k] = ImageFont.truetype(os.path.join(_FONTS, "CrimsonText-Italic.ttf"), size)
    return _cache[k]

# ---------- easing ----------
def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def prog(t, start, dur): return clamp((t - start) / dur)
def eo(x): return 1 - (1 - x) ** 3                     # ease-out cubic
def back(x, s=1.6):                                    # overshoot; exactly 0 at x<=0 (guards float residue)
    if x <= 0: return 0.0
    x = x - 1; return x * x * ((s + 1) * x + s) + 1

# ---------- backgrounds ----------
def make_bg(light=False):
    base = np.full((H, W, 3), 238 if light else 9, np.uint8)
    if light:
        for x in range(0, W, 54): base[:, x:x + 1] = 222
        for y in range(0, H, 54): base[y:y + 1, :] = 222
    else:
        for y in range(18, H, 36):
            for x in range(18, W, 36):
                cv2.circle(base, (x, y), 2, (40, 40, 42), -1, cv2.LINE_AA)
        yy, xx = np.mgrid[0:H, 0:W]
        d = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H * 0.4) / (H * 0.75)) ** 2)
        base = (base * np.clip(1.25 - d, 0.35, 1)[..., None]).astype(np.uint8)
    return base
BG_D, BG_L = make_bg(False), make_bg(True)

def rounded_mask(w, h, r):
    m = Image.new("L", (w * 2, h * 2), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w * 2 - 1, h * 2 - 1], r * 2, fill=255)
    return np.asarray(m.resize((w, h), Image.LANCZOS), np.float32)[..., None] / 255
CARD_MASK = rounded_mask(940, 520, 40)

# ---------- drawing helpers ----------
def rich(d, parts, cx, y, alpha=1.0):
    """parts: [(text, font, rgb)], drawn on one baseline, centred on cx."""
    ws = [d.textlength(tx, font=f) for tx, f, _ in parts]; x = cx - sum(ws) / 2
    for (tx, f, col), w in zip(parts, ws):
        d.text((x, y), tx, font=f, fill=col + (int(255 * alpha),), anchor="ls"); x += w
    return sum(ws)

def glass(d, box, r=28, a=1.0):
    d.rounded_rectangle(box, r, fill=(22, 22, 24, int(235 * a)), outline=(120, 120, 126, int(255 * a)), width=2)

def polyline(layer, pts, col, width=7, glow=True):
    """Anti-aliased glowing stroke via cv2 on an RGBA numpy layer."""
    if len(pts) < 2: return
    p = np.array(pts, np.int32).reshape(-1, 1, 2)
    if glow:
        g = np.zeros(layer.shape[:2], np.uint8); cv2.polylines(g, [p], False, 255, width * 3, cv2.LINE_AA)
        g = cv2.GaussianBlur(g, (0, 0), 16).astype(np.float32) / 255 * 0.8
        for c in range(3): layer[..., c] = np.clip(layer[..., c] + g * col[c], 0, 255)
        layer[..., 3] = np.clip(layer[..., 3] + g * 255, 0, 255)
    cv2.polylines(layer, [p], False, col + (255,), width, cv2.LINE_AA)
    core = tuple(int(c + (255 - c) * 0.55) for c in col)
    cv2.polylines(layer, [p], False, core + (255,), max(2, width // 3), cv2.LINE_AA)

def title2(d, t, t0, l1, l2, l2_at=None, dark=True):
    ink = WHITE if dark else (12, 12, 12)
    fonts = lambda parts: [(tx, S(72) if it else F("InterDisplay-ExtraBold", 60), col) for tx, it, col in parts]
    k = int((t - t0) / 0.11) + 1
    p1 = fonts([(w, it, ink) for w, it in l1[:max(0, min(k, len(l1)))]])
    if p1: rich(d, p1, W / 2, 150)
    t2 = l2_at if l2_at is not None else t0 + len(l1) * 0.11
    k2 = int((t - t2) / 0.11) + 1
    if t >= t2 and k2 > 0:
        full = sum(d.textlength(tx, font=f) for tx, f, _ in fonts([(w, it, WHITE) for w, it in l2]))
        wbar = full * eo(prog(t, t2, 0.22)) + 36
        d.rectangle([W / 2 - wbar / 2, 172, W / 2 + wbar / 2, 246], fill=RED + (255,))
        rich(d, fonts([(w, it, WHITE) for w, it in l2[:k2]]), W / 2, 230)

def stepchip(d, t, t0, n, text):
    p = back(prog(t, t0, 0.3), 1.3)
    if p <= 0: return
    f = F("Inter-Bold", 36); tw = d.textlength(text, font=f); w = tw + 150; cx, cy = W / 2, 318 + (1 - min(1, p)) * -30
    d.rounded_rectangle([cx - w / 2, cy - 38, cx + w / 2, cy + 38], 14, fill=(18, 18, 20, 255), outline=(130, 130, 136, 255), width=2)
    d.rounded_rectangle([cx - w / 2 + 10, cy - 28, cx - w / 2 + 66, cy + 28], 10, fill=RED + (255,))
    d.text((cx - w / 2 + 38, cy), str(n), font=F("InterDisplay-Black", 38), fill=(255, 255, 255, 255), anchor="mm")
    d.text((cx - w / 2 + 84, cy), text, font=f, fill=(255, 255, 255, 255), anchor="lm")
    for i in range(4):
        x = cx - 51 + i * 34
        d.rounded_rectangle([x - 12, 370, x + 12, 376], 3, fill=(RED if i < n else (70, 70, 74)) + (255,))

def money(v):
    s = str(int(v));
    if len(s) <= 3: return "₹" + s
    head, tail = s[:-3], s[-3:]; parts = []
    while len(head) > 2: parts.insert(0, head[-2:]); head = head[:-2]
    if head: parts.insert(0, head)
    return "₹" + ",".join(parts + [tail])

# ---------- A-roll ----------
class Seq:
    """Sequential A-roll reader: request frames in increasing t. card_top = top row of the 1080x597 band shown in the card
    (pick it so the eyes sit roughly 40% down the card; 250 suits a head-and-shoulders vertical framing)."""
    def __init__(self, path, card_top=250): self.cap = cv2.VideoCapture(path); self.i = -1; self.f = None; self.card_top = card_top
    def get(self, t):
        k = int(round(t * FPS))
        while self.i < k:
            ok, f = self.cap.read()
            if not ok: break
            if f.shape[1] != W or f.shape[0] != H: f = cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA)
            self.f = cv2.cvtColor(f, cv2.COLOR_BGR2RGB); self.i += 1
        return self.f
    def card(self, t): return cv2.resize(self.get(t)[self.card_top:self.card_top + 597], (940, 520), interpolation=cv2.INTER_AREA)

def grab_still(path, t):
    c = cv2.VideoCapture(path); c.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = c.read(); c.release()
    f = cv2.cvtColor(f, cv2.COLOR_BGR2RGB)
    if f.shape[1] != W or f.shape[0] != H: f = cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA)
    return Image.fromarray(f)

# ---------- words and captions ----------
def words_from_chunks(chunks):
    """chunks: [(start, end, corrected_text)] from scripts/transcribe.py. Spreads words across each chunk by length."""
    out = []
    for a, b, tx in chunks:
        ws = tx.split(); tot = sum(len(w) + 1 for w in ws); c = 0
        for w in ws: out.append((round(a + (b - a) * c / tot, 2), w)); c += len(w) + 1
    return out
def word_time(words, word, nth=1):
    k = 0
    for t, w in words:
        if w.lower().strip('.,:').startswith(word.lower()):
            k += 1
            if k == nth: return t
    raise KeyError(word)
BREAK_BEFORE = ("and", "or", "using", "without", "while", "whenever", "rather", "before", "instead", "just", "like")
def build_caps(words, break_before=BREAK_BEFORE, max_words=3, max_chars=15):
    """Phrase captions: up to 3 words, broken at punctuation, before conjunctions, and at pauses. Lowercase."""
    out = []; grp = []; g0 = None
    def flush():
        nonlocal grp, g0
        if grp: out.append((round(g0, 2), " ".join(grp).lower().rstrip(",:")))
        grp = []; g0 = None
    for i, (t, w) in enumerate(words):
        lw = w.lower().strip(".,:")
        if grp and (lw in break_before or t - words[i - 1][0] > 0.8 or len(" ".join(grp + [w])) > max_chars): flush()
        if g0 is None: g0 = t
        grp.append(w)
        if len(grp) == max_words or w[-1] in ".,:": flush()
    flush(); return out
def caption(d, t, caps, emph=(), y=1338, dark=True, big=False):
    """Static swap, no pop. A caption containing any `emph` substring is set in the italic serif."""
    cur = None
    for s, tx in caps:
        if t >= s: cur = tx
    if not cur: return
    em = any(k in cur for k in emph); f = S(72 if big else 60) if em else F("Inter-ExtraBold", 54 if big else 44)
    if big or dark: d.text((W / 2 + 2, y + 3), cur, font=f, fill=(0, 0, 0, 170), anchor="mm")
    d.text((W / 2, y), cur, font=f, fill=(WHITE if (dark or big) else (15, 15, 15)) + (255,), anchor="mm")

# ---------- compositor ----------
def compose(seq, t, beats, caps, emph=()):
    """beats: list of dicts with a, b, kind and:
       kind="split": fn(d, npl, t), bg "D"|"L", optional whip=(t_start, +1|-1)
       kind="face":  z=(zoom_start, zoom_end), anchor (0 top .. 1 bottom), level (0 = untouched footage)
       kind="hook":  fn(seq, t) -> full RGB frame (custom treatment on the footage itself)"""
    bt = next((x for x in beats if x["a"] <= t < x["b"]), beats[-1])
    if bt["kind"] == "hook": return bt["fn"](seq, t)
    if bt["kind"] == "face":
        z = bt["z"][0] + (bt["z"][1] - bt["z"][0]) * eo(prog(t, bt["a"], bt["b"] - bt["a"])); f = seq.get(t)
        if z > 1.001:
            ch, cw = int(H / z), int(W / z); y0 = int((H - ch) * bt["anchor"]); x0 = (W - cw) // 2
            f = cv2.resize(f[y0:y0 + ch, x0:x0 + cw], (W, H), interpolation=cv2.INTER_CUBIC)
        f = f.copy()
        if bt.get("level", 1) > 0:
            yy = np.linspace(0, 1, H)[:, None, None]; f = (f * (1 - 0.28 * np.clip((yy - 0.62) / 0.38, 0, 1))).astype(np.uint8)
        img = Image.fromarray(f).convert("RGBA")
        caption(ImageDraw.Draw(img), t, caps, emph, y=1500 if z < 1.01 else (1260 if z < 1.2 else 1330), big=True)
        return np.asarray(img.convert("RGB"))
    bg = BG_D if bt.get("bg", "D") == "D" else BG_L
    npl = np.zeros((H, W, 4), np.float32); img = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    bt["fn"](d, npl, t); caption(d, t, caps, emph, dark=bt.get("bg", "D") == "D")
    layer = np.asarray(img, np.float32).copy(); al = npl[..., 3:4].clip(0, 255) / 255
    layer[..., :3] = layer[..., :3] * (1 - al) + npl[..., :3].clip(0, 255) * al
    layer[..., 3:4] = np.maximum(npl[..., 3:4].clip(0, 255), layer[..., 3:4]); L = layer.clip(0, 255).astype(np.uint8)
    ws = bt.get("whip")
    if ws and prog(t, ws[0], 0.2) < 1:
        dx = int((1 - eo(prog(t, ws[0], 0.2))) * W * ws[1]); k = int(abs(dx) * 0.35) | 1
        if k > 3: L = cv2.blur(L, (k, 1))
        L = np.roll(L, dx, axis=1)
        if dx > 0: L[:, :dx] = 0
        elif dx < 0: L[:, dx:] = 0
    a2 = L[..., 3:4].astype(np.float32) / 255; out = (bg * (1 - a2) + L[..., :3] * a2).astype(np.uint8)
    reg = out[1400:1920, 70:1010].astype(np.float32); out[1400:1920, 70:1010] = (reg * (1 - CARD_MASK) + seq.card(t) * CARD_MASK).astype(np.uint8)
    return out

# ---------- render ----------
def run(beats, caps, emph, src, out, stills=None, only=None, card_top=250):
    """stills=[t,...] writes s_<t>.jpg previews (look at these before a full render).
    Otherwise renders one mp4 per beat (re-render a subset with only=[ids]) and joins them to <out>/video.mp4 (no audio)."""
    os.makedirs(out, exist_ok=True); seq = Seq(src, card_top)
    if stills:
        for t in sorted(stills): Image.fromarray(compose(seq, t, beats, caps, emph)).resize((360, 640)).save(f"{out}/s_{t:05.1f}.jpg", quality=85)
        return
    files = []
    for bt in beats:
        tmp, fin = f"{out}/{bt['id']}.part.mp4", f"{out}/{bt['id']}.mp4"
        if only and bt["id"] not in only: files.append(fin); continue
        p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                              "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
        for k in range(int(round(bt["a"] * FPS)), int(round(bt["b"] * FPS))): p.stdin.write(compose(seq, k / FPS, beats, caps, emph).tobytes())
        p.stdin.close()
        if p.wait() == 0: os.rename(tmp, fin); files.append(fin); print(bt["id"], "done", flush=True)
    missing = [f for f in files if not os.path.exists(f)]
    if missing: print("not joined: these beats have not been rendered yet ->", ", ".join(os.path.basename(m) for m in missing)); return
    open(f"{out}/list.txt", "w").write("".join(f"file '{os.path.basename(f)}'\n" for f in files))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{out}/list.txt", "-c", "copy", f"{out}/video.mp4"], check=True)

def write_plan(path, beats, caps, source, style_dna_path=None, sound_ledger=None):
    """Edit plan JSON: Style DNA, beats (role, level, treatment, why), repetition ledger, sound ledger, captions."""
    import json
    dna = json.load(open(style_dna_path)) if style_dna_path else {}
    json.dump({"source": source, "style_dna": dna, "beats": [{k: v for k, v in b.items() if k != "fn"} for b in beats],
               "creative_ledger": [dict(timestamp=b["a"], beat_id=b["id"], treatment=b.get("treatment", ""), treatment_family=b.get("family", ""), intensity=b.get("level", 0),
                                        purpose=b.get("why", ""), duration=round(b["b"] - b["a"], 2), intentional_motif=bool(b.get("motif", False))) for b in beats],
               "sound_ledger": sound_ledger or [], "captions": caps}, open(path, "w"), indent=1, ensure_ascii=False)
