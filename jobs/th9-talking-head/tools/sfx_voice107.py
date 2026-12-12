#!/usr/bin/env python3
"""Palette 9 product, step 5 (sound): designed SFX on every move of the timeline + the client's voice on top.
usage: python3 -I sfx.py <job_dir>      (reads job/slots.json, job/voice.wav if any) -> job/audio.m4a
Each module's hits are written in reference frames (the frame of their cause: a letter, a whip, a landing) and placed where the
module plays that reference frame in this timeline; captions pop on their first frame; glides get a soft swish.
Voice present: SFX sit under it (about -9 dB); no voice: SFX only."""
import os, json
import sys, subprocess, numpy as np
SR = 48000; FPS = 30; rng = np.random.default_rng(7)
mix = None
def put(sig, f, gain_db=0, pan=0.0, pre=0.0):
    global mix
    t = f/FPS; i = max(0, int((t-pre)*SR)); g = 10**(gain_db/20); l = np.cos((pan+1)*np.pi/4)*1.414; r = np.sin((pan+1)*np.pi/4)*1.414
    n = min(len(sig), len(mix)-i); mix[i:i+n, 0] += sig[:n]*g*l; mix[i:i+n, 1] += sig[:n]*g*r
def env(n, a, d, curve=3.0):
    t = np.arange(n)/SR; return np.minimum(1, t/max(a, 1e-4))*np.exp(-np.maximum(0, t-a)*curve/max(d, 1e-4))
def svf_noise(dur, f0, f1, q=1.2, shape='hill'):
    n = int(dur*SR); x = rng.standard_normal(n); out = np.zeros(n); lo = bp = 0.0
    fc = f0*(f1/f0)**(np.arange(n)/n); fk = 2*np.sin(np.pi*np.minimum(fc, 11000)/SR); d = 1/q
    for i in range(n):
        lo += fk[i]*bp; hp = x[i]-lo-d*bp; bp += fk[i]*hp; out[i] = bp
    u = np.arange(n)/n
    e = np.sin(np.pi*u)**1.6 if shape == 'hill' else (u**2.2 if shape == 'rise' else (1-u)**2)
    return out*e/(np.abs(out).max()+1e-9)
def whoosh(dur=.42, up=True): return svf_noise(dur, 500 if up else 5200, 5200 if up else 500, 1.0)
def swish(dur=.22): return svf_noise(dur, 2500, 9000, 1.6)
def drop(dur=.38): return svf_noise(dur, 6000, 350, 1.4, 'hill')
def pop(freq=620, dur=.16):
    n = int(dur*SR); t = np.arange(n)/SR; f = freq*(1+1.2*np.exp(-t*60)); ph = 2*np.pi*np.cumsum(f)/SR
    return (np.sin(ph)+.25*np.sin(2*ph))*env(n, .002, dur, 6)
def click(freq=2400):
    n = int(.05*SR); t = np.arange(n)/SR; return (np.sin(2*np.pi*freq*t)*.6+rng.standard_normal(n)*.5)*np.exp(-t*160)
def key(freq=3200):   # keyboard tick for typing
    n = int(.03*SR); t = np.arange(n)/SR; return (rng.standard_normal(n)*.7+np.sin(2*np.pi*freq*t)*.3)*np.exp(-t*260)
def sub(dur=.55, f=52):
    n = int(dur*SR); t = np.arange(n)/SR; fr = f*(1+1.6*np.exp(-t*28)); ph = 2*np.pi*np.cumsum(fr)/SR
    return np.tanh(np.sin(ph)*1.6)*env(n, .004, dur, 5)
def riser(dur=.6):
    n = int(dur*SR); t = np.arange(n)/SR; u = t/dur; ph = 2*np.pi*np.cumsum(300*(8**u))/SR
    return svf_noise(dur, 1500, 9000, .9, 'rise')*.8+np.sin(ph)*.25*u**2
def shimmer(dur=1.1):
    n = int(dur*SR); t = np.arange(n)/SR; s = sum(np.sin(2*np.pi*f*t+rng.uniform(0, 6))*np.exp(-t*(3+i)) for i, f in enumerate([1760, 2637, 3520, 5274, 7040]))
    return s/5+svf_noise(dur, 9000, 4000, .8, 'fall')*.5
def bell(freq=1320, dur=.5):
    n = int(dur*SR); t = np.arange(n)/SR; return (np.sin(2*np.pi*freq*t)+.4*np.sin(2*np.pi*freq*2.01*t))*np.exp(-t*9)
