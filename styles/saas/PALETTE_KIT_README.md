# editOS palette kit (v0.1)

One kit, four palettes. Each palette is an accepted edit turned into a preset: its timing, camera, motion and look stay exactly as approved, and its words, colours, images and logo are **slots** you fill in. Pick a palette, fill the slots, render.

| Palette id | From the accepted edit | Length | Slots | Sound |
|---|---|---|---|---|
| `mono-punch-waitlist` | 1. Waitlist v2 "Mono Punch" (3D phone) | 14.8 s, 30 fps | 16 | music + SFX |
| `glow-3d-launch` | 2. Pin 3 v0.5 "3D orange" | 41.2 s, 30 fps | 85 | silent |
| `glass-ai-promo` | 3. Pin 5 AI promo v2 "camera motion" | 26.0 s, 60 fps | 26 | silent |
| `line-art-explainer` | 4. Pin 6 "Beehive" v1 | 101.0 s, 25 fps | 33 | silent |
| `founder-intro-talking-head` | 5. Instagram reel DgMuLglTJuL (reel 2), Sarath avatar | 10.2 s, 30 fps, 9:16 | 20 | reference SFX (voice removed) |

Palettes 1-4 are 1920x1080, 16:9. `founder-intro-talking-head` (added 2026-12-06) is 1080x1920, 9:16: the reel 2 recreate on Sarath's avatar; its decode is in `reel2-talking-head/`.

## Use it

Needs Node 18+, Playwright (`npm i playwright && npx playwright install chromium`) and ffmpeg.

```
node engine/serve.mjs            # then open http://127.0.0.1:8080/  (the picker)
node engine/render.mjs glass-ai-promo --slots my.slots.json --out my_film.mp4
node engine/render.mjs glow-3d-launch --frames 300:612:1200 --stills checks/     # a few stills
node engine/render.mjs line-art-explainer --draft --out draft.mp4               # no motion blur, faster
```

**Picker (`index.html`)**: choose a palette, watch the approved render, switch to "Live with your edits", change any slot and see the real stage redraw, then "Download slots.json". The page must be opened through the server, not as a file.

**Slots file**: only what you change. Image paths are relative to the slots file.

```json
{ "palette": "mono-punch-waitlist",
  "slots": { "copy":   { "email": "hello@lumen.app", "title_big": "GUESTLIST" },
             "colors": { "accent": "#2878ff" },
             "assets": { "logo_mark": "my_mark.png" },
             "text":   { "Reel Ready": "Launch Ready" } } }
```

- `copy`: named text slots. A list of words is one word per animation beat; a list of lines is one line per row.
- `text`: used by `glow-3d-launch`, whose copy is inline in the film. The key is the default line, the value replaces it wherever it is drawn.
- `colors`: hex. `accent` turns every saturated colour by the same hue step (greys, white and pale paper tints stay). `glow-3d-launch` has two direct colours, `problem` and `product`.
- `assets`: images and logos (PNG with transparency for logos).

`examples/` has one slots file per palette for a made-up brand ("Lumen"), used to test the kit.

## What is in the folder

```
index.html                 picker: palette cards, approved render, live preview, slot form, slots.json download
palettes.json              index of the palettes
engine/kit.js              shared runtime: slots (copy, colours, text map, assets), accent hue shift
engine/render.mjs          one renderer for every palette (parallel Playwright capture, ffmpeg, soundtrack mux)
engine/serve.mjs           local server
engine/fonts, engine/lib   shared fonts (Inter, Outfit, Anton, Space Grotesk) and three.js r160 / r170
assets/brand               editOS lockups and mark (the default logo slots)
assets/samples             11 sample card images (placeholders, see "Guesses")
palettes/<id>/palette.json format, look, sections with frame ranges, slot labels and defaults, known gaps
palettes/<id>/stage.html   the film: frame = pure function of the frame number
palettes/<id>/preview.mp4  the approved render (720p), poster.jpg
palettes/glow-3d-launch/pieces.json   the 58 named pieces of that edit (looks, layouts, camera moves, transitions, text animations)
tools/                     port.py (how the four accepted builds were turned into palettes), build_manifests.mjs, discover_texts.mjs, sheet.py
test_renders/              checks made for this version
```

## How a palette plugs in (to add a fifth)

A palette is a folder with a `stage.html` that loads `../../engine/kit.js` and exposes `window.ready` (a promise) and `window.renderFrame(frame, ...args)` drawing a 1920x1080 canvas with id `c`. It declares its slots with `KIT.copy({...})`, `KIT.colors({...})`, `KIT.accentShift('#hex')`, `KIT.textMap({...})` and `KIT.asset('key','default.png')`. Add its facts to `tools/build_manifests.mjs` and run it: that writes `palette.json` and `palettes.json`, and the picker and renderer pick it up.

## Guesses and placeholders (please correct)

- **All default copy is guessed** placeholder copy from the recreates. Nothing in it is a confirmed editOS line.
- **Palette names** (Mono Punch Waitlist, Glow 3D Launch, Glass AI Promo, Line Art Explainer) and the "use" lines are my naming.
- **Sample images** in `assets/samples` are Pinterest screen captures used as stand-ins in two palettes. Replace them before anything is published.
- **Soundtrack** of `mono-punch-waitlist` is the mix lifted from the accepted render (kit music + SFX). It is only added to full-length renders and does not follow slot changes.
- "Shared engine" in this version means shared slots, renderer, picker, fonts and libraries. Each palette still carries its own scene code (the approved code, untouched apart from the slot wiring). The easing and camera helpers are not merged into one library yet.

## Known gaps

- Timing is fixed. Longer copy does not make a section longer; very long words can overflow. Typed lines in `glow-3d-launch` and the email in `mono-punch-waitlist` scale their typing to the new length.
- Colour slots are an accent hue (or two colours for `glow-3d-launch`), not a full theme editor. 3D objects in `mono-punch-waitlist` stay black and white.
- No logo image slot in `glow-3d-launch` (wordmark is text, end mark is drawn) or `line-art-explainer` (drawn badge with an E).
- UI cards in `glow-3d-launch` are drawn mock screens with editable labels; there is no screenshot slot yet.
- Three palettes are silent. No voice-over support.
- Palettes 1-4 are 16:9 only. `founder-intro-talking-head` is 9:16 only.
- The live preview has no motion blur and drops frames on slow machines; the renderer is the reference.
- Per-palette gaps are listed in each `palette.json` under `knownGaps` and shown in the picker.

## Checks done for v0.1

- Default slots: sample frames of each palette were compared with the accepted renders (36 to 47 dB PSNR against the compressed videos, which is compression-level difference).
- Changed slots: all four palettes rendered with the "Lumen" example slots (copy, colours, logos). `test_renders/` has full films for `mono-punch-waitlist` and `glow-3d-launch` and contact sheets for the other two. Full-length renders of `glass-ai-promo` and `line-art-explainer` with changed slots were not finished in this version (they take over 7 minutes on 4 cores); their default frames and changed-slot stills were checked instead.
- Picker: loaded in a headless browser, each palette selected, live preview started, a slot edited, playback run.
