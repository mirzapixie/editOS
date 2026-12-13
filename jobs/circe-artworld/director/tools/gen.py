import json, sys
sys.path.insert(0,'/tmp/scr')
from ann import SECTIONS, A
from PIL import Image, ImageDraw
D='/mnt/project-files/breakdowns/wa_20261213_0103/'
R=json.load(open(D+'frames.json')); au=json.load(open(D+'audio.json')); on=set(au['onsets'])
import os; os.makedirs(D+'timings',exist_ok=True)
summ=[]
for n,a,b,title in SECTIONS:
    L=[f"# S{n:02d} · {title}\n",f"f{a}-f{b} · {R[a]['t']:.2f}-{R[b]['t']:.2f}s · {b-a+1} frames ({b-a+1-sum(1 for r in R[a:b+1] if r.get('dup'))} unique)\n",
       "Columns: `src` new/dup (24 fps source in 29.97: every 4th-5th frame repeats) · `♪` audio onset · `dx,dy` px/frame pan (panel 476x270) · `zoom` scale per frame (>1 push-in, <1 pull-out, 0.005 steps) · `luma` 0-255 · `avg` mean colour · `event` what the graphic does.\n",
       "| f | t (s) | src | ♪ | dx | dy | zoom | luma | avg | event |","|---|---|---|---|---|---|---|---|---|---|"]
    cnt=0
    for r in R[a:b+1]:
        f=r['f']; ev=A.get(f,'').replace('♪ ','').replace('♪','').strip()
        L.append(f"| {f} | {r['t']:.3f} | {'dup' if r.get('dup') else 'new'} | {'♪' if f in on else ''} | {r.get('dx','')} | {r.get('dy','')} | {r.get('zoom','')} | {r['luma']} | {r['rgb']} | {ev} |")
        cnt+=1
    open(D+f'timings/S{n:02d}.md','w').write('\n'.join(L)+'\n')
    summ.append((n,a,b,title,cnt,sum(1 for f in A if a<=f<=b),sum(1 for f in on if a<=f<=b)))
# section sheet: 4 frames per section
W,H=238,135; sh=Image.new('RGB',(W*4+150,(H+4)*10),(0,0,0)); dr=ImageDraw.Draw(sh)
for k,(n,a,b,t) in enumerate(SECTIONS):
    dr.text((4,k*(H+4)+4),f"S{n:02d}\nf{a}-{b}\n{R[a]['t']:.2f}-{R[b]['t']:.2f}s",fill=(255,255,0))
    for j in range(4):
        f=a+int((b-a)*(j+0.5)/4); im=Image.open(f'/tmp/pf/f{f:04d}.png').resize((W,H))
        sh.paste(im,(150+j*W,k*(H+4))); dr.text((152+j*W,k*(H+4)+2),f"f{f}",fill=(255,255,0))
sh.save(D+'section_sheet.jpg',quality=85)
json.dump([{'s':n,'start':a,'end':b,'title':t} for n,a,b,t in SECTIONS],open(D+'sections.json','w'),indent=1)
for s in summ: print(s)
