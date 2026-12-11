"""Step 1. Turn footage/source.mp4 (9:16, any size, any frame rate) into 1080x1920 30 fps plate frames with a light colour boost,
and write stage/assets/clip.json (frame count and length) for the stage, the renderer and the sound mix.
usage: python3 prep.py [path/to/clip.mp4]"""
import sys, os, subprocess, glob, json, shutil
from common import HERE, STAGE, CLIP
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'footage', 'source.mp4')
if not os.path.exists(src): raise SystemExit(f'no clip at {src}')
out = os.path.join(STAGE, 'assets', 'plate'); shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', 'fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,eq=saturation=1.2:contrast=1.03',
                '-q:v', '2', '-start_number', '0', os.path.join(out, 'f%04d.jpg')], check=True)
n = len(glob.glob(os.path.join(out, 'f*.jpg')))
json.dump({'frames': n, 'end': round(n / 30, 4)}, open(CLIP, 'w'))
print(f'{n} frames, {n / 30:.2f} s -> stage/assets/plate, stage/assets/clip.json')
