# Run a new film (idea → MP4), retro-collage

Work in the cloud / project folder (the Mac disk is nearly full). Paths are relative to `styles/retro-collage/`.

1. **Idea → script.** Copy `SCRIPT_TEMPLATE.md` into `films/<job>/script.txt`, write the 15 lines, keep the cue tags.
2. **Slots.** Copy `idea.template.json` → `films/<job>/idea.json`, fill the on-screen words (CAPS for poster type).
3. **VO.**
   - Draft / test voice (offline):  `python3 -I tools/vo_tts.py films/<job>/script.txt films/<job>/vo`
     (needs `pip install kokoro-onnx soundfile` and the two Kokoro files from github.com/thewh1teagle/kokoro-onnx
     releases in /tmp/models).
   - Final voice: paste the script (tags removed: `sed 's/{[^}]*}//g'`) into ElevenLabs, house voice
     "Jon – Social Media & Ads", speed 1.0, then
     `python3 -I tools/align_vo.py films/<job>/script.txt films/<job>/vo_final.mp3 films/<job>/vo`
     (DTW against a Kokoro guide; tested on the v3 VO: median 0.1 s from the hand-set hits).
4. **Spec.** `python3 -I tools/compile_spec.py films/<job>/idea.json films/<job>/vo/words.json films/<job>/spec.js`
   Read the WARN lines: a squeezed move means two cue words are too close; move a tag or add a word.
5. **Check stills** at each hit: `node engine/render.mjs engine/film.html out/stills --spec films/<job>/spec.js --frames 1.2,3.4,...`
6. **Render:** `node engine/render.mjs engine/film.html out --spec films/<job>/spec.js --fps 30` (≈8 min / 40 s on 4 cores)
   then mux: `ffmpeg -i out/video.mp4 -i <vo> -filter_complex "[1:a]apad" -c:v copy -c:a aac -b:a 192k -shortest film.mp4`
7. **Compare** with v3: `python3 -I tools/compare_cues.py films/v3/spec.js films/<job>/spec.js <v3.mp4> <film.mp4> out/compare`
   → stills sheet at every cue (same wow moment, v3 vs new) + side-by-side video.
8. Stops for Sarath: script + slots, the cue sheet, the full preview.

Never: a real person's face, a hand-drawn logo, a caption pill (v3 has none), a 16 fps hold.
