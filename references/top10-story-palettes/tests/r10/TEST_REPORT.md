# r10 Typed Flat Fable — palette test "Two Birds" (9:16, text-only)
**Verdict: PASS WITH FIXES** — the JSON builds a recognisable typed flat fable in 9:16; the 9:16 text zone puts light text on light sky (unreadable) and the Shorts rhythm numbers were missing. Both are now fixed in palette.json.
Files: story.json, build_story.py (card timings), timeline.js, stage.html, fonts/ (real Fredoka 700 + Open Sans woff2 from fonts.gstatic.com), test_r10.mp4 (68.5 s, 30 fps, stand-in G/D sine pad music, -15.8 LUFS), sheet.jpg, measure.json.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length | Shorts 55-70 s | 68.49 s | OK |
| Effective reading WPM | 145 | 140.2 (160 words / 68.5 s) | OK (-3 %) |
| Typing speed | narr 10-17 c/s, dialogue 21-34 c/s | 15 / 28 c/s (307 wpm while typing vs 256) | OK |
| Hold after typing | Shorts ~1.8 s (ref 2.7) | 1.8 s every card | OK |
| Words per card | <=20 dialogue (Shorts), <=30 | max 16 | OK |
| Avg sentence | 16.4 words | 8.4 (ellipses split lines; Shorts cap) | NO: palette avg describes the long cut |
| Hook | "Two ___" title at 0 s, flip 7 f, breathe, slide out ~4 s | "Two Birds" on screen at 0.0 s, full size 0.23 s, slides out 3.67-4.0 s | OK |
| First cut | ref 18.99 s (punch-in) | punch-in 10.17 s; first plate change 15.43 s | OK (scaled) |
| Turning point | 34.7 % (32.97/94.93) | 34.9 % (23.9 s, jump cut + 1 f pop) | OK |
| Beat shares % (hook/setup/rise/turn/conflict/res/moral) | 5.3/7.2/22.1/5.2/27.3/13.6/19.0 | 5.8/9.0/20.1/4.6/25.9/12.2/22.4 | OK (±3.4) |
| Shots / avg shot | 12 / 7.91 s | 12 / 5.71 s | NO vs scene_rhythm, OK vs new Shorts field |
| Transitions/min | 7.6 | 12 (11 cuts + 1 layer drop) = 10.5 | NO vs 7.6 (Shorts consequence) |
| Type sizes 9:16 | 150 / 96 / 72 / 64 | 150 / 96 / 72 / 64, max 920 px wide | OK |
| Flip-ins | title 7 f; card 0.08-1.14-1.0 in 10 f, settled +19 f | as spec, stepped on twos | OK |
| Camera / motion | static + 1 punch-in +30 %; -27 % darken 1 f, +40 % flash 2 f; anim on twos | punch-in 10.17 s (B off in 14 f); darken 33.1 s, flash 33.5 s; t quantised 1/15 s, typing per frame; role colours, no VO | OK |
| Colour arc | blue+soil, warm yellow, darkened storm, brown, white, grey-green, white card, warm, forest | same order (mean luma 177, 166, 159, 164, 167, 188 per beat) | OK. The darkest hit is the conflict storm, not the turn. `turn_is_darkest=true` is a trivial pass |
| Contrast of light text in the 9:16 text zone | not specified | white on #AEE1F5 1.38:1, yellow title 1.13:1, white on #C1CDB1 1.63:1 | **FAIL → fixed** with a 65 % navy band: about 4.7:1 |

## Side by side with the reference sheets (looked at only after rendering)
Same family: flat horizontal strata, typed centred blocks with a cursor, the warm yellow world, the white card with the red Fredoka moral, the grey-green forest fate and plate callbacks.
Differences: (a) the reference puts the title and narrator lines over the dark soil band, and our 9:16 text zone on the sky caused the contrast failure; (b) the reference's first fear happens in path A's world with A's transformed form (the tree) in the storm, while the arc only says "warm world darkened"; (c) the supporting cast is detailed stock art (child, hen), which placeholders can't judge.

