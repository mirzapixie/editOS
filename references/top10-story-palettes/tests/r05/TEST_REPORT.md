# r05 "Silent Twist Short": palette test report
**Verdict: PASS WITH FIXES.** The JSON was enough to build a new wordless 13-shot story ("The Inspector") with the right timing, pose-pop acting and colour arc. It was not enough to reach the reference's *look* (painted backgrounds and acting angles were undefined), and the shot list had to be inferred.

Files: story.json · stage.html · test_r05.mp4 (31.30 s, 1080x1920, 30 fps, synthetic music + SFX stand-in, -16.7 LUFS) · sheet.jpg · measure.json. Font: Patrick Hand 400, real woff2 from fonts.gstatic.com (bundled here). Built from palette.json + PALETTE.md only. I glanced at the decode's cut list after building and did not change the build.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length / aspect | 25–35 s, 9:16 | 31.30 s, 1080x1920 | OK |
| Shots / cuts | 13 shots, 12 hard cuts + 1 black frame | 13 shots, 13 measured cuts (12 + the black frame) | OK |
| Avg / min / max shot | 2.41 / 0.63 / 5.27 s | 2.24 / 0.63 / 5.23 s | OK |
| Transitions/min | 23.0, hard cuts only | 23.0, hard cuts only | OK |
| Beat shares | 12/24/31.9/15.8/7.6/8.7 % | identical (built to those times) | OK |
| Hook | subject + intent in shot 1, first cut 3.77 s | inspector walks in with punch raised by 0.5 s; first cut 3.8 s | OK |
| Turning point | 21.27 s (68 %) | 21.27 s (68.0 %) | OK |
| Narration / WPM | none, 0 WPM, no captions | none, 0 words on screen | OK |
| Unique fps | ≈12.8 mean, 1.5–30 per shot | 12.0 mean (377/939 unique), 3.7–29.9 per shot | OK |
| Pose pops | 8.80 / 15.77 / 23.70 s, no in-betweens, 0 % overshoot | same three times, hard switch | OK |
| POV pan | -405 px over 66 f, linear, scale 0.991 | same | OK |
| Axial cut-in | x1.97 | x1.97 (placed at 23.20 s, see gaps) | OK* |
| ??? glyphs | 12 in 24 f, ~33 px, white, cut off on next pose | 12 in 24 f, 33–50 px, gone at the 25.30 tear pop | OK (33 px reads small) |
| Colour arc (luma) | 31 → 56 → 128 card → 37 → ~55 → 26 | 32 → 57 → card 123 (beat avg 83) → 35 → 58 → 28 | OK |
| "Turn is darkest" (harness) | bookend: the ending is darkest | false (ending 28 < turn 35), as in the reference | n/a |
| Palette hex coverage (ΔRGB<40) | primary/secondary/bg | 32 % / 12 % / 5.6 % | OK |
| Dos (holds + loops, 3 objects with inserts, colour bookend) | – | sweat, fly, tears and z-loops; shoes, slip and lunch box each have an insert or cut-in | OK |
| Don'ts (no VO, camera locked, no CTA) | – | camera locked except one pan; ends on a held wide + black | OK |

## Style-family check vs reference sheets (sheet_00, sheet_05)
**Same family in grammar.** Both have a night door wide with a sleeping moon and "z z z" (warm windows on blue night), a warm interior, the bright flat panic card, a drain to greys, the dark sorrow card, a night bookend, and a black-bodied, white-faced lead with big dot eyes.
**Not the same in finish.** The reference uses painted, lit backgrounds (gradients, wall texture, cast light), shows the character in 3/4 and from behind (OTS with a profile eye), and uses crouched, reaching body acting. My stand-ins are flat fills with front-on poses. A viewer would read the test as "same format", not "same show". The palette never asked for the painted look or the angles; it only says "softly painted".

## What the JSON was missing or ambiguous (fields to add or fix)
1. **No per-shot list.** Only beats were given, so I had to guess where the 13 cuts and the axial cut-in fall. The cut-in actually belongs in conflict (§6→7), not the turn. Added `shot_grammar`.
2. **No numeric luma per beat.** Luma values sat only in arc prose. Added `colors.luma_targets`.
3. **Arc rule clashes with the harness.** The palette arc is a bookend (the ending is darkest), but the harness checks "turn is darkest". Added `colors.arc_check`.
4. **No hexes for the key prop or sorrow card.** These two colours had no hex fields (they were only in prose). Added `colors.key_prop` #e79228 and `colors.sorrow_card` #373132.
5. **No unique-fps guidance per shot type.** Only the 12.8 mean was given. Added `animation_style.unique_fps_by_shot`.
6. **No background rendering or camera-angle spec.** This was the biggest look gap. Added `animation_style.rendering`.
7. **No outline weight.** Added `outline_px_at_1080` (an estimate; it should be measured).
8. **Pop times and post-pop hold only in prose.** Added `motion.pose_pops_s` and `hold_after_pop_before_cut_f`=6.
9. **Symbol glyph set not listed.** Added `typography.symbol_glyphs`.
10. **Sound has no stems or levels.** There are no per-SFX levels and no music/SFX balance. Not fixed; it needs a listening pass.

**Harness bug:** measure.py crashes on `json.dump` because of a numpy bool. I ran a patched copy (/tmp/r05_measure.py, `default=lambda o:o.item()`) and left the shared harness untouched.

## Palette fixes applied (../../r05/palette.json, still valid JSON; backup at /tmp/r05_palette_backup.json)
Added: `shot_grammar` (9 entries; the axial cut-in is placed in conflict) · `colors.key_prop`, `sorrow_card`, `luma_targets`, `arc_check` · `animation_style.unique_fps_by_shot`, `outline_px_at_1080`, `rendering` · `motion.pose_pops_s`, `hold_after_pop_before_cut_f` · `typography.symbol_glyphs`.

## Can't be tested without generated art: Flow asset list
| Name | Prompt one-liner | Type |
|---|---|---|
| inspector_poses | strict train ticket inspector, black uniform + peaked cap, white face, huge round dot eyes, moustache, thick-outline flat cel; poses: stride, catch (punch raised), squint, panic O, stunned, sobbing, seated alone | cut-out (per pose) |
| night_carriage_plate | night train carriage at a platform, warm lit windows, sleeping crescent moon, softly painted, 9:16 | plate |
| carriage_interior_plate | warm beige train interior, wood floor, ceiling lamps, open dark-blue door, bench right | plate |
| kid_corner_pov_wide | dim grey-brown bench corner, hooded kid asleep (back turned), torn bag, patched curtain, dented tin lunch box, empty bottle; 1485 px wide for the pan | plate |
| worn_shoes_insert | close-up of a child's worn canvas shoes, toe through a hole, flapping sole, one orange lace | plate |
| hospital_slip_insert | grey paper appointment slip, red cross, circled calendar day, ECG line, no legible text, a fly | plate |
| lunchbox_set | dark grey night bench, dented tin lunch box opening on a single roti, sleeping kid shape | plate + lid cut-out |
| sorrow_hands_insert | warm brown table: lunch box, a hand leaving coins + an orange-striped paid receipt | plate |
| empty_platform_coda | empty night platform, lamp post, bench, inspector small and alone, train gone | plate |
