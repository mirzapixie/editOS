#!/usr/bin/env python3
"""compile_spec.py: film folder -> spec.js (block order + film times + slots) and the VO with room at the seams.
usage: python3 -I compile_spec.py <film_dir> [--vo vo/vo.wav] [--words vo/words.json]
Reads <film_dir>/order.json (from shuffle.py), idea.json (text / img / glyphs / theme), the VO and its word times.
Each block keeps its measured moves: the lead-in before its first cue and the exit after its last cue play 1:1.
If the VO goes on to the next block too soon, a pause is put into the VO between the two lines (never inside a line).
Writes spec.js, vo_film.wav (the VO with those pauses) and timeline.txt (block, film in/out, every cue)."""
import sys, os, re, json, numpy as np, soundfile as sf
here = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]; d = a[0]
opt = lambda k, v: a[a.index(k) + 1] if k in a else v
src = open(os.path.join(here, '..', 'engine', 'blocks.js')).read()
BL = {}
for m in re.finditer(r"^\s*(\w+):\s*\{ entry: '\w+', h0: ([\d.]+),\s*h1: ([\d.]+),(?:\s*solo1: ([\d.]+), with: '(\w+)',)?.*?cues: \{([^}]*)\}", src, re.M):
    BL[m[1]] = dict(h0=float(m[2]), h1=float(m[3]), solo1=float(m[4]) if m[4] else None, with_=m[5], cues={k: float(v) for k, v in re.findall(r"(\w+): ([\d.]+)", m[6])})
order = json.load(open(os.path.join(d, 'order.json')))['order']
idea = json.load(open(os.path.join(d, 'idea.json'))) if os.path.exists(os.path.join(d, 'idea.json')) else {}
words = json.load(open(os.path.join(d, opt('--words', 'vo/words.json'))))
vo, SR = sf.read(os.path.join(d, opt('--vo', 'vo/vo.wav')), dtype='float32')
if vo.ndim > 1: vo = vo.mean(1)
cue = {}
for w in words:
    for c in w.get('cues', []): cue[c] = (w['t'], w)
ROOM, SLOW = 1.0, 1.25   # a lead-in / exit gets 100-125 % of its house time: never squeezed, never a frozen hold
def h1of(i):
    B = BL[order[i]]; nx = order[i + 1] if i + 1 < len(order) else None
    return B['solo1'] if B['solo1'] and nx != B['with_'] else B['h1']
blocks, shift, inserts, log, prev = [], 0.0, [], [], None
for bi, b in enumerate(order):
    B = BL[b]; h1 = h1of(bi); cs = sorted(((h, n) for n, h in B['cues'].items() if n in cue and h < h1), key=lambda x: x[0])
    if not cs: sys.exit(f'block {b}: no cue tags found in the script')
    cs2 = []
    for h, n in cs:
        if cs2 and cue[n][0] <= cue[cs2[-1][1]][0] + .04: print(f'WARN {b}: cue {n} out of order, dropped'); continue
        cs2.append((h, n))
    cs = cs2; lead, tail = cs[0][0] - B['h0'], h1 - cs[-1][0]
    w0 = cue[cs[0][1]][1]; first = w0['t'] + shift
    if prev is None:
        need = lead - first
        if need > 0: inserts.append((w0['t'] - .06, need)); shift += need; first += need
        f0 = 0.0
    else:
        pt, avail = prev['tail'], first - prev['last']
        lo, hi = ROOM * (pt + lead), SLOW * pt + max(SLOW * lead, lead + .1)
        if avail < lo:   # open a pause in the VO before this block's first word
            need = lo - avail; inserts.append((w0['t'] - .06, need)); shift += need; first += need; avail += need
            log.append(f'  pause +{need:.2f}s in the VO before "{w0["w"]}" ({b})')
        elif avail > hi:   # too much room: take silence out of the VO so nothing freezes
            i = words.index(w0); sil = w0['t'] - words[i - 1]['e'] - .16 if i > 0 else 0
            cut = min(avail - hi, max(0, sil))
            if cut > .02: inserts.append((w0['t'] - .08 - cut, -cut)); shift -= cut; first -= cut; avail -= cut; log.append(f'  pause -{cut:.2f}s (VO silence cut) before "{w0["w"]}" ({b})')
        tf = min(SLOW * pt, max(ROOM * pt, avail - lead)); f0 = prev['last'] + tf; prev['f1'] = f0
    pts = [(cs[0][0], cs[0][1], first)]
    for h, n in cs[1:]:
        w = cue[n][1]; t = w['t'] + shift; i = words.index(w)
        need = .8 * (h - pts[-1][0]) - (t - pts[-1][2])   # a move between two cues keeps 80 % of its house time
        if need > .03 and i > 0 and re.search(r'[.,!?;:]$', words[i - 1].get('raw', words[i - 1]['w'])):   # pause only after punctuation
            inserts.append((w['t'] - .06, need)); shift += need; t += need; log.append(f'  pause +{need:.2f}s in the VO before "{w["w"]}" ({b}, inside the block)')
        pts.append((h, n, t))
    A = [[B['h0'], f0]] + [[h, t] for h, n, t in pts]
    cur = dict(id=b, f0=f0, A=A, last=pts[-1][2], tail=tail, h1=h1, names=[n for h, n, t in pts]); blocks.append(cur); prev = cur
