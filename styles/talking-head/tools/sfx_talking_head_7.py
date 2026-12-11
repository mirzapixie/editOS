# Soundtrack for talking-head-edit-7 (Glow Glass): the speaker's voice plus designed SFX on every move of the stage.
# python3 tools/sfx_talking_head_7.py <voice.wav or none> palettes/talking-head-edit-7/audio.m4a
# Cue frames follow the stage's beat list (30 fps). Synth voices are the same family as palette 1 (tools/sfx_talking_head_1.py).
import sys, subprocess, numpy as np
SR = 48000; FPS = 30; N = 650; DUR = N/FPS; rng = np.random.default_rng(7)
mix = np.zeros((int(SR*DUR)+SR, 2))
def put(sig, f, gain_db=0, pan=0.0, pre=0.0):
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
fr = lambda s: round(s*FPS)
# beat 1: whip pull-back open, pill, giant word, glitch + punch on the hero word, pixel grid
put(whoosh(.5, False), 0, -9); put(sub(.6, 46), 0, -8); put(shimmer(.9), 0, -16)
put(pop(760), 1, -14, pan=.2); put(swish(.3), 19, -11, pre=.03); put(sub(.4, 58), 21, -12)
put(glitch(.14), 63, -14); put(sub(.5, 44), fr(2.12), -8); put(swish(.18), fr(1.70), -18)
for k in range(77, 87, 2): put(click(1400+180*(k-77)), k, -17, pan=rng.uniform(-.6, .6))
put(whoosh(.35), 81, -12)
# beat 2: ruler scrub, glow word, punch word, accelerating push
put(svf_noise(1.8, 400, 2400, 1.1, 'hill'), 86, -22, pan=-.3); put(shimmer(1.0), fr(3.20), -17); put(swish(.3), fr(4.40), -11, pre=.03); put(sub(.45, 56), fr(4.40)+2, -10)
put(riser(.5), 173, -12, pre=.5)
# beat 3: ring draws on, counter ticks climb, land
put(whoosh(.6, True), 174, -13); put(pop(820), 174, -15, pan=-.2)
c0, c1 = fr(6.14), fr(7.12)
for k in range(c0, c1, 2): put(click(1500+1100*(k-c0)/(c1-c0)), k, -22+6*(k-c0)/(c1-c0))
put(sub(.55, 48), c1, -8); put(bell(1320, .6), c1, -14); put(swish(.2), c1, -15)
# beat 4: whip pan, giant word, typing, strikes
put(whoosh(.45, True), 222, -9, pan=-.5); put(swish(.3), 229, -11); put(sub(.4, 58), 231, -12)
t0, t1 = fr(8.10), fr(8.84)
for k in range(t0-6, t0): pass
put(pop(700, .12), t0-5, -16)
for k in range(t0, t1-4, 2): put(key(2800+300*rng.random()), k, -18, pan=.1)
put(drop(.3), t1, -14); put(pop(980, .14), t1+4, -14, pan=.4)
put(pop(640, .12), fr(9.32)-3, -16, pan=-.2)
for k in range(fr(9.32), fr(9.32)+12, 3): put(click(3000), k, -24)
put(drop(.3), fr(10.08), -15)
# beat 5: light leak, 3D tiles swing in
put(shimmer(1.2), 306, -14); put(whoosh(.6, False), 312, -13)
for a, pan in ((fr(11.32), -.5), (fr(13.24), .5)):
    put(whoosh(.35, True), a, -13, pan=pan, pre=.15); put(pop(560, .18), a+3, -12, pan=pan); put(sub(.4, 62), a+3, -13)
put(whoosh(.45, False), 422, -9)
# beat 6: whip tilt, giant number, waitlist bar, typing, click, avatars
put(swish(.3), fr(14.86), -11, pre=.03); put(sub(.5, 50), fr(14.86)+2, -9); put(pop(760), fr(15.54), -15, pan=.2)
put(pop(600, .14), 432, -16)
for k in range(442, 470, 2): put(key(3000+300*rng.random()), k, -19, pan=-.1)
ck = fr(16.22); put(svf_noise(.5, 900, 3000, 1.2, 'hill'), 466, -24, pan=.4); put(click(2600), ck, -12); put(pop(900, .14), ck+2, -13); put(bell(1760, .6), ck+3, -16)
for i in range(7): put(pop(480*(1.12**i), .12), ck+3+2*i, -19, pan=(i-3)/4)
put(riser(.55), 563, -10, pre=.55)
# beat 7: bloom cut, giant keyword, typed comment, send, heart
put(shimmer(1.2), 564, -12); put(sub(.6, 46), 564, -9)
put(pop(760), 566, -15); put(swish(.3), fr(19.20), -10, pre=.03); put(sub(.5, 44), fr(19.20)+2, -8)
for k in range(fr(19.20), fr(19.62)-2, 2): put(key(3100), k, -18)
put(swish(.22), fr(19.62), -14); put(pop(1100, .12), fr(19.62)+3, -14, pan=.4); put(bell(2093, .5), fr(19.62)+5, -18, pan=.4)
# ---- mix: voice first, SFX under it
n = int(SR*DUR); sfx = mix[:n]; sfx = np.tanh(sfx*1.4)/1.4; voice = np.zeros((n, 2))
vp = sys.argv[1] if len(sys.argv) > 1 else 'none'
if vp != 'none':
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vp, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).reshape(-1, 2)[:n]; voice[:len(v)] = v/(np.abs(v).max()+1e-9)*.8
    sfx *= .36/np.abs(sfx).max()
else: sfx *= .84/np.abs(sfx).max()
m = voice+sfx; m = np.tanh(m*1.1)/1.1; m *= 10**(-1.5/20)/np.abs(m).max()
out = sys.argv[2] if len(sys.argv) > 2 else 'audio.m4a'
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', out], stdin=subprocess.PIPE)
p.stdin.write(m.astype(np.float32).tobytes()); p.stdin.close(); p.wait(); print('wrote', out, round(DUR, 2), 's', 'with voice' if vp != 'none' else 'SFX only')
