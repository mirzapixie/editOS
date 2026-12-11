#!/usr/bin/env python3
"""vo_tts.py — draft/test VO with exact word times (Kokoro, offline).
usage: python3 -I vo_tts.py script.txt out_dir [--voice am_michael] [--speed 1.0] [--models /tmp/models]
script.txt: one spoken phrase per line (blank line = longer pause; lines starting with # are comments).
Cue tags sit right before the word they hit: "{s4_hero}posting" or "{s10_logo}{end+3.3}O". Tags are not spoken.
Writes out_dir/vo.wav + words.json: [{"w": word, "t": onset_s, "e": end_s, "line": i, "cues": ["s4_hero", ...]}]  (onset from prefix synthesis: exact to ~20 ms)
For the real film, replace vo.wav with the ElevenLabs take and run align_vo.py to move these times onto it."""
import sys, json, os, re, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
a = sys.argv[1:]; src, out = a[0], a[1]
opt = lambda k, d: a[a.index(k) + 1] if k in a else d
voice, speed, mdir = opt('--voice', 'am_michael'), float(opt('--speed', '1.0')), opt('--models', '/tmp/models')
K = Kokoro(f'{mdir}/kokoro.onnx', f'{mdir}/voices.bin'); SR = 24000
def syn(s):
    x, sr = K.create(s, voice=voice, speed=speed, lang='en-us'); return np.asarray(x, np.float32)
def trim(x, th=.012):   # leading/trailing silence
    e = np.convolve(np.abs(x), np.ones(240) / 240, 'same'); idx = np.where(e > th)[0]
    return (idx[0], idx[-1] + 1) if len(idx) else (0, len(x))
lines = open(src).read().split('\n'); os.makedirs(out, exist_ok=True)
audio, words, t, li = [], [], 0.25, 0
audio.append(np.zeros(int(.25 * SR), np.float32))
for raw in lines:
    s = raw.strip()
    if s.startswith('#'): continue
    if not s: audio.append(np.zeros(int(.25 * SR), np.float32)); t += .25; continue
    tagged = s.split(); cues = [re.findall(r'\{([^}]*)\}', w) for w in tagged]
    toks = [re.sub(r'\{[^}]*\}', '', w) for w in tagged]; s = ' '.join(toks)
    full = syn(s); a0, a1 = trim(full); seg = full[a0:a1]
    on = []
    for i in range(len(toks)):   # onset of word i = trimmed length of the prefix before it
        if i == 0: on.append(0.0); continue
        p = syn(' '.join(toks[:i])); p0, p1 = trim(p); pre = (p1 - p0) / SR          # prefix: runs long (final lengthening)
        q = syn(' '.join(toks[i:])); q0, q1 = trim(q); suf = len(seg) / SR - (q1 - q0) / SR   # total − suffix: runs short
        on.append(min(max(0.0, (pre + suf) / 2), len(seg) / SR))
    on = list(np.maximum.accumulate(on)); dur = len(seg) / SR
    for i, w in enumerate(toks):
        words.append({'w': re.sub(r'^[^\w$%]+|[^\w%]+$', '', w), 'raw': w, 't': round(t + on[i], 3), 'e': round(t + (on[i + 1] if i + 1 < len(toks) else dur), 3), 'line': li, 'cues': cues[i]})
    audio.append(seg); gap = .32 if s[-1] in '.?!:' else .14
    audio.append(np.zeros(int(gap * SR), np.float32)); t += dur + gap; li += 1
audio.append(np.zeros(int(.6 * SR), np.float32))
sf.write(f'{out}/vo.wav', np.concatenate(audio), SR)
json.dump(words, open(f'{out}/words.json', 'w'), indent=0)
print('vo', round(sum(len(x) for x in audio) / SR, 2), 's,', len(words), 'words')