## What the JSON was missing or ambiguous (field to add or fix)
1. `format`: no contrast rule for the 9:16 text zone. Light roles (yellow, white, cream) land on light sky or plain.
2. `scene_rhythm` / `transitions.per_minute`: these describe the 95 s cut. Trimming holds for Shorts keeps the shot count, so avg_scene and per_minute can't both hold. Shorts numbers were missing.
3. No hero size or exact text positions for 9:16. There was only 184 px @720p, and scaling that by height gives about 490 px, which is too big for two heroes side by side.
4. The punch-in in 9:16 is ambiguous: scale the plate or only the hero? Anchoring it on A at centre leaves a black edge.
5. `colors.arc` uses tree green #8A9C3F, which is not in `colors`. Antagonist red #B84037 is in PALETTE.md but not in the JSON.
6. Title slide-out is 387 px @720p, with no 9:16 value (1030 px).
7. `narration.avg_sentence_words` 16.4 conflicts with the Shorts cap of 20 words per card. Ellipsis splitting makes the measure ambiguous.
8. Not fixed, needs a decision: the fear plate should show path A's transformed form (the reference does). Consider adding this to `colors.arc[conflict]` or `scene_rhythm.connection`.

## Palette fixes applied (r10/palette.json, valid JSON, backup was /tmp/r10_palette_backup.json)
- `colors.extra.tree_green` = #8A9C3F and `colors.extra.antagonist_red` = #B84037 added.
- `format.text_contrast_9x16` added: light-text roles go only over dark plates; otherwise use a flat #3C3C4C band at 65 % behind the block, or switch to terracotta/navy.
- `format.shorts_cut_9x16` added: 55-70 s, hold 1.8 s, 15 / 28 c/s, at most 20 words, 17 cards / 12 shots, about 5.7 s per shot, about 10.5 transitions/min, sentences 8-10 words, plus a note that the 7.91 s / 7.6 per min values belong to the 16:9 cut.
- `format.layout_9x16` added: hero 300 px at x 360/720, y 1150; punch-in anchoring; title y 560 and slide-out 1030 px; header y 330, dialogue y 480, narrator y 400; moral y 860; max width 920 px.
- `protagonist.notes`: 9:16 hero size note.

Harness: measure.py crashes on json.dump of numpy bool (ran a patched copy from /tmp; shared harness untouched); its luma-cut detector also counts flashes, darken hits and text-band pops as cuts (16 cuts, avg 4.03 s).

## Can't be tested without generated art (Flow assets)
| Name | Prompt one-liner | Type |
|---|---|---|
| bird_bean_A/B | identical flat bean-shaped bird, big googly eyes, thin dark outline #53502C, body #ECB869; poses idle, blink, hop, fallen, flying | cut-out |
| plate_meadow_strata | flat 9:16 strata: sky #AEE1F5, grass band, cracked soil #946D4D, white clouds, no outlines | plate |
| plate_warm_world | flat warm autumn field, sky gradient #FFC73F→#FFD267, olive hills #89843D, ground #999F5B, low sun | plate |
| overlay_storm_rain | diagonal blue rain #2A82A0 streaks plus a lightning bolt, transparent | cut-out |
| plate_soil_fear + cat | full brown soil plate with cracks; separate flat stock-style cat with red eyes | plate + cut-out |
| plate_light_white | near-white #F4F5F2 with a bright green grass strip #6FB824 | plate |
| plate_forest_fate | muted grey-green forest, sky #C1CDB1, dark pines #393C27, ground #A3A354 | plate |
| flock_v_migrating | V-formation of small dark bird silhouettes | cut-out |
| leaf_drift | small flat orange/olive leaf | cut-out |
| music_bed | soft harmonic G/D instrumental, almost no percussion, 60 BPM feel (not Flow) | audio |
