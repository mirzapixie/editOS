# Talking head kit v1.0: check results (2026-12-06)

Checked when the kit was added to the repo. Only Sarath ticks row 5 of `director/PRODUCT_CHECKLIST.md`.

## Per palette

| Check | `talking-head-edit-1` | `talking-head-edit-2` |
|---|---|---|
| Files complete (stage, palette.json, footage, audio, preview, poster) | ✅ | ✅ (also preset.js, hero, subject, reference audio + preview, sfx) |
| Every file the stage loads exists | ✅ kit.js, footage.webm | ✅ kit.js, fonts, preset.js, hero.png, subject.png |
| Paths in palette.json resolve (audio, preview, poster, final) | ✅ | ✅ |
| Format 9:16, 1080x1920, 30 fps | ✅ 1772 frames, 59.07 s | ✅ 576 frames, 19.2 s |
| Footage, audio, preview, final render lengths agree | ✅ all 59.07 to 59.1 s | ✅ all 19.2 s |
| Renderer draws without page errors | ✅ 7 stills | ✅ 7 stills + full 576-frame draft with sound |
| Our render vs the accepted preview (SSIM, 7 frames) | ✅ 0.975 to 0.993 | ✅ 0.980 to 0.997 |
| Example slots file applies (words + accent colour) | ✅ `test_renders/palette-1_changed-words_sheet.jpg` | ✅ `"preset": false` reference timing, 13.9 s, `test_renders/palette-2_reference-timing_sheet.jpg` |
| Picker loads both palettes, no page errors | ✅ `test_renders/picker_screenshot.png` | ✅ |

## Project rules

| Rule | Result |
|---|---|
| Rigging, camera motion, textures/overlays match the reference | Not re-checked here: the original reference reels are not in the kit. The renders match the accepted previews (above), so the accepted look is kept unchanged. |
| One theme and one colour per video | ✅ one accent slot recolours the whole film |
| Shuffled beats still connect | ☐ not supported: each palette is one fixed cut |
| Fits a new topic | Partly: words and colours change, but timing and voice do not move with new words, and a new clip needs a new cut (see `knownGaps` in each `palette.json`) |

## Known gaps (from the kit)
- Changing words does not move timing or the voice; long words are squeezed or can overflow.
- A new clip needs a new matte and a new cut by hand.
- Soft automatic matte: hair edges and fast hands are approximate.
- No music bed; SFX are synthesised.
- Only the blue-room Sarath clip is cut.

## Change 2026-12-06 (Sarath): palette 2 hero B-roll
- The Sarath avatar in the poster beat is now a thick paper cut-out: white sticker border with paper grain, card edge, drop shadow.
- 3D move: it swings in on its vertical axis with a spring, then sways gently, with light falling across the turn. The depth split uses the same pose.
- Sunglasses now sit on the eyes (eye centre measured on `sarath_hero.png`, head tilt 0.07 rad) and move with the head. `hero_face` takes an optional 4th value: head tilt.
- `preview.mp4` and `final_renders/talking-head-edit-palette-2_sarath.mp4` re-rendered. Frames outside the poster beat are unchanged (SSIM 0.987 to 0.996 vs the old preview). Reference mode (`"preset": false`) checked.
- Sheet: `test_renders/palette-2_hero_3d_cutout_sheet.jpg`

