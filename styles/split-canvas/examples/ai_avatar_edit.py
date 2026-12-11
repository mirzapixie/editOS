"""Worked example 2 - 'AI avatar' clip (59.1s). Final delivered edit, exactly as rendered.
Usage: python3 ai_avatar_edit.py <clip.mp4> <outdir> [--stills | beat ids...]"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
import engine as E
from engine import *
import components as C
from components import *

CH = [(0.01,1.27,"This is my AI avatar."),(1.41,2.45,"And I'm not even real."),(2.75,3.76,"I've been posting consistently"),(3.81,6.28,"for the past 4 months and I grew my account from 0"),(6.31,6.83,"to 38"),(6.90,9.79,"thousand followers without even recording myself or spending hours"),(9.81,10.50,"to create content."),(10.64,11.69,"I've landed more than 15"),(11.76,12.93,"plus brand deals, generated"),(12.98,15.23,"more than 3 lakhs in revenue and got more than 400"),(15.39,15.87,"plus people"),(15.92,16.67,"to join my waitlist"),(16.78,18.44,"without even recording a single piece of"),(18.49,19.89,"content. You don't need any expensive"),(19.94,22.18,"gear, content team and expensive setups to start"),(22.26,22.92,"creating content."),(22.98,25.20,"You can now create high quality content in any setup"),(25.21,25.80,"and any"),(25.85,27.58,"outfit, no matter how you look or where you are."),(27.63,29.43,"You can also create content in any language:"),(29.61,30.09,"English,"),(30.32,30.76,"Hindi,"),(31.06,31.42,"French,"),(31.63,33.17,"Spanish or any language you want."),(33.26,34.62,"You can create visuals, cinematic"),(34.71,36.15,"B-rolls and content"),(36.20,37.06,"completely using AI."),(37.14,38.09,"Content creation just"),(38.15,40.74,"completely changed forever and you don't need to make excuses now."),(40.90,43.41,"All you need is one image of yourself or any character you want"),(43.43,45.18,"and you can create high quality content in just"),(45.27,46.40,"10 minutes using AI."),(46.46,46.96,"In fact, I've"),(47.01,49.32,"created a complete workshop teaching you the exact steps to create"),(49.38,51.99,"content like the top creators out there. If you're seriously trying to"),(52.04,54.36,"build your own presence on autopilot while you enjoy a"),(54.38,56.16,"vacation or busy with other important stuff,"),(56.22,56.68,"just comment"),(56.74,57.96,"Clone and I'll send the exact"),(58.03,59.08,"workflow I use.")]
WORDS = E.words_from_chunks(CH)
def at(word, nth=1): return E.word_time(WORDS, word, nth)
EMPH = ["ai avatar", "not even real", "0 to 38", "15 plus", "3 lakhs", "400", "single piece", "any language", "using ai.", "forever", "one image", "10 minutes", "autopilot", "clone"]
CAPS = E.build_caps(WORDS, break_before=("and", "or", "using", "without", "while", "no", "teaching", "just", "like"))
def caption2(d, t, **k): E.caption(d, t, CAPS, EMPH, **k)

# ---- scenes ----
def sc_cal(d, npl, t):
    title2(d, t, 2.75, [("0 → 38K ", False), ("In 4 Months", True)], [("Without Recording Myself", False)], l2_at=7.7)
    val = 38000 * clamp(prog(t, 5.7, 1.5)) ** 1.5
    d.text((540, 420), "38,000" if val >= 38000 else f"{int(round(val, -2)):,}", font=F("InterDisplay-Black", 150), fill=(255, 255, 255, 255), anchor="mm")
    if t > 7.0: d.text((540, 520), "followers", font=S(56), fill=(255, 255, 255, int(255 * prog(t, 7.0, 0.25))), anchor="mm")
    n = int(120 * clamp(prog(t, 2.9, 2.9)))
    for mth in range(4):
        x0 = 150 + mth * 205
        for i in range(30):
            x = x0 + (i % 5) * 34; y = 620 + (i // 5) * 34; on = mth * 30 + i < n
            d.rounded_rectangle([x, y, x + 24, y + 24], 6, fill=(RED if on else (44, 44, 48)) + (255,))
        d.text((x0 + 80, 850), f"Month {mth + 1}", font=F("Inter-SemiBold", 26), fill=(255, 255, 255, 255 if n >= (mth + 1) * 30 else 110), anchor="mm")
    for (ts, cx, kind, lab) in [(7.75, 360, "cam", "no filming"), (8.95, 720, "clock", "no hours of editing")]:
        p = back(prog(t, ts, 0.25), 1.4)
        if p <= 0.01: continue
        cy = 1040; s = min(p, 1.08)
        if kind == "cam":
            d.rounded_rectangle([cx - 70 * s, cy - 46 * s, cx + 70 * s, cy + 46 * s], 14, outline=(230, 230, 235, 255), width=6); d.ellipse([cx - 26 * s, cy - 26 * s, cx + 26 * s, cy + 26 * s], outline=(230, 230, 235, 255), width=6)
            d.rectangle([cx - 30 * s, cy - 62 * s, cx + 4 * s, cy - 46 * s], fill=(230, 230, 235, 255))
        else:
            d.ellipse([cx - 58 * s, cy - 58 * s, cx + 58 * s, cy + 58 * s], outline=(230, 230, 235, 255), width=6); d.line([cx, cy, cx, cy - 34 * s], fill=(230, 230, 235, 255), width=6); d.line([cx, cy, cx + 26 * s, cy + 12 * s], fill=(230, 230, 235, 255), width=6)
        q = eo(prog(t, ts + 0.3, 0.2))
        if q > 0: d.line([cx - 84, cy + 70, cx - 84 + 168 * q, cy + 70 - 140 * q], fill=RED + (255,), width=12)
        d.text((cx, cy + 112), lab, font=F("Inter-Bold", 30), fill=(255, 255, 255, 255), anchor="mm")

STATS = [(10.85, "15+", "brand deals"), (13.6, "₹3L+", "in revenue"), (15.0, "400+", "on the waitlist")]

def sc_stats(d, npl, t):
    title2(d, t, 10.64, [("4 Months ", False), ("Of Results", True)], [("0 Videos Recorded", False)], l2_at=17.3)
    for i, (ts, num, lab) in enumerate(STATS):
        p = back(prog(t, ts, 0.3), 1.2)
        if p <= 0.01: continue
        cy = 440 + i * 240 + (1 - min(p, 1)) * 60
        glass(d, [150, cy - 100, 930, cy + 100], 30, min(1, p))
        d.text((200, cy), num, font=F("InterDisplay-Black", 120), fill=(255, 255, 255, 255), anchor="lm")
        d.text((880, cy), lab, font=S(54), fill=(255, 255, 255, 255), anchor="rm")
    p = back(prog(t, 17.3, 0.28), 1.6)
    if p > 0.01:
        w = 380 * min(p, 1.06); d.rounded_rectangle([540 - w, 1120, 540 + w, 1240], 24, fill=RED + (255,))
        if p > 0.6: d.text((540, 1180), "without recording any of it", font=F("Inter-Bold", 46), fill=(255, 255, 255, 255), anchor="mm")

TINTS = [(255, 150, 60), (90, 210, 140), (190, 110, 255), (235, 235, 235)]

def sc_any(d, npl, t):
    title2(d, t, 22.98, [("One Avatar. ", False), ("Any Setup.", True)], [("Any Outfit. Anywhere.", False)], l2_at=25.3)
    img = d._image
    for i, (ts, dx, rot) in enumerate([(24.55, -300, 9), (24.7, 300, -9), (25.6, -165, 5), (25.75, 165, -5)]):
        p = eo(prog(t, ts, 0.35))
        if p > 0: tile(img, 540 + dx * p, 760 + abs(dx) * 0.16 * p, 300, rot * p, TINTS[i], a=min(1, p * 1.5))
    p0 = back(prog(t, 22.98, 0.35), 1.2)
    if p0 > 0.01: tile(img, 540, 740 + (1 - min(p0, 1)) * 200, int(380 * min(p0, 1.03)))
    for i, (ts, lab) in enumerate([(24.75, "any setup"), (25.85, "any outfit"), (27.0, "anywhere")]):
        on = t >= ts; cx = 250 + i * 290
        d.rounded_rectangle([cx - 128, 1140, cx + 128, 1214], 14, fill=((RED if on else (22, 22, 24)) + (255,)), outline=(130, 130, 136, 255), width=2)
        d.text((cx, 1177), lab, font=F("Inter-Bold", 34), fill=(255, 255, 255, 255 if on else 90), anchor="mm")

LANG = [(29.61, "English", "Hello"), (30.32, "Hindi", "Namaste"), (31.06, "French", "Bonjour"), (31.63, "Spanish", "Hola")]

def sc_lang(d, npl, t):
    title2(d, t, -5, [("One Avatar. ", False), ("Any Setup.", True)], [("Any Language.", False)])
    img = d._image; tile(img, 540, 830, 340)
    cur = [l for l in LANG if t >= l[0]]
    if cur:
        ts, name, hi = cur[-1]; p = back(prog(t, ts, 0.18), 1.6)
        d.rounded_rectangle([300, 400, 780, 560], 40, fill=(245, 245, 245, 255)); d.polygon([(500, 556), (580, 556), (540, 606)], fill=(245, 245, 245, 255))
        d.text((540, 478), hi, font=F("InterDisplay-Black", max(8, int(84 * min(p, 1.08)))), fill=(12, 12, 12, 255), anchor="mm")
    for i, (ts, name, hi) in enumerate(LANG):
        on = t >= ts; act = cur and cur[-1][1] == name; cx = 165 + i * 250
        d.rounded_rectangle([cx - 108, 1140, cx + 108, 1214], 14, fill=((RED if act else (22, 22, 24)) + (255,)), outline=((RED if on else (90, 90, 96)) + (255,)), width=3)
        d.text((cx, 1177), name, font=F("Inter-Bold", 32), fill=(255, 255, 255, 255 if on else 90), anchor="mm")
    if t > 32.2: d.text((540, 1268), "…or any language you want", font=S(46), fill=(255, 255, 255, int(255 * prog(t, 32.2, 0.3))), anchor="mm")

GEN = [(33.85, "Visuals"), (34.45, "Cinematic B-roll"), (35.5, "Content")]

def sc_gen(d, npl, t):
    title2(d, t, 33.26, [("Made ", False), ("Completely", True)], [("With AI", False)], l2_at=36.2)
    for i, (ts, lab) in enumerate(GEN):
        p = back(prog(t, 33.3 + i * 0.1, 0.28), 1.2)
        if p <= 0.01: continue
        cy = 440 + i * 280; x0, x1 = 170, 910; y0, y1 = cy - 110, cy + 110
        glass(d, [x0, y0, x1, y1], 26, min(1, p)); q = clamp(prog(t, ts + 0.1, 1.0)); act = t >= ts
        d.rounded_rectangle([x0 + 24, y0 + 24, x0 + 300, y1 - 24], 16, fill=(40, 40, 44, 255))
        sx = x0 + 24 + 276 * ((t * 0.9 + i * 0.3) % 1.0)
        if not act: pass
        elif q < 1: d.rectangle([max(x0 + 24, sx - 30), y0 + 24, min(x0 + 300, sx + 30), y1 - 24], fill=(70, 70, 76, 255))
        else: d.polygon([(x0 + 140, cy - 34), (x0 + 140, cy + 34), (x0 + 196, cy)], fill=(255, 255, 255, 255))
        d.text((x0 + 336, cy - 30), lab, font=F("Inter-Bold", 44), fill=(255, 255, 255, 255 if act else 80), anchor="lm")
        d.rounded_rectangle([x0 + 336, cy + 30, x1 - 110, cy + 46], 8, fill=(56, 56, 60, 255)); d.rounded_rectangle([x0 + 336, cy + 30, x0 + 336 + (x1 - 110 - x0 - 336) * eo(q), cy + 46], 8, fill=RED + (255,))
        if q >= 1: d.text((x1 - 62, cy + 38), "✓", font=F("Inter-Bold", 44), fill=GRN + (255,), anchor="mm")

def sc_one(d, npl, t):
    title2(d, t, 40.9, [("All You Need: ", False), ("One Image", True)], [("Content In 10 Minutes", False)], l2_at=44.6)
    img = d._image; p = back(prog(t, 41.3, 0.35), 1.2)
    if p > 0.01:
        tile(img, 290, 640 + (1 - min(p, 1)) * 120, int(330 * min(p, 1.03))); d.text((290, 890), "1 image", font=F("Inter-Bold", 38), fill=(255, 255, 255, 255), anchor="mm")
    a = eo(prog(t, 43.43, 0.5))
    if a > 0:
        polyline(npl, [(480, 640), (480 + 130 * a, 640)], RED, 8)
        if a > 0.9: d.polygon([(606, 612), (606, 668), (650, 640)], fill=RED + (255,))
    q = back(prog(t, 44.0, 0.32), 1.5)
    if q > 0.01:
        s = min(q, 1.05); x0, x1, y0, y1 = 800 - 150 * s, 800 + 150 * s, 640 - 235 * s, 640 + 235 * s
        tile(img, 800, 640, int(290 * s), stroke=RED)
        d.ellipse([800 - 52, 640 - 52, 800 + 52, 640 + 52], fill=(0, 0, 0, 150)); d.polygon([(784, 612), (784, 668), (830, 640)], fill=(255, 255, 255, 255))
        d.rounded_rectangle([800 - 100, 780, 800 + 100, 800], 8, fill=(255, 255, 255, 255))
        d.text((800, 890), "finished content", font=F("Inter-Bold", 38), fill=(255, 255, 255, 255), anchor="mm")
    k = clamp(prog(t, 45.05, 1.0))
    if t >= 44.8:
        secs = int(600 * eo(k)); d.text((540, 1090), f"{secs // 60:02d}:{secs % 60:02d}", font=F("InterDisplay-Black", 170), fill=(255, 255, 255, 255), anchor="mm")
        d.rounded_rectangle([240, 1200, 840, 1216], 8, fill=(56, 56, 60, 255)); d.rounded_rectangle([240, 1200, 240 + 600 * eo(k), 1216], 8, fill=RED + (255,))

def sc_work(d, npl, t):
    title2(d, t, 46.46, [("The Complete ", False), ("Workshop", True)], [("Exact Steps", False)], l2_at=48.3)
    p = back(prog(t, 46.6, 0.35), 1.1); oy = (1 - min(p, 1)) * 220
    if p <= 0.01: return
    glass(d, [190, 340 + oy, 890, 1230 + oy], 30, min(1, p)); d.text((540, 425 + oy), "Workshop", font=S(64), fill=(255, 255, 255, 255), anchor="mm")
    for i in range(5):
        ts = 47.3 + i * 0.5; y = 540 + i * 132 + oy; on = t >= ts; q = eo(prog(t, ts, 0.35))
        d.rounded_rectangle([240, y - 30, 300, y + 30], 12, fill=((RED if on else (56, 56, 60)) + (255,))); d.text((270, y), str(i + 1), font=F("InterDisplay-Black", 36), fill=(255, 255, 255, 255), anchor="mm")
        for j in range(2):
            wl = [460, 330][j]; yy = y - 22 + j * 30
            d.rounded_rectangle([330, yy, 330 + wl, yy + 14], 5, fill=(58, 58, 62, 255))
            if on: d.rounded_rectangle([330, yy, 330 + wl * q, yy + 14], 5, fill=(RED if j == 0 else (150, 150, 156)) + (255,))

def sc_cta(d, npl, t): C.cta_card(d, t, 56.22, "Clone", l2_at=57.3, pill_at=57.6)

# ---- hook: the footage itself is the reveal ----
FB = [318, 215, 762, 800]

def hook_frame(seq, t):
    f = seq.get(t).copy()
    g = prog(t, 1.86, 0.36)
    if 0 < g < 1:                                           # brief digital break-up on "not even real"
        sh = int(26 * math.sin(g * math.pi)); f[..., 0] = np.roll(f[..., 0], sh, axis=1); f[..., 2] = np.roll(f[..., 2], -sh, axis=1)
        rng = np.random.default_rng(int(t * 25))
        for _ in range(7):
            y = int(rng.integers(150, 1500)); hgt = int(rng.integers(14, 70)); f[y:y + hgt] = np.roll(f[y:y + hgt], int(rng.integers(-90, 90)), axis=1)
    yy = np.linspace(0, 1, H)[:, None, None]; f = (f * (1 - 0.28 * np.clip((yy - 0.62) / 0.38, 0, 1))).astype(np.uint8)
    img = Image.fromarray(f).convert("RGBA"); d = ImageDraw.Draw(img)
    p = eo(prog(t, 0.0, 0.3)); x0, y0, x1, y1 = FB; pad = 60 * (1 - p); x0 -= pad; y0 -= pad; x1 += pad; y1 += pad; L = 70
    col = (RED if t >= 1.86 else WHITE) + (255,)
    for (cx, cy, sx, sy) in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
        d.line([cx, cy, cx + L * sx, cy], fill=col, width=7); d.line([cx, cy, cx, cy + L * sy], fill=col, width=7)
    lab = "AI AVATAR" if t < 1.86 else "NOT A REAL RECORDING"; fnt = F("Inter-Bold", 34); tw = d.textlength(lab, font=fnt)
    d.rounded_rectangle([x0, y0 - 66, x0 + tw + 36, y0 - 14], 8, fill=(RED if t >= 1.86 else (18, 18, 20)) + (255,)); d.text((x0 + 18, y0 - 40), lab, font=fnt, fill=(255, 255, 255, 255), anchor="lm")
    if t < 1.86:
        k = clamp(prog(t, 0.25, 0.9)); d.rounded_rectangle([x0, y1 + 22, x1, y1 + 34], 6, fill=(60, 60, 64, 255)); d.rounded_rectangle([x0, y1 + 22, x0 + (x1 - x0) * k, y1 + 34], 6, fill=(255, 255, 255, 255))
    caption2(d, t, y=1260, big=True); return np.asarray(img.convert("RGB"))

BEATS = [
 dict(id="C01", a=0.0, b=2.75, role="hook / revelation", level=4, kind="hook", treatment="full-frame speaker with detection brackets; frame turns red and the image breaks up on 'not even real'", family="speaker-augmented",
      why="The claim is about the image itself, so the proof has to happen on the footage, not on a canvas."),
 dict(id="C02", a=2.75, b=10.64, role="evidence", level=3, kind="split", fn=sc_cal, bg="D", treatment="4-month posting calendar filling, follower counter, camera and clock struck out", family="data",
      why="'Posting consistently for 4 months' is a count of days, so a calendar; the two 'without' items are cancelled on their words."),
 dict(id="C03", a=10.64, b=18.85, role="evidence", level=3, kind="split", fn=sc_stats, bg="D", treatment="three stat tiles landing on their numbers, red line for the twist", family="stat-tiles",
      why="Three separate results read fastest as three numbers; the 'without recording' line is the point, so it alone gets the accent."),
 dict(id="C04", a=18.85, b=22.98, role="argument", level=1, kind="face", z=(1.12, 1.12), anchor=0.30, treatment="medium shot, static, captions only", family="speaker-medium",
      why="A list of things you don't need; showing gear would contradict the line. Stay on him after 16 seconds of graphics."),
 dict(id="C05", a=22.98, b=27.63, role="explanation", level=3, kind="split", fn=sc_any, bg="D", whip=(22.98, -1), treatment="hero introduced: one real still of the speaker fans into colour variants", family="hero-image",
      why="Topic turns from results to capability (the only slide before the close). The still is his actual frame, so 'one avatar, many looks' is literal."),
 dict(id="C06", a=27.63, b=33.26, role="example", level=3, kind="split", fn=sc_lang, bg="D", treatment="same still speaks: greeting bubble changes on each language name", family="hero-image",
      why="Four single-word beats in the delivery; one change per word, nothing else moving."),
 dict(id="C07", a=33.26, b=37.14, role="explanation", level=2, kind="split", fn=sc_gen, bg="D", treatment="three generation rows completing", family="progress",
      why="Three named outputs; shown as placeholders because no real B-roll was supplied."),
 dict(id="C08", a=37.14, b=40.9, role="emotional emphasis", level=0, kind="face", z=(1.0, 1.0), anchor=0.5, treatment="natural full frame, nothing added, no sound", family="speaker-wide",
      why="The thesis line of the video. Left alone so it lands."),
 dict(id="C09", a=40.9, b=46.46, role="revelation", level=4, kind="split", fn=sc_one, bg="D", whip=(40.9, 1), treatment="hero pay-off: 1 image → finished content, 10:00 timer", family="hero-image",
      why="The method in one picture; the timer makes '10 minutes' concrete."),
 dict(id="C10", a=46.46, b=50.85, role="context", level=2, kind="split", fn=sc_work, bg="D", treatment="workshop card with unnamed steps filling", family="panel",
      why="He names a workshop but not its contents, so steps are numbered, not titled."),
 dict(id="C11", a=50.85, b=56.22, role="conclusion", level=1, kind="face", z=(1.08, 1.17), anchor=0.26, treatment="medium shot, the only push-in", family="speaker-push",
      why="Direct appeal to the viewer before the ask."),
 dict(id="C12", a=56.22, b=59.08, role="call to action", level=3, kind="split", fn=sc_cta, bg="L", treatment="light canvas, document fan, DM notification", family="end-card",
      why="Reference end-card convention."),
]
BEATS[0]["fn"] = hook_frame
for b in BEATS: b["motif"] = b["family"] == "hero-image"
STILLS = [0.6, 1.3, 2.0, 2.4, 5.0, 9.6, 14.0, 18.2, 20.5, 24.3, 27.2, 30.5, 32.8, 36.6, 39.0, 42.5, 46.2, 49.6, 53.5, 58.6]

if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]; rest = sys.argv[3:]
    C.set_still(E.grab_still(src, 24.0))            # the "one image": a clean, eyes-open frame of the speaker
    E.run(BEATS, CAPS, EMPH, src, out, stills=STILLS if "--stills" in rest else None, only=[x for x in rest if not x.startswith("--")])
