# Makes the packed footage file the talking-head palette needs: left half = footage, right half = subject matte (white = person).
# python3 matte.py <source video> <out.webm> [--box x0,y0,w,h (source pixels to use)] [--scale .85 (shrink the speaker)] [--top 310 (where that box lands in the 720x1280 frame)] [--model selfie_multiclass_256x256.tflite] [--max seconds]
# Frame the speaker like the default: head about 250 px wide, eyes near y 500 of 1280, room above the head for the big word.
import sys, subprocess, argparse, numpy as np, cv2, mediapipe as mp
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('out'); ap.add_argument('--box'); ap.add_argument('--top', type=int, default=0); ap.add_argument('--scale', type=float, default=1.0)
ap.add_argument('--model', default='selfie_multiclass_256x256.tflite'); ap.add_argument('--max', type=float, default=30)
A = ap.parse_args(); W, H = 720, 1280
pr = subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',A.src],capture_output=True,text=True).stdout.strip().split(',')
sw, sh = int(pr[0]), int(pr[1])
if A.box: x0, y0, cw, ch = map(int, A.box.split(','))
else: ch = sh; cw = min(sw, int(sh*9/16)); x0 = (sw-cw)//2; y0 = 0
fw = int(round(W*A.scale/2))*2; fh = int(round(ch*fw/cw/2))*2; left = (W-fw)//2; top = min(A.top, H-fh) if fh < H else 0
dec = subprocess.Popen(['ffmpeg','-v','error','-t',str(A.max),'-i',A.src,'-vf',f'crop={cw}:{ch}:{x0}:{y0},scale={fw}:{fh}:flags=lanczos,fps=30','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W*2}x{H}','-r','30','-i','-','-c:v','libvpx-vp9','-g','12','-crf','33','-b:v','0','-deadline','good','-cpu-used','4','-row-mt','1','-pix_fmt','yuv420p',A.out],stdin=subprocess.PIPE)
seg = mp.tasks.vision.ImageSegmenter.create_from_options(mp.tasks.vision.ImageSegmenterOptions(base_options=mp.tasks.BaseOptions(model_asset_path=A.model),output_confidence_masks=True,output_category_mask=False))
feather = np.ones((fh, fw), np.float32); k = 40
if left > 0:
    for i in range(k): feather[:, i] *= (i+.5)/k; feather[:, fw-1-i] *= (i+.5)/k
for i in range(k):
    v = (i+.5)/k
    if top > 0: feather[i] *= v
    if top+fh < H: feather[fh-1-i] *= v
n = 0; prev = None
while True:
    b = dec.stdout.read(fw*fh*3)
    if len(b) < fw*fh*3: break
    f = np.frombuffer(b, np.uint8).reshape(fh, fw, 3)
    r = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(f)))
    a = cv2.resize(1-r.confidence_masks[0].numpy_view().astype(np.float32), (fw, fh), interpolation=cv2.INTER_CUBIC)
    a = cv2.GaussianBlur(a, (0, 0), 2.0); a = np.clip((a-.5)*3.2+.5, 0, 1)
    if prev is not None: a = .7*a + .3*prev
    prev = a
    if fh >= H and left == 0:
        o = (fh-H)//2; frame = f[o:o+H]; m = a[o:o+H]
    else:
        back = cv2.GaussianBlur(cv2.copyMakeBorder(f, top, max(0, H-top-fh), left, left, cv2.BORDER_REPLICATE)[:H], (0, 0), 14).astype(np.float32)
        frame = back.copy(); fe = feather[:, :, None]
        hh = min(fh, H-top); frame[top:top+hh, left:left+fw] = f[:hh]*fe[:hh] + back[top:top+hh, left:left+fw]*(1-fe[:hh]); frame = frame.astype(np.uint8)
        m = np.zeros((H, W), np.float32); m[top:top+hh, left:left+fw] = (a*feather)[:hh]
    enc.stdin.write(np.concatenate([frame, np.repeat((m*255).astype(np.uint8)[:, :, None], 3, 2)], 1).tobytes()); n += 1
enc.stdin.close(); enc.wait(); print('frames', n)
