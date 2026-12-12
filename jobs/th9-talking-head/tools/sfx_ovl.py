#!/usr/bin/env python3
"""Designed SFX for the v2 overlay (clicks, typing, pops, whooshes, marker, upload, burn), mixed onto audio.m4a -> audio_v2.m4a.
Every sound sits on the frame of its cause in overlay.js. Synthesised here (no samples)."""
import numpy as np, soundfile as sf, subprocess
SR = 48000; N = int(59.9 * SR); out = np.zeros(N)
rng = np.random.default_rng(7)
def at(f): return int(f / 30 * SR)
def add(f, s, g=1.0):
    i = at(f); s = s[:max(0, N - i)]; out[i:i + len(s)] += s * g
def env(n, a=.002, d=.08):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def click(): n = int(.03 * SR); return rng.normal(0, 1, n) * env(n, .0005, .004) * .5 + np.sin(2 * np.pi * 2400 * np.arange(n) / SR) * env(n, .0005, .006) * .3
def tick(): n = int(.025 * SR); return rng.normal(0, 1, n) * env(n, .0003, .003) * .25
def pop(fr=520):
    n = int(.12 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (fr + 500 * np.exp(-t / .02)) * t) * env(n, .001, .04) * .6
def whoosh(dur=.45, up=True):
    n = int(dur * SR); x = rng.normal(0, 1, n); t = np.linspace(0, 1, n); e = np.sin(np.pi * t) ** 2
    # moving one-pole lowpass
    y = np.zeros(n); c = (.02 + .25 * (t if up else 1 - t)); acc = 0
    for i in range(n): acc += c[i] * (x[i] - acc); y[i] = acc
    return y * e * 1.2
def thud(): n = int(.2 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (60 + 80 * np.exp(-t / .03)) * t) * env(n, .001, .06) * .9
def tone(dur, f0, f1, g=.25):
    n = int(dur * SR); t = np.arange(n) / SR; f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) + .3 * np.sin(2 * ph)) * np.sin(np.pi * t / t[-1]) ** .5 * g
def scribble(dur):
    n = int(dur * SR); x = rng.normal(0, 1, n); y = np.zeros(n); acc = 0
    for i in range(n): acc += .35 * (x[i] - acc); y[i] = x[i] - acc
    am = .5 + .5 * np.abs(np.sin(2 * np.pi * 7 * np.arange(n) / SR)); return y * am * .12
def ding(): n = int(.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1320 * t) + .5 * np.sin(2 * np.pi * 1980 * t)) * env(n, .002, .18) * .3
def hit(g=1.0):   # punchy text hit: sub drop + bright transient
    n = int(.35 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (45 + 110 * np.exp(-t / .04)) * t) * env(n, .001, .12) * .9 + rng.normal(0, 1, n) * env(n, .0005, .012) * .35) * g
def swoosh(dur=.38):   # camera glide: short bright air move
    w = whoosh(dur); return np.diff(np.concatenate([[0], w])) * 6 + w * .4
def key(): n = int(.04 * SR); t = np.arange(n) / SR; return rng.normal(0, 1, n) * env(n, .0003, .006) * .45 + np.sin(2 * np.pi * 180 * t) * env(n, .001, .015) * .35
# camera glides in the chat (K2) and the dark scene (K5): a swoosh on each
for f in (612, 622, 678, 692, 720, 790, 800, 836, 848, 889, 901, 912, 1288, 1300, 1334, 1352, 1366, 1392, 1412, 1432): add(f - 2, swoosh(), .9)
# text hits where a line lands
for f in (614, 692, 718, 748, 754, 760, 766, 838, 891, 903, 1296, 1352, 1366): add(f, hit(), .7)
[add(f, key(), .9) for f in range(648, 672, 2)]; [add(f, key(), .9) for f in range(802, 830, 3)]; [add(f, key(), .5) for f in range(614, 640, 2)]
# S1 cards burst
add(444, whoosh(.35), .5); [add(447 + 3 * k, pop(480 + 90 * k), .8) for k in range(3)]
# S2
add(540, tick(), 1); add(556, click(), 1); add(576, click(), 1.2); add(588, whoosh(.5), .7); add(640, thud(), .8); add(640, pop(300), .5)
[add(f, tick(), .9) for f in range(648, 672, 2)]; add(676, click(), 1.2); add(680, pop(640), .7)
[add(f, tick(), .5) for f in range(692, 718, 2)]; [add(730 + 3 * k, pop(500 + 70 * k), .5) for k in range(5)]; [add(748 + 6 * k, tick(), 1) for k in range(4)]
[add(f, tick(), .9) for f in range(802, 830, 3)]; add(834, click(), 1.2); add(838, pop(640), .7)
add(850, click(), 1.2); add(852, tone(1.05, 300, 900, .12)); add(886, click(), 1.2); add(891, pop(700), .7); add(904, whoosh(.5, False), .8)
# S3 preview studio
add(1027, whoosh(.35), .6); add(1030, pop(420), .8); add(1093, whoosh(.4, False), .6)
# S4 marker + note
add(1158, scribble(1.3), 1); add(1213, pop(380), .6); add(1216, scribble(1.15), .9)
# S5
add(1266, whoosh(.55), .8); add(1296, tone(1.25, 120, 520, .18)); add(1334, thud(), 1); add(1334, click(), 1.2); add(1350, whoosh(.4), .6); add(1390, ding(), 1); add(1438, whoosh(.6, False), .8)
out = np.clip(out, -1, 1).astype(np.float32)
sf.write('/tmp/w/sfx_ovl.wav', np.stack([out, out], 1), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio.m4a', '-i', '/tmp/w/sfx_ovl.wav', '-filter_complex', '[1]volume=0.55[s];[0][s]amix=inputs=2:normalize=0,alimiter=limit=0.95', '-c:a', 'aac', '-b:a', '256k', 'audio_v2.m4a'], check=True)
print('audio_v2.m4a')
