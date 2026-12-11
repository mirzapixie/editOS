---
name: breakdown
description: Break a reference reel down frame by frame (10 sections, camera LUTs, element positions, colours, textures, rig, SFX) and rebuild it 1:1 on our own avatar, words and assets, checked side by side. Use when Sarath sends a reel or link and says breakdown, decode, recreate, "same editing", or "make a palette from this".
---

# Breakdown: take a reference reel apart, rebuild it 1:1

This is how every recreate in this repo was made "perfect": palette A (cut-out), palette B, palette C, talking head
palettes 1-6, the editOS canvas one-shot, the documentary palette. The secret is not taste, it is **numbers**:
every move, position, colour, texture and sound hit is measured on the reference's own pixels and samples, rebuilt
from those numbers, and then measured again on ours until the two match. Nothing is "about right".

Talk to Sarath in **Malayalam** (technical words in English: section, frame, side-by-side, LUT, rig). Lead with the
result. Every claim ("matches the reference") is backed by a number or a sheet.

Scripts live in `skills/breakdown/scripts/` of `mirzapixie/editing-director` (Python 3 + numpy, opencv-python-headless,
Pillow; ffmpeg; `yt-dlp` to download; `rembg` for cut-outs; `mediapipe` for the avatar matte). Run Python with `-I`.
Templates in `skills/breakdown/templates/`. A video edit also follows the repo's `CLAUDE.md` (`tools/wip.sh start`,
save after every step).

## The standing rules (Sarath)

1. **Exactly 10 sections** per reference, unless Sarath says otherwise. Cut where the spoken idea and the visual idea
   change together; too few ideas → split the longest at a shot change; too many → merge neighbours.
2. **Every seam flows.** For each boundary write the hand-off (camera speed, blur direction, what carries over,
   transition frame) and check the seam clip against the reference.
3. **Copy, don't invent.** Same frame counts, layouts, camera paths, curves. Never swap a measured curve for a named
   ease, never "simplify" a move. Only holds stretch when our words need more time.
4. **Every move has a cause** (a word, a hit, a landing, the camera arriving). Write the cause; rebuild the cause.
5. **Rig, camera, textures/overlays match the reference** in every recreate and palette (project rule): same body-part
   split and keys (on twos if the reference is), same camera moves and easing, same grain/paper/light leaks/vignette.
6. **Claude makes every asset itself in Google Flow** (Nano Banana). Never hand Sarath an asset list to generate.
7. **No reference faces, footage, brands, logos or client names in ours.** Real people → a Flow twin with our face,
   or Sarath's avatar. The reference's logo reveal motion is kept; only the layers are ours (editOS CTA by default).
8. **Avatar placement (palette 3 lessons):** Sarath stays **in his own room, his own colour** (no red grade, no studio,
   **no white box/cube** in front of him). He is **bigger than the reference presenter** (head ~300 px wide at camera
   1.0, often full width ×1.15-1.5), pushed down so the words sit just above his hair. Graphics hang **behind** him
   (matte in front); chips and particles may sit in front. Keep a `footage_mode: "studio"` switch only as an option.
9. Colours are read off pixels (hex), fonts matched by shape (x-height, contrast, terminals, pixel/bitmap steps).
10. Output 9:16 1080×1920 30 fps. Reels "on twos" (15 unique fps) are measured on even frames and animated on twos.

## Step 0 · Get the reference

```
bash scripts/fetch_ref.sh "<instagram / pinterest / youtube url or file>" jobs/<job>
```
→ `ref/source.mp4`, `ref/audio.wav`, `ref/probe.txt` (size, fps, frame count, duration, audio, **on twos?**),
`ref/frames/0001.png…` (0001 = frame 0). If the cloud download is blocked, download it on Sarath's Mac (folder
`/Users/mirzathaj/editing`, yt-dlp there, or the Pinterest `v1.pinimg.com/videos/.../720w.mp4`) and pass the file.
Never publish the reference itself.

## Step 1 · Decode: sheets, cuts, 10 sections

