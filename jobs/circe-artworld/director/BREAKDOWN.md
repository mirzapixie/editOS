# WhatsApp video 2026-12-13 01.03.57 · motion graphics breakdown (section by section)

**What the file is:** a 9:16 reaction clip (476x848, 29.97 fps, 36.14 s, 1083 frames). Top half = a streamer on a green
screen with the caption "2ND PLACE $200 / madebykhua" (not analysed: footage). **Bottom half = the motion graphics piece**,
a 16:9 panel at **x0-476, y424-694 (476x270)**. Only that panel is broken down here. It is an AI-generated art-history
music video for the song credited on screen as "CIRCE - ZAK AZOURY", made by "KHUA".

Measured with: `decode_sheets.py` (overview sheets + `cuts.txt`), panel crop at full fps (`fullfps/ff_*.jpg`, every frame
labelled, ♪ = audio onset, `=` = repeated frame), `tools/an.py` (per-frame pan dx/dy by phase correlation, zoom per
frame by scale search, luma, mean colour → `frames.json`), spectral-flux onsets (`audio.json`), `tools/el.py`
(element tracks: ink logo bbox, eye-slit box, credit bars, moon disc → `elements.json`). I read every frame on the
full-fps sheets; the per-frame events are from those stills (I cannot hear the audio; the ♪ marks are measured onsets).

## Files
- `section_sheet.jpg` 4 frames per section · `sheet_00-05.jpg` every 8th frame (full 9:16) · `fullfps/` every frame of the panel
- **`timings/S01.md … S10.md` = one row per frame per section** (f, t, new/dup, onset, dx, dy, zoom, luma, colour, event)
- `frames.json`, `audio.json`, `elements.json`, `sections.json`, `cuts.txt`, `tools/` (scripts to re-run)

## Global rules of the piece
- **Source frame rate 24 fps** inside 29.97: 253 of 1083 frames are repeats (2:3 pulldown). Animate at 24, deliver at 30.
- **Tempo:** onsets every ~7 f (eighths), strong beats every ~14 f (0.467 s ≈ **128 BPM**). Almost every cut sits on an
  onset (f49, 70, 120, 184, 198, 219, 250, 320, 333, 410, 433, 475, 510, 538, 581, 595, 616, 763, 791, 901, 928, 936, 1079).
- **Transition vocabulary (in order of use):** hard cut on beat · light-ring / lens-bokeh wipe (f49-53, f199-203) ·
  whip with directional blur (f218, f320, f399, f410, f433, f510, f536) · anamorphic flare to black (f248) · rack-focus blur
  (f250, f400, f458) · vertical bar wipe (f541, f560, f579) · object-match morph (coin→compass→mirror→disc→moon) ·
  white flash (f763, f822, f1081) · fly-through an opening (window f901, door f928) · fade to black (f704-711).
- **Camera:** always moving, slow. Push-ins run 1.01-1.10 scale per frame with ease-in (castle f856-893), pull-backs
  0.905→0.985 per frame with ease-out (Starry Night → gilt frame f288-308). Whips are 1-3 frames of smear.
- **Type (all 3D or physical, never flat overlay):** extruded rust-orange grotesk "CIRCE" (S4), white bold rounded display
  "WINE" (S6), orange #E8902A condensed extruded "YOUR SENSES" / "DULL" (S7), red serif typewriter "Honey dripping, Crimson"
  on parchment (S5), calligraphic script "My darling CIRCE" on paper (S10), grey vertical credits on white bars (S9).
- **Texture:** painterly AI video, soft bloom, chromatic fringes on lens transitions, rainbow light leaks over frames
  (f323+), vignette pull-backs (f108-119). No added film grain.

## Sections (10)

| S | frames | time | what | timing rows | events | onsets |
|---|---|---|---|---|---|---|
| 1 | f0-48 | 0.00-1.60 | ink logo draw-on | 49 | 25 | 5 |
| 2 | f49-119 | 1.64-3.97 | light-ring wipe, Adam, 9-style strobe | 71 | 28 | 7 |
| 3 | f120-183 | 4.00-6.11 | still-life, eye-slit mask | 64 | 23 | 7 |
| 4 | f184-249 | 6.14-8.31 | painting barrage, 3D CIRCE, piano | 66 | 23 | 6 |
| 5 | f250-399 | 8.34-13.31 | Starry Night fly → gilt frame → parchment typewriter | 150 | 52 | 14 |
| 6 | f400-474 | 13.35-15.82 | WINE 3D type, tabletop pull-back | 75 | 24 | 6 |
| 7 | f475-535 | 15.85-17.85 | YOUR SENSES → DULL | 61 | 21 | 7 |
| 8 | f536-711 | 17.88-23.72 | coin → mirror → disc → moon → window → floating frames | 176 | 46 | 17 |
| 9 | f712-824 | 23.76-27.49 | credit bars on sunflowers, Earth + hand | 113 | 35 | 11 |
| 10 | f825-1082 | 27.53-36.10 | fog → castle → tunnel → attic → letter → bomb | 258 | 53 | 21 |

