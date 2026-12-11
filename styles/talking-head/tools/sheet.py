# contact sheet from a stills folder: python3 tools/sheet.py <dir> <out.jpg> [cols] [thumb width]
import sys,glob,os
from PIL import Image,ImageDraw
d,out=sys.argv[1],sys.argv[2];cols=int(sys.argv[3]) if len(sys.argv)>3 else 4;tw=int(sys.argv[4]) if len(sys.argv)>4 else 480
fs=sorted(glob.glob(d+'/f_*.jpg'));ims=[Image.open(f) for f in fs];th=int(tw*ims[0].height/ims[0].width)
rows=(len(ims)+cols-1)//cols;S=Image.new('RGB',(cols*tw,rows*th),(20,20,20))
for i,(f,im) in enumerate(zip(fs,ims)):
    t=im.resize((tw,th));ImageDraw.Draw(t).text((8,6),os.path.basename(f)[2:7].lstrip('0') or '0',fill=(255,255,0));S.paste(t,((i%cols)*tw,(i//cols)*th))
S.save(out,quality=85)