```
python3 -I scripts/decode_sheets.py ref/source.mp4 director/sheets --step 4          # whole reel, every 4th frame
python3 -I scripts/decode_sheets.py ref/source.mp4 director/sheets/w60 --start 52 --end 70 --step 1   # around each cut/whip
```
Every tile is stamped `fNNN t.tts`; `cuts.txt` lists the frames where the picture jumps (a run of them = a whip or
blur transition). **Read every sheet** (open the jpgs and look). Then fill `templates/BREAKDOWN.md` (copy it next to
the palette): per section frames, time, words, what happens with frame numbers, story job (stop the scroll, hook,
twist, pain, turn, proof, payoff, brand). Then the seams table. Words: the reel's on-screen text and VO (caption
track or Whisper), with the frame each word lands on.

## Step 2 · Camera, every frame

```
python3 -I scripts/cam_track.py ref/source.mp4 director/track.json --method orb --half [--mask 0.08,0.40,0.92,0.97]
python3 -I scripts/camera_luts.py director/track.json director/shots.json director/cam.json
```
- `--method orb` for textured rooms (palette 6, reel 2), `lk` for soft faces/walls (palette 4), `ecc` for flat
  graphics with few corners (palette 5). Mask out moving words and the talking person when you can: track the world.
- `shots.json` (example in templates): one entry per camera shot, with the **anchor** = the rest frame that is camera
  1.0. Output per frame `screen = S·world + (X, Y)` = the `CAM_A`, `CAM_B` tables pasted into the stage as-is, plus a
  2-frame progress LUT of the dominant move.
- The tracker fails on hard cuts, strobes and heavy blur: those frames are listed as `filled`. Read the right values
  off the full-fps sheets and put them in `fill`. When the whole shot is graphics on white, use the scale of a world
  object instead (`elements.py template`) or the presenter's silhouette (palette 3 fitted white clothes by IoU).
- Write in `## Measured → Camera`: tracker, anchors, filled frames. Typical moves seen: whip pull-back from 1.8× with
  vertical blur, push-in that accelerates into a whip pan, zoom-through into a new world, pull-out on white, defocus cut.

## Step 3 · Elements, colours, type, textures

```
python3 -I scripts/elements.py mask ref/source.mp4 director/el.json --rule "card:b>150&b-r>60" --rule "pixel:min>170" --blobs --every 1
python3 -I scripts/elements.py template ref/source.mp4 director/pill.json --from 60 --to 80 --box 148,642,182,82
python3 -I scripts/colours.py ref/source.mp4 --frame 120 --at 540,960 560,960 600,960 --box 0,0,1080,300 --top 8
python3 -I scripts/texture.py ref/source.mp4 director/sections.json [ours.mp4]
```
- Every element: frame in → frame out, x/y/scale/rotation/opacity/blur/letter count, from → to, curve, cause.
  Store sizes **in world units at camera 1.0** so the camera table moves them.
- Glow: read the colour at the edge, +20 px and +60 px. Gradients: dark/bright of a box (card edge → core).
- Type: family by shape, weight, px size per role, steps if it is a low-res bitmap font (palette 3: 10 px steps),
  timing per letter/word (typing 3.3 letters a frame, one word every 4 frames, ghost frames on swaps).
- Textures/overlays: `texture.py` gives grain, vignette, luma, saturation, tint and halftone per section. Rebuild them
  as layers in the stage (grain, paper, halftone, light leaks, vignette last) and run it again on ours until each
  number is within ~10 %. (Palette A fitted its grade and halftone this way.)
- Characters that move: rig them like the reference (separate meshes per body part from one plate, joints marked
  with MediaPipe Pose then fixed by eye, same keys and timing). Never replace a rig move with a slide or a still.

## Step 4 · Sound

```
python3 -I scripts/sfx.py probe ref/source.mp4                 # voice or SFX only? the hit frames
python3 -I scripts/sfx.py copy  ref/source.mp4 palette/audio.m4a --dur 8.10
python3 -I scripts/sfx.py check ref/source.mp4 palette/preview.mp4   # PASS = correlation ≥ 0.95 at 0 ms
```
The reels in palettes 3-6 had **no voice**: the soundtrack is the SFX of the edit (hits every 2 frames on word swaps,
whooshes on whips). Then the track is copied as is and our cuts are built on its frames; the check gave 0.999 at 0 ms.
Hits from `probe` must line up with `cuts.txt` and the word frames in the breakdown. With a voice, the VO is ours
(ElevenLabs, emotion tags) and the SFX are rebuilt on the same frames.

