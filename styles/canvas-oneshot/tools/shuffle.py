#!/usr/bin/env python3
"""shuffle.py: draw a fresh block order for a new topic, so no two canvas-oneshot films look alike.
usage: python3 -I shuffle.py "<topic>" [--n 9] [--seed 7] [--history films/HISTORY.json] [--save <film_dir>]
Rules (the story still has to work):
  * the CTA block is always last; the opener must be a block marked open
  * an 'answer' block (s7) comes after a 'problem' or 'claim' block
  * s9b ("Not one that just X") is always followed directly by s10 ("but one that A, B, C")
  * the dark world (s4) never sits right next to the CTA (both dark)
  * every join connects like the reference: the way a block leaves is the way the next one arrives (blocks.json entry/exit)
  * one theme for the whole film (default black-gold; --theme goldwhite drops the black s4 world)
Variety against every film in HISTORY.json: a different opener, few shared neighbour pairs, blocks in new positions. 4000 candidate orders are scored; the best one wins.
Prints the order, the theme and a script skeleton (the v4 line of each block, with its cue tags) to rewrite for the topic."""
import sys, json, os, random, hashlib, itertools
here = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]
opt = lambda k, d: a[a.index(k) + 1] if k in a else d
topic = a[0]; B = json.load(open(os.path.join(here, 'blocks.json'))); B.pop('_about')
deck = [k for k in B if k != 'cta']
n = int(opt('--n', '9')); n = max(5, min(len(deck), n))
seed = int(opt('--seed', str(int(hashlib.sha1(topic.lower().encode()).hexdigest()[:8], 16))))
hist_p = opt('--history', os.path.join(here, '..', 'films', 'HISTORY.json'))
H = json.load(open(hist_p)) if os.path.exists(hist_p) else []
past = [h['order'] for h in H] + [['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9a', 's9b', 's10', 'cta']]   # the v4 film itself counts
rnd = random.Random(seed)
theme = opt('--theme', 'gold')   # ONE theme and one colour for the whole film (Sarath 2026-12-06); black-gold by default
def ok(o):
    if not B[o[0]].get('open'): return False
    for i, k in enumerate(o):
        if B[k].get('pair_next') and (i + 1 >= len(o) or o[i + 1] != B[k]['pair_next']): return False
        if B[k]['role'] == 'answer' and not any(B[j]['role'] in ('problem', 'claim') for j in o[:i]): return False
    if o[-2] == 's4': return False
    for x, y in zip(o, o[1:]):   # camera hand-off: one canvas, the move out of x is the move into y
        ex, en = B[x]['exit'], B[y]['entry']
        if not (ex == 'free' or en in ('any', 'zoom') or ex == en): return False
    if theme == 'goldwhite' and 's4' in o: return False   # s4 is a black world: it would break a gold-white film's single theme
    return True
def score(o):
    s = 0; pairs = set(zip(o, o[1:]))
    for p in past:
        pp = set(zip(p, p[1:])); s -= 6 * (o[0] == p[0]) + 2.5 * len(pairs & pp)
        pos = {k: i / len(p) for i, k in enumerate(p)}; s += sum(abs(i / len(o) - pos[k]) for i, k in enumerate(o) if k in pos)
        s -= 3 * (o[:3] == p[:3])
    return s + rnd.random() * .5
best = None
for _ in range(20000):
    body = rnd.sample(deck, n)
    if 's9b' in body and 's10' not in body: body[body.index('s9b')] = 's10' if 's10' not in body else body[body.index('s9b')]
    if 's9b' in body:   # glue the pair
        body.remove('s10'); body.insert(body.index('s9b') + 1, 's10')
    o = body + ['cta']
    if len(set(o)) != len(o) or not ok(o): continue
    sc = score(o)
    if best is None or sc > best[0]: best = (sc, o)
order = best[1]
print(f'topic: {topic}\nseed: {seed}\ntheme: {theme}\norder: {" > ".join(order)}\n')
print('# script skeleton: rewrite each line for the topic; keep every {cue} tag on the word that should hit it')
for k in order:
    print(f'\n# [{k}] {B[k]["name"]} ({B[k]["role"]}): {B[k]["look"]}\n# slots: {B[k]["slots"]}\n{B[k]["line"]}')
if '--save' in a:
    d = opt('--save', ''); os.makedirs(d, exist_ok=True)
    json.dump({'topic': topic, 'seed': seed, 'theme': theme, 'order': order}, open(os.path.join(d, 'order.json'), 'w'), indent=1)
    print(f'\nsaved {d}/order.json')
