#!/usr/bin/env python3
"""Breakdown step 5: sound. The reference's SFX track is part of the edit: hits land on cuts and word swaps.

  python3 -I sfx.py probe <ref.mp4>
      voice or SFX only? Prints the share of energy in the speech band (300-3400 Hz) over time and the loudest hits
      (frame numbers): those are the SFX cues to match against the cut list. If the reel has no voice
      (palettes 3-6), the whole track is copied as is.
  python3 -I sfx.py copy <ref.mp4> <out.m4a> [--dur S]
      copy the reference audio, padded/trimmed to S seconds (our film length).
  python3 -I sfx.py check <ref.mp4 or wav> <ours.mp4 or wav> [--fps 30]
      cross-correlation of the two tracks: prints peak correlation and lag (ms and frames).
      Pass mark: correlation >= 0.95 at 0 ms (palettes 3-6 measured 0.999 at 0 ms). A lag means our cut is off by that much.
Needs ffmpeg and numpy.
"""
import argparse, subprocess, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('mode', choices=['probe', 'copy', 'check']); ap.add_argument('a'); ap.add_argument('b', nargs='?')
ap.add_argument('--dur', type=float); ap.add_argument('--fps', type=float, default=30); A = ap.parse_args()
SR = 16000
def pcm(src):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vn', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
if A.mode == 'copy':
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', A.a, '-vn', '-c:a', 'aac', '-b:a', '192k']
    if A.dur: cmd[6:6] = ['-af', f'apad=whole_dur={A.dur}', '-t', str(A.dur)]
    subprocess.run(cmd + [A.b], check=True); print('wrote', A.b)
elif A.mode == 'probe':
    x = pcm(A.a); hop = int(SR / A.fps); n = len(x) // hop
    if n == 0: raise SystemExit('no audio')
    fr = x[:n * hop].reshape(n, hop); spec = np.abs(np.fft.rfft(fr * np.hanning(hop), axis=1)) ** 2; fq = np.fft.rfftfreq(hop, 1 / SR)
    tot = spec.sum(1) + 1e-12; speech = spec[:, (fq > 300) & (fq < 3400)].sum(1) / tot
    rms = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    flat = np.exp(np.log(spec[:, 1:] + 1e-12).mean(1)) / (spec[:, 1:].mean(1) + 1e-12)  # spectral flatness: noise-like hits are high
    loud = rms > rms.max() - 30
    print(f'{n} frames, peak {rms.max():.1f} dB, speech-band share {np.median(speech[loud]):.2f}, flatness {np.median(flat[loud]):.2f} (on loud frames)')
    print('voice or tonal sound in the speech band: listen, or split stems (demucs) before copying' if np.median(speech[loud]) > .6 and np.median(flat[loud]) < .05 else 'probably SFX/music only: confirm by ear or with a vocal-stem split, then copy the track')
    on = np.maximum(np.diff(rms, prepend=rms[0]), 0); hits = [i for i in np.argsort(-on)[:40] if on[i] > 6]
    print('hits (frame: +dB):', ' '.join(f'f{i}:{on[i]:.0f}' for i in sorted(hits)))
else:
    r, o = pcm(A.a), pcm(A.b); n = 1 << int(np.ceil(np.log2(len(r) + len(o))))
    c = np.fft.irfft(np.fft.rfft(r, n) * np.conj(np.fft.rfft(o, n)), n); c = np.concatenate([c[-len(o) + 1:], c[:len(r)]])
    k = int(np.argmax(np.abs(c))); lag = k - (len(o) - 1); peak = c[k] / (np.linalg.norm(r) * np.linalg.norm(o) + 1e-12)
    print(f'correlation {peak:.3f} at {lag / SR * 1000:+.0f} ms ({lag / SR * A.fps:+.1f} frames)  ->', 'PASS' if peak >= .95 and abs(lag / SR) < .5 / A.fps else 'CHECK')