## Step 5 · Assets (Flow) and the avatar

- Write `FLOW_PROMPTS.md` (template): same object/character/stance/light/style as the reference, plain white
  background, "no text, no logos, no watermark", 2 options each, 9:16 (or 1:1 for icons), 2K download.
- Generate them yourself: Google Flow signed in in the Claude app's browser on Sarath's Mac (`flow_jobs/` there:
  save to `flow_jobs/out/<job>/`, one line per image in `USED_flow.txt`), or `scripts/flowgen.py jobs.json` with the
  Gemini key. If Flow is signed out, say so once, build with a drawn stand-in, and swap it in when it comes back.
- `python3 -I scripts/cutout.py raw.png cut.png` (sparkle removed, rembg matte, no light rim) or `--plate` for plates.
- Avatar: `python3 scripts/matte.py <Sarath clip> footage.webm --scale 1.15 --top 240` packs footage + person matte
  side by side for the stage. When the camera pulls out past the clip or tilts above it, make a clean room plate:
  `python3 scripts/room_plate.py footage.webm room_plate.jpg <offset>` (median of the background over the clip, extended
  and blurred), so the measured pull-out has room to show.

## Step 6 · Build, then verify like a machine

Build one HTML canvas stage where **the frame is a pure function of t** (one function per reference shot, camera
tables and LUTs pasted in, our time = reference time for a frame-for-frame recreate). Render with headless Chrome
(the kit's `render.mjs`). Then:

```
python3 -I scripts/compare.py sheet ref/source.mp4 preview.mp4 test_renders/vs_reference_sheet.jpg --every 15
python3 -I scripts/compare.py video ref/source.mp4 preview.mp4 test_renders/vs_reference.mp4
python3 -I scripts/compare.py seam  ref/source.mp4 preview.mp4 test_renders/seam_f62.mp4 --at 62   # every seam
python3 -I scripts/texture.py ref/source.mp4 director/sections.json preview.mp4
python3 -I scripts/sfx.py check ref/source.mp4 preview.mp4
```
The SSIM per pair tells you where it is off (our avatar and words differ from the reference, so ~0.6-0.8 on those
frames is normal; a sudden drop marks a timing or layout slip). Look at the sheet, fix, measure again. Plot ref vs ours
for any curve that is questioned (position, size, camera scale) and fix until the lines overlap.
Also render a **changed-words** test (new words, new accent colour through the slots) to prove it is a product.

## Step 7 · The product gate

```
python3 -I scripts/gate.py styles/<style>/palettes/<palette> --ref ref/source.mp4 --ours preview.mp4
```
It fails on: missing breakdown sections/seams/measurements (camera, colours, SFX, presenter, type, texture),
placeholders left, no stage, no preview, no side-by-side, frame count or format off, layout SSIM too low, sound off.
It lists the manual checks (rig, camera LUTs, textures, avatar placement, no reference brands, changed words).
Only after the gate passes: add the palette to the style (`palettes.json`, poster, preview, final render), open the PR,
send Sarath the side-by-side video. Only Sarath ticks a row in `director/PRODUCT_CHECKLIST.md`.

## What goes in the PR (per palette)

`BREAKDOWN.md` · `palette.json` (slots: words, accent, footage_mode) · `stage.html` · `footage.webm` · `audio.m4a` ·
assets + `FLOW_PROMPTS.md` · `poster.jpg` · `preview.mp4` · `test_renders/palette-N_vs_reference_sheet.jpg` +
`_vs_reference.mp4` + `_changed-words_sheet.jpg` · the measuring commands used (tools/thN_*.py if one-off).

## Lessons that cost a re-render

- Avatar too small and recoloured red → bigger, own colour, own room (palette 3, twice).
- White cube in front of the avatar → removed; graphics go behind him.
- Pixel mosaic over the face in the reference → off by default so Sarath is seen; a slot turns it on.
- Tracker jumps 0→1 in one step = the move happened inside a blur: read it off the full-fps sheet.
- A tone jump at a cut = one section had its own backdrop grade: one measured vignette/grade for the whole film.
- Breakdowns of palettes 3-6 skipped the texture numbers: the gate now fails without them.
