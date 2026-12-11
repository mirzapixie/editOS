"""Cut-out prep for the rig: background removal + auto-marked joints + preview sheet.

  python3 -I cutout_prep.py <image> <out_dir> [--name suitman]

Writes <out_dir>/<name>_cut.png (RGBA, trimmed), <name>_joints.json (joint px in the cut image, with near/far
side from pose depth), <name>_marks.jpg (cut-out on grey with every joint marked and labelled) for approval.
Joints come from MediaPipe Pose (heavy); anything it misses is left out and must be marked by hand."""
import argparse, json, os, sys
import numpy as np, cv2
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('image'); ap.add_argument('out'); ap.add_argument('--name', default=None)
ap.add_argument('--pad', type=int, default=24)
ap.add_argument('--model', default='/tmp/work/models/pose_landmarker_heavy.task')
a = ap.parse_args()
name = a.name or os.path.splitext(os.path.basename(a.image))[0]
os.makedirs(a.out, exist_ok=True)

# 1. matte
from rembg import new_session, remove
src = Image.open(a.image).convert('RGB')
cut = remove(src, session=new_session('isnet-general-use'), post_process_mask=True)
rgba = np.array(cut)
al = rgba[..., 3]
# clean: keep the largest component, close pinholes, soften edge by 0.6 px
_, lab, st, _ = cv2.connectedComponentsWithStats((al > 128).astype(np.uint8), 8)
if lab.max() > 0:
    big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    keep = cv2.dilate((lab == big).astype(np.uint8), np.ones((5, 5), np.uint8))
    al = (al * keep).astype(np.uint8)
rgba[..., 3] = al
ys, xs = np.where(al > 8)
x0, x1, y0, y1 = max(0, xs.min() - a.pad), min(al.shape[1], xs.max() + a.pad), max(0, ys.min() - a.pad), min(al.shape[0], ys.max() + a.pad)
rgba = rgba[y0:y1, x0:x1].copy()
Image.fromarray(rgba, 'RGBA').save(os.path.join(a.out, f'{name}_cut.png'))

# 2. pose → joints
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
det = vision.PoseLandmarker.create_from_options(vision.PoseLandmarkerOptions(
    base_options=mpt.BaseOptions(model_asset_path=a.model), output_segmentation_masks=False, num_poses=1))
img_np = np.array(src)
res = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=img_np))
H, W = img_np.shape[:2]
joints = {}
if res.pose_landmarks:
    L = res.pose_landmarks[0]
    P = lambda i: [L[i].x * W - x0, L[i].y * H - y0, L[i].z, L[i].visibility]
    left_near = (L[11].z + L[23].z) < (L[12].z + L[24].z)   # smaller z = closer to camera
    sides = {'N': 'left' if left_near else 'right', 'F': 'right' if left_near else 'left'}
    idx = {'left': {'shoulder': 11, 'elbow': 13, 'wrist': 15, 'hand': 19, 'hip': 23, 'knee': 25, 'ankle': 27, 'heel': 29, 'toe': 31},
           'right': {'shoulder': 12, 'elbow': 14, 'wrist': 16, 'hand': 20, 'hip': 24, 'knee': 26, 'ankle': 28, 'heel': 30, 'toe': 32}}
    for s, side in sides.items():
        for j, i in idx[side].items():
            x, y, z, v = P(i)
            joints[j + s] = {'p': [round(x, 1), round(y, 1)], 'vis': round(v, 2), 'z': round(z, 3)}
    sh = np.mean([P(11)[:2], P(12)[:2]], 0); hp = np.mean([P(23)[:2], P(24)[:2]], 0); nose = P(0)[:2]
    joints['pelvis'] = {'p': [round(float(hp[0]), 1), round(float(hp[1]), 1)]}
    joints['chest'] = {'p': [round(float(hp[0] + (sh[0] - hp[0]) * .62), 1), round(float(hp[1] + (sh[1] - hp[1]) * .62), 1)]}
    joints['neck'] = {'p': [round(float(sh[0] + (nose[0] - sh[0]) * .35), 1), round(float(sh[1] + (nose[1] - sh[1]) * .35), 1)]}
    top = float(np.where(rgba[..., 3] > 8)[0].min())
    joints['head'] = {'p': [round(float(nose[0]), 1), round(top + 4, 1)]}
json.dump({'image': f'{name}_cut.png', 'size': [rgba.shape[1], rgba.shape[0]], 'joints': joints,
           'note': 'auto-marked (MediaPipe Pose); check every point on the _marks.jpg before rigging'},
          open(os.path.join(a.out, f'{name}_joints.json'), 'w'), indent=1)

# 3. marks preview
bg = np.full((rgba.shape[0], rgba.shape[1], 3), 150, np.uint8)
alf = rgba[..., 3:4] / 255.0
prev = (rgba[..., :3] * alf + bg * (1 - alf)).astype(np.uint8)
prev = cv2.cvtColor(prev, cv2.COLOR_RGB2BGR)
bones = [('pelvis', 'chest'), ('chest', 'neck'), ('neck', 'head')] + [(p + s, c + s) for s in 'NF' for p, c in
         [('shoulder', 'elbow'), ('elbow', 'wrist'), ('wrist', 'hand'), ('hip', 'knee'), ('knee', 'ankle'), ('ankle', 'toe'), ('ankle', 'heel')]]
sc = max(1, rgba.shape[0] // 900)
for p, c in bones:
    if p in joints and c in joints:
        col = (0, 214, 255) if not p.endswith('F') else (0, 140, 170)
        cv2.line(prev, tuple(map(int, joints[p]['p'])), tuple(map(int, joints[c]['p'])), col, 3 * sc, cv2.LINE_AA)
for n, j in joints.items():
    x, y = map(int, j['p']); far = n.endswith('F')
    cv2.circle(prev, (x, y), (7 if far else 10) * sc, (0, 214, 255) if not far else (0, 150, 180), -1, cv2.LINE_AA)
    cv2.circle(prev, (x, y), (7 if far else 10) * sc, (20, 20, 20), 2 * sc, cv2.LINE_AA)
    if not far:
        cv2.putText(prev, n.rstrip('N'), (x + 14 * sc, y + 5 * sc), cv2.FONT_HERSHEY_SIMPLEX, 0.6 * sc, (255, 255, 255), 4 * sc, cv2.LINE_AA)
        cv2.putText(prev, n.rstrip('N'), (x + 14 * sc, y + 5 * sc), cv2.FONT_HERSHEY_SIMPLEX, 0.6 * sc, (20, 20, 20), 1 * sc + 1, cv2.LINE_AA)
cv2.imwrite(os.path.join(a.out, f'{name}_marks.jpg'), prev, [cv2.IMWRITE_JPEG_QUALITY, 90])
print(name, 'cut', rgba.shape[1], 'x', rgba.shape[0], 'joints', len(joints))