Every row in `timings/` is one frame. A section cannot hold more timings than it has frames, so S1, S2, S3, S4, S6
and S7 have 49-75 rows each (every frame they have); S5, S8, S9 and S10 have 113-258.

---

### S1 · f0-48 · Ink logo draw-on
- **Element:** black ink brush mark on off-white #F1F0EC, resolves to the creator mark **">|"** (chevron + bar),
  locked size 32x36 px in the 476 panel (≈ 7 % of width), centred x237 y135.
- **Animation:** f4 two specks → f9-15 strokes shoot down-left with speed-line smear (ink area 11→577 px) → f17-22 a
  bracket forms and breaks into **pixel-stair glitch** steps → f23 everything collapses (ink 227 px) → f27 **snap lock**
  on ">|" (no overshoot) on the f28 onset → f29-46 hold with slow erode (ink 600→497 px) → f47 hard cut to clean white.
- **Easing:** draw-on = fast in, decelerating stops; lock = hard snap. Pure 2D, no camera.

### S2 · f49-119 · Light-ring wipe + Creation of Adam strobe
- f49 (♪) black + warm **lens ring / bokeh** passing right→left with chromatic fringe, 5 frames (f49-53), whip out right.
- f54-69 Adam: lands with a push that decays 1.04→1.02→1.005→1.000 (ease-out over 6 f), then drift right 2-6 px/f.
- f70 (♪) cut to the two hands. f85-107 **style-morph strobe: 9 looks, 2-3 frames each, on the eighth-note grid**:
  plaster f85 · pencil f88 · engraving f90 · pop-art on teal #5E9C93 f93 · Van Gogh swirl f95 · photo-grey f98 ·
  pink sky + white panels f100 · bronze statue on marble f103 · fresco f105.
- f108-119 vignette + blur in, pull-back to full fresco (dark corners ≈ 60 % darker than centre).

### S3 · f120-183 · Still-life + eye-slit mask
- f120 (♪) red carnation on black #120E0B, defocus → focus snap f122, butterfly f123, slow push. f138 cut on beat to wide bouquet.
- f158 **eye-slit**: near-black frame, a soft-edged rectangle with warm glow edge opens **139 → 286 px wide in 7 frames**
  (f158-165, ease-out), height 84-192. Inside, **7 different painted eyes swap** every 2-6 frames (f158, 163, 167, 169,
  173, 177, 179); the box itself re-sizes and shifts at each swap (x 93-170 → 348-388).

