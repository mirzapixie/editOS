# SFX track for "Talking head edit palette 2". Pure synthesis (numpy), no samples.
#   python3 tools/sfx_talking_head_2.py out.wav                      -> SFX for the default timeline
#   python3 tools/sfx_talking_head_2.py out.wav my.slots.json        -> SFX that follow the timeline in a slots file
# Every beat type has its own cue list, placed at the beat's start, so a re-timed film gets re-timed sound.
import numpy as np, wave, sys, json
SR=44100; rng=np.random.default_rng(7)
DEFAULT={"dur":13.87,"beats":[{"sec":"hook","at":0,"in":"flash","delay":.42},{"sec":"deny","at":2.85,"in":"zoom"},{"sec":"poster","at":4.6,"in":"glitch"},{"sec":"fix","at":7.08,"in":"white"},
 {"sec":"neon","at":8.38,"in":"none"},{"sec":"resp","at":9.45,"in":"flashcut"},{"sec":"cta","at":10.9,"in":"zoom"},{"sec":"words","at":11.86,"in":"none"},{"sec":"end","at":12.74,"in":"none"}]}
TL=DEFAULT
if len(sys.argv)>2:
    d=json.load(open(sys.argv[2])); d=d.get('slots',d); TL=d.get('copy',{}).get('timeline') or d.get('timeline') or DEFAULT
DUR=TL['dur']; N=int(SR*DUR); L=np.zeros(N); R=np.zeros(N)
def put(sig,t,g=1.0,pan=0.0):
    i=int(t*SR)
    if i<0: sig=sig[-i:]; i=0
    n=min(len(sig),N-i)
    if n<=0: return
    L[i:i+n]+=sig[:n]*g*np.sqrt(1-pan)*.7; R[i:i+n]+=sig[:n]*g*np.sqrt(1+pan)*.7
def env(n,a=.005,r=.1,curve=3):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-curve*np.maximum(0,t-a)/r)
def bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); m=1/(1+(lo/np.maximum(f,1))**6)/(1+(f/hi)**6); return np.fft.irfft(X*m,len(x))
def whoosh(d=.35,f0=400,f1=4000,peak=.6):
    n=int(d*SR); t=np.arange(n)/n; X=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); out=np.zeros(n); nb=24; seg=n//nb
    for k in range(nb):
        fc=f0*(f1/f0)**((k+.5)/nb); y=np.fft.irfft(X*np.exp(-((np.log2(np.maximum(f,1)/fc))**2)/.5),n); out+=y*np.exp(-((np.arange(n)-(k+.5)*seg)/(seg*1.3))**2)
    out*=np.exp(-((t-peak)/.22)**2); return out/np.abs(out).max()
def pop(f=520,d=.09,drop=.5):
    n=int(d*SR); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(f*(1-drop*t/d))/SR; return np.sin(ph)*env(n,.002,d*.5)
def tick(f=2600,d=.03):
    n=int(d*SR); return (np.sin(2*np.pi*f*np.arange(n)/SR)*.6+bp(rng.standard_normal(n),2000,9000)*.5)*env(n,.0008,d*.35)
def thud(f=120,d=.22):
    n=int(d*SR); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(f*np.exp(-t*9)+38)/SR; return np.tanh(np.sin(ph)*1.8)*env(n,.003,d*.6)
def boom(d=.7):
    n=int(d*SR); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(90*np.exp(-t*5)+34)/SR; return np.tanh(np.sin(ph)*2.2)*env(n,.004,d*.5)+bp(rng.standard_normal(n),200,3000)*env(n,.002,.06)*.5
def shimmer(d=.7,base=2400):
    n=int(d*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for k,m in enumerate([1,1.5,2,2.67,3.36,4.2]): x+=np.sin(2*np.pi*base*m*t+k)*np.exp(-t*(4+k*1.5))/(k+1)
    return x*np.minimum(1,t/.004)/np.abs(x).max()
def ding(f=1760,d=.6):
    n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)+.25*np.sin(2*np.pi*f*5.4*t))*np.exp(-t*7)*np.minimum(1,t/.002)/1.75
