# r04 Sunset Poster History - palette test ("What happened to milkmen?")
**Verdict: PASS WITH FIXES** - the JSON alone produced a 49.8 s video that reads as the same style family; 8 gaps fixed in palette.json.

Files: story.json, stage.html, test_r04.mp4 (VO piper ryan-high, length-scale 0.85, -16.3 LUFS, no music; palette colour coverage crimson 28 %, orange 22 %, plum 13 %, cream 7 %), sheet.jpg, measure.json, words.json.
Fonts: real Google woff2 (EB Garamond 800, Inter variable) from fonts.gstatic.com, in fonts/. Animated on ones at 24 fps inside 30 fps (t quantized to 1/24).
Harness note: measure.py crashes on numpy bool in json.dump; ran a patched copy (/tmp/r04_measure.py, `default=o.item()`). Shared harness not edited.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length | 45-60 s (ref 51.7) | 49.8 s (47.1 s speech + 2.6 s hold) | yes |
| WPM | 202 | 205 (161 words / 47.1 s) | yes (+1.5 %) |
| Avg sentence | 10.6 words (3-23) | 11.5 (3-23), 14 sentences | yes (+8 %) |
| Hook: subject on screen | hero caps on VO word 0.67 s | MILKMEN at 0.58 s (VO word) | yes |
| First cut | push 1.2-1.5 s then cut | push 0.75-1.08 s, cut 1.10 s (0.1 s before sentence 2) | yes (slightly early: VO is faster) |
| Beat shares | 8/25/32/6/14/15 % | 8.4/23.2/33.1/5.7/14.1/15.4 % | yes |
| Turning point | 65.2 % | 64.8 % (32.26 s) | yes |
| Avg / min / max shot | 3.23 / 1.17 / 7.37 s | 3.56 / 0.90 / 6.97 s | yes (min short: 3-word verdict) |
| Transitions / min | 16.3 (9 cut + 5 designed) | 15.7 (8 cut + 5 designed = 13) | yes |
| Cut timing | 0-0.15 s before sentence | 0.10 s before each sentence (from whisper word times) | yes |
| Hero type | serif caps 170 px, fit 90 % | 170 px, fitted to 90 % width | yes |
| Giant year | Inter 800 400 px | 400 px overflows for "1950s"; fitted to 86 % (~260 px) | fixed |
| Colour arc | turn = pale sand, desaturated | turning_point luma 169 (brightest), sat 0.47 (lowest); 1960s shot navy = darkest; measure.py turn_is_darkest=false is expected | yes |
| Overshoot only on props | sign -21 -> -2 deg, 1.5 s | sign pendulum + "NOT EXACTLY." bounce only | yes |
| Camera never dead still | settle drift 2-5 % | 2-4 % drift on every hold; push +9 %/8 f, +10 %/6 f, crane +8 %, dolly-left 90 %/108 f, pull-back -45 % expo-out | yes |
| Dont: subtitles | 1-3 words/scene | hero 1-2 words + 1 small kicker/label; list 3 items | yes |
| Dont: faces/outlines | none | faceless silhouettes, flat fills, grain + bottom gradient | yes |
| Symbol prop | hat in hook/twist/end | milk bottle: sign icon -> tipped bottle -> shadow on book | yes |
## Side-by-side with reference sheets (00, 06, 12)
Same family: crimson/orange/plum dusk fields, sun discs, cream serif caps, swinging sign prop on orange, extruded year, colour flips every shot. Differences:
- Reference stacks the year in 2 lines (19 / 06) at huge size; mine is 1 line fitted - JSON did not say when to stack.
- Reference skies carry small twinkling triangle sparkles and tiny props; mine are empty, so frames feel flatter/emptier. JSON never listed this decor.
- Reference has long horizontal travel (riders over arches, trucks rolling); my map and shelf shots are static infographic layouts - the "one moving prop per scene" rule is implicit only.
- My stand-in silhouettes are cruder than the ref's detailed horse/rider silhouettes (expected; needs Flow art).
## What the JSON was missing / ambiguous
1. Frame unit: "8 f", "4 f" did not say 24 or 30 fps frames -> added `animation_style.frame_rate.frame_unit`.
2. Year size 400 px only works for 4 characters -> added `fit_to_width_pct`, `layout` (2-line stack option), `shadow` to giant-year font.
3. Hero position not given -> added `position` (upper third) to hero font.
4. Pendulum numbers inconsistent (25 % overshoot vs +5.4/-7.7 peaks) -> added `typography.hanging_prop_pendulum` with tau.
5. Arc: "turn" meant two things (era turn = darkest, twist = brightest) -> added `colors.turning_point_luma`.
6. One-shot-per-sentence exceptions (hook, twist pair, 1 s verdict) -> added `scene_rhythm.cut_exceptions`.
7. Where each designed transition goes -> added `transitions.placement`.
8. Ambient decor (sparkles) absent -> added `animation_style.ambient_decor`; also `narration.max_sentence_words` 23 and `wpm_note` (speech span, hold excluded).
Still open (not fixed): hook_template.duration_s 3.0 vs hook beat 4.3 s; expo-out "50 % in 5 f, 90 % in 24 f" is not one curve (I used 2^-8x).

animation_style.frame_rate.frame_unit; animation_style.ambient_decor; typography.fonts[giant year].fit_to_width_pct/layout/shadow; typography.fonts[hero].position; typography.hanging_prop_pendulum; narration.max_sentence_words; narration.wpm_note; colors.turning_point_luma; scene_rhythm.cut_exceptions; transitions.placement.
## Needs generated art (Flow asset list)
| Name | Prompt one-liner | Type |
|---|---|---|
| dusk_hill_milkman | flat vector dusk, crimson sky, orange sun, plum hill, tiny faceless milkman with crate on crest | plate |
| milk_sign | hanging crimson wooden sign with cream milk-bottle icon and MILK serif, flat, no outline | cut-out |
| town_map | top-down flat orange town map, crimson street lines, plum houses, crimson dairy | plate |
| night_street | plum night street, navy row houses, crescent moon, cream bottles on steps, parallax layers | plate (3 layers) |
| milkman_walk | faceless plum/navy milkman silhouette with cap and wire crate, walk cycle | cut-out |
| fridge_open | 1950s cream fridge, door opening, warm light, red bottles inside, long plum shadow | cut-out |
| market_shelf | supermarket shelf of cream milk cartons on plum shelves, muted crimson wall | plate |
| car_night | crimson 1960s car with headlight cone, store front, plum night | cut-out + plate |
| empty_doorstep | pale sand empty doorstep with one tipped glass milk bottle | plate + bottle cut-out |
| modern_van | cream refrigerated delivery van, crimson field, orange sky, plum houses | cut-out + plate |
| history_book | open/closed book on muted crimson table, milkman page art, bottle shadow on cover | cut-out |
