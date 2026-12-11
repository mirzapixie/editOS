"""Voice + restrained sound effects -> final mp4.
Usage: python3 mix.py <clip.mp4> <video_noaudio.mp4> <cues.json> <kit_dir> <final.mp4> [--music track.wav --music-db -24]
cues.json: [{"t": 15.17, "sound": "hit", "gain_db": -13, "purpose": "old way crossed out"},            # a kit role, placed by its measured onset
            {"t": 16.66, "sound": "whoosh.short", "gain_db": -16, "align": "peak", "purpose": "..."},  # peak lands on t (use for whooshes)
            {"t": 61.45, "file": "riser.wav", "gain_db": -18, "align": "peak", "purpose": "..."}]      # any wav in kit_dir; align peak|start
kit_dir: output of scripts/setup_audio.sh (earshot kit with kit.lock.json, plus riser.wav / glitch.wav).
Dialogue is loudness-normalised to -16 LUFS and always wins: effects sit 12-20 dB under it, the mix is peak-limited to -1 dBFS."""
import sys, os, json, subprocess, numpy as np, soundfile as sf
clip, video, cues_p, kit, final = sys.argv[1:6]; rest = sys.argv[6:]
music = rest[rest.index("--music") + 1] if "--music" in rest else None; mdb = float(rest[rest.index("--music-db") + 1]) if "--music-db" in rest else -24.0
work = os.path.dirname(os.path.abspath(final)); voice = os.path.join(work, "_voice.wav"); SR = 48000
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", clip, "-vn", "-af", "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", voice], check=True)
L = json.load(open(os.path.join(kit, "kit.lock.json")))["roles"]; v, _ = sf.read(voice, always_2d=True); n = len(v); fx = np.zeros((n, 2)); cnt = {}
def st(x): return np.repeat(x, 2, 1) if x.shape[1] == 1 else x
def add(x, s, g):
    s = max(0, s); e = min(n, s + len(x))
    if e > s: fx[s:e] += x[:e - s] * 10 ** (g / 20)
cues = json.load(open(cues_p))
for c in cues:
    if "file" in c:
        x, sr = sf.read(os.path.join(kit, c["file"]), always_2d=True); x = st(x)
        ref = int(np.argmax(np.abs(x[:, 0]))) if c.get("align", "start") == "peak" else 0; add(x, int(c["t"] * SR) - ref, c["gain_db"])
    else:
        r = L[c["sound"]]; i = cnt.get(c["sound"], 0); cnt[c["sound"]] = i + 1; tk = r["takes"][i % len(r["takes"])]
        x, sr = sf.read(os.path.join(kit, tk["file"]), always_2d=True); x = st(x)
        ref = tk["peak_s"] if c.get("align", r["align"]) == "peak" else tk["onset_s"]; add(x, int((c["t"] - ref) * SR), c["gain_db"])
out = v + fx
if music:
    m, msr = sf.read(music, always_2d=True); m = st(m); m = np.tile(m, (n // len(m) + 1, 1))[:n]; out += m * 10 ** (mdb / 20)
p = np.abs(out).max(); out = out / p * 0.89 if p > 0.89 else out
mixw = os.path.join(work, "_mix.wav"); sf.write(mixw, out, SR)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-i", mixw, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", final], check=True)
print(f"cues {len(cues)}  voice peak {np.abs(v).max():.2f}  fx peak {np.abs(fx).max():.2f}  pre-limit peak {p:.2f}  -> {final}")
