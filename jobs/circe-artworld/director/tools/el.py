import numpy as np, json
from PIL import Image
def L(i): return np.asarray(Image.open(f'/tmp/pf/f{i:04d}.png').convert('L')).astype(float)
def C(i): return np.asarray(Image.open(f'/tmp/pf/f{i:04d}.png').convert('RGB')).astype(float)
out={}
# S1 ink mark bbox (dark on white)
s1=[]
for i in range(0,49):
    a=L(i); m=a<120; ys,xs=np.nonzero(m)
    s1.append([i,int(m.sum())]+([int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())] if len(xs) else []))
out['s1_ink']=s1
# S3 eye slit bbox (bright on dark)
s3=[]
for i in range(156,184):
    a=L(i); m=a>45; ys,xs=np.nonzero(m)
    s3.append([i]+([int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())] if len(xs) else []))
out['s3_slit']=s3
# S9 credit strips: columns that are near-white & low sat
s9=[]
for i in range(712,763):
    c=C(i); g=c.mean(2); sat=c.max(2)-c.min(2)
    col=((g>185)&(sat<25)).mean(0)>0.6
    xs=np.nonzero(col)[0]
    runs=[];
    if len(xs):
        st=xs[0];pv=xs[0]
        for x in xs[1:]:
            if x!=pv+1: runs.append([int(st),int(pv)]); st=x
            pv=x
        runs.append([int(st),int(pv)])
    s9.append([i,runs])
out['s9_strips']=s9
# S9 moon/disc brightness blob f600-628
s8=[]
for i in range(596,630):
    a=L(i); m=a>150; ys,xs=np.nonzero(m)
    s8.append([i,int(m.sum())]+([int(xs.mean()),int(ys.mean()),int(xs.max()-xs.min()),int(ys.max()-ys.min())] if len(xs) else []))
out['s8_disc']=s8
json.dump(out,open('/mnt/project-files/breakdowns/wa_20261213_0103/elements.json','w'))
for k,v in out.items(): print(k, v[:60])
