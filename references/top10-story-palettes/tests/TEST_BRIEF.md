# Brief for each palette test worker (rN = r01..r10)

Goal: prove the palette JSON can generate a NEW video in its style without watching the reference. Test it, don't flatter it.
Work only in /mnt/project-files/top10_story_palettes/tests/rN/ (network mount: trailing slashes, never search the whole /mnt/project-files, re-read files ~10 s after writing). Heavy temp work (frames, wav) goes in /tmp/rN_*.
Inputs: ../../rN/palette.json and ../../rN/PALETTE.md (the ONLY style source you build from). You may look at ../../rN/director/sheets/*.jpg ONLY at the end, for the side-by-side style check.
Harness: tests/harness/ (render.mjs, measure.py, README.md). TTS: piper, `python3 -m piper -m tests/tts/en_US-ryan-high.onnx --length-scale X -f out.wav` (stand-in for ElevenLabs; tune length-scale to hit the palette WPM ±10 %). Word times: faster-whisper (`from faster_whisper import WhisperModel`; pass a numpy float32 16 kHz array decoded with ffmpeg, NOT a file path).

Steps
1. story.json: write the test story on the topic you were given, filling the palette's fill-in-the-blank beat templates (same beat roles, word budgets, hero words, hook template). Palettes with no VO: write the visual beats + any on-prop text.
2. VO (voiced palettes only): generate with piper, measure WPM; get word times; set every beat/shot time from the word times (cut on the first word of each sentence, per the palette).
3. stage.html: canvas 1080x1920, window.DURATION, window.renderFrame(t) pure function of t. Use ONLY palette.json values: beat timings/shares, scene_rhythm, colours + colour arc, fonts (load real Google Fonts woff2 if reachable from fonts.gstatic.com, else closest local font; say which), type sizes, in/out animations, easing/overshoot, camera moves, transitions and their frequency, frame rate (on twos etc.). Imagery: procedural vector stand-ins (silhouettes, shapes, textures drawn in canvas) labelled small "placeholder" where the palette needs generated art. Keep it honest: no copying the reference's frames.
4. Render with the harness (step 2 for on-twos palettes), mux VO if any (ffmpeg, -shortest, loudness ~-16 LUFS) -> tests/rN/test_rN.mp4. Make tests/rN/sheet.jpg (contact sheet, 2 fps, 6 cols).
5. Measure: harness/measure.py -> tests/rN/measure.json. Also check: hook (subject/question on screen by when? first cut when?), turning point position %, WPM, sentence length, type sizes, colour arc (turn darkest?), transitions per minute, any rule in dos/donts.
6. Look at your sheet next to the reference sheets: does it read as the same style family? Be specific.
7. tests/rN/TEST_REPORT.md (≤ 60 lines):
   - Verdict: PASS / PASS WITH FIXES / FAIL, in one line
   - Table: Check | Palette value | Test video | OK?
   - What the JSON was missing or ambiguous to build from (each item = a concrete field to add or fix), and apply SMALL fixes directly to ../../rN/palette.json (keep it valid JSON; list every change in the report under "Palette fixes applied")
   - What can't be tested without generated art (Flow asset list: name, prompt one-liner, cut-out or plate)
Final reply (≤150 words): verdict, 3 key numbers vs palette, fixes applied, Flow assets needed.