## Added 2026-12-06: palette 3 (`talking-head-edit-3`, v1 for review)
| Check | Result |
|---|---|
| Files (stage, palette.json, footage, audio, preview, poster, BREAKDOWN.md) | ✅ |
| Format 9:16, 1080x1920, 30 fps, 203 frames = reference frame count | ✅ 6.77 s |
| 10 sections, seams recorded | ✅ `palettes/talking-head-edit-3/BREAKDOWN.md` |
| Camera motion matches the reference | ✅ per-frame LUTs fitted on the reference presenter and portal; side-by-side `test_renders/palette-3_vs_reference.mp4`, sheet `test_renders/palette-3_vs_reference_sheet.jpg` |
| SFX are the reference SFX, same timing | ✅ reference track copied; correlation 0.999 at 0 ms |
| Textures/overlays | ✅ grain + lens vignette; ☐ face mosaic off by default (slot `face_mosaic`) |
| Character rigging matches the reference | ☐ partly: by Sarath's choice he stays in his own room (room mode, no cube); his own gestures (hands together, then open palm) stand in for the reference arm moves |
| Room plate from Flow | n/a in room mode (default); studio mode is drawn in the stage |
| Renderer, no page errors; example slots file applies (words + accent) | ✅ `examples/palette-3_changed-words.slots.json`, `test_renders/palette-3_changed-words_sheet.jpg` |