### S4 · f184-249 · Barrage + 3D CIRCE + piano
- Painting barrage: Icarus f184-186 → 2-frame cross-dissolve f187 → landscape f188-189 → Rembrandt syndics f190-198.
- f199-203 light-leak transition: black, vertical rainbow streak, out-of-focus white blob sliding left→right.
- f204-217 **3D title "CIRCE"**: extruded rust-orange (#B0552A) block letters standing in a Renaissance arcade behind a
  woman; camera trucks left with slight rotation so letters parallax against columns.
- f218 whip to piano hands (warm brown, shallow DOF, slow push), f248 anamorphic orange flare → f249 black.

### S5 · f250-399 · Starry Night flythrough → gilt frame → parchment typewriter
- f250-285 3D painted-stroke world, already pulling back (zoom 0.955-0.985 per frame) with crane up; spire enters f261, village cranes up f270-276.
- f286-288 **whip pull-back** reveals it as a canvas in a gilt frame; **zoom-out per frame: 0.905 f288, 0.955 f289,
  0.96 f291, 0.975 f293, 0.985 f296-306, 1.000 f308** = strong ease-out. Green wall #5E7F5C.
- f318-321 whip down to Bacchus in ornate frame (tilted ≈ -10°), rainbow light leak top-right.
- f333 parchment rises from bottom-left, unrolls f340, swings to camera f341.
- **Typewriter "Honey dripping, Crimson"**, red serif #A3191C on parchment, ≈ 1 letter per 2 frames:
  d f344 · dr f345 · dri f349 · drip f351 · drippi f356 · drippin f360 · C f364 · Cr/Cri f368 · Crim f371 · "," f381 ·
  Crims f386 · Crimso f388 · Crimson f390. Camera keeps pushing/flattening the paper the whole time. f398-399 swing-out whip.

### S6 · f400-474 · WINE
- f400-402 red #A33A22 defocus with green cards → f403-407 **white bold rounded "W I N" slides in from right**, green-black
  cards tumble top→bottom with rotation.
- f410 whip/blur: Bacchus figure pouring green liquid from a bowl, "WINE" now behind him (layered depth), f413 focus in.
- f433 whip → **top-down**: the whole WINE scene is a framed canvas lying on parquet; f458 rack-focus blur + camera rises,
  f463-474 low angle across the floor.

### S7 · f475-535 · YOUR SENSES → DULL
- f475 (♪) painted hills, Magdalene head cranes in bottom-left f476.
- **3D orange #E8902A condensed letters pop up from the ground one by one with scale overshoot:** Y f478 · YO f480 ·
  YOu f483 · YOUR f484 · S f487 · SEN f489 · SENS f492 · SENSE f494 · SENSES f496 (♪) → hold.
- f510 (♪) whip right: "DULL" huge in the same font, a boulder rolls across (truck right), tree on top.

### S8 · f536-711 · Coin → mirror → disc → moon → window → frames (object-match chain)
- f536-541 rolling gold coin enters side-on with blur, turns face-on f542, rolls right→left over crowd paintings.
- Vertical bar wipes f541, f560, f579 change the coin: coin → compass/clock face (f564) → glowing mirror in gilt round frame (f581).
- f595 a spinning painting disc (radial blur) slides over; space bg navy #121A2E + stars f600.
- **Disc path (centre px):** (200,158) f600 → (225,114) f604 → (268,119) f607 → (273,142) f610 → (260,159) f612 →
  (242,154) f615 = a small clockwise orbit while shrinking.
- f616 disc becomes the **moon: bright area 6.6k → 13.9k px in 2 frames** (bloom pop).
- f626-629 camera pulls back through window mullions, red curtains #C01622 f630, pouring woman f632.
- f648-680 **floating framed paintings** slide in one by one (stained glass f651, Pearl Earring f664, landscape + Mona Lisa
  f672), each with a white border; all placed by f680 (♪), gentle sway. f704-711 fade to black.

### S9 · f712-824 · Credit bars + Earth/hand
- f712 sunflower drone shot. **Two white credit bars** slide in from both edges with vertical grey text
  "CIRCE - ZAK AZOURY" / "KHUA". **Bar width per frame:** 7 f714 · 21 f716 · 37 f720 · 45 f725 · 50 f730 · 54 f740 ·
  57 f748 (hold to f752) = expo ease-out in. **Out:** 55 f753 · 53 f755 · 50 f756 · 45 f757 · 41 f758 · 35 f760 · gone f762
  = ease-in out. In 34 f, hold 5 f, out 9 f.
- f763 white flash (2 f) → f765 Earth with sun and anamorphic flare, lens ring; flare drifts left.
- f791 (♪) a hand enters bottom-right with smoke and reaches for the sun (sun becomes a ring halo), f822-824 white/dark wipe.

### S10 · f825-1082 · Fog → castle → tunnel → attic → letter → bomb
- f825-850 dark slate #12161A fog texture, white cloud whip f842, black f843-850.
- f853 floating castle island. **Push-in per frame: 0.94 f856 → 1.01 f860 → 1.025 f863 → 1.035 f870 → 1.045 f871-886 →
  1.065 f887 → 1.08 f890 → 1.10 f893** = continuous ease-in (accelerating) into the tower.
- f901 (♪) fly through the window → brick tunnel f902-927 → through the door f928 → black f930-935.
- f936 (♪) attic fades up from black, red light flickers #C9442E (f942, f965), camera descends to a table.
- f961 letter "CIRCE" on table; push-in reveals **calligraphic "My darling CIRCE"** f976-1016 (push 1.01-1.045/f).
- f1024 camera tilts down off the table → f1048 bomb with red LEDs on the floor; red pulses f1051, 1059, 1068, 1078 (♪)
  → f1079 big red flash → f1081-1082 white-red blowout, end.

## Seams (hand-offs)
| seam | frame | how |
|---|---|---|
| S1→S2 | f48/49 | white → black lens ring on the onset |
| S2→S3 | f119/120 | vignetted fresco → black-bg flowers (dark matches dark) |
| S3→S4 | f183/184 | eye slit on black → full-frame painting, hard cut on onset |
| S4→S5 | f249/250 | flare to black → defocused Starry Night, focus pull |
| S5→S6 | f399/400 | parchment swing whip → red defocus |
| S6→S7 | f474/475 | low-angle floor → bright sky, hard cut on onset |
| S7→S8 | f535/536 | DULL truck right → whip into crowd + rolling coin (same direction) |
| S8→S9 | f711/712 | fade to black → sunflower drone |
| S9→S10 | f824/825 | white wipe → dark fog |
