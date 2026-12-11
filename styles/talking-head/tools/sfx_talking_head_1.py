# Soundtrack for talking-head-edit-1: the speaker's voice plus designed SFX. Every SFX cue is read from the stage's shot list (cues.json, made by tools/th1_cues.mjs).
# python3 tools/sfx_talking_head_1.py palettes/talking-head-edit-1/cues.json <voice.wav or none> palettes/talking-head-edit-1/audio.m4a
import sys, json, subprocess, numpy as np
SHOTS = json.load(open(sys.argv[1])); SR = 48000; DUR = max(s['b'] for s in SHOTS); rng = np.random.default_rng(7)
mix = np.zeros((int(SR*DUR)+SR, 2))
def put(sig, t, gain_db=0, pan=0.0, pre=0.0):
    i = max(0, int((t-pre)*SR)); g = 10**(gain_db/20); l = np.cos((pan+1)*np.pi/4)*1.414; r = np.sin((pan+1)*np.pi/4)*1.414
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
    return out*e/ (np.abs(out).max()+1e-9)
def whoosh(dur=.42, up=True): return svf_noise(dur, 500 if up else 5200, 5200 if up else 500, 1.0)
def swish(dur=.22): return svf_noise(dur, 2500, 9000, 1.6)
def drop(dur=.38): return svf_noise(dur, 6000, 350, 1.4, 'hill')
def pop(freq=620, dur=.16):
    n = int(dur*SR); t = np.arange(n)/SR; f = freq*(1+1.2*np.exp(-t*60)); ph = 2*np.pi*np.cumsum(f)/SR
    return (np.sin(ph)+.25*np.sin(2*ph))*env(n, .002, dur, 6)
def click(freq=2400):
    n = int(.05*SR); t = np.arange(n)/SR; return (np.sin(2*np.pi*freq*t)*.6+rng.standard_normal(n)*.5)*np.exp(-t*160)
def sub(dur=.55, f=52):
    n = int(dur*SR); t = np.arange(n)/SR; fr = f*(1+1.6*np.exp(-t*28)); ph = 2*np.pi*np.cumsum(fr)/SR
    return np.tanh(np.sin(ph)*1.6)*env(n, .004, dur, 5)+click(900)[:n].sum()*0
def riser(dur=.6):
    n = int(dur*SR); t = np.arange(n)/SR; u = t/dur; ph = 2*np.pi*np.cumsum(300*(8**u))/SR
    return (svf_noise(dur, 1500, 9000, .9, 'rise')*.8+np.sin(ph)*.25*u**2)
def shimmer(dur=1.1):
    n = int(dur*SR); t = np.arange(n)/SR; s = sum(np.sin(2*np.pi*f*t+rng.uniform(0, 6))*np.exp(-t*(3+i)) for i, f in enumerate([1760, 2637, 3520, 5274, 7040]))
    return s/5+svf_noise(dur, 9000, 4000, .8, 'fall')*.5
def bell(freq=1320, dur=.5):
    n = int(dur*SR); t = np.arange(n)/SR; return (np.sin(2*np.pi*freq*t)+.4*np.sin(2*np.pi*freq*2.01*t))*np.exp(-t*9)
# ---- cues from the shot list (times in seconds)
D = 1/30
for n, S in enumerate(SHOTS):
    a = S['a']; k = S['kind']
    if n: put(whoosh(.4, n % 2 == 0), a, -10, pan=.3 if n % 2 else -.3, pre=.2)                       # every cut
    if S.get('flare'): put(riser(.5), a, -11, pre=.5); put(shimmer(), a, -9); put(sub(.5, 48), a, -8)   # flash back to the speaker
    if S.get('punch'): put(whoosh(.4), S['punch'], -9, pre=.1); put(sub(.6, 46), S['punch'], -7)
    if S.get('top'): put(swish(.22), S['top'][1], -15)
    if S.get('label') and n: put(click(1600), S['label'][1], -22)
    for w in S.get('walls', []): put(swish(.3), w[1], -11, pre=.03); put(sub(.35, 60), w[1]+6*D, -12)   # giant word wipes in
    if S.get('stick'): put(pop(700+60*(n % 3)), S['stick'][1], -13, pan=.35)
    if S.get('tag'): put(pop(900, .12), S['tag'][1], -16, pan=.3)
    for c in S.get('caps', []):
        put(swish(.18), c[3], -17, pre=.05); put(click(1800), c[3]+4*D, -21)
        if c[4] < DUR: put(drop(.4), c[4], -14)
    for i, r in enumerate(S.get('list', [])): put(click(2200), r[1], -14); put(pop(480*(1.12**i), .14), r[1]+D, -13, pan=-.2)
    if S.get('marks'):
        for j in range(3): put(pop(660*(1.26**j), .2), S['marks'][1]+j*5*D, -10, pan=(j-1)*.4)
        put(bell(1760, .7), S['marks'][1]+12*D, -15)
    if k == 'card': put(sub(.5, 50), a+2*D, -9); put(swish(.2), a+12*D, -15); put(pop(900, .12), a+18*D, -15, pan=.3)
    if k == 'stat':
        t0, t1 = S['count'][1], S['count'][2]; m = int((t1-t0)/(2*D))
        for j in range(m): put(click(1500+900*j/m), t0+j*2*D, -22+6*j/m)                              # counter ticks climb
        put(sub(.55, 48), t1, -8); put(bell(1320, .6), t1, -14); put(swish(.2), S['word'][1], -15)
    if k == 'list':
        if S.get('head'): put(swish(.3), S['head'][1], -12); put(sub(.35, 60), S['head'][1]+6*D, -13)
        for i, r in enumerate(S['rows']):
            put(click(2000+150*i), r[1], -14); put(pop(440*(1.122**i), .16), r[1]+4*D, -13, pan=.3)
            if S.get('strike'): put(drop(.16), r[1]+9*D, -15); put(click(900), r[1]+16*D, -18)
    if k == 'objects':
        put(whoosh(.7, True), a+.15, -14, pan=-.4, pre=.1); put(whoosh(.7, False), S['o2'][2], -14, pan=.4, pre=.1)
        put(pop(560, .14), S['o1'][2], -16); put(pop(620, .14), S['o2'][2]+4*D, -16)
        if S.get('foot'): put(swish(.2), S['foot'][1], -17)
# ---- mix: voice first, SFX under it
n = int(SR*DUR); sfx = mix[:n]; sfx = np.tanh(sfx*1.4)/1.4; voice = np.zeros((n, 2))
vp = sys.argv[2] if len(sys.argv) > 2 else 'none'
if vp != 'none':
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vp, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).reshape(-1, 2)[:n]; voice[:len(v)] = v/ (np.abs(v).max()+1e-9)*.8
    sfx *= .42/np.abs(sfx).max()
else: sfx *= .84/np.abs(sfx).max()
m = voice+sfx; m = np.tanh(m*1.1)/1.1; m *= 10**(-1.5/20)/np.abs(m).max()
out = sys.argv[3] if len(sys.argv) > 3 else 'audio.m4a'
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', out], stdin=subprocess.PIPE)
p.stdin.write(m.astype(np.float32).tobytes()); p.stdin.close(); p.wait(); print('wrote', out, round(DUR, 2), 's', 'with voice' if vp != 'none' else 'SFX only')
