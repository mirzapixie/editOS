"""Reusable canvas components. Each draws for time t; pick by the shape of the idea, not by habit.
Set the placeholders below from the intake answers before rendering."""
from engine import *
BRAND = "your_brand"            # handle shown in DM mocks and the end-card notification
LEAD = "Arjun"                  # example first name the variable-text bubble resolves to
EMAIL = "arjun@mail.com"        # example address typed into the email-capture bubble
OFFER_TITLE = "The Reel Workflow"; OFFER_SUB = "Free guide · PDF"

# ---------------- DM thread inside a phone (hero for message/automation flows) ----------------
PX0, PY0, PX1, PY1 = 270, 400, 810, 1285
SW, SH = PX1 - PX0 - 24, PY1 - PY0 - 24 - 84
def bub(w, h, fill=(40, 40, 44, 255), outline=None):
    im = Image.new("RGBA", (SW, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([SW - w - 14, 0, SW - 14, h - 1], 26, fill=fill, outline=outline, width=2)
    return im, d, SW - w - 14

def it_sys(text):
    def f(lt):
        im = Image.new("RGBA", (SW, 44), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.text((SW / 2, 22), text, font=F("Inter-Medium", 24), fill=(150, 150, 156, 255), anchor="mm"); return im
    return f

def it_link(t_x):
    def f(lt, T):
        im, d, x = bub(330, 76); dim = T >= t_x
        d.text((x + 26, 38), "bit.ly/3xK9aQ", font=F("Inter-SemiBold", 30), fill=(110, 150, 230, 110 if dim else 255), anchor="lm")
        if not dim: d.line([x + 26, 58, x + 236, 58], fill=(110, 150, 230, 255), width=2)
        return im
    return f

def it_preview(lt):
    im, d, x = bub(420, 330, (46, 20, 26, 255), RED + (255,))
    d.rounded_rectangle([x + 16, 16, x + 404, 196], 16, fill=(24, 24, 28, 255))
    for i in range(6):                                  # thumbnail: abstract page
        d.rounded_rectangle([x + 44, 44 + i * 22, x + 44 + [300, 240, 280, 200, 260, 180][i] * eo(prog(lt, 0.1 + i * 0.05, 0.3)), 56 + i * 22], 4, fill=(RED if i == 0 else (90, 90, 96)) + (255,))
    d.text((x + 22, 226), OFFER_TITLE, font=F("Inter-Bold", 30), fill=(255, 255, 255, 255), anchor="lm")
    d.text((x + 22, 262), OFFER_SUB, font=F("Inter-Medium", 23), fill=(170, 170, 176, 255), anchor="lm")
    d.rounded_rectangle([x + 16, 284, x + 404, 320], 12, fill=RED + (255,)); d.text((x + 210, 302), "Get access", font=F("Inter-Bold", 22), fill=(255, 255, 255, 255), anchor="mm")
    return im

def it_name(lt):
    im, d, x = bub(400, 76); f = F("Inter-SemiBold", 30)
    d.text((x + 24, 38), "Hey ", font=f, fill=(255, 255, 255, 255), anchor="lm"); xx = x + 24 + d.textlength("Hey ", font=f)
    if lt < 0.75:
        tok = "{first_name}"; tw = d.textlength(tok, font=F("Inter-Bold", 27))
        d.rounded_rectangle([xx - 4, 16, xx + tw + 10, 60], 8, fill=YEL + (255,)); d.text((xx + 3, 38), tok, font=F("Inter-Bold", 27), fill=(10, 10, 10, 255), anchor="lm")
    else:
        q = prog(lt, 0.75, 0.5); tw = d.textlength(LEAD, font=F("Inter-Bold", 30))
        d.rounded_rectangle([xx - 4, 16, xx + tw + 8, 60], 8, fill=YEL + (int(255 * (1 - q)),) if q < 1 else (0, 0, 0, 0))
        col = tuple(int(10 + 245 * q) for _ in range(3)) + (255,)
        d.text((xx + 2, 38), LEAD, font=F("Inter-Bold", 30), fill=col, anchor="lm")
        d.text((xx + tw + 8, 38), ", this is yours", font=f, fill=(255, 255, 255, int(255 * q)), anchor="lm")
    return im

def it_follow(lt):
    im, d, x = bub(400, 150); done = lt >= 1.2
    d.text((x + 24, 40), "Follow to unlock it", font=F("Inter-SemiBold", 30), fill=(255, 255, 255, 255), anchor="lm")
    s = 1 + 0.08 * math.sin(min(1, prog(lt, 1.2, 0.25)) * math.pi)
    bx = [x + 24, 78, x + 24 + 352, 130]; cxm = (bx[0] + bx[2]) / 2; w2 = 176 * s
    d.rounded_rectangle([cxm - w2, 78, cxm + w2, 130], 14, fill=(RED + (255,)) if done else (0, 0, 0, 0), outline=RED + (255,), width=3)
    d.text((cxm, 104), "Following  ✓" if done else "Follow", font=F("Inter-Bold", 28), fill=(255, 255, 255, 255), anchor="mm")
    return im

def it_waitlist(lt):
    im, d, x = bub(420, 170, (46, 20, 26, 255), RED + (255,))
    d.text((x + 24, 40), "Join the waitlist", font=F("Inter-Bold", 31), fill=(255, 255, 255, 255), anchor="lm")
    d.text((x + 24, 80), "+ another free guide", font=F("Inter-Medium", 24), fill=(180, 180, 186, int(255 * prog(lt, 1.5, 0.3))), anchor="lm")
    d.rounded_rectangle([x + 16, 112, x + 404, 154], 12, fill=RED + (255,)); d.text((x + 210, 133), "Save my spot", font=F("Inter-Bold", 23), fill=(255, 255, 255, 255), anchor="mm")
    return im

def it_voice(lt):
    im, d, x = bub(400, 92)
    d.ellipse([x + 18, 18, x + 74, 74], fill=RED + (255,)); d.polygon([(x + 39, 32), (x + 39, 60), (x + 60, 46)], fill=(255, 255, 255, 255))
    for i in range(22):
        hh = 8 + 26 * abs(math.sin(i * 1.7 + 0.6)) * (0.6 + 0.4 * math.sin(i * 0.5)) ; hh = max(6, hh)
        on = i / 22 < (lt * 0.5) % 1.0 if lt > 0.3 else False
        d.rounded_rectangle([x + 92 + i * 11, 46 - hh / 2, x + 98 + i * 11, 46 + hh / 2], 3, fill=(WHITE if on else (120, 120, 126)) + (255,))
    d.text((x + 352, 46), "0:24", font=F("Inter-Medium", 22), fill=(170, 170, 176, 255), anchor="mm")
    return im

def it_offer(lt):
    im, d, x = bub(420, 300, (46, 20, 26, 255), RED + (255,))
    d.rounded_rectangle([x + 16, 16, x + 404, 190], 16, fill=(28, 28, 32, 255))
    d.polygon([(x + 60, 170), (x + 150, 80), (x + 215, 140), (x + 270, 100), (x + 360, 170)], fill=(70, 70, 76, 255)); d.ellipse([x + 300, 40, x + 344, 84], fill=YEL + (255,))
    d.text((x + 22, 226), "Your offer", font=F("Inter-Bold", 31), fill=(255, 255, 255, 255), anchor="lm")
    q = back(prog(lt, 0.9, 0.25))
    if q > 0: d.rounded_rectangle([x + 250, 206, x + 250 + 150 * q, 246], 10, fill=RED + (255,)); d.text((x + 325, 226), "Open →" if q > 0.7 else "", font=F("Inter-Bold", 22), fill=(255, 255, 255, 255), anchor="mm")
    d.text((x + 22, 268), "Image preview attached", font=F("Inter-Medium", 22), fill=(170, 170, 176, 255), anchor="lm")
    return im

def it_email(lt):
    im, d, x = bub(420, 150)
    d.text((x + 24, 38), "Where should I send it?", font=F("Inter-SemiBold", 28), fill=(255, 255, 255, 255), anchor="lm")
    d.rounded_rectangle([x + 16, 72, x + 404, 132], 12, fill=(20, 20, 22, 255), outline=(YEL if lt < 1.2 else GRN) + (255,), width=3)
    s = EMAIL; n = int(clamp(prog(lt, 0.25, 0.9)) * len(s))
    d.text((x + 34, 102), s[:n] if n else "your@email", font=F("Inter-Medium", 27), fill=(255, 255, 255, 255) if n else (110, 110, 116, 255), anchor="lm")
    if lt >= 1.2: d.text((x + 376, 102), "✓", font=F("Inter-Bold", 30), fill=GRN + (255,), anchor="mm")
    return im

def phone(d, t, items, t_in, extra=None):
    img = d._image; p = back(prog(t, t_in, 0.4), 1.15); oy = int((1 - p) * 300)
    if p <= 0: return
    glass(d, [PX0, PY0 + oy, PX1, PY1 + oy], 50)
    d.ellipse([PX0 + 30, PY0 + 24 + oy, PX0 + 82, PY0 + 76 + oy], fill=RED + (255,))
    d.text((PX0 + 98, PY0 + 38 + oy), BRAND, font=F("Inter-Bold", 27), fill=(255, 255, 255, 255), anchor="lm")
    d.text((PX0 + 98, PY0 + 68 + oy), "Automated reply", font=F("Inter-Medium", 20), fill=(150, 150, 156, 255), anchor="lm")
    d.line([PX0 + 14, PY0 + 96 + oy, PX1 - 14, PY0 + 96 + oy], fill=(60, 60, 64, 255), width=2)
    scr = Image.new("RGBA", (SW, SH), (0, 0, 0, 0)); ims = []; tot = 16
    for ti, fn in items:
        if t < ti: continue
        lt = t - ti; e = eo(prog(lt, 0, 0.28))
        try: im = fn(lt, t)
        except TypeError: im = fn(lt)
        ims.append((im, e, tot)); tot += (im.height + 16) * e
    shift = max(0, tot - SH)
    for im, e, y in ims:
        yy = int(y - shift + (1 - e) * 40)
        if yy + im.height < 0 or yy > SH: continue
        if e < 1: im = Image.fromarray((np.asarray(im) * np.array([1, 1, 1, e])).astype(np.uint8), "RGBA")
        scr.alpha_composite(im, (0, yy)) if yy >= 0 else scr.alpha_composite(im.crop((0, -yy, SW, im.height)), (0, 0))
    img.alpha_composite(scr, (PX0 + 12, PY0 + 100 + oy))
    if extra: extra(d, t)

# ---------------- portrait tile from a real still of the speaker (hero for identity/avatar ideas) ----------------
_st = None
def set_still(pil_frame, box=(190, 150, 890, 1025)):
    """pil_frame: a full 1080x1920 frame (engine.grab_still). box: 4:5 crop around head and shoulders."""
    global _st; _st = pil_frame.convert("RGB").crop(box)
def tile(img, cx, cy, w, rot=0, tint=None, a=1.0, stroke=WHITE):
    h = int(w * 1.25); im = _st.resize((w, h), Image.LANCZOS)
    if tint is not None:
        g = np.asarray(im.convert("L"), np.float32)[..., None] / 255; im = Image.fromarray((g ** 0.9 * np.array(tint) * 1.25).clip(0, 255).astype(np.uint8))
    m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], 26, fill=int(255 * a))
    t = Image.new("RGBA", (w + 12, h + 12), (0, 0, 0, 0)); ImageDraw.Draw(t).rounded_rectangle([0, 0, w + 11, h + 11], 30, fill=stroke + (int(255 * a),)); t.paste(im, (6, 6), m)
    if rot: t = t.rotate(rot, expand=True, resample=Image.BICUBIC)
    img.alpha_composite(t, (int(cx - t.width / 2), int(cy - t.height / 2)))

# ---------------- end card ----------------
def cta_card(d, t, t0, word, line2="To Get The Workflow", l2_at=None, pill_at=None, pill_text="Your workflow is here →", pill_s=1.4):
    """Light-canvas end card: title, three fanned document pages, DM notification pill. Use with bg "L"."""
    title2(d, t, t0, [("Comment ", False), ("“%s”" % word, True)], [(line2, False)], l2_at=l2_at, dark=False)
    for i, (dx, rot) in enumerate([(-250, -7), (0, 0), (250, 7)]):
        p = back(prog(t, t0 + 0.15 + i * 0.12, 0.35), 1.4)
        if p <= 0.01: continue
        doc = Image.new("RGBA", (300, 400), (0, 0, 0, 0)); dd = ImageDraw.Draw(doc)
        dd.rounded_rectangle([4, 4, 295, 395], 10, fill=(255, 255, 255, 255), outline=(190, 190, 190, 255), width=2); dd.rectangle([30, 36, 180, 54], fill=RED + (255,))
        for j in range(11): dd.rectangle([30, 84 + j * 26, [260, 230, 250][j % 3], 94 + j * 26], fill=(205, 205, 208, 255))
        doc = doc.rotate(-rot, expand=True, resample=Image.BICUBIC)
        d._image.alpha_composite(doc, (int(540 + dx - doc.width / 2), int(560 + abs(dx) * 0.12 + (1 - p) * 500)))
    if pill_at is None: return
    p = back(prog(t, pill_at, 0.3), pill_s)
    if p > 0.01:
        y = 1080 + (1 - min(p, 1)) * 80
        d.rounded_rectangle([210, y, 870, y + 130], 30, fill=(20, 20, 22, 255)); d.ellipse([236, y + 31, 304, y + 99], fill=RED + (255,))
        d.text((326, y + 46), BRAND, font=F("Inter-Bold", 30), fill=(255, 255, 255, 255), anchor="lm"); d.text((326, y + 88), pill_text, font=F("Inter-Medium", 28), fill=(200, 200, 205, 255), anchor="lm")
