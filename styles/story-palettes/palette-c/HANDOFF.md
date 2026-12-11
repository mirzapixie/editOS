# Palette C · HANDOFF (v0.1, 2026-12-05)
- Reference: ref/source.mp4 (reel 3). Decode: director/01_DECODE.md, 02_ANIMATION_MAP.md, 04_BROLL.md, sheets/.
- Engine: template/paletteC.js (+ stage.html, fonts/). Pure function of t; 12 fps 3/2 cadence; theme switch (`sepia`, `gold`).
- Content: template/content.ref.json (reference words, layout check) · content.stradivarius.json (test topic).
- Render: `PW=$(npm root -g)/playwright/index.mjs node template/render.mjs bp.json content.X.json out [--range a,b]` then ffmpeg.
- v0.1 = motion-graphics layer for all 10 sections with placeholder characters. Known gaps: characters/plates are
  placeholders (need Flow twins per 04_BROLL), S1 note/door timing approximate, S2 framing too tight, S5 name card
  position, S10 needs editOS logo layers, no VO time map yet, element curves still first-pass (not yet LUT-matched).

## v0.2 (2026-12-05)
- Real Flow assets (16 slots, picks in template/assets/USED.txt) from ~/editing/flow_jobs/out/C. Flow sparkle removed
  (tools: /home cutout.py logic = astroid mask + NS inpaint + cloned grain); 6 characters cut out with BiRefNet (MIT, onnx).
- Engine: S1 splits the door plate into two leaves, hand cut-outs push them; S6 peers as torn engraving cards; S7 framed
  works burn in; S8 white-gloved hands rise behind the frame; auctioneer twin carries his own frame.
- render.mjs launches Chrome with --allow-file-access-from-files (burn reveals read pixels of file:// images).
- Renders: renders/paletteC_v0.2_stradivarius_silent.mp4, paletteC_v0.2_vs_reference.mp4.
- Still open: characters are stills (reference has live AI motion: needs Flow/Veo video clips per character),
  no VO/time map, S10 needs editOS logo layers, curves first-pass.

## v0.3 (2026-12-05) · rules 13–15
- Rig (rule 13): template/rig.js = grid mesh per cut-out, bones with region masks, linear-blend skinning, per-triangle
  affine texture mapping. RIGS joints marked by eye for maker_full / maker_bench / maker_bust / auctioneer. Keys in
  paletteC.js ANIM (ref frames): maker raises bow arm + head turn (S2), lean/point/"aside" gesture (S3), carving strokes
  + head lift (S5), breathing/head tilt (S6), auctioneer two-step walk + gavel taps + head bob (S8). Object in frame
  "alive" (picRot/picScale keys + waves) where the reference's living painting poses/waves. Breath + on-twos jiggle.
- Camera (rule 14): director/camera_curves.json → template/cam_curves.js; mcamera() = base framing + measured zoom and
  centre shift per shot (channels that were element motion in the tracker are switched off per shot: S4 xy, S8a xy, S8c xy, S10).
- Textures (rule 15): measured oval vignette profile (VIG), per-section RGB grade gain, grain only where the reference
  is grainier than ours, per-section light flicker std (TEXM_DEFAULT). Mean RGB per section now within ~3 levels of the
  reference except S1 (door plate darker).
- Renders: renders/paletteC_v0.3_stradivarius_silent.mp4, paletteC_v0.3_vs_reference.mp4.
