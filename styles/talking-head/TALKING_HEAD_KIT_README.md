# Talking head kit (v1.0)

One kit, two palettes. Each palette is an accepted talking-head edit turned into a preset: the cut, camera, type animation and look stay exactly as approved, and the words, colours and presenter footage are **slots**. Pick a palette, fill the slots, render. Everything is 9:16, 1080x1920, 30 fps, and takes real talking-head video.

| Palette | Id | The accepted edit | Length | Sound |
|---|---|---|---|---|
| **Talking head edit palette 1** | `talking-head-edit-1` | v0.2, Sarath avatar, blue-room clip. Violet studio look: speaker cut out, giant word behind him, word-timed captions, counter card, numbered cards, strike list, 3D object cutaway. 17 shots. | 59.1 s | his voice + SFX |
| **Talking head edit palette 2** | `talking-head-edit-2` | v3, Sarath avatar, blue-room clip, room mode. He keeps his real background; living-colour kinetic type, depth layers behind and in front of him, neon word, comment bubbles. 12 beats. | 19.2 s | his voice + SFX |
| **Talking head edit palette 3** | `talking-head-edit-3` | v1 for review, recreated frame for frame from Instagram reel DfWvqYMM7uA (10 sections), Sarath avatar in his own room (room mode; studio mode behind a white cube is a slot). Pixel-bitmap words in a black portal, white pixel jump, typed line, starburst, white brand card. | 6.77 s | reference SFX (the reel has no voice) |
| **Talking head edit palette 4** | `talking-head-edit-4` | v1 for review, recreated frame for frame from Instagram reel DgVOTNLs27H (6 sections), Sarath avatar in his own room (room mode). Violet card behind him, counting capsule, typed lines, spring/spin photo cards, one word at a time over radar rings. | 9.0 s | reference SFX (the reel has no voice) |

Both were accepted for the product on 2026-12-06. Their looks are unchanged here.

**Talking head edit palette 7 "Glow Glass"** (`talking-head-edit-7`, 21.7 s, his voice + SFX), accepted by Sarath on 2026-12-06: a new palette inspired by the editOS palette kit v0.1 (glow field and light source, timeline ruler, neon counter ring, glass 3D badge, glass waitlist bar, pixel-grid, light-leak and push-to-bloom transitions), on the Sarath avatar in his own room, big in frame, no box. Seven beats: hook (giant word behind the head), timeline, counter ring, struck search bar, 3D glass tiles, waitlist click, "comment CLONE". One accent colour. Sound: `python3 tools/sfx_talking_head_7.py palettes/talking-head-edit-7/sound/voice.wav palettes/talking-head-edit-7/audio.m4a`. Build history: `jobs/th-glow-glass/STATE.md`.

## Finished films

`final_renders/` holds the finished edit of each palette on the Sarath avatar, rendered by this kit:

- `talking-head-edit-palette-1_sarath.mp4` (59.1 s)
- `talking-head-edit-palette-2_sarath.mp4` (19.2 s)
- `talking-head-edit-palette-3_sarath.mp4` (6.77 s, v1 for review)
- `talking-head-edit-palette-4_sarath.mp4` (9.0 s, v1 for review)
- `talking-head-edit-palette-7_sarath.mp4` (21.7 s)

## Use it

Needs Node 18+, Playwright (`npm i playwright && npx playwright install chromium`) and ffmpeg.

```
node engine/serve.mjs                         # then open http://127.0.0.1:8080/  (the picker)
node engine/render.mjs talking-head-edit-1 --out film1.mp4
node engine/render.mjs talking-head-edit-2 --out film2.mp4
node engine/render.mjs talking-head-edit-3 --out film3.mp4
node engine/render.mjs talking-head-edit-4 --out film4.mp4
node engine/render.mjs talking-head-edit-2 --slots my.slots.json --out mine.mp4
node engine/render.mjs talking-head-edit-1 --frames 300:612:1200 --stills checks/     # a few stills
```

