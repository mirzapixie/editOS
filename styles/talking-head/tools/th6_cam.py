# chain frame-to-frame similarity into per-shot camera LUTs: screen = S*world + T (full-res px), S=1 at the anchor frame
import json
tr={o[0]:o[1:4] for o in json.load(open('ref6/track.json'))}
def step(f):
  v=tr.get(f)
  if v and v[0] is not None: return v
  return None
def shot(a,b,anchor,fill):
  # fill: dict frame->[s,tx,ty] for gaps
  st={}
  for f in range(a+1,b+1): st[f]=step(f) or fill.get(f) or [1,0,0]
  C={anchor:[1.0,0.0,0.0]}
  for f in range(anchor+1,b+1): s,tx,ty=st[f]; S,X,Y=C[f-1]; C[f]=[S*s,s*X+tx,s*Y+ty]
  for f in range(anchor,a,-1): s,tx,ty=st[f]; S,X,Y=C[f]; C[f-1]=[S/s,(X-tx)/s,(Y-ty)/s]
  return [[f]+[round(v,4) if i==0 else round(v,1) for i,v in enumerate(C[f])] for f in range(a,b+1)]
out={
 'A':shot(0,61,30,{1:[0.86,75,110],60:[1.05,-62,-42],61:[1.07,-80,-50]}),
 'B':shot(62,107,81,{f:[1.04,-30,-40] for f in range(63,69)}),
 'C':shot(103,181,140,{157:[0.9953,2.4,5.2],159:[0.9957,2.1,4.5],**{f:[1.0,0,0] for f in range(162,167)},168:[1.0005,-0.2,-0.4]}),
 'D':shot(182,242,242,{f:[1.016,-6,-18] for f in range(183,189)}),
}
json.dump(out,open('ref6/cam.json','w'))
for k,v in out.items(): print(k, v[0], v[len(v)//4], v[len(v)//2], v[-1])
