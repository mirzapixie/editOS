#!/usr/bin/env python3
"""Track Sarath's drawing hand (38.3-42.3 s) in footage units (847x1280): the top of the largest skin blob that is
not the face, on the screen-right half. Output tools/../hand.json {frame: [x, y]} (smoothed)."""
import cv2, numpy as np, json, subprocess, sys
F0, F1 = 1140, 1272
H = json.load(open('heads.json'))['heads']
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(F0/30), '-i', 'footage.webm', '-frames:v', str(F1-F0), '-vf', 'scale=847:1280', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
out = {}; dbg = []
for i in range(F1-F0):
    b = p.stdout.read(847*1280*3)
    if len(b) < 847*1280*3: break
    im = np.frombuffer(b, np.uint8).reshape(1280, 847, 3); f = F0+i
    hx, hy, hw = H[f]
    ycc = cv2.cvtColor(im, cv2.COLOR_BGR2YCrCb); hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    sk = (ycc[:, :, 1] > 138) & (ycc[:, :, 1] < 175) & (ycc[:, :, 2] > 85) & (ycc[:, :, 2] < 125) & (hsv[:, :, 0] >= 4) & (hsv[:, :, 0] <= 22) & (hsv[:, :, 1] < 170)
    sk[: , :int(hx + hw*0.45)] = False                     # screen-right of the face only
    sk[int(hy - hw*1.2):int(hy + hw*1.0), int(hx - hw*0.8):int(hx + hw*0.8)] = False   # not the face / neck
    m = cv2.morphologyEx(sk.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, l, st, c = cv2.connectedComponentsWithStats(m)
    if n > 1:
        k = 1 + np.argmax(st[1:, 4])
        if st[k, 4] > 900:
            ys, xs = np.where(l == k); top = ys.min(); sel = xs[ys < top + 18]
            out[f] = [float(sel.mean()), float(top + 6)]
    if i % 12 == 0:
        v = im.copy()
        if f in out: cv2.circle(v, (int(out[f][0]), int(out[f][1])), 14, (0, 255, 0), 4)
        cv2.putText(v, str(f), (20, 60), 0, 2, (0, 0, 255), 4); dbg.append(cv2.resize(v, (212, 320)))
fs = sorted(out); A = np.array([out[f] for f in fs])
full = {f: [float(np.interp(f, fs, A[:, 0])), float(np.interp(f, fs, A[:, 1]))] for f in range(F0, F1)}
k = 5; xs = np.array([full[f] for f in range(F0, F1)])
sm = np.stack([np.convolve(np.pad(xs[:, j], k//2, mode='edge'), np.ones(k)/k, 'valid') for j in range(2)], 1)
json.dump({str(f): [round(a, 1), round(b, 1)] for f, (a, b) in zip(range(F0, F1), sm)}, open('hand.json', 'w'))
print(len(out), 'of', F1-F0, 'frames found')
cv2.imwrite('/tmp/w/hand_dbg.jpg', np.hstack(dbg))
