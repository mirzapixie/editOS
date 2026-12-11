---
name: editos-pipeline
description: Edit raw footage with the editOS 5-step pipeline (brand rulebook from 3 references, rough cut + audio leveling, Preview Studio notes loop, motion graphics + SFX on command, render only on "render"). Use when Sarath gives raw footage to edit, says "editOS", or asks to continue an edos project.
---

# editOS: the editor skill (5-step pipeline)

Home: the editOS repo clone (on the Mac: `~/editing/editOS`). Command line: `~/editing/editOS/bin/edos <command>` (run `edos -h` for the list).
Everything is local: ffmpeg 9 + ffprobe in `editOS/bin`, Python libs in `editOS/.venv` (faster-whisper, pydub,
OpenCV, pyloudnorm, soundfile, numpy, Pillow), Whisper models cache in `editOS/.models`, SFX from `earshot`.

The point of editOS is **few tokens**: the timeline is a small JSON file, the person reviews in the browser Preview
Studio instead of watching renders, notes come back as compact JSON, and each fix patches only the segment it names.
Talk to Sarath in Malayalam with English technical words, short replies, result first.

## Folder layout
```
editOS/
  bin/edos, bin/ffmpeg, bin/ffprobe
  brand/rulebook.default.json      house rules template (VO −14 LUFS, effects ~8 dB under voice, banned BGM/whoosh…)
  brand/rulebook.json              made in step 1, machine rules (approved: true once Sarath says OK)
  brand/brand_sheet.md             made in step 1, the human-readable brand sheet
  brand/references/                ref1..3 videos, analysis.json, *_sheet_NN.jpg contact sheets, *_words.json
  projects/<job>/raw               raw footage (c1, c2 … after ingest)
  projects/<job>/work              timeline.json (THE edit), notes.json, notes/*.jpg, proxy/*.mp4, *_words.json
  projects/<job>/assets            B-roll, graphics clips, SFX, music used by this job
  projects/<job>/renders           small check clips only
  projects/<job>/exports           final renders (<job>_vN.mp4)
  studio/                          Preview Studio (server.py + index.html)
  tools/edos.py                    all commands
  library/{sfx,music,fonts}        shared assets
```

## Step 1 · Brand onboarding + rulebook (once per brand, redo when the style changes)
1. If `brand/rulebook.json` is missing or `approved` is false: ask Sarath for **3 reference videos** of the editing
   style he wants (files, or links you can download; Pinterest: the `v1.pinimg.com/.../720w.mp4`).
2. `edos refs ref1.mp4 ref2.mp4 ref3.mp4` → measures each: duration, size/fps, cut times, avg shot length, cuts/min,
   6-colour palette (pixel k-means), loudness (LUFS / true peak), words per minute, and makes contact sheets every 0.5 s.
3. **Look at the contact sheets** (and full-fps frames around cuts when a transition matters) to read what numbers
   cannot: caption font/size/case/position/animation, typography, transitions, B-roll style, graphics, grade, textures.
   Follow the house reference rules: study every animation at real frames, measure colours on pixels, copy, don't invent.
4. Interview Sarath briefly, only for what the references don't answer (brand name/handle, language of captions,
   music taste, logo/CTA, words to never use). One short message, max 5 questions.
5. Write `brand/brand_sheet.md` (pacing, cuts, captions, type, palette with hex, transitions, motion graphics, sound,
   do/don't, with the reference timestamps that prove each rule) and `brand/rulebook.json` (copy the default, fill
   every value, `version` +1). **Send both and wait for approval.** On OK set `"approved": true`.

## Step 2 · Rough cut + audio leveling (no heavy render)
Only after the rulebook is approved and raw footage is in.
1. `edos new <job>` → `edos ingest <job> <files…>`
2. `edos roughcut <job> [--lang ml|en] [--model small|medium|large-v3]` → word-timed transcript, then removes pauses
   longer than `pacing.max_pause_s`, filler words (`cuts.fillers`), and bad takes (a phrase whose first words are
   repeated by the next phrase = earlier take dropped). Writes `work/timeline.json` (segments + removed ranges).
   Malayalam: use `--model medium` or `large-v3` (first run downloads the model) and check the words; captions are
   Manglish by default.
