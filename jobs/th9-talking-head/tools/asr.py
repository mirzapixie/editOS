import sys, json
from faster_whisper import WhisperModel
m = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='/home/user/.cache/fw')
import soundfile as sf
x, sr = sf.read(sys.argv[1].replace('voice.wav','transcript/a16k.wav'), dtype='float32')
segs, info = m.transcribe(x, language='ml', word_timestamps=True, beam_size=5, condition_on_previous_text=False, vad_filter=True)
out = []
for s in segs:
    out.append({'start': round(s.start, 2), 'end': round(s.end, 2), 'text': s.text.strip(), 'words': [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for w in s.words or []]})
    print(round(s.start, 2), round(s.end, 2), s.text.strip(), flush=True)
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
