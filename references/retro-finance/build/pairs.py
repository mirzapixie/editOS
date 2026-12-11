# python3 pairs.py out.jpg ourdir "t:f,t:f,..."   -> rows of [ours | ref] at 360x640 each
import sys,subprocess,os
from PIL import Image, ImageDraw
out,od,pairs=sys.argv[1],sys.argv[2],[p.split(':') for p in sys.argv[3].split(',')]
tw,th=300,533; S=Image.new('RGB',(len(pairs)*tw,th*2+20),'black'); d=ImageDraw.Draw(S)
for i,(t,f) in enumerate(pairs):
    o=Image.open(f'{od}/t{float(t):.3f}.jpg').resize((tw,th))
    rp=f'/tmp/rf/full/f{f}.png'
    if not os.path.exists(rp): subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/rf/source.mp4','-vf',f'select=eq(n\\,{f})','-vframes','1',rp])
    r=Image.open(rp).resize((tw,th))
    S.paste(o,(i*tw,0)); S.paste(r,(i*tw,th+20)); d.text((i*tw+4,th+4),f'ours {t}s | ref f{f}',fill='yellow')
S.save(out,quality=85)
