"""Glow text write-on, rebuilt from the tutorial's After Effects steps (see RECIPE.md).

usage:
  python3 glow_text.py demo  out.mp4                      # the tutorial's own result: "Glow" on black, 1920x1080
  python3 glow_text.py plate <plate_dir> out.mp4 [WORD]    # over a talking-head plate (1080x1920 frames f0000.jpg ...)
            [--audio src.mp4] [--start 0.1] [--len 4.5] [--y 380] [--size 230] [--shade 0.6 for a bright room]

Layers, as in the tutorial:
  Glow_Base     white text, revealed by a 45 deg parallelogram mask (feather ~189 px at the tutorial's size) that sweeps
                left to right on cubic-bezier(0.30, 0, 0, 1) over 3.7 s
  Glow_Colored  the same text inside a feathered 45 deg band that rides the mask edge, filled with a 4-colour gradient
                (white / electric blue / violet / near black)
  Compound Blur a smooth blob map decides how blurred the coloured band is at each point (Colorama-style blue/violet
                tint on the map, as in the tutorial's pre-comp)
  Deep Glow     multi-size bloom of the whole title (5 radii), added over the background, soft-clipped
"""
import sys, os, subprocess, math, argparse
import numpy as np, cv2
cv2.setNumThreads(max(1, os.cpu_count() or 1))


