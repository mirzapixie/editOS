import sys, json, soundfile as sf, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='/home/user/.cache/fw')
x, sr = sf.read('transcript/a16k.wav', dtype='float32')
ch = json.load(open('transcript/chunks.json'))['chunks']
# merge sherpa chunks into ~4-8 s phrases
ph = []; 
for a, b, t in ch:
    if ph and b - ph[-1][0] < 7 and a - ph[-1][1] < 0.6: ph[-1][1] = b
    else: ph.append([a, b])
out = []
for a, b in ph:
    seg = x[int(max(0, a - .15) * sr):int((b + .15) * sr)]
    r = {}
    for task in ('transcribe', 'translate'):
        s, _ = m.transcribe(seg, language='ml', task=task, beam_size=5, condition_on_previous_text=False, temperature=0, without_timestamps=True)
        r[task] = ' '.join(z.text.strip() for z in s)
    out.append(dict(a=a, b=b, **r)); print(f"{a:6.2f}-{b:6.2f} | {r['transcribe']} | {r['translate']}", flush=True)
json.dump(out, open('transcript/ml_phrases.json', 'w'), ensure_ascii=False, indent=1)
