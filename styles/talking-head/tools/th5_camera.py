# usage: python3 th5_camera.py <first> <last> <base frame> <out.json> <frames dir (001.png, 002.png ... from ffmpeg -i ref.mp4 dir/%03d.png)>
# chain ECC (affine, then reduce to scale+translation) between consecutive reference frames; output screen = s*room + t with room = frame `base`
import cv2,numpy as np,sys,json
def load(i):
    im=cv2.imread(f'{sys.argv[5]}/{i+1:03d}.png',0); return cv2.resize(im,(270,480),interpolation=cv2.INTER_AREA).astype(np.float32)/255
def rel(a,b,init):
    # find warp mapping b-coords -> a-coords (b = template?) : we want M with a(x) ~ b(Mx)
    w=init.copy()
    try:_,w=cv2.findTransformECC(a,b,w,cv2.MOTION_AFFINE,(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT,200,1e-6),None,5)
    except cv2.error as e: print('fail',e,file=sys.stderr)
    return w
f0,f1,base=map(int,sys.argv[1:4])
# global: M_f maps screen(f) coords -> screen(base) coords... compute pairwise from base outward
res={base:np.array([[1,0,0],[0,1,0]],np.float32)}
def go(rng):
    prev=base
    for f in rng:
        A=load(prev);B=load(f)
        # warp W: A(x) ≈ B(W x)  => W maps prev coords to f coords
        W=rel(A,B,np.array([[1,0,0],[0,1,0]],np.float32))
        P=np.vstack([res[prev],[0,0,1]]); Wm=np.vstack([W,[0,0,1]])
        # res[f]: maps base coords -> f coords. base->prev (res[prev]) then prev->f (W)
        res[f]=(Wm@P)[:2];prev=f
go(range(base+1,f1+1));go(range(base-1,f0-1,-1))
out=[]
for f in range(f0,f1+1):
    M=res[f];s=float(np.sqrt(abs(np.linalg.det(M[:,:2]))));tx=float(M[0,2])*4;ty=float(M[1,2])*4
    out.append([f,round(s,4),round(tx,1),round(ty,1)])
    print(*out[-1])
json.dump(out,open(sys.argv[4],'w'))
