import glob, json
from PIL import Image, ImageDraw
D='/mnt/project-files/breakdowns/wa_20261213_0103/'
fs=sorted(glob.glob('/tmp/pf/f*.png')); R=json.load(open(D+'frames.json'))
on=set(json.load(open(D+'audio.json'))['onsets'])
W,H,C,RW=238,135,8,8; per=C*RW
import os; os.makedirs(D+'fullfps',exist_ok=True)
for s in range(0,len(fs),per):
    sh=Image.new('RGB',(W*C,(H+14)*RW),(0,0,0)); dr=ImageDraw.Draw(sh)
    for k,p in enumerate(fs[s:s+per]):
        i=s+k; x=(k%C)*W; y=(k//C)*(H+14)
        sh.paste(Image.open(p).resize((W,H)),(x,y+14))
        r=R[i]; lab=f"f{i} {r['t']:.2f}s" + (" =" if r.get('dup') else "") + (" ♪" if i in on else "")
        dr.text((x+2,y+1),lab,fill=(255,255,0) if i not in on else (255,90,90))
    sh.save(D+f'fullfps/ff_{s:04d}-{min(s+per,len(fs))-1:04d}.jpg',quality=82)
print('ok')
