import json, subprocess, sys, shutil, os, numpy as np
sys.path.insert(0, '/tmp/r1/tools')
B='[path]'; CF=sys.argv[1]; iters=int(sys.argv[2])
exec(open('/tmp/r1/tools/texmeasure.py').read().split('out={}')[0])
frames=sorted({f for sid,a,b in secs for f in (a+(b-a)//4,(a+b)//2,a+3*(b-a)//4)})
ref={}
for sid,a,b in secs:
    fr=[a+(b-a)//4,(a+b)//2,a+3*(b-a)//4]; ref[sid]=[metrics(load(f'/tmp/r1/reff/f{f:04d}.png')) for f in fr]
for it in range(iters):
    c=json.load(open(B+CF)); g=c.setdefault('grade',{})
    shutil.rmtree('/tmp/r1/gfit',ignore_errors=True)
    subprocess.run(f"cd /tmp/r1/run && ROOT={B} node render.mjs /tmp/r1/gfit --content {CF} --frames "+','.join(f'{(f+.01)/15:.4f}' for f in frames),shell=True,capture_output=True)
    for sid,a,b in secs:
        fr=[a+(b-a)//4,(a+b)//2,a+3*(b-a)//4]; O=[metrics(load(f'/tmp/r1/gfit/f{f:04d}.png')) for f in fr]; R=ref[sid]
        m=lambda L,k: float(np.mean([x[k] for x in L]))
        p=g.setdefault(str(sid),{'b':1,'s':1,'v':0})
        if sid==7: continue
        p['b']=round(float(np.clip(p['b']*(m(R,'luma')/max(m(O,'luma'),1))**.9,.3,2.5)),3)
        p['s']=round(float(np.clip(p['s']*((m(R,'sat')+2)/(m(O,'sat')+2)),.05,3)),3)
        dv=m(O,'vig')-m(R,'vig'); p['v']=round(float(np.clip(p['v']+dv*.6,0,.95)),3)
        rr=np.array(R[1]['rgb'])+1; oo=np.array(O[1]['rgb'])+1; t=(rr/rr.mean())/(oo/oo.mean())
        old=np.array(p.get('tint',[255,255,255]))/255; t=old*t; t=t/t.max(); p['tint']=[int(x*255) for x in t]
        if it==iters-1 or True: print(it,sid,'luma',round(m(R,'luma')),round(m(O,'luma')),'sat',round(m(R,'sat')),round(m(O,'sat')),'vig',round(m(R,'vig'),2),round(m(O,'vig'),2),p)
    json.dump(c,open(B+CF,'w'),indent=1)
