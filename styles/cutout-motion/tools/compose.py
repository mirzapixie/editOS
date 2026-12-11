#!/usr/bin/env python3
"""compose.py — Cut-out motion graphics composer.
  plan : python3 compose.py plan  film.json            → film_dir/plan.json + plan.md (beats in order, cue tags, slots, example line)
  build: python3 compose.py build film.json            → film_dir/render.json + spec_*.js (after script.txt + vo/words.json exist)
film.json: {"title", "seed", "roles": ["hook","number",...,"cta"], "slots": {beat_id: {slot: value}}, "img": {beat_id: {key: path}}, "tail": 1.2}
Rules: no beat twice in a film, never the same world back to back, never 3 beats in a row from one engine,
and among 300 seeded candidates the one least like every earlier film in library/history.json wins (so no two films look alike)."""
import json, sys, os, random, re
HERE = os.path.dirname(os.path.abspath(__file__)); KIT = os.path.dirname(HERE)
LIB = json.load(open(os.path.join(KIT, 'library', 'beats.json')))['beats']; BY = {b['id']: b for b in LIB}
HIST = os.path.join(KIT, 'library', 'history.json')

def candidates(roles, rng):
    out = []
    def rec(i, chosen):
        if len(out) >= 1: return
        if i == len(roles): out.append(list(chosen)); return
        opts = [b for b in LIB if roles[i] in b['role'] and b['id'] not in chosen]; rng.shuffle(opts)
        for b in opts:
            if chosen and BY[chosen[-1]]['world'] == b['world']: continue
            if len(chosen) >= 2 and BY[chosen[-1]]['engine'] == BY[chosen[-2]]['engine'] == b['engine']: continue
            rec(i + 1, chosen + [b['id']])
    rec(0, []); return out[0] if out else None

def likeness(plan, hist):
    s = 0
    for h in hist:
        s += sum(1 for a, b in zip(plan, h) if a == b) * 2                       # same beat in the same slot
        pa = set(zip(plan, plan[1:])); s += len(pa & set(zip(h, h[1:]))) * 3     # same back-to-back pair
        s += len(set(plan) & set(h)) * .5                                        # same beat anywhere
    return s

def plan(cfg, d):
    hist = json.load(open(HIST)) if os.path.exists(HIST) else []
    rng = random.Random(cfg.get('seed', 1)); H = [h['plan'] for h in hist]; seen = {}
    for _ in range(300):
        p = candidates(cfg['roles'], rng)
        if p: seen[tuple(p)] = likeness(p, H)
    if not seen: sys.exit('no plan fits these roles: add beats or change the order')
    lo = min(seen.values()); pool = sorted(k for k, v in seen.items() if v <= lo + 2)   # every near-best plan; the seed picks one
    pick = list(random.Random(cfg.get('seed', 1) * 7919).choice(pool)); best = (seen[tuple(pick)], pick)
    p = best[1]; json.dump({'title': cfg.get('title'), 'seed': cfg.get('seed'), 'plan': p, 'likeness': best[0]}, open(os.path.join(d, 'plan.json'), 'w'), indent=1)
    md = [f"# Plan: {cfg.get('title')} (seed {cfg.get('seed')}, likeness to earlier films {best[0]})", '']
    for i, bid in enumerate(p):
        b = BY[bid]; md += [f"## {i+1}. {bid} ({b['engine']}, role {cfg['roles'][i]}, world {b['world']})", f"Wow: {b['wow']}",
              f"Cue tags in order: {' '.join('{'+c+'}' for c in b['cue_names'])}", f"Source line: `{b['example']}`"]
        if b['slots']: md.append('Text slots: ' + '; '.join(f'`{k}` {v}' for k, v in b['slots'].items()))
        if b['img']: md.append('Image slots: ' + '; '.join(f'`{k}` {v}' for k, v in b['img'].items()))
        md.append('')
    open(os.path.join(d, 'plan.md'), 'w').write('\n'.join(md)); print('\n'.join(md))

