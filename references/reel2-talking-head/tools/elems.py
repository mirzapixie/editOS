import cv2, numpy as np, json
D='/tmp/r2work/full/%04d.png'
R={'top':(0,60,720,420),'mid':(0,420,720,640),'low':(0,640,720,1000),'cardsTL':(0,40,470,420),'cardsBL':(0,600,300,1280)}
res={k:[] for k in R}
for i in range(0,307,2):
    im=cv2.imread(D%(i+1)).astype(int); b,g,r=im[...,0],im[...,1],im[...,2]
    red=(r>110)&(r-g>60)&(r-b>50)
    for k,(x0,y0,x1,y1) in R.items():
        m=red[y0:y1,x0:x1]; ys,xs=np.nonzero(m)
        if len(xs)<80: res[k].append([i,0]);continue
        X0,X1=np.percentile(xs,[1,99])+x0; Y0,Y1=np.percentile(ys,[1,99])+y0
        res[k].append([i,int(len(xs)),int(X0),int(Y0),int(X1),int(Y1)])
json.dump(res,open('/tmp/r2work/elems.json','w'))
for k in R:
    print('==',k)
    print(' '.join(('f%d:%d[%d,%d-%d,%d]'%tuple(v)) if len(v)>2 else 'f%d:-'%v[0] for v in res[k]))