prev['f1'] = prev['last'] + prev['tail']
for b in blocks:
    b['A'].append([b['h1'], b['f1']])
    for i in range(1, len(b['A'])):   # keep film anchors strictly increasing
        if b['A'][i][1] <= b['A'][i - 1][1] + .02: b['A'][i][1] = b['A'][i - 1][1] + .02
    dv, dn = b['h1'] - BL[b['id']]['h0'], b['f1'] - b['f0']
    if dn < .7 * dv: print(f'WARN {b["id"]}: {dn:.2f}s for a {dv:.2f}s block: its moves run {dv/dn:.2f}x fast; give it more words or a slower read')
end = blocks[-1]['f1']
spec = dict(theme=idea.get('theme') or json.load(open(os.path.join(d, 'order.json'))).get('theme', 'gold'), text=idea.get('text', {}), img=idea.get('img', {}),
            end=round(end, 3), blocks=[dict(id=b['id'], f0=round(b['f0'], 3), f1=round(b['f1'], 3), A=[[round(h, 3), round(f, 3)] for h, f in b['A']]) for b in blocks])
if idea.get('glyphs'): spec['glyphs'] = idea['glyphs']
open(os.path.join(d, 'spec.js'), 'w').write('window.SPEC=' + json.dumps(spec, indent=1) + ';\n')
# VO with the pauses
out, last = [], 0
for at, dur in sorted(inserts):
    i = int(at * SR)
    if dur >= 0: out += [vo[last:i], np.zeros(int(dur * SR), np.float32)]; last = i
    else: out.append(vo[last:i]); last = i + int(-dur * SR)   # cut silence
out.append(vo[last:]); v2 = np.concatenate(out); v2 = np.concatenate([v2, np.zeros(max(0, int(end * SR) - len(v2) + SR // 2), np.float32)])
sf.write(os.path.join(d, 'vo_film.wav'), v2, SR)
with open(os.path.join(d, 'timeline.txt'), 'w') as f:
    for b in blocks:
        f.write(f"{b['id']:4s} {b['f0']:6.2f} -> {b['f1']:6.2f}  ({b['f1']-b['f0']:.2f}s, house {b['h1']-BL[b['id']]['h0']:.2f}s)  cues: " + ', '.join(f'{n} {t:.2f}' for (h, t), n in zip(b['A'][1:-1], b['names'])) + '\n')
    f.write('\n'.join(log) + f'\nend {end:.2f}s\n')
print(open(os.path.join(d, 'timeline.txt')).read())