**Picker (`index.html`)**: choose a palette, watch the accepted render, switch to "Live with your edits", change any slot and see the real stage redraw, then "Download slots.json". Open it through the server, not as a file.

**Slots file**: only what you change. File paths are relative to the slots file.

```json
{ "palette": "talking-head-edit-1",
  "audio": "my_mix.m4a",
  "slots": { "copy":   { "a_wall1": "AI TWIN" },
             "colors": { "accent": "#12a36b" },
             "assets": { "footage": "my_footage.webm" } } }
```

- `copy`: named text slots. In palette 2 the words live inside `copy.timeline` (one entry per beat, with its start time, its own words and word timings); the picker shows them beat by beat.
- `colors.accent`: turns every saturated colour by the same hue step.
- `assets.footage`: the presenter, as a packed file (see below). Palette 2 also has `hero`, the cut-out used in its poster beat.
- `audio` (optional): your own soundtrack for the film.
- `"preset": false` (palette 2 only): drops the Sarath cut and gives the reference timing (13.9 s) with a drawn placeholder presenter and SFX only. See `examples/`.

## Using another talking-head clip

A palette is cut to one clip: shot times follow what the speaker says. For a new clip:

1. **Footage**: `python3 tools/matte.py clip.mp4 footage.webm --scale .85 --top 150 --model selfie_multiclass_256x256.tflite` (needs mediapipe and opencv). It writes one file with the clip on the left and the cut-out matte on the right.
2. **Cut**:
   - Palette 1: edit the `SHOTS` list in `palettes/talking-head-edit-1/stage.html` (same pieces, new times and words).
   - Palette 2: write a `copy.timeline` in a slots file (copy the one in `palettes/talking-head-edit-2/preset.js`, change times and words). The film takes its length from the timeline.
3. **Sound**:
   - Palette 1: `node tools/th1_cues.mjs`, then `python3 tools/sfx_talking_head_1.py palettes/talking-head-edit-1/cues.json voice.wav palettes/talking-head-edit-1/audio.m4a`.
   - Palette 2: `python3 tools/sfx_talking_head_2.py sfx.wav my.slots.json`, mix it with the voice (voice at -15 LUFS, SFX about 9 dB under), and name the mix in the slots file as `audio`.

## What is in the folder

```
index.html                 picker
palettes.json              index of the palettes
engine/kit.js              slot runtime (copy, colours, assets, accent hue shift, preset layer)
engine/render.mjs          renderer (parallel Playwright capture, ffmpeg, soundtrack)
engine/serve.mjs           local server
engine/fonts               Outfit, Anton (films), Inter, Space Grotesk (picker)
palettes/<id>/palette.json format, look, sections, slot labels and defaults, known gaps
palettes/<id>/stage.html   the film: each frame is a pure function of the frame number
palettes/<id>/footage.webm the Sarath clip, packed with its matte
palettes/<id>/audio.m4a    voice + SFX mix of the accepted cut
palettes/<id>/preview.mp4  the accepted render, poster.jpg
palettes/talking-head-edit-2/preset.js   the accepted Sarath cut (timeline, room mode)
final_renders/             the two finished films
examples/                  two small slots files
tools/                     matte.py, th1_cues.mjs, sfx_talking_head_1.py, sfx_talking_head_2.py, sheet.py
```

## Known gaps

- Changing words does not move the timing or the voice. Long words are squeezed or can overflow.
- A new clip needs a new cut (step 2 above); the kit does not cut to speech by itself yet.
- The cut-out is a soft automatic matte, so hair edges and fast hands are approximate.
- No music bed. SFX are synthesised from the picture and the cut, not taken from the reference reels.
- Only the blue-room Sarath clip is cut. The white-room clip is not included.
- The live preview seeks video per frame and can lag; the renderer is the reference.
- Per-palette gaps are in each `palette.json` under `knownGaps` and shown in the picker.
