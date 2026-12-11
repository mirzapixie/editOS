#!/usr/bin/env python3
"""align_vo.py — put word times on a real VO take (ElevenLabs etc.) with no speech model.
Renders the same script with Kokoro (vo_tts.py), then DTW-aligns MFCCs of the guide onto the real take and moves
every word onset across. usage: python3 -I align_vo.py script.txt real_vo.(mp3|wav) out_dir [--voice am_michael]
Writes out_dir/words.json (onsets on the real take) and out_dir/guide/ (the Kokoro guide)."""
import sys, os, json, subprocess, numpy as np, librosa
a = sys.argv[1:]; script, real, out = a[0], a[1], a[2]
here = os.path.dirname(os.path.abspath(__file__)); g = os.path.join(out, 'guide')
subprocess.run([sys.executable, '-I', os.path.join(here, 'vo_tts.py'), script, g] + a[3:], check=True)
SR, HOP = 16000, 160
def feat(p):
    y, _ = librosa.load(p, sr=SR); m = librosa.feature.mfcc(y=y, sr=SR, n_mfcc=20, hop_length=HOP)
    m = (m - m.mean(1, keepdims=True)) / (m.std(1, keepdims=True) + 1e-6); return m
A, B = feat(os.path.join(g, 'vo.wav')), feat(real)
D, wp = librosa.sequence.dtw(X=A, Y=B, metric='cosine', subseq=False); wp = wp[::-1]
ga, rb = wp[:, 0] * HOP / SR, wp[:, 1] * HOP / SR
def move(t): i = np.searchsorted(ga, t); i = min(i, len(rb) - 1); return float(rb[i])
W = json.load(open(os.path.join(g, 'words.json')))
for w in W: w['t'], w['e'] = round(move(w['t']), 3), round(move(w['e']), 3)
json.dump(W, open(os.path.join(out, 'words.json'), 'w'), indent=0); print('aligned', len(W), 'words')
