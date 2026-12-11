import cv2, numpy as np, sys, json
# multi-scale template tracking of an ROI from the first frame of a shot -> zoom(f) per frame
def frames(src, a, b, ours):
    for f in range(a, b+1):
        p = f'{src}/f{f:04d}.png'; im = cv2.imread(p, 0)
        if ours: im = cv2.resize(im, (720, 1280), interpolation=cv2.INTER_AREA)
        yield f, im
def track(src, a, b, roi, ours=False, smin=.5, smax=2.6):
    it = frames(src, a, b, ours); f0, im0 = next(it); x, y, w, h = roi; T = im0[y:y+h, x:x+w]
    out = [(f0, 1.0)]; s_prev = 1.0
    for f, im in it:
        best = (-1, s_prev)
        for s in np.arange(max(smin, s_prev*.9), min(smax, s_prev*1.12), .005):
            t = cv2.resize(T, (int(w*s), int(h*s)))
            if t.shape[0] >= im.shape[0] or t.shape[1] >= im.shape[1]: continue
            r = cv2.matchTemplate(im, t, cv2.TM_CCOEFF_NORMED).max()
            if r > best[0]: best = (r, s)
        s_prev = best[1]; out.append((f, round(float(best[1]), 3)))
    return out
if __name__ == '__main__':
    src, a, b, x, y, w, h, ours = sys.argv[1], *map(int, sys.argv[2:8]), sys.argv[8] == '1'
    print(json.dumps(track(src, a, b, (x, y, w, h), ours)))
