"""Worked example 1 - 'DM funnel' clip (74.8s). Final delivered edit: beat plan, scenes and timings exactly as rendered.
Timings belong to that clip; reuse the structure and components, not the numbers.
Usage: python3 dm_funnel_edit.py <clip.mp4> <outdir> [--stills | beat ids...]"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
import engine as E
from engine import *
import components as C
from components import *

# corrected transcript in pause-bounded chunks (start, end, text) -> word times
CH=[(0.08,0.80,"I made over"),(0.89,3.35,"3 lakh rupees from Instagram without even selling a"),(3.42,4.12,"course, running"),(4.20,5.09,"ads or posting"),(5.17,5.84,"5 times a day."),(5.96,8.02,"And I grew my account from 0 to 38"),(8.11,9.95,"thousand followers in just 4 months,"),(10.06,11.67,"all by using this one secret"),(11.77,13.31,"tool. If you are still doing this:"),(13.45,15.09,"comment this and I'll send the link, just"),(15.17,16.53,"stop and do this instead."),(16.58,19.86,"Instead of sending a random link whenever someone comments on your videos,"),(19.91,21.17,"use this tool to create a"),(21.22,21.69,"preview of"),(21.78,23.44,"what they're getting and their exact"),(23.51,25.21,"name using the variable text feature."),(25.28,28.59,"This will prompt them to click on your CTA rather than seeing a random"),(28.63,29.53,"text. Now ask"),(29.59,31.81,"them to follow you to receive the content using this"),(31.86,34.61,"feature. Now a random viewer just became your follower. Now"),(34.64,35.30,"don't stop there."),(35.41,35.99,"You then have"),(36.04,37.51,"to set up a follow-up message within a"),(37.57,38.04,"few minutes,"),(38.25,39.11,"this time with a wait-"),(39.17,39.87,"list, another"),(39.93,40.42,"free guide"),(40.47,42.73,"or whatever your offer is along with a voice note"),(42.74,43.24,"using this"),(43.29,45.49,"feature. This adds value and builds trust."),(45.55,46.90,"This is how I got over 400"),(46.99,49.49,"plus people to join my waitlist before even launching my"),(49.55,51.87,"product. Now to top it off you then add another"),(51.90,54.36,"follow-up message in the next 24 hours using an image"),(54.42,55.94,"preview and your offer to warm up"),(56.04,57.01,"the lead. This time"),(57.08,58.67,"ask their email using this feature."),(58.72,61.09,"You don't have to pay for 5 different subscriptions to do this."),(61.11,62.23,"This single tool"),(62.28,63.50,"replaces everything. It has"),(63.57,66.16,"DM automation, lead magnets, subscriptions,"),(66.23,67.75,"courses and all the stuff you need"),(67.80,69.42,"to build a profitable personal brand"),(69.49,70.66,"in the big 2026."),(70.79,71.92,"Now if you need the exact step-"),(71.99,72.55,"by-step work-"),(72.62,73.80,"flow just comment CTA"),(73.87,74.57,"and check your DMs.")]
WORDS = E.words_from_chunks(CH)
EMPH = ["3 lakh", "0 to 38", "secret", "their exact", "follower.", "voice note", "trust", "400", "24 hours", "email", "this single", "2026", "cta", "preview of"]
def build_caps():                       # this clip's transcript had hyphen-split tokens; engine.build_caps is the general version
    ws = []
    for t, w in WORDS:
        if ws and ws[-1][1].endswith("-") and ws[-1][1] not in ("follow-up",): ws[-1] = (ws[-1][0], ws[-1][1][:-1] + w if ws[-1][1] in ("wait-", "work-") else ws[-1][1] + w)
        else: ws.append((t, w))
    return E.build_caps(ws, break_before=("and", "or", "using", "without", "whenever", "rather", "before", "instead", "just"))
CAPS = build_caps()

# ---- DM thread content (hero) ----
OLD = [(13.45, it_sys("Viewer commented “LINK”")), (14.3, it_link(15.17))]
NEW = [(18.02, it_sys("Arjun commented “CTA”")), (21.22, it_preview), (23.51, it_name), (29.59, it_follow), (30.9, it_sys("Arjun followed you")),
       (37.2, it_sys("5 min later")), (38.25, it_waitlist), (42.0, it_voice), (53.0, it_sys("24 hrs later")), (54.1, it_offer), (57.1, it_email)]

# ---- scenes ----
HOOK_CH = [(2.88, "Selling a course"), (3.77, "Running ads"), (4.62, "Posting 5× a day")]

def sc_hook_a(d, npl, t):
    title2(d, t, 0.0, [("₹3 Lakh ", False), ("From Instagram", True)], [("No Course. ", False), ("No Ads.", False)], l2_at=2.3)
    glass(d, [150, 330, 930, 700], 36)
    d.text((540, 395), "Earned", font=S(56), fill=(255, 255, 255, 255), anchor="mm")
    v = 120000 + (300000 - 120000) * eo(prog(t, 0.0, 1.5))
    d.text((540, 535), money(round(v / 1000) * 1000 if v < 300000 else v), font=F("InterDisplay-Black", 150), fill=(255, 255, 255, 255), anchor="mm")
    q = prog(t, 1.5, 0.6)
    if 0 < q < 1:
        ring = np.zeros((H, W), np.uint8); cv2.rectangle(ring, (int(150 - 60 * q), int(330 - 60 * q)), (int(930 + 60 * q), int(700 + 60 * q)), 255, 8, cv2.LINE_AA)
        rg = cv2.GaussianBlur(ring, (0, 0), 6).astype(np.float32) / 255 * (1 - q)
        for c in range(3): npl[..., c] = np.maximum(npl[..., c], RED[c] * rg)
        npl[..., 3] = np.maximum(npl[..., 3], rg * 255)
    d.rounded_rectangle([390, 620, 690, 668], 12, fill=RED + (int(255 * prog(t, 0.9, 0.2)),)) if t > 0.9 else None
    if t > 0.95: d.text((540, 644), "from Instagram", font=F("Inter-Bold", 28), fill=(255, 255, 255, 255), anchor="mm")
    for i, (ts, lab) in enumerate(HOOK_CH):
        p = back(prog(t, ts, 0.25), 1.4)
        if p <= 0: continue
        cy = 800 + i * 130; w = 620 * min(1.0, p) + 20 * (p - 1 if p > 1 else 0)
        d.rounded_rectangle([540 - w / 2, cy - 48, 540 + w / 2, cy + 48], 14, fill=(18, 18, 20, 255), outline=(130, 130, 136, 255), width=2)
        d.text((540, cy), lab, font=F("Inter-Bold", 44), fill=(255, 255, 255, 120 if t > ts + 0.55 else 255), anchor="mm")
        s = eo(prog(t, ts + 0.3, 0.2))
        if s > 0: d.line([540 - 270, cy, 540 - 270 + 540 * s, cy], fill=RED + (255,), width=8)

def grow_pts(n=140):
    return [(190 + (i / (n - 1)) * 700, 1080 - (0.04 + 0.9 * (i / (n - 1)) ** 2.4) * 520) for i in range(n)]

def sc_hook_b(d, npl, t):
    title2(d, t, -5, [("₹3 Lakh ", False), ("From Instagram", True)], [("No Course. ", False), ("No Ads.", False)])
    a = eo(prog(t, 6.0, 0.3))
    d.line([190, 520, 190, 1080], fill=(200, 200, 205, int(255 * a)), width=4); d.line([190, 1080, 190 + 700 * a, 1080], fill=(200, 200, 205, int(255 * a)), width=4)
    fr = eo(prog(t, 6.2, 2.6)); pts = grow_pts(); polyline(npl, pts[:max(2, int(len(pts) * fr))], RED, 9)
    x, y = pts[max(1, int(len(pts) * fr)) - 1]; d.ellipse([x - 14, y - 14, x + 14, y + 14], fill=(255, 255, 255, 255))
    val = 38000 * clamp(prog(t, 7.2, 1.3)) ** 1.6
    d.text((240, 440), f"{int(round(val, -2)):,}" if val < 38000 else "38,000", font=F("InterDisplay-Black", 120), fill=(255, 255, 255, 255), anchor="lm")
    if t > 8.5: d.text((250, 545), "followers", font=S(54), fill=(255, 255, 255, int(255 * prog(t, 8.5, 0.25))), anchor="lm")
    for i in range(4):
        on = t >= 9.2 + i * 0.09; xx = 190 + 87.5 + i * 175
        d.rounded_rectangle([xx - 66, 1110, xx + 66, 1126], 6, fill=(YEL if on else (60, 60, 64)) + (255,))
        d.text((xx, 1160), f"M{i + 1}", font=F("Inter-SemiBold", 28), fill=(255, 255, 255, 255 if on else 110), anchor="mm")

def sc_old(d, npl, t):
    title2(d, t, 12.2, [("Stop Sending ", False), ("Random Links", True)], [("Do This Instead", False)], l2_at=15.9)
    def stamp(d, t):
        s = back(prog(t, 15.17, 0.22), 2.2)
        if s <= 0: return
        L = 150 * s; cx, cy = 590, 600
        d.line([cx - L, cy - L, cx + L, cy + L], fill=RED + (255,), width=30); d.line([cx - L, cy + L, cx + L, cy - L], fill=RED + (255,), width=30)
    phone(d, t, OLD, 12.2, stamp)

STEPS = [(16.58, 1, "Preview + their name"), (28.9, 2, "Follow to unlock"), (35.41, 3, "Follow-up + voice note"), (49.9, 4, "24h later: offer + email")]

def sc_steps(d, npl, t):
    title2(d, t, 16.6 if t < 25 else -5, [("The 4-Message ", False), ("DM Funnel", True)], [("Comments → Leads", False)])
    cur = [s for s in STEPS if t >= s[0]][-1]; stepchip(d, t, cur[0], cur[1], cur[2])
    def extra(d, t):
        s = back(prog(t, 32.9, 0.3), 1.8)
        if 0 < s and t < 35.4:
            w = 250 * min(s, 1.15); d.rounded_rectangle([830 - w / 2, 470 - 40, 830 + w / 2, 470 + 40], 40, fill=RED + (255,))
            if s > 0.6: d.text((830, 470), "+1 follower", font=F("Inter-Bold", 34), fill=(255, 255, 255, 255), anchor="mm")
    phone(d, t, NEW, -5, extra)

def sc_wait(d, npl, t):
    title2(d, t, 45.55, [("Before ", False), ("Launch", True)], [("400+ On The Waitlist", False)], l2_at=46.7)
    n = int(400 * eo(prog(t, 45.7, 1.6)))
    d.text((540, 420), f"{n}+" if n >= 400 else str(n), font=F("InterDisplay-Black", 200), fill=(255, 255, 255, 255), anchor="mm")
    for i in range(400):
        x = 190 + (i % 25) * 28; y = 580 + (i // 25) * 38
        d.ellipse([x, y, x + 18, y + 18], fill=(RED if i < n else (48, 48, 52)) + (255,))
    if t > 48.3: d.text((540, 1235), "before the product existed", font=S(52), fill=(255, 255, 255, int(255 * prog(t, 48.3, 0.3))), anchor="mm")

TILES = ["DM tool", "Lead magnets", "Email", "Courses", "Subscriptions"]

TPOS = [(300, 520), (780, 520), (540, 760), (300, 1000), (780, 1000)]

def sc_five(d, npl, t):
    title2(d, t, 58.72, [("5 Subscriptions ", False), ("Later…", True)], [("One Tool Replaces Them", False)], l2_at=61.11)
    m = eo(prog(t, 61.2, 0.45))
    for i, (lab, (x, y)) in enumerate(zip(TILES, TPOS)):
        p = back(prog(t, 59.2 + i * 0.3, 0.25), 1.5)
        if p <= 0: continue
        x2 = x + (540 - x) * m; y2 = y + (760 - y) * m; s = 110 * p * (1 - 0.5 * m)
        a = int(255 * (1 - m)) if i != 2 else 255
        d.rounded_rectangle([x2 - s * 1.5, y2 - s, x2 + s * 1.5, y2 + s], 22, fill=(26, 26, 30, a), outline=(120, 120, 126, a), width=2)
        if m < 0.4:
            d.text((x2, y2 - 14), lab, font=F("Inter-Bold", 32), fill=(255, 255, 255, 255), anchor="mm"); d.text((x2, y2 + 34), "₹ / month", font=F("Inter-Medium", 24), fill=(160, 160, 166, 255), anchor="mm")
    if m > 0.55:
        s = back(prog(t, 61.45, 0.3), 1.8);
        d.rounded_rectangle([540 - 190 * s, 760 - 130 * s, 540 + 190 * s, 760 + 130 * s], 30, fill=RED + (255,))
        if s > 0.7: d.text((540, 760), "1 tool", font=F("InterDisplay-Black", int(96 * min(s, 1.1))), fill=(255, 255, 255, 255), anchor="mm")
        q = prog(t, 61.7, 0.7)
        if 0 < q < 1:
            ring = np.zeros((H, W), np.uint8); cv2.circle(ring, (540, 760), int(200 + 320 * eo(q)), 255, 7, cv2.LINE_AA); rg = ring.astype(np.float32) / 255 * (1 - q)
            for c in range(3): npl[..., c] = np.maximum(npl[..., c], RED[c] * rg)
            npl[..., 3] = np.maximum(npl[..., 3], rg * 255)

FE = [(63.57, "DM automation"), (64.55, "Lead magnets"), (65.35, "Subscriptions"), (66.23, "Courses")]

def sc_feat2(d, npl, t):
    title2(d, t, -5, [("5 Subscriptions ", False), ("Later…", True)], [("One Tool Replaces Them", False)])
    o = eo(prog(t, 63.5, 0.45)); x0, x1 = 540 - 190 - 200 * o, 540 + 190 + 200 * o; y0, y1 = 760 - 130 - 300 * o, 760 + 130 + 330 * o
    d.rounded_rectangle([x0, y0, x1, y1], 30, fill=(22, 22, 24, 255), outline=RED + (255,), width=4)
    d.rounded_rectangle([x0, y0, x1, y0 + 150], 30, fill=RED + (255,)); d.rectangle([x0, y0 + 110, x1, y0 + 150], fill=RED + (255,))
    d.text((540, y0 + 76), "1 tool", font=F("InterDisplay-Black", 80), fill=(255, 255, 255, 255), anchor="mm")
    if o < 0.9: return
    for i, (ts, lab) in enumerate(FE):
        cx = 540 + (-185 if i % 2 == 0 else 185); cy = y0 + 310 + (i // 2) * 250; on = t >= ts; q = eo(prog(t, ts, 0.3))
        d.rounded_rectangle([cx - 165, cy - 105, cx + 165, cy + 105], 20, fill=(30, 30, 34, 255), outline=((RED if on else (70, 70, 74)) + (255,)), width=3)
        d.ellipse([cx - 34, cy - 66, cx + 34, cy + 2], fill=((RED if on else (56, 56, 60)) + (255,)))
        if on and q > 0.5: d.text((cx, cy - 32), "✓", font=F("Inter-Bold", 40), fill=(255, 255, 255, 255), anchor="mm")
        d.text((cx, cy + 52), lab, font=F("Inter-Bold", 32), fill=(255, 255, 255, 255 if on else 90), anchor="mm")

def sc_cta(d, npl, t): C.cta_card(d, t, 70.79, "CTA", l2_at=72.0, pill_at=73.87, pill_s=1.3)

BEATS = [
 dict(id="B01", a=0.0, b=5.96, role="hook", level=4, kind="split", fn=sc_hook_a, bg="D", treatment="number count-up + struck-out objections", family="data+list",
      why="The claim is the hook; the three 'without' items are the surprise, so each is shown and cancelled on its word."),
 dict(id="B02", a=5.96, b=10.06, role="evidence", level=3, kind="split", fn=sc_hook_b, bg="D", treatment="growth curve + follower counter", family="chart",
      why="Second proof point is a rate over time, so a curve; hard cut in, same topic as B01 so no transition."),
 dict(id="B03", a=10.06, b=12.2, role="revelation", level=1, kind="face", z=(1.34, 1.34), anchor=0.10, treatment="tight close-up, static", family="speaker-tight",
      why="'This one secret tool' is a direct-to-camera reveal; nothing to show yet, so go close and hold."),
 dict(id="B04", a=12.2, b=16.58, role="problem/contrast", level=3, kind="split", fn=sc_old, bg="D", treatment="hero phone introduced with the old bare-link DM, crossed out", family="hero-thread",
      why="Introduces the hero object by showing what to stop doing."),
 dict(id="B05", a=16.58, b=25.28, role="explanation (step 1)", level=3, kind="split", fn=sc_steps, bg="D", whip=(16.58, -1), treatment="DM thread: preview card, then variable name resolving", family="hero-thread",
      why="Old way to new way is the one real topic turn in the first half, so it gets the slide."),
 dict(id="B06", a=25.28, b=28.9, role="argument", level=2, kind="face", z=(1.12, 1.12), anchor=0.30, treatment="medium shot, static, caption emphasis only", family="speaker-medium",
      why="He is explaining why it works; the graphic was just shown, so stay on him and let it land."),
 dict(id="B07", a=28.9, b=34.45, role="explanation (step 2) + result", level=3, kind="split", fn=sc_steps, bg="D", treatment="follow gate flips to Following; +1 follower tag", family="hero-thread",
      why="Same thread continues; the follower tag is the pay-off of this step."),
 dict(id="B08", a=34.45, b=35.41, role="emotional emphasis", level=0, kind="face", z=(1.0, 1.0), anchor=0.5, treatment="natural full frame, no added treatment, no sound", family="speaker-wide",
      why="'Don't stop there' is his loudest short line and he opens both hands; the gesture only reads in the full frame."),
 dict(id="B09", a=35.41, b=45.55, role="explanation (step 3) + reassurance", level=3, kind="split", fn=sc_steps, bg="D", treatment="follow-up card + voice note; 'adds value and builds trust' left quiet over the playing voice note", family="hero-thread",
      why="'Builds trust' is said while the voice note plays; adding anything would compete with it."),
 dict(id="B10", a=45.55, b=49.9, role="evidence", level=4, kind="split", fn=sc_wait, bg="D", treatment="400-dot waitlist counter", family="data",
      why="Loudest line in the take (+4.5 dB) and the strongest proof; one dot per person makes 400 concrete. Hard cut."),
 dict(id="B11", a=49.9, b=58.72, role="explanation (step 4)", level=3, kind="split", fn=sc_steps, bg="D", treatment="24h divider, offer card, email capture typing", family="hero-thread",
      why="Returns to the thread exactly where it left off."),
 dict(id="B12", a=58.72, b=63.5, role="contrast", level=4, kind="split", fn=sc_five, bg="D", whip=(58.72, 1), treatment="five subscription tiles collapse into one", family="metaphor",
      why="New topic (cost), so the second and last slide; the collapse is the argument."),
 dict(id="B13", a=63.5, b=67.8, role="explanation", level=2, kind="split", fn=sc_feat2, bg="D", treatment="the one tile opens into a 2x2 feature panel", family="panel",
      why="Features belong to the tool, so they appear inside it; avoids a second stacked-chip list after the hook."),
 dict(id="B14", a=67.8, b=70.79, role="conclusion", level=1, kind="face", z=(1.08, 1.17), anchor=0.26, treatment="medium shot, the only push-in in the edit", family="speaker-push",
      why="The promise is delivered to camera; a single slow push is reserved for the close."),
 dict(id="B15", a=70.79, b=74.8, role="call to action", level=3, kind="split", fn=sc_cta, bg="L", treatment="light canvas, document fan, DM notification", family="end-card",
      why="Canvas flip is the reference's end-card convention and is its own transition."),
]
for b in BEATS: b["motif"] = b["family"] == "hero-thread"
STILLS = [1.2, 5.0, 11.0, 12.0, 20.5, 26.5, 27.6, 33.2, 34.8, 44.4, 47.5, 57.9, 62.0, 64.0, 66.6, 68.2, 70.5, 73.0]

if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]; rest = sys.argv[3:]
    E.run(BEATS, CAPS, EMPH, src, out, stills=STILLS if "--stills" in rest else None, only=[x for x in rest if not x.startswith("--")])
