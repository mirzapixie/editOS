# r07 Satellite Zoom Explainer: palette test (Point Roberts, WA)
**Verdict: PASS WITH FIXES.** The JSON was enough to build a 55 s video with the same beats, pace, camera grammar and colour arc. Subtitle legibility on light scenes and the "turn is darkest" assumption needed fixes.

Files: story.json, story_data.js, stage.html, fonts/ (Inter var + Roboto 500 woff2 from fonts.gstatic.com), test_r07.mp4 (VO: piper ryan-high, length-scale 0.88, plus an ambient bed, whooshes and pops, -16.4 LUFS), sheet.jpg, measure.json.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length / format | 45-75 s, 1080x1920, 30 fps on ones | 55.0 s, 1080x1920, 30 fps, every frame unique | OK |
| WPM | 218 | 215.5 (193 words / 53.7 s speech) | OK (-1 %) |
| Sentence length | 11.9 words | 12.1 words (16 sentences); subtitle chunks 4.5 words | OK |
| Beat shares h/s/c/t/r/e | 9/23/37/14/13/4 % | 11.6/19.5/34.0/13.2/14.7/7.0 % | ~OK (ending holds 1 s longer for the sticker) |
| Hook | VO on f0, subject plus number at 3.7-5.2 s | "Point Roberts" typed at 1.1 s, "20 km" arrow and label on "20" at 5.16 s | OK |
| First hard cut | dark-blob wipe at 5.2 s | blob wipe at 6.33 s, in the first sentence gap | OK |
| Turning point | 41.17/60 = 68.6 % | 35.82/55 = 65.1 % | OK |
| Scene rhythm | 21 moves/min, avg 2.86 s, 0.7-5.3 s | 20 declared moves, avg 2.75 s, 0.7 s (whip) to 5.55 s | OK. measure.py finds only 3 luma cuts because zoom-throughs are not cuts (see fixes) |
| Transitions | 14 zoom-through + 2 wipes + 1 whip + 3 dissolves = 20/min | 13 + 2 + 1 + 3 = 19 seams in 55 s (20.7/min) | OK |
| Easing / overshoot | front-loaded log-zoom 0/.13/.47/.81/.96/1, whip ease-in, 0 % overshoot | same table (Hermite fit), ease-in whip with 5-sample blur, no overshoot | OK |
| Type | subtitles Roboto 500 52 px at y 1565; region caps Inter 800 118 px, drop 1.45->1.0 over 35 f; place labels Inter 700 96 px, typed at 0.45 char/f or blurred in per word; data labels 72 px; joke box Inter 900 60 px | all as specified | OK |
| Colour arc | natural+flags -> pastel flat -> neon -> navy -> plum/cobalt split -> flags -> white ice -> teal -> navy | same sequence; luma per beat 96/101/72/164/72/65 | OK by palette (measure turn_is_darkest = false, by design) |
| Turn darkest? | (generic check) | No: ice is the brightest beat (luma 164) | Generic check does not apply here (fix 1) |
| Side identity | US cyan / Canada coral, kept in every scene | US cyan/periwinkle/cobalt/flag, Canada coral/plum/flag | OK |
| Dos | continuous world, graphic on its VO word, number becomes a visual | 20 km, 5 sq mi, 1,200, 40 km, 2020, 20 months and 6 m each get a count-up or arrow on their word | OK |
| Donts | no static hold > 5 s, no subtitle boxes, no overshoot | longest move 5.55 s and it keeps moving; no boxes; no overshoot | OK |

## Side-by-side with the reference sheets
It reads as the same family: a waving flag fill on the hook, a pastel cyan/coral/periwinkle interlude between two black wipes, white caps over a two-tone split, a typed place label with a yellow counter pill, a black caps joke box popping from a teal pin, an all-white ice twist with a red dashed border and ink icons, and a navy close with a white line, a curved arrow and a white-outlined sticker.
Differences:
- The base is a flat procedural map, not photographic relief, so the dives feel like a vector map, not a globe.
- My flag fills are screen-aligned and cover whole regions. The reference flags follow the country shape and shade with the terrain.
- The reference sticker is small and low in the frame; mine is large and top-right.

## Missing or ambiguous in the JSON
- Hook: `hook_template.duration_s` is 3.0 but the hook beat is 0-5.23 s. Which window does the number label belong to? (unchanged; the label pops at the end of the beat)
- Subtitle placement, chunk size and legibility on light scenes (pastel map, ice) were only in PALETTE.md. #D6E4EC on #DEECF5 is unreadable. Fixed.
- Transition durations (wipe 5 f, whip 21 f, dissolve 10-22 f) were only in PALETTE.md. Fixed.
- The colour arc makes the turn the brightest beat; the harness assumes darkest. Fixed with a flag.
- `camera_moves` frame numbers are tied to the reference; nothing said how to re-time them. Fixed with a note.
- Label glow colours (cyan on numbers, white on places) were not in the JSON. Fixed.
- Still missing (not fixed): sticker size and position, flag-fill style (waving amplitude, whether it follows the country outline), and the "tile-loading" pixel effect on fast pull-outs (decode only).
- Harness bug: measure.py crashes on `json.dump` because `shot_len_ok` is a numpy bool. I ran a patched copy (`bool(...)`) from /tmp and did not edit the shared harness.

## Palette fixes applied (../../r07/palette.json, still valid JSON)
1. `colors.turn_luma`: the turn is the brightest beat (white ice), so "darkest turn" checks do not apply.
2. `typography.subtitle_layout`: baseline 1565, centred, 3-5 word chunks of ≈1.3 s, and a dark shadow plus ink outline on light scenes (no box).
3. `typography.label_glow`: white glow on places, cyan glow on numbers, white glow on arrows.
4. `transitions.types[].frames`: wipe 5 f, whip 21 f ease-in, dissolve 10-22 f.
5. `transitions.luma_cuts_per_min`: only about 3 cuts a minute show up as luma jumps, so test rhythm against declared camera moves.
6. `motion.camera_moves_note`: re-time the moves to the new VO's sentence starts, keep 20-21 moves a minute, zoom factors relative.

## Needs generated art (Flow asset list)
- `sat_base_salish_sea`: "top-down satellite imagery of the Salish Sea, Point Roberts and Boundary Bay, natural colours, cloud-free". Plate, tiled for zoom levels.
- `sat_close_border_vista`: "aerial photo at 50 m altitude of a 6 m mown strip on a border between suburban backyards, a beach on the left, a white stone obelisk". Plate.
- `us_flag_wave`, `canada_flag_wave`: "waving flag fabric texture, seamless". Texture fills, clipped to the land.
- `school_bus_icon`: "flat yellow school bus, top 3/4 view, ink outline". Cut-out.
- `border_guard_pin_icon`: "simple silhouette of a border officer in a teal pin". Cut-out.
- `boundary_monument_1`: "white granite obelisk boundary marker, small, isolated". Cut-out.
- `sticker_passport_backyard`: "cartoon passport booklet and a little house with a backyard, white-outlined sticker". Cut-out.
- Can't be tested without art: how the photographic base feels in long dives and the tile-loading blocks; whether a flag fill reads over real terrain; and the cross-dissolve from flag to satellite texture (stand-in: flat flag fading to the procedural map).
