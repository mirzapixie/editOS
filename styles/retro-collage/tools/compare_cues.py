#!/usr/bin/env python3
"""compare_cues.py — same wow moment, two films. For every cue, grab the frame 0.45 s after the cue in each film and
lay them out [A over B] with the cue name; also writes a side-by-side video (A left, B right).
usage: python3 -I compare_cues.py specA.js specB.js filmA.mp4 filmB.mp4 out_dir [--after 0.45]"""
import sys, os, json, subprocess
from PIL import Image, ImageDraw
a = sys.argv[1:]; sa, sb, va, vb, out = a[:5]; aft = float(a[a.index('--after') + 1]) if '--after' in a else .45
os.makedirs(out, exist_ok=True)
ld = lambda p: json.loads((s := open(p).read())[s.index('{'):s.rindex('}') + 1])
A, B = ld(sa), ld(sb)
CUES = ['s1', 's2_slam', 's2_write', 's3', 's3_stack', 's3_card', 's4_hero', 's4_count1', 's4_years', 's5', 's5_word', 's5_board', 's5_lens', 's5_num',
        's6_grab', 's6_rest', 's6_why', 's6_because', 's7_year2', 's7_hero', 's8', 's8_word3', 's8_hot', 's8_topic', 's8_flip', 's8_percent',
        's9_w3', 's9_sit3', 's9_wait', 's9_q', 's9_card3', 's10_phone', 's10_logo']
def grab(v, t, p):
    if not os.path.exists(p): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', v, '-frames:v', '1', '-q:v', '3', p], check=True)
    return Image.open(p)
tw, th, cols = 216, 384, 11; rows = (len(CUES) + cols - 1) // cols
S = Image.new('RGB', (cols * tw, rows * (2 * th + 22)), 'black'); d = ImageDraw.Draw(S)
for i, c in enumerate(CUES):
    x, y = (i % cols) * tw, (i // cols) * (2 * th + 22)
    S.paste(grab(va, A['cues'][c] + aft, f'{out}/A_{c}.jpg').resize((tw, th)), (x, y + 22))
    S.paste(grab(vb, B['cues'][c] + aft, f'{out}/B_{c}.jpg').resize((tw, th)), (x, y + 22 + th))
    d.text((x + 4, y + 5), c, fill='yellow')
S.save(f'{out}/cue_sheet.jpg', quality=85)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', va, '-i', vb, '-filter_complex',
  '[0:v]scale=540:960,setsar=1[l];[1:v]scale=540:960,setsar=1[r];[l][r]hstack=inputs=2:shortest=0[v];[0:a][1:a]amix=inputs=2:duration=longest:weights=0 1[a]',
  '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '20', '-preset', 'fast', '-c:a', 'aac', f'{out}/side_by_side.mp4'], check=True)
print('wrote', out)
