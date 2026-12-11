# r01 palette test: Archive Collage Origin Story -> "the shopping cart (1937)"
**Verdict: PASS WITH FIXES.** Timing, VO pace, colour arc and transitions rebuilt from the JSON alone and came out close to the reference. The beat templates are tied to the reference story, and the JSON had no shot list or text layout, so I had to make choices the palette should make. I added those fields to palette.json.

Files: story.json, script.txt, vo.wav (piper ryan-high, length-scale 1.2, -16 LUFS), words.json (faster-whisper small.en), stage.html (fonts are real Google woff2 files embedded as base64: Special Elite, Archivo Black 400, Alfa Slab One, Playfair Display 700 italic, Oswald 700, Libre Baskerville 700), test_r01.mp4 (40.5 s), sheet.jpg, measure.json. Note: measure.py crashes on numpy bool in json.dump, so I ran it through a wrapper that converts numpy types. I did not edit the harness.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length | 35-45 s | 40.5 s | yes |
| WPM (speaking) | 162 | 170.5 (+5 %) | yes |
| Avg sentence words | 6.5 | 5.9 (14 story sentences, 83 words) | ~yes |
| Story words | 78 | 83 | yes |
| Hook: object on screen / year on screen | at 0 s / as spoken | cart + hand at 0.0 s / "1937" written 1.96-2.92 s | yes |
| First cut | 2.53 s, on "Nobody" | 3.67 s, on "Nobody" (spoken "nineteen thirty-seven" is slower) | late but rule kept |
| Beat shares (h/s/c/t/r/e/cta) | 6/14/19/14/24/9/13 % | 9/14/18/15/20/11/12 % | yes |
| Turning point position | 39.4 % | 40.9 % (16.56 s) | yes |
| Avg shot | 2.91 s (min 1.03, max 5.43) | planned 2.89 s (13 shots + CTA); measured 3.12 s (one defocus cut not detected) | yes |
| Transitions / min | 17.9 | 19.3 (13: 8 cut, 2 defocus, 1 burn, 1 whip, 1 dissolve) | yes |
| Colour arc: turn darkest | luma ~32 | 38.0, darkest beat | yes |
| Light flip on "Suddenly" | luma ~159 | 155.9 (resolution), cut at 22.74 = word start | yes |
| Accent push / roll / hero pull-back / stamp pull-back | x1.73 26f / x1.58 -24 deg 93f / x0.70 -> x0.82 40f / -21 % 8f | all built as specified | yes |
| Name stamp 0.2 s before VO | -0.2 s | "CART" stamp 34.68, VO 34.88 | yes |
| 12 fps animation in 30 fps | unique_fps 12 | time quantised to floor(t*12)/12; transitions at 30 fps | yes |
| Type sizes | 90/135/360/130/130/180 | 54-100 / 120-150 / 300 (hook), 200 / 130 / 120 / 180 | yes |
| No full subtitles; still bodies; no pure white/black | dos/donts | key phrases only; people are static cut-outs; aged-paper palette + vignette | yes |
| Palette hex coverage (within 40) | - | bg 45.7 %, primary 16.4 %, secondary 11.4 %, text 8.1 %, accent 0.25 % | accent low (used only on key words, circle and stamp) |

## Side-by-side with the reference sheets
Same family: sepia, olive and cream tones, an oval vignette, the dark-to-bright flip on "Suddenly", the red key word, and the two-line "still nobody / cared." punchline in Archivo and Alfa. The CART stamp on a wood board also matches.
Differences: (1) the reference uses full-bleed photo-real scenes (crowd at an arch, WW1 desk, soldier) with the key phrase laid large over the scene, while I used flat vector stand-ins and put text on cards; (2) the reference's 'nobody cared for N years' is a book flipping dated pages, which the JSON never describes; (3) the reference 'Suddenly' is large and red over a line-art hand, mine is typewriter on newsprint; (4) the reference holds the punchline over the crowd shot instead of giving it its own shot.

## What the JSON was missing or ambiguous (field to add or fix)
1. `story_structure[].template` is the reference's own history ("N years", "another maker", "outside event", "company put one on its product"). The cart story has none of these. Fixed by adding a generic `role` to each beat; adapted templates are recorded in story.json.
2. No `shot_list`: which beat gets which shot type (book page flip, portrait, crowd, darkest prop, light flip, hero drop, stamp board) and which camera move or transition goes on which shot. I had to infer these from the order in the MD. **Still to add** (not applied, too big).
3. Transition durations were only in the MD. Fixed: `transitions.types[].duration_frames`.
4. 12 fps inside 30 fps cannot be expressed with harness `--step`. Fixed: `frame_rate.pattern`.
5. Sentence pause (0.6 s) was missing from the JSON. Fixed: `narration.sentence_pause_s`, plus `narration.words_story` = 78.
6. Luma target existed only for the turning point and the flip. Fixed: `colors.arc_luma_target` for every beat.
7. Where the text sits (overlaid on the scene vs on a card) was not specified, and the handwritten hook year clashed with "Playfair Display Italic". Fixed: `typography.layout`.
8. Archivo Black only exists at weight 400, not 900. Fixed: `typography.font_notes`.
9. It was unclear whether the push "x1.25 over 2-2.5 s" holds or keeps drifting. Fixed: `motion.story_shot_push`.
10. Still open: the hero-word highlight colour for "Suddenly" (red in the reference, black ink in `typography.highlight`).

## Palette fixes applied (r01/palette.json, still valid JSON; backup at /tmp/r01_palette_backup.json)
Added: `story_structure[].role` (all 7 beats); `narration.sentence_pause_s` 0.6 and `narration.words_story` 78; `transitions.types[].duration_frames` (cut 0, defocus 12, dissolve 24, burn 14, whip 8); `animation_style.frame_rate.pattern`; `colors.arc_luma_target`; `typography.layout`; `typography.font_notes`; `motion.story_shot_push`.

## Can't be tested without generated art (Flow asset list)
| Name | Prompt one-liner | Type |
|---|---|---|
| hook_workbench | top-down aged wood workbench, warm amber light, 1930s wire shopping cart handle and a blank paper tag, shallow focus | plate |
| hand_push / hand_pen / hand_place | 1930s shirt-cuff hand pushing a handle / writing with a fountain pen / placing a paper, photo-real | cut-out |
| goldman_portrait | colourised archival-style portrait of a 1930s grocer in a suit, waist-up, soft cut-out edge (generic likeness, not a real photo) | cut-out |
| folding_chair_cart | 1937 folding-chair frame with two wire baskets on four small wheels, photo-real prop | cut-out |
| humpty_dumpty_store | sepia 1930s Oklahoma City grocery storefront, period photo look | plate |
| crowd_1937 | sepia 1930s shoppers in a grocery aisle, hats and coats, still photo | plate |
| hired_shoppers_aisle | dark low-light 1930s aisle, two well-dressed shoppers with full wire carts, olive/brown | plate |
| suddenly_newsprint | bright aged newspaper page with line-art hand pushing a cart, rust ink | plate |
| hero_cart_full | 1940s nested shopping cart full of groceries, photo-real, on cream paper wall | cut-out |
| patent_board | brown wood board with an aged patent sheet "folding basket carrier" | plate |
| cta_book | old book opening on a wood desk, top-down | plate |
TTS note: piper's "Cart." is transcribed by whisper as "Cut!". The one-word closer depends on the real VO (ElevenLabs) pronouncing it clearly.
