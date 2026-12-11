#!/usr/bin/env python3
"""The product gate: run before telling Sarath a recreate is done or opening the PR.

usage: python3 -I gate.py <palette or job dir> [--ref ref/source.mp4] [--ours preview.mp4] [--min-ssim 0.6]
Checks the files and the BREAKDOWN.md (filled from templates/BREAKDOWN.md), then, when --ref and --ours are given,
measures length, size, fps, layout (SSIM every 15 frames) and sound (correlation) itself. Prints PASS/FAIL per item
and exits 1 if anything fails. Items it cannot judge (rig matches, Sarath's taste) are listed as MANUAL: look at them.
"""
import argparse, glob, os, re, subprocess, sys
ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('--ref'); ap.add_argument('--ours'); ap.add_argument('--min-ssim', type=float, default=.6); a = ap.parse_args()
D = a.dir.rstrip('/'); res = []; here = os.path.dirname(os.path.abspath(__file__))
def item(ok, what, note=''): res.append((ok, what, note))
bd = next(iter(glob.glob(f'{D}/BREAKDOWN.md') + glob.glob(f'{D}/director/01_DECODE.md')), None)
item(bd is not None, 'BREAKDOWN.md (or director/01_DECODE.md) exists')
if bd:
    t = open(bd).read()
    sec = re.findall(r'^\|\s*(\d+)\s*\|\s*\d+\s*-\s*\d+', t, re.M)
    item(len(sec) == 10 or '10 sections' not in t and len(sec) >= 4, f'section table with frame ranges ({len(sec)} rows; 10 unless Sarath said otherwise)')
    item(len(re.findall(r'^\|\s*\d+ to \d+', t, re.M)) >= max(1, len(sec) - 1), 'a hand-off row for every seam')
    for k in ('Camera', 'Colours', 'SFX', 'Presenter|Characters|Rig', 'Type|Fonts', 'Texture|Overlay|grain'):
        item(re.search(k, t, re.I) is not None, f'Measured: {k.split("|")[0]} written down')
    item('TODO' not in t and '<' not in re.sub(r'<br>|<!--.*?-->', '', t), 'no TODO / <placeholders> left')
item(bool(glob.glob(f'{D}/**/stage.html', recursive=True) or glob.glob(f'{D}/**/*.html', recursive=True)), 'engine page (stage.html): frame = pure function of t')
item(bool(glob.glob(f'{D}/**/preview*.mp4', recursive=True) or glob.glob(f'{D}/**/*_sarath.mp4', recursive=True)), 'rendered preview')
item(bool(glob.glob(f'{D}/**/*vs_reference*', recursive=True)), 'side-by-side with the reference (sheet or video)')
res.append((True if (glob.glob(f'{D}/**/USED*.txt', recursive=True) or glob.glob(f'{D}/**/FLOW_PROMPTS.md', recursive=True)) else None, 'assets listed (USED.txt / FLOW_PROMPTS.md)', 'not found: fine only if the palette uses no generated assets'))
if a.ref and a.ours:
    pr = lambda v, e: subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_frames', '-show_entries', f'stream={e}', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout.strip()
    r, o = pr(a.ref, 'nb_read_frames'), pr(a.ours, 'nb_read_frames'); item(r == o, 'same frame count as the reference', f'ref {r}, ours {o}')
    so = pr(a.ours, 'width,height,r_frame_rate'); item(so.startswith('1080,1920,30'), '9:16 1080x1920 30 fps', so)
    out = subprocess.run([sys.executable, '-I', f'{here}/compare.py', 'sheet', a.ref, a.ours, f'{D}/gate_sheet.jpg', '--every', '15'], capture_output=True, text=True).stdout
    m = re.search(r'mean SSIM ([\d.]+)\s+min ([\d.]+)', out); item(bool(m) and float(m.group(2)) >= a.min_ssim, f'layout: every 15th frame SSIM >= {a.min_ssim}', out.strip())
    has_a = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', a.ref], capture_output=True, text=True).stdout.strip()
    if has_a:
        out = subprocess.run([sys.executable, '-I', f'{here}/sfx.py', 'check', a.ref, a.ours], capture_output=True, text=True).stdout.strip(); item('PASS' in out, 'sound lines up with the reference', out)
for m in ['rig: every moving body part moves like the reference (same split, keys, on twos if the ref is)',
          'camera: every shot uses its measured LUT (no named eases), seams flow (seam clips watched)',
          'textures/overlays: grain, vignette, halftone, light leaks as measured (texture.py within ~10 %)',
          'presenter: Sarath in his own room, own colour, big (head ~300 px wide at camera 1.0), no white box/cube',
          'no reference faces, logos, brand names or footage in ours',
          'new words/topic: slots change the words and colour and the film still holds (changed-words sheet)']:
    res.append((None, m, ''))
bad = 0
for ok, w, n in res:
    tag = 'MANUAL' if ok is None else ('PASS' if ok else 'FAIL'); bad += ok is False
    print(f'{tag:6s} {w}' + (f'\n         {n}' if n else ''))
print(f'\n{"GATE PASSED" if not bad else f"GATE FAILED: {bad} item(s)"} (+ {sum(o is None for o, _, _ in res)} manual checks)'); sys.exit(1 if bad else 0)
