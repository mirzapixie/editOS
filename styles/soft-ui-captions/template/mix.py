"""Sound pass (SFX only, no voice, no music). Each cue's loudest moment sits on its event frame.
Writes audio/sfx.wav (raw cue bus), audio/sfx_cues.json and audio/mix.wav (bus gain GAIN, limited to about -1.5 dBTP).
Cue times match the events in stage/su.js: when you move an event there, move its cue here.
usage: GAIN=4.2 python3 mix.py
"""
import os, subprocess, json, shutil
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
FF = os.environ.get('FFMPEG') or shutil.which('ffmpeg') or 'ffmpeg'; SR = 48000; DUR = float(os.environ.get('DUR') or json.load(open(os.path.join(HERE, 'stage', 'assets', 'clip.json')))['end'])
LIB = os.path.join(ROOT, 'sfx')
OUT = os.path.join(HERE, 'audio'); os.makedirs(OUT, exist_ok=True)


def load(path):
    raw = subprocess.run([FF, '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def save(path, x):
    subprocess.run([FF, '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', path],
                   input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)


db = lambda d: 10 ** (d / 20)
N = int(DUR * SR)

# ---------- cues: (time of the visible event, sound, gain dB, align: 'peak' | 'start' | 'end', pan -1..1) ----------
FR, W1, AS, RI, UI = 'Free SFX (CC0)/', 'Original Synth SFX/01 Whooshes & Transitions/', 'Original Synth SFX/02 Caption Air Swells/', 'Original Synth SFX/03 Risers & Impacts/', 'Original Synth SFX/04 UI Clicks & Pops/'
# soft-UI captions reel: one quiet cue per visible event (stage/su.js holds the same times)
KEYS = [(.33, -.3), (4.05, 0), (4.75, 0), (5.62, -.3), (6.95, -.3), (8.3, 0), (9.7, 0), (14.6, 0), (15.6, 0), (17.05, 0), (18.55, 0), (19.8, 0),
        (23.0, -.3), (24.8, -.3), (26.0, -.3), (26.95, -.3), (29.7, 0), (32.95, 0), (35.3, 0)]
cues = [(t + .05, FR + 'Whoosh Little.wav', -27, 'peak', p) for t, p in KEYS]
cues += [
    # camera moves: fast push / pull / pan
    (.55, W1 + 'Whoosh Slow L-R.wav', -25, 'peak', 0), (2.15, W1 + 'Whoosh Slow R-L.wav', -27, 'peak', 0), (22.3, W1 + 'Whoosh Medium L-R.wav', -25, 'peak', 0),
    (25.4, W1 + 'Whoosh Medium R-L.wav', -25, 'peak', 0), (30.0, W1 + 'Whoosh Slow L-R.wav', -26, 'peak', 0), (33.1, W1 + 'Whoosh Slow L-R.wav', -26, 'peak', 0),
    # 1 mosaic title
    (.34, UI + 'Zap Short.wav', -24, 'start', -.3), (.5, UI + 'Blip Double.wav', -27, 'start', -.3),
    # 2 photo cards, dial
    (1.04, UI + 'Pop Soft.wav', -20, 'start', -.4), (1.26, UI + 'Pop Bright.wav', -21, 'start', -.3), (1.48, UI + 'Pop Soft.wav', -20, 'start', -.45),
    (2.05, W1 + 'White Mask Reveal.wav', -25, 'peak', .4), (2.2, UI + 'Clock Tick Mid.wav', -21, 'start', .4), (2.64, UI + 'Clock Tick High.wav', -19, 'start', .4), (3.06, UI + 'Clock Tick High.wav', -18, 'start', .4),
    (3.36, FR + 'Whoosh Little.wav', -27, 'peak', 0),
    # photo frames fly in / out, chart card, orb links, dip chip
    (1.08, FR + 'Whoosh Little.wav', -24, 'peak', -.4), (1.28, FR + 'Whoosh Little.wav', -24, 'peak', -.2), (1.48, FR + 'Whoosh Little.wav', -24, 'peak', -.5), (3.38, W1 + 'Whoosh Fast R-L.wav', -25, 'peak', -.3),
    (7.98, FR + 'Whoosh Little.wav', -25, 'peak', -.4), (8.2, W1 + 'White Mask Reveal.wav', -25, 'peak', -.4), (8.32, UI + 'Zap Short.wav', -25, 'start', -.4), (9.55, UI + 'Chirp Up.wav', -24, 'start', -.4), (9.92, UI + 'Blip A High.wav', -27, 'start', -.4),
    (23.08, UI + 'Blip Double.wav', -24, 'start', 0),
    (32.2, UI + 'Pop Soft.wav', -21, 'start', -.4), (32.6, FR + 'Whoosh Little.wav', -26, 'peak', -.4), (33.0, UI + 'Blip A High.wav', -24, 'start', -.4), (33.05, UI + 'Pop Bright.wav', -22, 'start', -.4),
    # 4 notifications
    (5.38, UI + 'Notification Bell.wav', -20, 'start', 0), (6.18, UI + 'Notification Bell.wav', -19, 'start', 0), (6.98, UI + 'Notification Bell.wav', -18, 'start', 0),
    (5.5, UI + 'Blip A.wav', -26, 'start', .4), (6.28, UI + 'Blip E.wav', -26, 'start', .4), (7.08, UI + 'Blip A High.wav', -25, 'start', .4),
    # 5 jump cut
    (7.8, UI + 'Thock.wav', -22, 'start', 0),
    # 6 checklist
    (10.66, FR + 'Whoosh Little.wav', -25, 'peak', 0), (10.92, UI + 'Success Pluck.wav', -22, 'start', 0), (11.92, UI + 'Success Pluck.wav', -21, 'start', 0), (12.92, UI + 'Success Pluck.wav', -20, 'start', 0),
    (13.74, FR + 'Whoosh Little.wav', -27, 'peak', 0),
    # 7 strike-through, swap
    (15.97, W1 + 'Whoosh Fast L-R.wav', -23, 'peak', 0), (16.75, AS + 'Air Swell Soft.wav', -26, 'start', 0),
    # 8 orbs
    (22.03, UI + 'Pop Bright.wav', -19, 'start', 0), (22.8, W1 + 'Whip Pan Swish.wav', -24, 'peak', 0), (22.95, UI + 'Pop Soft.wav', -21, 'start', -.4), (22.97, UI + 'Pop Soft.wav', -21, 'start', .4),
    (24.17, UI + 'Blip Double.wav', -24, 'start', 0),
    # 9 widgets
    (25.56, UI + 'Pop Soft.wav', -21, 'start', -.3), (25.64, UI + 'Pop Soft.wav', -22, 'start', .3), (25.95, UI + 'Counter Ticks (number roll).wav', -23, 'start', -.3),
    (26.74, UI + 'Blip A.wav', -26, 'start', .1), (26.88, UI + 'Blip E.wav', -26, 'start', .2), (27.02, UI + 'Blip A High.wav', -25, 'start', .3),
    (28.0, UI + 'Tap.wav', -21, 'start', .3), (28.8, UI + 'Tap.wav', -21, 'start', .3),
    # 11 pill, typing, send
    (33.22, UI + 'Pop Bright.wav', -20, 'start', 0), (33.5, AS + 'Air Swell Airy High.wav', -27, 'start', 0),
    (34.75, UI + 'Tap.wav', -17, 'start', .3), (34.82, UI + 'Chirp Bright Up.wav', -22, 'start', .3), (37.9, AS + 'Air Swell Long.wav', -25, 'start', 0),
]
for i in range(4): cues.append((33.87 + i * .125, UI + f'Key Tick {i + 1}.wav', -19, 'start', 0))   # G O L D
sfx = np.zeros((N, 2), np.float32); report = []
cache = {}
for t, f, g, align, pan in sorted(cues):
    if f not in cache:
        x = load(os.path.join(LIB, f)); x /= (np.abs(x).max() + 1e-9)            # each sound peak-normalised, then the cue gain
        cache[f] = x
    x = cache[f]
    x = x[:int(1.6 * SR)].copy() if align != 'end' else x[-int(1.6 * SR):].copy()
    fade = min(len(x), int(.25 * SR)); x[-fade:] *= np.linspace(1, 0, fade)[:, None]           # no abrupt tails
    env = np.abs(x).mean(1); off = int(np.argmax(np.convolve(env, np.ones(240) / 240, 'same'))) if align == 'peak' else (len(x) if align == 'end' else 0)
    s = int(t * SR) - off
    a, b = max(0, s), min(N, s + len(x)); seg = x[a - s:b - s] * db(g)
    seg = seg * np.array([min(1, 1 - pan), min(1, 1 + pan)], np.float32)
    sfx[a:b] += seg; report.append({'t': round(t, 3), 'sound': f, 'gain_db': g, 'align': align, 'pan': pan})

fo = int(.4 * SR); sfx[-fo:] *= np.linspace(1, 0, fo)[:, None]
save(os.path.join(OUT, 'sfx.wav'), sfx)
json.dump(report, open(os.path.join(OUT, 'sfx_cues.json'), 'w'), indent=1)
a = lambda n: os.path.join(OUT, n)
GAIN = float(os.environ.get('GAIN', '4.2'))             # high bus gain because the cues are quiet and nothing else is in the mix
subprocess.run([FF, '-v', 'error', '-y', '-i', a('sfx.wav'), '-af', f'volume={GAIN},alimiter=limit=0.84:attack=2:release=60:level=disabled',
                '-ar', str(SR), '-c:a', 'pcm_s24le', a('mix.wav')], check=True)
print('cues', len(report), '-> audio/mix.wav')
