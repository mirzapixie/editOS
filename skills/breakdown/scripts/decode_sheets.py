#!/usr/bin/env python3
"""Editing Director, step 1: labelled contact sheets + cut list for any video.

usage: python3 -I decode_sheets.py <video> <out_dir> [--start F] [--end F] [--step 4] [--cols 8] [--rows 3] [--cut 18]
Needs ffmpeg/ffprobe on PATH, Pillow and numpy.
Writes out_dir/sheet_NN.jpg (every tile labelled 'fNNN t.tts') and out_dir/cuts.txt (frames whose mean
luma change > --cut, i.e. hard cuts, whips and flashes; a run of them = a whip/blur transition).
"""
import argparse, glob, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

ap = argparse.ArgumentParser()
ap.add_argument('video'); ap.add_argument('out')
ap.add_argument('--start', type=int, default=0); ap.add_argument('--end', type=int, default=10**9)
ap.add_argument('--step', type=int, default=4); ap.add_argument('--cols', type=int, default=8)
ap.add_argument('--rows', type=int, default=3); ap.add_argument('--cut', type=float, default=18.0)
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
fps_s = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                 'stream=r_frame_rate', '-of', 'csv=p=0', a.video]).decode().strip()
n, d = fps_s.split('/'); fps = float(n) / float(d)

tmp = os.path.join(a.out, '_tiles'); os.makedirs(tmp, exist_ok=True)
for f in glob.glob(os.path.join(tmp, '*.png')): os.remove(f)
sel = f"select='gte(n\\,{a.start})*lte(n\\,{a.end})*not(mod(n-{a.start}\\,{a.step}))',scale=216:-2"
subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', sel, '-vsync', '0',
                os.path.join(tmp, 't_%05d.png')], check=True)
tiles = sorted(glob.glob(os.path.join(tmp, 't_*.png')))
per = a.cols * a.rows
for s in range(0, len(tiles), per):
    w, h = Image.open(tiles[0]).size
    sheet = Image.new('RGB', (a.cols * w, a.rows * h), 'black'); dr = ImageDraw.Draw(sheet)
    for i, f in enumerate(tiles[s:s + per]):
        fr = a.start + a.step * (int(os.path.basename(f)[2:7]) - 1)
        x, y = (i % a.cols) * w, (i // a.cols) * h
        sheet.paste(Image.open(f), (x, y))
        dr.rectangle([x, y, x + 78, y + 16], fill='black'); dr.text((x + 3, y + 3), f'f{fr} {fr / fps:.2f}s', fill='yellow')
    sheet.save(os.path.join(a.out, f'sheet_{s // per:02d}.jpg'), quality=85)

raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', 'scale=54:96,format=gray',
                               '-f', 'rawvideo', '-'])
g = np.frombuffer(raw, np.uint8).reshape(-1, 96, 54).astype(float)
dd = np.abs(np.diff(g, axis=0)).mean(axis=(1, 2))
with open(os.path.join(a.out, 'cuts.txt'), 'w') as fh:
    fh.write(f'# frame  change  (fps {fps:g}; > {a.cut} = cut/whip/flash)\n')
    for i, v in enumerate(dd):
        if v > a.cut and a.start <= i + 1 <= a.end: fh.write(f'f{i + 1}\t{v:.1f}\t{(i + 1) / fps:.2f}s\n')
print(f'{len(tiles)} tiles -> {(len(tiles) + per - 1) // per} sheets, cuts.txt in {a.out}')