3. `edos level <job>` → voice chain + two-pass loudnorm to `audio.voice_lufs` per source, 640p leveled proxies.
4. Read the cut summary (counts + `edos captions <job>`), fix obvious transcript errors, then go to step 3.
   Do **not** render an MP4 here.

## Step 3 · Preview Studio (token-saving review loop)
1. Start it in the background: `edos studio <job>` (http://127.0.0.1:8765, opens the browser). It plays the proxy
   **through the timeline** (skips the cuts live, double-buffered), with captions, overlays, SFX and music drawn in
   the browser. Nothing is rendered.
2. Sarath pauses on a frame, presses **N** (or "Mark & note"), circles the spot, writes the change, saves.
   Each note stores timeline time, segment id, source time, the circle box (0–1 coords) and a small JPG of the frame.
3. When he says notes are ready: `edos notes <job>` (compact list). Open a note's JPG only if the text is not enough.
4. Fix each note by patching **only its segment**:
   - timing: `edos seg <job> s012 --trim-start 0.2` / `--trim-end 0.15` / `--in 12.40 --out 15.10`
   - remove / bring back: `--drop` / `--restore`
   - caption text: `--caption "new words"` (`''` = no caption), or fix the word in that segment's `words`
   - overlays / SFX / music: edit only that entry in `timeline.json` (`overlays[]`, `sfx[]`, `music`)
   then `edos resolve <job> n003 "what changed"`. The Studio reloads by itself and shows the new version.
5. If a fix needs proof, `edos render <job> --check s012` (small clip of that segment ±1 s), never the whole edit.
6. Loop until Sarath approves the rough cut.

## Step 4 · Motion graphics + sound design (only on Sarath's command)
1. Wait for his word ("add graphics", "next step"…). Then build from `brand_sheet.md`:
   - kinetic captions: rulebook `captions` (font, size, colour, words per group, animation)
   - B-roll / graphics: `overlays[]` entries `{id,type:image|video|callout|text,file,t0,t1,x,y,w}` in timeline time.
     Every B-roll shows what the words say. Complex motion (3D type, UI motion, camera moves, keyframed animation) is built in
     Effects Craft; simple graphics with HyperFrames/Remotion; either way as a clip (`assets/*.mov|.webm|.mp4`) and placed as a `video` overlay.
   - SFX: `sfx[]` `{id,t,file,gain_db}`; make sounds with `earshot sfx render <id> -o assets/x.wav` (whooshes on
     transitions, risers before reveals, hits on hero words). Never the banned BGM ("Late Night Build") or fs830856.
   - music: `music: {file, gain_db}`; ducks under the voice (sidechain), voice always reads first
     (effects bus ~8 dB under the VO).
2. Bump `stage` to `"graphics"`, tell Sarath to review in the Studio (it updates live). Same note loop as step 3.

## Step 5 · Final export (only on "render")
Only when Sarath says **"render"** (or clearly confirms he is happy):
`edos render <job> --final` → full resolution (rulebook `format`, default 1080×1920 30 fps, H.264 CRF 18) from the
original footage: cuts, captions (ASS), overlays, SFX, ducked music, voice at −14 LUFS / −1.5 dBTP. It prints the
measured loudness. Reply with the file path (`projects/<job>/exports/<job>_vN.mp4`) and send the file.

## Rules
- Never skip a step or an approval: rulebook OK → rough cut OK → graphics on command → render on "render".
- Never render the whole edit before step 5. Check clips only for single segments.
- Read `edos notes` / `edos status` output instead of whole JSON files; patch, don't rewrite.
- House rules from memory still apply (Manglish captions, VO script approval before any TTS, preview before QA,
  camera never static in motion edits, banned BGM/SFX, Instagram 1080p export unless 4K is asked).
- When the job is a **reference recreation** (not raw footage), use the Editing Director method
  (`director/MASTER_PROMPT.md`, `director/SKILL.md`, `skills/breakdown/`): 10 sections, measured curves, Flow
  cut-outs made by Claude, same rigging, camera and textures as the reference.