def glitch(d=.12):
    n=int(d*SR); x=np.zeros(n); i=0
    while i<n:
        ln=int(rng.uniform(.004,.02)*SR); f=rng.choice([180,360,900,2400,5200]); seg=np.sign(np.sin(2*np.pi*f*np.arange(ln)/SR))*rng.uniform(.3,1) if rng.random()>.3 else rng.standard_normal(ln)*.8
        m=max(0,min(ln,n-i)); x[i:i+m]=seg[:m]; i+=ln+int(rng.uniform(0,.006)*SR)
    return np.round(x*6)/6
def zap(d=.6,f0=300,f1=2400):  # neon streak: rising buzzy tone with sparkle on top
    n=int(d*SR); t=np.arange(n)/n; ph=2*np.pi*np.cumsum(f0*(f1/f0)**(1-(1-t)**3))/SR; saw=(np.sin(ph)+.5*np.sin(2*ph)+.33*np.sin(3*ph))*(.6+.4*np.sin(2*np.pi*55*np.arange(n)/SR))
    x=bp(saw,300,6000)*np.sin(np.pi*t)**.7+bp(rng.standard_normal(n),5000,14000)*.35*t; return x/np.abs(x).max()
def riser(d=.45):
    n=int(d*SR); x=whoosh(d,300,7000,.95)*((np.arange(n)/n)**1.5); return x/np.abs(x).max()
def typing(k,d):
    out=np.zeros(int((d+.05)*SR))
    for j in range(k):
        s=tick(rng.uniform(2200,3400),.022); i=int((j/k*d+rng.uniform(0,.01))*SR); out[i:i+len(s)]+=s*rng.uniform(.6,1)
    return out
def letters(t,n,st=.05,f0=2000): 
    for i in range(n): put(tick(f0+i*110,.025),t+i*st+.2,.4,-.4+.8*i/max(1,n-1))
# ---- cut-ins
def cut_in(kind,t):
    if kind=='flash': put(riser(.42),t,.55); put(boom(.7),t+.42,.9); put(whoosh(.4,500,5000,.4),t+.12,.5,-.2)
    elif kind=='zoom': put(whoosh(.36,600,6000,.7),t-.23,.7); put(thud(110,.25),t+.01,.7)
    elif kind=='glitch': put(riser(.2),t-.2,.6); put(glitch(.13),t,.6)
    elif kind=='white': put(whoosh(.4,500,7000,.75),t-.28,.7); put(boom(.6),t+.02,.7)
    elif kind=='flashcut': put(tick(4200,.05),t-.02,.7); put(bp(rng.standard_normal(int(.1*SR)),3000,12000)*env(int(.1*SR),.002,.05),t-.01,.4); put(whoosh(.22,600,3000,.6),t+.0,.4)
# ---- beat cue lists (t = start of the beat)
def hook(t,B):
    t+=B.get('delay',0); d=B.get('bigAt',.14)-.14; ta=t+(B['arcAt'] if 'arcAt' in B else 1.1+d); n=len(B.get('copy',{}).get('hook_big','10,000'))
    for i in range(n): put(pop(420+i*70,.07),t+d+.16+i*.05,.5,(i-n/2)*.12)
    put(shimmer(.8,2600),t+d+.44,.4,.1); put(typing(5,.3),t+d+.86,.35,.05); put(whoosh(.42,300,2600,.55),ta-.02,.5,-.5)
    for i in range(9): put(ding(2400+rng.uniform(-300,900),.25),ta+.2+i*.075,.13,-.6+i*.15)
def deny(t,B):
    r=B.get('rate',1)
    put(pop(300,.1),t+.05/r,.6,-.3); put(pop(460,.1),t+.15/r,.6,.3); put(whoosh(.28,800,3000,.5),t+.59/r,.35); put(thud(130,.2),t+.77/r,.7,-.2)
    for i in range(3): put(tick(1800,.03),t+(.79+i*.07)/r,.5,.3)
    put(pop(880,.08,.1),t+1.08/r,.5,.3); n=int(.28*SR); put(bp(rng.standard_normal(n),900,5000)*env(n,.05,.2,2)*.5,t+.83/r,.35)
