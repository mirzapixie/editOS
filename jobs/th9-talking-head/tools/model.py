"""Palette 9 product: the module model, shared by timeline.py, sfx.py, storyboard.py and cutcheck.py.
Must match the stage (palettes/talking-head-edit-9/stage.html: MOD, mapRef, capRef, buildState)."""
FPS = 30
MOD = {'hook': dict(r=(0, 87), h=64, t=0, s='A'), 'focus': dict(r=(88, 112), h=16, t=9, s='A'), 'page': dict(r=(113, 187), h=67, t=5, s='B'),
       'promise': dict(r=(188, 235), h=25, t=8, s='C'), 'object': dict(r=(236, 293), h=25, t=8, s='D'),
       'stack': dict(r=(384, 423), h=30, t=0, s='E'), 'cta': dict(r=(464, 500), h=29, t=0, s='E'), 'captions': dict(s='E')}
# what each module needs on screen (words), its shortest sensible length, and what it is for in the story
NEEDS = {
 'hook':     dict(words=['your', 'skill', 'is1', 'becoming', 'irrelevant'], min=48, job='Stop the scroll: a short claim (2 small words + 1 yellow keyword, then 2 small words + 1 yellow keyword). Teal arrow points at it.'),
 'focus':    dict(words=['is2', 'matters'], min=25, job='Reframe: the arrow dives to the face, a box frames it, the world goes grey; 1 + 2 yellow words. Ends in the light-burn.'),
 'page':     dict(words=['thats', 'why', 'list', 'card1'], min=60, job='Who / why: a big black headline + a small line, a photo card, a line drawn to a 3-item list.'),
 'promise':  dict(words=['crystal', 'clear', 'card2'], min=36, job='The promise: two huge black words after a 90-degree whip-rotate, a second photo card.'),
 'object':   dict(words=['object'], min=45, job='A visual metaphor of the key verb (an object placed by a hand, e.g. a chess pawn for "position"), brush stroke. Ends in the light streak.'),
 'captions': dict(words=[], min=20, job='The spoken line as 1-2 word captions in Difference ink, glide-punch camera.'),
 'stack':    dict(words=['stack1'], min=36, job='A stacked phrase: 3 small words on a line, 1 big word, 1 word under it (5 entries).'),
 'cta':      dict(words=['stack2'], min=30, job='The last line: small words right, 1 big word, 1 grey word (3 entries). Hold to the end.')}
PAGE = lambda m: MOD[m]['s'] in 'BCD'
SEGS = [(0, 63), (64, 112), (113, 187), (188, 235), (236, 293), (294, 369), (370, 402), (403, 465), (466, 500)]
def seg_of(r):
    for i, (a, b) in enumerate(SEGS):
        if a-.5 <= r <= b+.5: return i
    return -1
def map_ref(md, loc, n):
    r0, r1 = md['r']; R = r1-r0+1
    if n <= md['h']+md['t']+1: return r0+loc*(R-1)/max(1, n-1)
    if loc < md['h']: return r0+loc
    if loc >= n-md['t']: return r1-(n-1-loc)
    u = (loc-md['h'])/max(1, n-md['t']-md['h']); return r0+md['h']+u*((r1-md['t'])-(r0+md['h']))
ECYC = [(370, 402), (403, 465), (466, 500), (330, 369)]
def cap_ref(loc, entry):
    segs = [(294, 369)] if entry else [(330, 369)]; k = 0
    while sum(b-a+1 for a, b in segs) <= loc+1: segs.append(ECYC[k % len(ECYC)]); k += 1
    for a, b in segs:
        n = b-a+1
        if loc < n: return a+loc
        loc -= n
    return 330
def state(TL):
    """per output frame: dict(i, m, r, s, burn, streak) exactly like the stage's buildState (without cameras)"""
    out = []; N = TL[-1]['b']+1
    for F in range(N):
        i = next(k for k, b in enumerate(TL) if b['a'] <= F <= b['b']); b = TL[i]; md = MOD[b['m']]; loc = F-b['a']; n = b['b']-b['a']+1
        prev = TL[i-1] if i > 0 else None; nxt = TL[i+1] if i+1 < len(TL) else None
        r = cap_ref(loc, bool(prev and PAGE(prev['m']))) if b['m'] == 'captions' else map_ref(md, loc, n)
        o = dict(i=i, m=b['m'], r=r, s=md['s'], burn=-1, streak=-1)
        if md['s'] in 'AE':
            if nxt and PAGE(nxt['m']) and b['m'] != 'focus' and loc >= n-9: o['burn'] = 104+(loc-(n-9))
            elif b['m'] == 'focus' and r >= 104: o['burn'] = r
            if prev and PAGE(prev['m']) and loc < 6: o['streak'] = 294+loc
        elif nxt and not PAGE(nxt['m']) and loc >= n-6: o['streak'] = 288+(loc-(n-6))
        if b['m'] == 'object' and r >= 288 and o['streak'] < 0: o['streak'] = r
        out.append(o)
    return out
def check(TL):
    """rules a timeline must keep; returns a list of problems (empty = fine)"""
    bad = []
    for k, b in enumerate(TL):
        if b['m'] not in MOD: bad.append(f"beat {k+1}: unknown module {b['m']}"); continue
        n = b['b']-b['a']+1
        if n < NEEDS[b['m']]['min']: bad.append(f"beat {k+1} ({b['m']}): {n} frames, needs at least {NEEDS[b['m']]['min']} (its moves would be squeezed)")
        if k and TL[k-1]['b']+1 != b['a']: bad.append(f"beat {k+1}: does not start right after beat {k}")
        if b['m'] in ('promise', 'object'):
            j = k-1
            while j >= 0 and TL[j]['m'] in ('promise', 'object') and TL[j]['m'] != b['m']: j -= 1
            ok = j >= 0 and TL[j]['m'] in ('page', 'promise') and (b['m'] == 'object' or TL[j]['m'] == 'page')
            if not ok: bad.append(f"beat {k+1} ({b['m']}): must follow a page (promise) or a page/promise (object) in the same act")
    if TL and TL[0]['a'] != 0: bad.append('the first beat must start at frame 0')
    return bad
