# usage: python3 th5_plate.py <packed footage.webm> <out room_plate.jpg> <room_offset>
# clean room plate from the packed Sarath footage (temporal median of background pixels, inpaint the rest),
# then extended outward (reflect + growing blur + darkening) so the camera can pull out to 0.55x and tilt above the wall.
# Output: room_plate.jpg at half resolution of world units; world box x -1500..2580, y -1800..3200 (4080 x 5000), clip at [0, OFF, 1080 wide].
import cv2,numpy as np,subprocess,sys
src,out,OFF=sys.argv[1],sys.argv[2],int(sys.argv[3])
p=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf','select=not(mod(n\\,10)),scale=720:320','-vsync','0','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
fr=[];ms=[]
while True:
    b=p.stdout.read(720*320*3)
    if len(b)<720*320*3:break
    a=np.frombuffer(b,np.uint8).reshape(320,720,3);fr.append(a[:,:360].astype(np.float32));ms.append(a[:,360:,0]>20)
fr=np.array(fr);ms=np.array(ms)
ms=np.array([cv2.dilate(m.astype(np.uint8),np.ones((9,9)))>0 for m in ms])
fr[ms]=np.nan
med=np.nanmedian(fr,0);hole=np.isnan(med[...,0]).astype(np.uint8)
med=np.nan_to_num(med).clip(0,255).astype(np.uint8)
med=cv2.resize(med,(720,1280),interpolation=cv2.INTER_CUBIC);hole=cv2.resize(hole,(720,1280),interpolation=cv2.INTER_NEAREST)
med=cv2.inpaint(med,cv2.dilate(hole,np.ones((15,15))),25,cv2.INPAINT_TELEA)
med=cv2.GaussianBlur(med,(0,0),3)
print('holes',hole.mean())
# world at 0.5 scale: clip 1080x1920 world -> 540x960
S=.5;X0,Y0,WW,WH=-1500,-1800,4080,5000
clip=cv2.resize(med,(int(1080*S),int(1920*S)),interpolation=cv2.INTER_AREA).astype(np.float32)
L=int(-X0*S);T=int((OFF-Y0)*S);R=int(WW*S)-L-clip.shape[1];B=int(WH*S)-T-clip.shape[0]
big=cv2.copyMakeBorder(clip,T,B,L,R,cv2.BORDER_REPLICATE)
# distance outside the clip box -> blur + darken
yy,xx=np.mgrid[0:big.shape[0],0:big.shape[1]]
dx=np.maximum(np.maximum(L-xx,xx-(L+clip.shape[1])),0);dy=np.maximum(np.maximum(T-yy,yy-(T+clip.shape[0])),0)
d=np.sqrt(dx**2+dy**2)
b1=cv2.GaussianBlur(big,(0,0),18);b2=cv2.GaussianBlur(big,(0,0),60)
w1=np.clip(d/40,0,1)[...,None];w2=np.clip((d-60)/300,0,1)[...,None]
o=big*(1-w1)+b1*w1;o=o*(1-w2)+b2*w2
o*=(1-0.55*np.clip(d/700,0,1))[...,None]
cv2.imwrite(out,cv2.cvtColor(o.clip(0,255).astype(np.uint8),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,88])
