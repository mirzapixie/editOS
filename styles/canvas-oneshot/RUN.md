# Run a new film (topic → MP4), canvas-oneshot

Paths are relative to `styles/canvas-oneshot/`. Work in the cloud copy.

1. **Order.** `python3 -I tools/shuffle.py "<topic>" --save films/<job>` → `order.json` + the script skeleton
   (each block's v4 line with its `{cue}` tags). Use `--n 8` for a shorter film, `--seed N` to draw again.
2. **Script.** Write `films/<job>/script.txt`: one line per block, in that order, keep every cue tag on the word
   that should hit it (the hit words are what appears on screen). Words in a block must keep the cue order.
3. **Slots.** `films/<job>/idea.json`: `text` (on-screen words per slot, CAPS where v4 has caps), `glyphs`
   (16 small topic words for the glyph walls), `img_src` (engine slot → `src/file.jpg`). Copy `films/heard-first/idea.json`.
4. **Pictures.** Google Flow (the user's browser) from a prompt list like `films/heard-first/src/PROMPTS.md`, saved
   into `films/<job>/src/`. Then `python3 -I tools/prep_assets.py films/<job>` (cut-outs get their background removed).
5. **VO.** Draft: `python3 -I tools/vo_tts.py films/<job>/script.txt films/<job>/vo --voice af_heart --speed 0.88`
   (Kokoro, offline; models in /tmp/models). Final: ElevenLabs house voice (Tara for this style), then
   `python3 -I tools/align_vo.py films/<job>/script.txt <take.mp3> films/<job>/vo --voice af_heart`.
6. **Spec.** `python3 -I tools/compile_spec.py films/<job>` → `spec.js`, `vo_film.wav`, `timeline.txt`.
   Read the WARN lines: a block shorter than 70 % of its v4 length plays its moves fast; slow the read or add words.
7. **Stills.** `node engine/render.mjs engine/stage.html out/stills --spec films/<job>/spec.js --frames 1.2,3.4,…`
8. **Render.** `bash tools/render_film.sh films/<job> out/<job>.mp4 4` (4 parallel chunks, joins them, muxes `vo_film.wav`).
9. **History.** Add the film to `films/HISTORY.json` (`{"topic","order","theme"}`) so the next draw avoids it.
10. Stops for Sarath: order + script, the stills sheet, the full preview.

Never: invent a layout, retime a move, a real person's face, a hand-drawn logo.