def glitch(dur=.14):
    n = int(dur*SR); x = np.sign(np.sin(2*np.pi*np.repeat(rng.uniform(80, 900, n//400+1), 400)[:n]*np.arange(n)/SR)); return x*.5*env(n, .001, dur, 2)

def wood(freq=900):
    n = int(.12*SR); t = np.arange(n)/SR; return (np.sin(2*np.pi*freq*t)*.7+np.sin(2*np.pi*freq*2.7*t)*.3+rng.standard_normal(n)*.25)*np.exp(-t*55)
def burn(dur=.5): return svf_noise(dur, 300, 2600, .7, 'hill')
def letters(f0, n, per, base=2200, gain=-21, pan=0.0): return [(f0+i*per, lambda b=base: key(b+rng.uniform(-300, 300)), gain, pan+rng.uniform(-.25, .25)) for i in range(n)]
# module cues in REFERENCE frames: (ref frame, sound maker, dB, pan)
L = lambda k, s=None: (lambda: s) if s is not None else k
CUES = {
 'hook': [(0, lambda: whoosh(.45, False), -10, 0), (0, lambda: sub(.5, 50), -11, 0)] + letters(4, 4, 2.33, 2600) + letters(7, 5, 2.5, 1800, -19) +
         [(17, lambda: pop(700), -16, 0), (27, lambda: swish(.28), -10, -.6), (34, lambda: sub(.35, 62), -14, 0)] + letters(28, 2, 3, 2400) + letters(31, 9, 1.7, 2600, -23) +
         [(47, lambda: whoosh(.3, False), -14, -.5), (47, lambda: drop(.3), -18, 0)] + letters(50, 10, 1.1, 1900, -21) + [(60, lambda: sub(.45, 54), -10, 0), (60, lambda: pop(560), -15, 0),
         (64, lambda: swish(.2), -13, .5), (67, lambda: click(1800), -18, .5)],
 'focus': [(82, lambda: whoosh(.35, False), -10, -.2), (89, lambda: bell(1320, .5), -17, 0), (89, lambda: click(2600), -15, 0), (91, lambda: shimmer(.8), -20, 0)] + letters(94, 2, 1, 2400, -20) + [(96, lambda: pop(840), -15, 0)],
 'page': [(113, lambda: sub(.6, 46), -8, 0), (113, lambda: shimmer(.9), -17, 0)] + letters(119, 6, 1.8, 1500, -17) + letters(122, 10, .9, 2800, -24) +
         [(137, lambda: glitch(.12), -19, 0), (143, lambda: swish(.22), -15, .5), (146, lambda: svf_noise(.4, 3000, 7000, 1.8, 'hill'), -22, 0)] + letters(149, 7, 1.7, 3200, -25) + letters(161, 10, 1.2, 3100, -25) + letters(167, 10, 1.2, 3300, -25),
 'promise': [(188, lambda: whoosh(.5, True), -8, .3), (192, lambda: whoosh(.4, False), -12, -.3)] + letters(194, 7, .8, 1500, -20) + letters(197, 5, .8, 1400, -20) + [(199, lambda: sub(.5, 50), -9, 0), (196, lambda: swish(.25), -14, .6), (232, lambda: whoosh(.35, True), -10, .6)],
 'object': [(236, lambda: svf_noise(.5, 900, 300, 1.2, 'hill'), -15, 0), (238, lambda: whoosh(.5, True), -13, -.7), (256, lambda: wood(820), -9, 0), (257, lambda: wood(1240), -18, 0)],
 'stack': letters(384, 2, 1, 2400, -22) + letters(388, 3, 1, 2300, -23) + [(392, lambda: swish(.22), -17, .6), (398, lambda: sub(.4, 56), -12, 0), (404, lambda: click(2000), -18, 0)],
 'cta': [(464, lambda: swish(.2), -16, 0), (468, lambda: pop(700), -17, .4), (477, lambda: sub(.45, 52), -11, 0), (488, lambda: pop(520), -15, 0), (490, lambda: shimmer(1.0), -19, 0)]}
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import model
job = sys.argv[1]; S = json.load(open(os.path.join(job, 'slots.json'))); TL = S['slots']['copy']['timeline']; caps = S['slots']['copy']['captions']
N = TL[-1]['b']+1; DUR = N/FPS; mix = np.zeros((int(SR*DUR)+SR, 2)); st = model.state(TL)
for k, b in enumerate(TL):
    for rc, mkr, gdb, pan in CUES.get(b['m'], []):
        F = next((F for F in range(b['a'], b['b']+1) if st[F]['r'] >= rc-.01), None)
        if F is not None and (F > b['a'] or rc <= model.MOD[b['m']].get('r', (0, 0))[0]+.5): put(mkr(), F, gdb, pan=pan)
for F in range(1, N):   # transitions and glides
    a, o = st[F-1], st[F]
    if o['burn'] == 104 or (o['burn'] >= 0 and a['burn'] < 0): put(riser(.45), F+3, -13, pre=.45); put(burn(.45), F+2, -10)
    if o['streak'] >= 0 and a['streak'] < 0: put(riser(.4), F+1, -14, pre=.4); put(burn(.55), F, -9, pan=-.3)
    if o['streak'] == 294: put(sub(.55, 48), F, -8); put(shimmer(.7), F, -19)
    if o['s'] in 'AE' and a['s'] in 'AE' and (a['i'] != o['i'] or model.seg_of(a['r']) != model.seg_of(o['r'])) and o['streak'] < 0: put(swish(.18), F, -18)
for c in caps: put(pop(620+rng.uniform(-80, 120), .1), c[0], -23, pan=rng.uniform(-.2, .2))
n = int(SR*DUR); sfx = mix[:n]; sfx = np.tanh(sfx*1.4)/1.4; voice = np.zeros((n, 2)); vp = os.path.join(job, 'voice.wav')
if os.path.exists(vp):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vp, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).reshape(-1, 2)[:n]; voice[:len(v)] = v/(np.abs(v).max()+1e-9)*.8*1.07; sfx *= .36/np.abs(sfx).max()
else: sfx *= .84/np.abs(sfx).max()
m = voice+sfx; m = np.tanh(m*1.1)/1.1; m *= 10**(-1.5/20)/np.abs(m).max()
out = os.path.join(job, 'audio.m4a')
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', out], stdin=subprocess.PIPE)
p.stdin.write(m.astype(np.float32).tobytes()); p.stdin.close(); p.wait(); print('wrote', out, round(DUR, 2), 's', 'voice + SFX' if os.path.exists(vp) else 'SFX only')
