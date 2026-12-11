# r09 Papercraft Pantomime: palette test
**Verdict: PASS WITH FIXES.** Timing, cuts, the light-as-plot arc and the wordless structure all came from the JSON alone. The look (3D papercraft) and shot angles were not specified well enough to build without guessing.
Topic: a child can't sleep before an exam. He stares at the ceiling, counts sheep, counts on his fingers, gives up and goes to the window. A blue firefly lands on the sill and he smiles. Wordless, music and SFX only.
Files: story.json, stage.html, test_r09.mp4 (21.5 s, 1080x1920, 30 fps, stand-in music -15.3 LUFS), sheet.jpg, measure.json.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length / aspect | 15–25 s, 9:16 | 21.5 s, 1080x1920 | OK |
| Shots / cuts | 8 shots, 7 hard cuts | 7 cuts at 1.40/4.97/6.53/9.70/12.87/14.43/18.00 s | OK |
| Avg / min / max shot | 2.69 / 1.17 / 3.87 s | 2.69 / 1.40 / 3.57 s | OK |
| Transitions/min | 19.5 | 19.5 (+2 light shifts, 2 entrances) | OK |
| Hook | subject at 0 s, first cut on music entry 1.4 s | hero and blank task on screen at 0 s; cut at 1.40 s | OK |
| Beat shares (%) | 7/23/37/18/7/8 | 6.5/23.9/36.7/16.5/8.0/8.4 | OK (cuts snapped to grid) |
| Turning point | 14.3 s = 66.5 % | 14.43 s = 67.1 % | OK |
| WPM / sentence | 0 / n/a | 0, no VO, no text | OK |
| Typography | none | none (only a small "placeholder" label) | OK |
| Light drop in hook | warm→cool over 6 f at ~1 s | lamp off, 6 frames at 0.97–1.17 s | OK |
| Re-warm in setup | 2 steps, ~7 f | 2 steps at +2.6 s/+2.83 s | OK |
| Colour arc / turn darkest | turn = chiaroscuro #170902 | luma 103→94→83→**55**→94→102; turn darkest = true | OK |
| Saturation rule | only the visitor (and a red prop) saturated | blue firefly + red pot only; accent coverage 0 % (tiny) | OK, but visitor too small (see fixes) |
| On twos | chars 15 unique fps, camera on ones | char time quantised to 1/15 s, camera on ones | OK |
| Camera moves | +7.1 % lin, +12.8 % eio + 3.3° roll, +6.6 % ease-out, +15 % dutch 20°, +12.3 % lin pan, locked +0.5 %, handheld −4…−11° | all applied in that order | OK |
| Don'ts: no shot <1.1 s, cut on pulse | — | min 1.40 s; cuts on the 152 BPM eighth grid | OK |
| Sound build | ticks 0.07/0.49/0.88, music ~1.2 s, bright from 18.2 s + chirps | synthesised stand-in, same build, music entry 1.4 s | OK (stand-in) |
## Style check vs reference sheets
**What matches:** the kraft/tan to grey to dark-brown to cool-insert to chiaroscuro to warm-exterior colour flow, the long-shot/insert alternation, the hand-tool inserts and the slow pushes. Seen side by side, the two belong to the same colour and pacing family.
**What does not match:** this test does not read as the same rendered style. The reference is a lit 3D render with soft shadows, depth of field and faceted paper heads. Most of its shots are 3/4 or profile, and the window shot is side-on with a raking vertical sunlight shaft. The exterior is a grey stone-cardboard facade with a balcony railing and plants. The bird is large, about 20 % of the frame width, and flutters in front of the window. My flat 2D stand-ins (layer shadows, bevels, grain, corrugation) are frontal and the visitor is too small.
## Missing or ambiguous in the JSON (field to add or fix)
1. `colors` had only 5 top-level hexes; the other ~12 were buried in the arc prose. Added `colors.named`.
2. Music entry was given as 1.2 s in `sound.build` and as 1.4 s in `hook_template`. "Cut on the music pulse" could not line up with the beat boundaries without a grid. Added `sound.music_entry_s` and `sound.cut_grid`.
3. There was no per-shot list (size, angle, start time), and `motion.camera_moves` was not tied to shots. Added `scene_rhythm.shot_list` (approximate start times) with a `camera_move` index.
4. `frame_rate` had `unique_fps` 15, but the harness `--step 2` would also put the camera on twos. Added `characters_on` / `camera_on` / `render_note`.
5. The accent rule is fixed to blue #2270BF, and the red prop has no role. Added `colors.accent_rule`: the visitor's hue can change but must stay the only saturated one, and the red prop is the comfort object.
6. The arc assumes daylight, which doesn't fit night stories like this one. Added `colors.night_variant`.
7. The hero is described only as an adult. Added `protagonist.adaptation`.
8. Still open: no visitor size or flight path, and no lighting direction per shot. These need an exterior/window `lighting` field.
## Palette fixes applied (../../r09/palette.json, still valid JSON)
- Added `colors.named`, `colors.accent_rule`, `colors.night_variant`
- Added `scene_rhythm.shot_list` (8 shots) and `scene_rhythm.shot_list_note`
- Added `animation_style.frame_rate.characters_on`, `camera_on`, `fast_actions_on`, `render_note`
- Added `sound.music_entry_s` = 1.4 and `sound.cut_grid`
- Added `protagonist.adaptation`
- The original file is backed up at /tmp/r09_run/palette_before.json (temp only)
## Harness note
`measure.py` crashes in `json.dump` because `shot_len_ok` is a numpy bool. I ran a patched copy at /tmp/r09_scripts/measure_fix.py and did not edit the shared harness. The fix is to wrap `shot_len_ok` (and `length_ok`) in `bool()`.
## Needs generated art (Flow), all 3D papercraft, soft cast shadows, paper grain, 9:16
| Asset | Prompt one-liner | Type |
|---|---|---|
| boy_hero turnaround | caricatured paper-craft boy, paper-curl hair, big eyes, folded-paper hands, olive-brown pyjamas | cut-out (char sheet, 3/4 + profile + front) |
| bedroom_night | corrugated-cardboard bedroom, bed, nightstand with exam notebook + lamp, paper wall clock | plate (lamp on / off) |
| ceiling_lowangle | dark brown cardboard ceiling seen from the pillow at a low dutch angle | plate |
| paper_sheep x1 | tiny paper-cut sheep with black paper legs | cut-out |
| hand_inserts | folded-paper hand hovering over notebook; hand counting on a cool blue-white sheet | plate (shallow DOF) |
| window_nook | dark room, side-on window, warm lamp shaft on the wall, pastel moonlit sky | plate |
| exterior_facade | warm cardboard house facade at night, lit window, sill with red pot | plate |
| firefly_blue | tiny paper firefly, saturated blue glow, wing flutter cycle | cut-out (animated on ones) |
| teddy | small paper teddy bear | cut-out |
Music: a real soft C/G-minor track at about 76 BPM, plus a tick SFX and a flutter/chirp SFX.