def blur(img, sigma):
    """Gaussian blur; large radii are done on a scaled-down copy (same look for soft glow, many times faster)."""
    if sigma < 6: return cv2.GaussianBlur(img, (0, 0), sigma)
    k = min(16, max(1, int(sigma / 3)))
    h, w = img.shape[:2]; small = cv2.resize(img, (max(1, w // k), max(1, h // k)), interpolation=cv2.INTER_AREA)
    small = cv2.GaussianBlur(small, (0, 0), sigma / k)
    return cv2.resize(small, (w, h), interpolation=cv2.INTER_LINEAR)
from PIL import Image, ImageDraw, ImageFont

FONT = '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'
FPS = 30


def bezier(p1x, p1y, p2x, p2y):
    xs = np.linspace(0, 1, 2001); s = xs
    bx = 3 * (1 - s) ** 2 * s * p1x + 3 * (1 - s) * s ** 2 * p2x + s ** 3
    by = 3 * (1 - s) ** 2 * s * p1y + 3 * (1 - s) * s ** 2 * p2y + s ** 3
    return lambda u: float(np.interp(min(max(u, 0), 1), bx, by))


EASE = bezier(0.30, 0.0, 0.0, 1.0)
BLUE = 1.0         # strength of the blue band and its texture (Sarath 2026-12-06: 'more blue texture')
SWEEP_S = 2.6      # the tutorial keys the mask over ~3.7 s in his comp; the reel plays it over ~1.6 s (measured: 30% at 0.3 s, 90% at 0.9 s)


def text_mask(word, size, W, H, cx, cy):
    f = ImageFont.truetype(FONT, size)
    im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im)
    l, t, r, b = d.textbbox((0, 0), word, font=f)
    d.text((cx - (r - l) / 2 - l, cy - (b - t) / 2 - t), word, font=f, fill=255)
    m = np.asarray(im, np.float32) / 255.0
    ys, xs = np.nonzero(m > 0.05)
    return m, (xs.min(), ys.min(), xs.max(), ys.max())


def gradient4(W, H, box):
    """4-Color Gradient across the title box: white top-left, electric blue top-right, violet bottom-left, deep bottom-right."""
    x0, y0, x1, y1 = box; X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
    pts = [((x0, y0), (200, 225, 255)), ((x1, y0), (35, 95, 255)), ((x0, y1), (95, 70, 255)), ((x1, y1), (25, 45, 210))]
    acc = np.zeros((H, W, 3), np.float32); wsum = np.zeros((H, W, 1), np.float32)
    for (px, py), col in pts:
        w = 1.0 / (((X - px) ** 2 + (Y - py) ** 2) / (0.5 * (x1 - x0)) ** 2 + 0.15) ** 1.6
        acc += w[..., None] * np.array(col, np.float32)[None, None] / 255.0; wsum += w[..., None]
    return acc / wsum


def blob_map(W, H, seed=3):
    """The grey 'wells on a ramp' map that drives Compound Blur (0 sharp .. 1 most blurred)."""
    rng = np.random.default_rng(seed); X, Y = np.meshgrid(np.linspace(0, 1, W), np.linspace(0, 1, H))
    m = 0.35 + 0.4 * X
    for _ in range(4):
        cx, cy, r = rng.uniform(.15, .85), rng.uniform(.2, .8), rng.uniform(.08, .18)
        m -= 0.35 * np.exp(-((X - cx) ** 2 + (Y - cy) ** 2) / (2 * r * r))
    m = (m - m.min()) / (m.max() - m.min())
    return m.astype(np.float32)


class Title:
    def __init__(self, word, W, H, cx, cy, size):
        self.W, self.H = W, H
        self.T, self.box = text_mask(word, size, W, H, cx, cy)
        x0, y0, x1, y1 = self.box; self.tw = x1 - x0; self.th = y1 - y0
        X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
        self.U = X - (Y - (y0 + y1) / 2)                    # distance along the sweep; mask edges are 45 deg "\" lines
        self.feather = 0.30 * self.tw                        # 189 px on the tutorial's ~630 px wide word
        self.band = 0.5 * self.tw
        self.u0 = x0 - self.th / 2 - 0.15 * self.feather     # edge just left of the word: the G lights at once
        self.u1 = x1 + self.th / 2 + 0.5 * self.band   # band past the last letter at the end of the tail
        self.G = gradient4(W, H, self.box)
        self.M = blob_map(W, H)
        tint = np.stack([0.45 + 0.2 * self.M, 0.6 + 0.15 * self.M, np.ones_like(self.M)], -1)   # Colorama-style blue/violet
        self.G = self.G * (0.75 + 0.25 * tint)
        # texture inside the band: fine smooth noise (two sizes) that varies brightness and pulls the hue between
        # cyan-blue and violet, like the Colorama-tinted map in the tutorial
        rng = np.random.default_rng(11); n = np.zeros((H, W), np.float32)
        for sc, w in ((0.10, .6), (0.04, .4)):
            g = rng.standard_normal((max(2, int(H / (sc * self.th * 4))), max(2, int(W / (sc * self.th * 4))))).astype(np.float32)
            n += w * cv2.resize(cv2.GaussianBlur(g, (0, 0), 1.0), (W, H), interpolation=cv2.INTER_CUBIC)
        n = (n - n.mean()) / (n.std() + 1e-6); self.N = np.clip(0.5 + 0.22 * n, 0, 1)
        # Colorama as in the tutorial (Get Phase From: Intensity, Cycle Repetitions 1, Interpolate Palette, Blend With
        # Original 0%). Colours measured from the tutorial frames: indigo (72,24,200), blue (72,120,200),
        # azure (33,154,251, the reel's most saturated blue), teal (112,192,200). Linear Color Key then removes the
        # indigo (Tolerance 0%, Softness 10%), so the text shows the azure / teal part of the cycle.
        stops = np.array([0.0, 0.30, 0.55, 0.80, 1.0], np.float32)
        cols = np.array([[72, 24, 200], [72, 24, 200], [72, 120, 200], [33, 154, 251], [112, 192, 200]], np.float32) / 255.0
        # phase = his grey map: 4-Color Gradient, white at (1503,390) and (2500,1257), black at (1263,741) and
        # (2340,885) on a 3840x2160 comp, Blend 100, Jitter 0; mapped so his ~1280 px wide word lands on ours
        k = self.tw / 1280.0; cxw, cyw = (self.box[0] + self.box[2]) / 2, (self.box[1] + self.box[3]) / 2
        X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
        acc = np.zeros((H, W), np.float32); ws = np.zeros((H, W), np.float32)
        for (px, py), v in (((1503, 390), 1.0), ((1263, 741), 0.0), ((2500, 1257), 1.0), ((2340, 885), 0.0)):
            qx, qy = cxw + (px - 1920) * k, cyw + (py - 1080) * k
            w = 1.0 / (((X - qx) ** 2 + (Y - qy) ** 2) / (200 * k) ** 2 + 1e-3) ** 1.0
            acc += w * v; ws += w
        gmap = acc / ws
        ph = np.clip(0.25 + 0.75 * gmap + 0.08 * (self.N - 0.5), 0, 1)     # + Compound Blur's softening of the edges
        self.Gtex = np.stack([np.interp(ph, stops, cols[:, c]) for c in range(3)], -1).astype(np.float32)
        ind = np.array([72, 24, 200], np.float32) / 255.0
        dist = np.sqrt(((self.Gtex - ind) ** 2).sum(-1))
        self.keep = np.clip(dist / 0.10, 0, 1).astype(np.float32)        # Linear Color Key on indigo, softness ~10%

    @staticmethod
    def ramp(v):
        v = np.clip(v, 0, 1); return v * v * (3 - 2 * v)

    def layer(self, t):
        """Premultiplied RGB + alpha of the title at t seconds after the sweep starts."""
        if t < 0: z = np.zeros((self.H, self.W), np.float32); return np.zeros((self.H, self.W, 3), np.float32), z
        p = EASE(t / SWEEP_S); edge = self.u0 + (self.u1 - self.u0) * p
        base_a = self.T * self.ramp((edge - self.band * 0.35 - self.U) / self.feather + 0.5)
        lead = self.ramp((edge - self.U) / (0.45 * self.feather) + 0.5)                       # front of the band
        tail = self.ramp((self.U - (edge - self.band)) / (0.8 * self.feather) + 0.5)           # back of the band
        band_a = self.T * lead * tail * (1.0 - 0.6 * p ** 3)
        band_a = band_a * (1 - BLUE * (1 - self.keep))                                         # keyed-out indigo shows the white base
        colour = self.G * (1 - BLUE) + self.Gtex * BLUE                                        # BLUE 1 = Colorama at 100% (blend 0%)
        col = colour * band_a[..., None] * 2.0
        # Compound Blur: the band is blurred more where the blob map is bright
        soft = blur(col, 0.06 * self.th); k = self.M[..., None]
        col = col * (1 - k) + soft * k
        base = np.repeat(base_a[..., None], 3, -1) * (1 - (0.55 + 0.4 * BLUE) * np.clip(band_a * 1.3, 0, 1)[..., None])
        rgb = base + col; self._col = col
        a = np.clip(base_a + blur(band_a, 0.06 * self.th), 0, 1)
        return rgb, a

    def deep_glow(self, rgb):
        bloom = np.zeros_like(rgb)
        for s, w in ((0.03, .40), (0.08, .30), (0.2, .20), (0.5, .11), (1.1, .06)):
            bloom += w * blur(rgb, s * self.th)
        col = getattr(self, '_col', None)
        if col is not None and BLUE:                       # the blue band glows on its own too
            bloom += BLUE * (0.5 * blur(col, 0.12 * self.th) + 0.35 * blur(col, 0.35 * self.th))
        return bloom


def comp(bg, rgb, a, bloom, gain=1.0):
    out = bg * (1 - a[..., None]) + rgb
    out = out + gain * bloom * (1 - 0.5 * a[..., None])
    if not gain:   # footage: clip by the brightest channel so an over-bright blue stays blue instead of going white
        m = np.maximum(out.max(-1, keepdims=True), 1.0); return out / m
    o = np.maximum(out, 0); hi = o > 0.85                      # keep white white; only roll off what goes past it
    o[hi] = 0.85 + 0.15 * (1 - np.exp(-(o[hi] - 0.85) / 0.15))
    return o


def encode(frames_iter, out, W, H, audio=None, start=0.0, length=None):
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-']
    if audio: cmd += ['-ss', str(start), '-t', str(length), '-i', audio, '-map', '0:v', '-map', '1:a?', '-c:a', 'aac', '-b:a', '192k']
    cmd += ['-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-shortest', out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in frames_iter: p.stdin.write((np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8).tobytes())
    p.stdin.close(); p.wait()


def demo(out):
    W, H = 1920, 1080; T = Title('Glow', W, H, W / 2, H / 2, 330); n = int(4.5 * FPS)
    bg = np.zeros((H, W, 3), np.float32)

    def frames():
        for i in range(n):
            rgb, a = T.layer(i / FPS - 0.2); yield comp(bg, rgb, a, T.deep_glow(rgb))
    encode(frames(), out, W, H)


def plate(plate_dir, out, word, audio, start, length, y, size, shade=0.0):
    W, H = 1080, 1920; n = int(length * FPS)
    # the title only lives in a band above the head: work there, paste back
    y0, y1 = max(0, int(y - 2.2 * size)), min(H, int(y + 2.2 * size))
    T = Title(word, W, y1 - y0, W / 2, y - y0, size)

    shade_norm = max(1e-3, float(blur(T.T, 0.55 * T.th).max()))   # full word: the halo grows with the letters

    def frames():
        for i in range(n):
            f = cv2.imread(os.path.join(plate_dir, f'f{i:04d}.jpg'))[..., ::-1].astype(np.float32) / 255.0
            rgb, a = T.layer(i / FPS - start)
            roi = f[y0:y1]
            lin = roi ** 2.2                                     # glow adds light: do it in linear light
            if shade:   # bright room: a soft dark halo under the letters (the tutorial's black solid, made local)
                sh = blur(a, 0.55 * T.th) / shade_norm
                lin = lin * (1 - shade * np.clip(sh * 1.4, 0, 1)[..., None])
                cb = blur(T._col.max(-1), 0.25 * T.th) if getattr(T, '_col', None) is not None else 0
                lin = lin * (1 - np.clip(0.9 * BLUE * cb, 0, 0.75)[..., None])   # deeper under the blue band, so it stays blue
            o = comp(lin, rgb, a, T.deep_glow(rgb), gain=0)      # no soft clip on footage
            o = np.clip(o, 0, 1) ** (1 / 2.2)
            f[y0:y1] = o
            yield f
    encode(frames(), out, W, H, audio, 0.0, length)


if __name__ == '__main__':
    if sys.argv[1] == 'demo':
        demo(sys.argv[2])
    else:
        ap = argparse.ArgumentParser(); ap.add_argument('mode'); ap.add_argument('plate'); ap.add_argument('out'); ap.add_argument('word', nargs='?', default='Glow')
        ap.add_argument('--audio'); ap.add_argument('--start', type=float, default=0.1); ap.add_argument('--len', type=float, default=4.5)
        ap.add_argument('--y', type=float, default=380); ap.add_argument('--size', type=float, default=230)
        ap.add_argument('--shade', type=float, default=0.0, help='0..1 dark halo under the title, for bright rooms')
        a = ap.parse_args(); plate(a.plate, a.out, a.word, a.audio, a.start, a.len, a.y, a.size, a.shade)
