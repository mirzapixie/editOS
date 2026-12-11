"""Transcribe a clip into pause-bounded chunks with start/end times (Whisper small via sherpa-onnx, CPU).
Usage: python3 transcribe.py <clip.mp4> <workdir> [language=en]
Writes <workdir>/chunks.json and prints a CH = [...] literal to paste into the edit script and CORRECT BY HAND
(names, numbers, mis-hearings). Word times are later spread across each chunk, so short chunks = tighter captions.
Needs: pip install sherpa-onnx soundfile numpy ; ffmpeg. Model (~375 MB) is fetched once from GitHub releases."""
import sys, os, json, subprocess, tarfile, urllib.request
import numpy as np, soundfile as sf
clip, work = sys.argv[1], sys.argv[2]; lang = sys.argv[3] if len(sys.argv) > 3 else "en"
os.makedirs(work, exist_ok=True); wav = os.path.join(work, "a16k.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", clip, "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
MD = os.environ.get("EDITOS_MODELS", os.path.expanduser("~/.cache/editos")); M = os.path.join(MD, "sherpa-onnx-whisper-small")
if not os.path.exists(os.path.join(M, "small-encoder.int8.onnx")):
    os.makedirs(MD, exist_ok=True); tb = os.path.join(MD, "small.tar.bz2")
    urllib.request.urlretrieve("https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2", tb)
    tf = tarfile.open(tb)
    try: tf.extractall(MD, filter="data")
    except TypeError: tf.extractall(MD)
    os.remove(tb)
import sherpa_onnx
x, sr = sf.read(wav, dtype="float32")
hop = int(sr * 0.01); e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2) + 1e-12) for i in range(0, len(x) - hop, hop)])
thr = max(np.percentile(e, 15) * 2.2, e.max() * 0.03); sp = e > thr
segs = []; i = 0; n = len(sp)
while i < n:
    if sp[i]:
        j = i; gap = 0; last = i
        while j < n:
            if sp[j]: last = j; gap = 0
            else: gap += 1
            dur = (j - i) * 0.01
            if (gap >= 9 and dur > 0.5) or (gap >= 5 and dur > 2.2) or dur > 4.5: break
            j += 1
        segs.append((max(0, i - 2) * 0.01, (last + 3) * 0.01)); i = max(j, last + 1)
    else: i += 1
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M + "/small-encoder.int8.onnx", decoder=M + "/small-decoder.int8.onnx", tokens=M + "/small-tokens.txt", language=lang, task="transcribe", num_threads=2)
out = []; pad = np.zeros(1600, np.float32)
for a, b in segs:
    if b - a < 0.12: continue
    st = rec.create_stream(); st.accept_waveform(sr, np.concatenate([pad, x[int(a * sr):int(b * sr)], pad])); rec.decode_stream(st)
    out.append((round(float(a), 2), round(float(b), 2), st.result.text.strip()))
rms = lambda a, b: float(20 * np.log10(np.sqrt(np.mean(x[int(a * sr):int(b * sr)] ** 2)) + 1e-9)); avg = float(np.mean([rms(a, b) for a, b, _ in out]))
json.dump({"chunks": out, "pauses_over_0.2s": [(out[k][1], round(float(out[k + 1][0] - out[k][1]), 2)) for k in range(len(out) - 1) if out[k + 1][0] - out[k][1] >= 0.2],
           "loudest_chunks": [(a, round(rms(a, b) - avg, 1), t) for a, b, t in sorted(out, key=lambda c: -rms(c[0], c[1]))[:6]]}, open(os.path.join(work, "chunks.json"), "w"), indent=1, ensure_ascii=False)
print("CH = [" + ",\n      ".join(f"({a},{b},{json.dumps(t, ensure_ascii=False)})" for a, b, t in out) + "]")
print("\nFull text:", " ".join(t for _, _, t in out))
