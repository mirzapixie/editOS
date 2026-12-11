# r06 Caricature Diorama Chronicle: palette test (topic: Britain's 1840s Railway Mania)
**Verdict: PASS WITH FIXES.** The JSON was enough to build a 35 s rise-and-fall video with the right beat order, rhythm, colour arc, captions and transitions. Hero framing, caption position and the hook timing were ambiguous (fixed below).
Files: test_r06.mp4 (16 fps on ones, piper VO, -16.5 LUFS), sheet.jpg, story.json, stage.html, vo.txt, words.json, measure.json.
Font: Archivo Black woff2 from fonts.gstatic.com, embedded in stage.html. Measure: harness measure.py crashes on numpy bool in json.dump, so I ran it through a wrapper that adds a JSON default (/tmp/r06_m.py). The harness file was not edited.
| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length | 30-40 s | 35.2 s | yes |
| WPM (speech) | 171 | 174.5 (100 words / 34.38 s, piper ls 1.12) | yes (+2 %) |
| Avg sentence | 12.6 words, turn = 3 words | 11.1 (9 sentences), turn "Then, confidence collapsed." = 3 | yes |
| Hook | object on screen by 0.75-1.0 s, caption "ONE ___", flash cut ~2.9 s | loco pops 0.75 s, "ONE INVENTION" 1.94 s, flash cut 2.80 s (measured 2.75) | yes |
| Beat shares (%) | 9/18/19/5/28/21 | 8/25/15/5/24/23 | roughly (setup +7, conflict -4) |
| Turning point | 45.8 % (15.63/34.13) | 48.0 % | yes |
| Shots / avg | 16 / 2.13 s | 16 declared / 2.20 s (measure: 13 cuts, 2.51 s; same-crimson card cuts not detected by its luma threshold) | yes |
| Min/max shot | 0.94 / 3.44 s | 1.08 / 4.44 s (moral shot) | max too long |
| Transitions/min | 26.4 (9 hard, 4 invert flash, 1 smoke, 1 push-through) | 25.6 (same mix: 9/4/1/1) + hero leap blur | yes |
| Type sizes | 100 / 130 / 180 px, max 2 lines, 2-5 words | 100/130/180 (long hero lines auto-shrunk to 75 % width), all cards 1-4 words, 2 lines | yes |
| Text in-anim | disintegrate 4-6 f, line 2 +4-8 f | 5 f particle dissolve, line 2 +6 f | yes |
| Colour arc | autumn > crimson > charcoal+gold > YELLOW turn > desat daylight > near-black > sky+red balloon > crimson | same order; beat luma 83/63/41/104/60/72 | yes |
| Turn darkest? | n/a: palette turn = full yellow | turn brightest (104) and most saturated (0.93); harness flag "false" is expected | yes |
| Colour coverage (<40 dE) | primary/secondary/bg | 12.9 / 28.3 / 27.8 %, accent 2.1 % | yes |
| Every shot moves | push / breathe, accelerate into cut | every shot uses a palette camera move; all exits ease-in | yes |
| Bookend + set callback | hook hill returns at moral; stall returns in fall | both done (stall £££ to £, desaturated) | yes |
| One character, no dialogue | hero only at hook and fall | yes | yes |
| Music ducking before triplet | -25…-28 dB before closer | not tested (no music bed) | n/a |
## Side-by-side with reference sheets (00, 03)
Same family in structure: autumn-framed tilt-shift plate, then crimson collage cards with grayscale hands, then the stall set used twice, the SOLD tag on the house, the dark desk, wide white caps with a yellow hero line and a heavy vignette. Differences: (1) the reference hero is a medium close-up with a huge face (head ~35-40 % of frame width), while mine is a small full-body figure, because the JSON gave only "head ~1/3 body height" and no framing. (2) The reference crimson cards have a faint embossed silhouette (a house) behind the prop, which the JSON did not mention. (3) On the stall plate the reference caption sits at the top (y ~14 %), while the JSON said 42-50 % for plates. (4) The "era stamp" in the reference is just the caption ("XVII / NETHERLANDS") over the street, not a stamp prop. My red stamp prop was an over-reading. (5) Plates are photoreal; mine are flat vectors (expected).
## What the JSON was missing or ambiguous
1. hook_template push +12 % vs camera_moves[0] +35 %: unclear which applies. Fix: hook_template.camera_note.
2. Hook = 2.9 s, but a 13-word hook sentence takes 4.5 s at 171 WPM. Fix: hook_template.cut_note (cut mid-sentence on "they ___").
3. No hero framing. Fix: protagonist.framing.
4. Caption y for plates vs cards; no width cap vs 130 px wide font (long hero words overflow). Fix: typography.position, typography.max_width_pct.
5. Card texture (embossed silhouette) missing. Fix: animation_style.card_texture.
6. Secondary hexes (sky, dark crimson, text yellow, ink, desk, yellow vignette) only in prose or arc. Fix: colors.extra.
7. The harness flags "turn darkest", but here the turn is the brightest beat. Fix: colors.turn_luma.
8. Shot count is not a field (only avg). Fix: scene_rhythm.shot_count = 16.
9. Still open (not fixed): no per-beat shot list or durations, so my moral shot ran 4.4 s (> max 3.44). "Era stamp" in the setup template should read "era caption over street plate".
## Palette fixes applied (r06/palette.json, valid JSON, backup /tmp/r06_palette_backup.json)
- + hook_template.camera_note, + hook_template.cut_note
- + protagonist.framing
- + typography.max_width_pct = 75, + typography.position {card_with_prop_y_pct, plate_y_pct, plain_card_y_pct, note}
- + animation_style.card_texture
- + colors.extra {primary_dark, sky, text_yellow, ink_on_yellow, desk, yellow_vignette_corner, vignette}, + colors.turn_luma
- + scene_rhythm.shot_count = 16
## Needs generated art (Flow asset list)
| Name | Prompt one-liner | Type |
|---|---|---|
| hook_hill | tilt-shift miniature 1840s English hillside village with railway line, autumn trees framing top, warm painterly light | plate |
| hero_manic | big-head caricature Victorian investor, top hat, wild hair, arms spread, manic grin, medium close-up | cut-out |
| hero_broken | same caricature, slumped, sad, holding a crumpled share certificate | cut-out |
| toy_loco | miniature 1840s steam locomotive, red trim, 3D render | cut-out |
| coin_sack / hands / certificate | grayscale photo-collage coin sack; two hands; Victorian railway share certificate | cut-outs |
| street_1840s | tilt-shift miniature Victorian street with cobbles and awnings | plate |
| broker_stall | miniature share-broker stall, striped awning, certificates on table | plate (used twice) |
| rise_mound_beam | miniature loco on a dark mound, gold light beam rising, charcoal background | plate |
| lost_house | miniature Victorian townhouse, autumn, SOLD tag space | plate |
| evidence_desk | top-down dark desk, old maps, ledgers, magnifier, candle | plate |
| track_map | framed 1840s British railway map in an exhibit frame | plate |
| red_balloon | red balloon carrying a tiny locomotive | cut-out |
| triplet props | grayscale locomotive, grayscale rails, giant red locomotive | cut-outs |
Untestable here: photoreal look and tilt-shift depth, facial acting, the music bed and its ducking, and SFX timing.