def poster(t,B):
    t+=.12
    for i,o in enumerate([.02,.08,.14,.22,.31]): put(pop(340+i*60,.08),t+o,.55,[-.5,.5,-.6,-.2,0][i])
    put(ding(1976,.7),t+.38,.45,.3); put(shimmer(.5,3200),t+.38,.25,.3); put(whoosh(.3,400,5000,.75),t+.58,.7); put(boom(.5),t+.8,.75)
    put(pop(620,.07),t+B.get('smallAt',.78)+.02,.35,.3); tb=B.get('bigAt',1.33); put(whoosh(.25,700,3500,.7),t+tb-.1,.5,.6); put(thud(150,.2),t+tb+.05,.65,.4)
def fix(t,B,end):
    put(shimmer(.6,2000),t+.04,.3); put(pop(360,.09),t+.1,.5,-.3); put(pop(470,.09),t+.17,.5,.2); put(pop(900,.06,.1),t+.24,.4,-.2); put(whoosh(.26,2500,500,.4),end-.22,.4)
def neon(t,B,key='change_big',dflt='Changed'):
    put(zap(.6),t+.02,.5); n=len(B.get('copy',{}).get(key,dflt))
    for i in range(n): put(tick(2400+i*120,.025),t+.1+i*.055,.4,-.4+i*.13)
    put(shimmer(.7,3000),t+.52,.3,.4)
def resp(t,B):
    tb=B.get('bigAt',.04); n=len(B.get('copy',{}).get('resp_big','Responded'))
    for i in range(n): put(tick(2000+i*90,.025),t+tb+.02+i*.04,.4,-.4+i*.1)
    t2=t+B.get('bubbleAt',.17)
    for i,(o,f,pn) in enumerate([(0,520,-.6),(.13,660,.6),(.25,440,.7),(.37,740,-.7)]): put(pop(f,.1,.35),t2+o,.6,pn); put(ding(f*4,.3),t2+o,.12,pn)
    put(pop(980,.06,.1),t+tb+.4,.35,.3)
def cta(t,B):
    tb=B.get('bigAt',.13); n=len(B.get('copy',{}).get('cta_word','EDITOS')); put(pop(700,.06,.2),t+.06,.35)
    for i in range(n): put(thud(170-i*8,.14),t+tb+i*.055+.16,.5,-.4+i*.16)
def words(t,B):
    lst=B.get('words') or [[0,o] for o in [.01,.14,.26,.39,.64]]
    for i,w in enumerate(lst): put(pop([500,560,620,560,740][i%5],.07,.3),t+w[1],.5,((i%5)-2)*.15); put(tick(3000,.02),t+w[1],.3)
def endb(t,B):
    put(whoosh(.24,900,4000,.6),t-.08,.45,.5); neon(t+.1,B,'end_big','Changed'); put(shimmer(.9,2800),t+.56,.3); put(boom(.5),t+.56,.35)
bs=TL['beats']
for i,B in enumerate(bs):
    t=B['at']; end=bs[i+1]['at'] if i+1<len(bs) else DUR; cut_in(B.get('in','none'),t)
    {'hook':hook,'deny':deny,'poster':poster,'resp':resp,'cta':cta,'words':words,'end':endb}.get(B['sec'],lambda *a:None)(t,B) if B['sec'] not in('fix','neon') else (fix(t,B,end) if B['sec']=='fix' else neon(t,B))
m=max(np.abs(L).max(),np.abs(R).max()); L=np.tanh(L/m*1.4)*.89; R=np.tanh(R/m*1.4)*.89
w=wave.open(sys.argv[1] if len(sys.argv)>1 else 'sfx.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([L,R],1)*32767).astype(np.int16).tobytes()); w.close()