## Added 2026-12-06: palette 6 (`talking-head-edit-6`, v1 for review)
| Check | Result |
|---|---|
| Files (stage, palette.json, footage, audio, preview, poster, BREAKDOWN.md) | ✅ |
| Format 9:16, 1080x1920, 30 fps, 243 frames = reference frame count | ✅ 8.1 s |
| 10 sections, seams recorded | ✅ `palettes/talking-head-edit-6/BREAKDOWN.md` |
| Camera motion matches the reference | ✅ per-frame LUTs measured on the reference (`tools/th6_track.py`, `tools/th6_cam.py`); side by side `test_renders/palette-6_vs_reference.mp4`, sheet `test_renders/palette-6_vs_reference_sheet.jpg` |
| SFX are the reference SFX, same timing | ✅ the reference audio stream copied as is |
| Textures/overlays | ✅ grain (heavier on the glitch frames), lens vignette, glows, motion blur on fast moves, defocus on the cuts; ☐ face mosaic off by default (slot `face_mosaic`) |
| Character rigging matches the reference | ☐ partly: room mode by Sarath's rule (own room, no box, bigger); his calm hands-together gesture stands in for the reference's seated pose |
| Flow assets (moss sphere, bubble icon) | ☐ waiting: the Flow account in the Mac browser is signed out; the stage draws a procedural moss ball and icon until `sphere.png` / `bubble_icon.png` are in place |
| Renderer, no page errors; example slots file applies (words + accent) | ✅ `examples/palette-6_changed-words.slots.json`, `test_renders/palette-6_changed-words_sheet.jpg` (accent turns only the green world; panel blue and red drop keep their colour) |
## Added 2026-12-06: palette 5 (`talking-head-edit-5`, v1 for review)
| Files (stage, palette.json, footage, room plate, audio, preview, poster, BREAKDOWN.md) | ✅ |
| Format 9:16, 1080x1920, 30 fps, 266 frames = reference frame count | ✅ 8.87 s |
| 10 sections, seams recorded | ✅ `palettes/talking-head-edit-5/BREAKDOWN.md` |
| Camera motion matches the reference | ✅ per-frame camera measured on the reference (ECC, `tools/th5_camera.py`); side-by-side `test_renders/palette-5_vs_reference.mp4`, sheet `test_renders/palette-5_vs_reference_sheet.jpg` |
| SFX are the reference SFX, same timing | ✅ reference track copied; correlation 0.999 at 0 ms |
| Textures/overlays | ✅ lime glow ring + light leak, glowing pixels, light streak, motion blur on whips, blur zoom, grain + vignette; ☐ face mosaic off by default (slot `face_mosaic`) |
| Character rigging matches the reference | ☐ partly: by Sarath's rule he stays in his own room (room mode, no box or cube), big, at his desk; his own gestures stand in for the reference's seated full-body moves |
| Avatar sizing | ✅ bigger than the reference presenter (head about 300 px wide at camera 1.0), words above the head and behind it; room extended with a clean plate so the 0.56x pull-out has no hard edges |
| Room plate from Flow | n/a: the room is Sarath's own (clean plate made from his clip, `tools/th5_plate.py`) |
| Renderer, no page errors; example slots file applies (words + accent); studio mode | ✅ `examples/palette-5_changed-words.slots.json`, `test_renders/palette-5_changed-words_sheet.jpg`, `test_renders/palette-5_studio-mode_sheet.jpg` |
## Added 2026-12-06: palette 4 (`talking-head-edit-4`, v1 for review)
| Files (stage, palette.json, footage, audio, preview, poster, card images, BREAKDOWN.md, FLOW_PROMPTS.md) | ✅ |
| Every file the stage loads exists (kit.js, Inter font, footage.webm, card_portrait.jpg, card_team.jpg) | ✅ |
| Format 9:16, 1080x1920, 30 fps, 270 frames = reference frame count | ✅ 9.0 s (preview, final render and audio all 270 frames / 9.0 s) |
| 6 sections, seams recorded | ✅ `palettes/talking-head-edit-4/BREAKDOWN.md` |
| Camera motion matches the reference | ✅ per-frame camera fitted on the reference presenter (`tools/th4_measure.py`), white-section pans and whips measured per frame; side-by-side `test_renders/palette-4_vs_reference.mp4`, sheet `test_renders/palette-4_vs_reference_sheet.jpg` |
| Rigging: element animation matches (card rise, strobe, counter, spring icon, typing, card spring/spin, bubble pop, word beats) | ✅ same frames as the reference; ☐ the presenter's own body moves are Sarath's (room mode, waist-up) |
| Textures/overlays: white-silhouette strobe, motion blur, letter smear, card blur-in, grain | ✅ |
| Avatar sizing | ✅ room mode, 1.15x and pushed down 240 (head in the card's lower half, like the reference); slots `avatar_scale`, `room_offset` |
| Renderer, no page errors; example slots file applies (words + accent) | ✅ `examples/palette-4_changed-words.slots.json`, `test_renders/palette-4_changed-words_sheet.jpg` |
| Photo cards from Flow | ☐ Flow not reachable from the build session; defaults made from the Sarath clip, prompts in `FLOW_PROMPTS.md` |
## Change 2026-12-06 (Sarath): glow text on palettes 1 and 2
- `engine/glow.js`: Canvas 2D port of `skills/glow-text` (same layers and numbers).
- Palette 1: the giant word wall behind the speaker (and its top line) writes on with the glow, each word landing on its spoken word.
- Palette 2: the main letters (hook word, poster word, neon word, response headline, CTA keyword) write on with the glow and settle in their own colour.
- Slots `{"glow": false}` give the earlier look back.
- `preview.mp4`, `poster.jpg` and `final_renders/` re-rendered for both. Renderer vs the new finals: 43.5 to 44.4 dB PSNR (6 frames). Build history: `jobs/glow-on-th-palettes/STATE.md`.
## Added 2026-12-06 (Sarath): palette 7 "Glow Glass" (`talking-head-edit-7`)
Accepted by Sarath on the preview ("agreed product this"), then added here. Built and checked in `jobs/th-glow-glass/`.
| Files complete (stage, palette.json, footage, audio, voice, preview, poster, final render, SFX tool) | ✅ |
| Format 9:16, 1080x1920, 30 fps | ✅ 650 frames, 21.67 s; footage 650 frames, audio 21.67 s |
| Renderer draws from this folder without page errors | ✅ 5 stills |
| Our render vs the accepted preview (5 frames) | ✅ PSNR 41.4 to 42.5 dB (compression-level) |
| Room mode, big presenter, no box (palette 3-6 lessons) | ✅ clip 1.7x, face centre y 825, his own room |
| One theme and one colour | ✅ one accent slot (`#ff7a1a`) |
| Camera, rigging, textures | New palette (no reference reel): camera, motion and textures follow the editOS kit pieces and curves (OUT3, INOUT, OUTBACK, spring); motion blur on every fast move, grain, vignette, bloom, light leak |
| Known gaps | Fixed timing to this cut; matte is palette 1's (soft hair edges); voice separated from palette 1's mix with Demucs |
