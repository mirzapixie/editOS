#!/usr/bin/env python3
"""Per-frame white balance + exposure, then the skin LUT, into a graded 1080x1920 mezzanine.
usage: python3 -I balance.py <clip> <grade.cube> <out.mp4>
The take is letterboxed (2160x3264 active inside 2160x3840) and mirrored (selfie camera: the logo reads backwards):
crop the bars, flip it right way round, pad nothing (the stage crops to the face anyway).
Measures every 0.5 s: the wall (top corners) -> RGB gains that make it neutral; the face (YuNet) -> an exposure gain
that brings the skin to the same level all through the take (the light drifts). Gains are smoothed over 3 s."""
import sys, subprocess, json, os, cv2, numpy as np
clip, cube, out = sys.argv[1:4]
HERE = os.path.dirname(os.path.abspath(__file__))
YN = '/home/user/editing-director/kit/styles/talking-head/tools/th9/face_detection_yunet_2023mar.onnx'
VF = 'crop=2160:3264:0:288,scale=1694:2560:flags=lanczos,fps=30'   # v2: original (mirrored) orientation, full width, 2560 tall
W, H = 1694, 2560
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clip]))
n = int(dur * 30)
def frames(vf, fps=None):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', clip, '-vf', vf + (f',fps={fps}' if fps else ''), '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
det = cv2.FaceDetectorYN.create(YN, '', (W, H), 0.6, 0.3, 50)
T_SKIN = 0.50                                   # skin V target (0-1) before the LUT lifts it again
meas = []
for im in frames(VF, 2):
    wall = np.concatenate([im[60:400, 30:340].reshape(-1, 3), im[60:400, -340:-30].reshape(-1, 3)]).astype(float).mean(0)
    _, f = det.detect(im); ev = 1.0
    if f is not None and len(f):
        x, y, w, h = f[np.argmax(f[:, 2] * f[:, 3])][:4].astype(int)
        sk = im[max(0, y + int(h * .45)):y + int(h * .75), max(0, x + int(w * .2)):x + int(w * .8)]
        ev = float(np.median(sk.max(2))) / 255
    meas.append((wall, ev))
walls = np.array([m[0] for m in meas]); evs = np.array([m[1] for m in meas])
k = 6; ker = np.ones(k) / k
sm = lambda a: np.convolve(np.pad(a, (k // 2, k - 1 - k // 2), mode='edge'), ker, 'valid')
walls = np.stack([sm(walls[:, i]) for i in range(3)], 1); evs = sm(evs)
grey = walls.mean(1, keepdims=True); wb = grey / walls                         # per-channel gains (B,G,R)
ex = np.clip(T_SKIN / evs, 0.9, 1.25)
json.dump({'wb_bgr': wb.round(4).tolist(), 'exposure': ex.round(4).tolist()}, open(out + '.balance.json', 'w'))
print('wb range', wb.min(0).round(3), wb.max(0).round(3), 'exposure', ex.min().round(3), ex.max().round(3))
x = np.arange(256) / 255.
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-',
                        '-i', clip, '-map', '0:v', '-map', '1:a', '-vf', f'lut3d={cube}:interp=tetrahedral',
                        '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-shortest', out], stdin=subprocess.PIPE)
for i, im in enumerate(frames(VF)):
    j = min(len(ex) - 1, i // 15)
    g = wb[j] * ex[j]
    # exposure through a soft-knee so the wall does not clip: y = 1 - (1-x)^g on the top end
    luts = [np.clip(np.where(x * g[c] < 0.8, x * g[c], 0.8 + 0.2 * (1 - np.exp(-(x * g[c] - 0.8) / 0.2))), 0, 1) for c in range(3)]
    lut = (np.stack(luts, 1) * 255).astype(np.uint8)[:, None, :]
    enc.stdin.write(cv2.LUT(im, lut).tobytes())
enc.stdin.close(); enc.wait(); print('wrote', out)