def build(cfg, d):
    P = json.load(open(os.path.join(d, 'plan.json')))['plan']; W = json.load(open(os.path.join(d, 'vo', 'words.json')))
    cue_t = {}
    for w in W:
        for c in w['cues']:
            m = re.match(r'^(.*?)([+-]\d+(?:\.\d+)?)?$', c); cue_t[m.group(1)] = round(w['t'] + float(m.group(2) or 0), 3)
    end_vo = max(w['e'] for w in W)
    starts = []
    for i, bid in enumerate(P):
        b = BY[bid]; sc = b['start_cue']
        if sc not in cue_t: sys.exit(f'script has no {{{sc}}} tag')
        starts.append(0.0 if i == 0 else round(cue_t[sc] - .10, 3))
    last = BY[P[-1]]; end = round(max(end_vo + cfg.get('tail', 1.2), starts[-1] + (last['house'][1] - last['house'][0])), 3)
    beats = []
    for i, bid in enumerate(P):
        b = BY[bid]; f0, f1 = starts[i], (starts[i + 1] if i + 1 < len(P) else end)
        slots = cfg.get('slots', {}).get(bid, {}); imgs = cfg.get('img', {}).get(bid, {})
        if b['engine'] == 'retro':
            s = b['start_cue']; idx = int(s[1:]); nxt = 'end' if idx == 10 else f's{idx+1}'
            cues = {s: f0, nxt: f1}
            for h in b['hits']:
                if h in cue_t: cues[h] = cue_t[h]
            nods = [w['t'] for w in W if f0 <= w['t'] < f1 and len(w['w']) > 3]
            spec = {'title': cfg.get('title'), 'end': end, 'cues': cues, 'beats': nods, 'text': slots,
                    'img': {k: os.path.relpath(os.path.abspath(os.path.join(d, v)), os.path.join(KIT, 'engine', 'retro')) for k, v in imgs.items()}}
            sp = os.path.join(d, f'spec_{bid}.js'); open(sp, 'w').write('window.SPEC = ' + json.dumps(spec, ensure_ascii=False, indent=1) + ';\n')
            from urllib.parse import quote
            beats.append({'id': bid, 'engine': 'retro', 'page': b['page'], 'query': '?spec=' + quote('file://' + os.path.abspath(sp)), 'f0': f0, 'f1': f1})
        else:
            h0, h1 = b['house']; A = [[h0, f0]]
            for h, ht in sorted(b['hits'].items(), key=lambda kv: kv[1]):
                n = f'{bid}.{h}'
                if n in cue_t and f0 < cue_t[n] < f1 and h0 < ht < h1: A.append([ht, cue_t[n]])   # a hit outside the beat's range is ignored
            A.append([h1, f1])
            sl = {'text': {k: v for k, v in slots.items() if not k.startswith('para')}, **{k: v for k, v in slots.items() if k.startswith('para')},
                  'img': {k: os.path.relpath(os.path.abspath(os.path.join(d, v)), os.path.join(KIT, 'engine', 'story')) for k, v in imgs.items()}}
            from urllib.parse import quote
            beats.append({'id': bid, 'engine': 'story', 'page': b['page'], 'query': '?slots=' + quote(json.dumps(sl, ensure_ascii=False)), 'f0': f0, 'f1': f1, 'anchors': A})
    # camera carry at every cut, mixed like the source films (≈60 % push-through, 25 % sideways whip, 15 % vertical whip)
    rs = random.Random(cfg.get('seed', 1) * 31); seams = []
    for i in range(1, len(beats)):
        own = BY[beats[i - 1]['id']].get('own_exit', False); k = rs.random()
        kind, dr = ('push', None) if own or k < .6 else ('slide', 'x' if k < .85 else 'y')
        seams.append({'t': beats[i]['f0'], 'kind': kind, 'dir': dr, 'skipOut': own})
    theme = cfg.get('theme', 'paper-red'); lut = os.path.join(KIT, 'themes', theme + '.cube')
    if not os.path.exists(lut): os.system(f"python3 {os.path.join(HERE, 'theme_lut.py')} {os.path.join(KIT, 'themes', 'themes.json')} {theme} {lut}")
    R = {'title': cfg.get('title'), 'fps': 30, 'end': end, 'vo': 'vo/vo.wav', 'theme': theme, 'lut': lut, 'seams': seams, 'beats': beats}
    json.dump(R, open(os.path.join(d, 'render.json'), 'w'), indent=1, ensure_ascii=False)
    for B in beats: print(f"{B['id']:12s} {B['f0']:6.2f} → {B['f1']:6.2f}  ({B['f1']-B['f0']:.2f}s, source {BY[B['id']]['house'][1]-BY[B['id']]['house'][0]:.2f}s)")
    if '--record' in sys.argv:
        hist = json.load(open(HIST)) if os.path.exists(HIST) else []
        hist.append({'title': cfg.get('title'), 'plan': P}); json.dump(hist, open(HIST, 'w'), indent=1)

if __name__ == '__main__':
    cmd, fj = sys.argv[1], sys.argv[2]; cfg = json.load(open(fj)); d = os.path.dirname(os.path.abspath(fj))
    {'plan': plan, 'build': build}[cmd](cfg, d)
