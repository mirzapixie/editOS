# r08 Evidence Board Whodunit: palette test ("Who really invented the telephone?")
**Verdict: PASS WITH FIXES.** Timing, beats, VO, subtitles, colour arc, motion grammar and the locked camera all rebuild from the JSON. Plate content and density were missing, so the sparse test boards read thinner than the reference.

Files: story.json, timeline.js, stage.html (fonts/ = real Google woff2: Nunito 900, Special Elite, Permanent Marker), vo_r08.wav, test_r08.mp4 (59.0 s, 1080x1920, 30 fps, -16.1 LUFS), sheet.jpg, measure.json. VO: piper ryan-high, length-scale 1.3, each sentence synthesised separately and joined with 0.6 s gaps. Word times from faster-whisper small. Facts and caveats are in story.json.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length | 50-60 s | 59.0 s | OK |
| WPM (speech / total) | 149 / 131 | 155 / 133 | OK (+4 %) |
| Avg sentence words (range) | 10.5 (4-17) | 9.4 (4-16) | OK, slightly short |
| Beat shares h/s/c/t/r/e % | 8.5/17.9/30.5/10.8/16.1/16.2 | 8.9/19.5/30.3/10.0/16.9/14.3 | OK |
| Turning point position | 56.9 % | 58.8 % | OK |
| Hook: subject/question on screen | frame 0, no title card | VO and board at f0; "WHO INVENTED IT?" note at f0 | OK |
| First hard cut | 15.27 s | 15.58 s (under "Watson") | OK |
| Hard cuts / avg plate | 3 / 14.47 s (10.17-18.67) | 3 / 14.75 s (15.6, 15.0, 8.8, 19.6) | OK, but plate C is 1.3 s under the min |
| measure.py shot length | - | 5 "cuts", avg 9.83 s, shot_len_ok false | False positives: the chaos ramp and impulse peaks pass the 18 threshold, as they do in the reference's cuts.txt |
| In-plate bursts | 17 (17.6/min) | 17 (17.3/min) | OK |
| Burst peak mean change (54x96) | std ~10, chaos 9 to 23, impulse 34 | std 4-20, chaos 18.8, impulse peak lies inside the cut frame | ~OK |
| Overshoot / return to rest | 0 % / still diff 1.8-2.4 | 0 (eased) / 0.7-1.8 | OK |
| Unique fps | 24 in 30 (4 new + 1 repeat) | 4+1 pattern measured | OK |
| Camera | locked | locked (no global transform) | OK |
| Subtitles | Nunito 900 68 px, centre y 1595, coral #EC6B49 box 90 px, hard swap | same; 42 chunks, avg 3.1 words; "But" / "careful:" are single-word chunks | OK |
| Colour arc / turn darkest | news→cork→dark wood→dossier | luma 160/151/78/69/125/125; measure says the turn is darkest | OK |
| Red as only accusation colour | string/seal/pins/"?" | yes | OK |
| Ending | open, board still moving | last 0.5 s mean change 4.2 on "first." | OK |
| Music/SFX | none | none | OK |

## Side-by-side with the reference sheets
Same family: paper colours, red string, the hook seal drop that slides down the face, the scatter-and-snap motion, coral word box, four plates with the same arc.
Gaps:
1. Reference boards are packed edge to edge and the hero portrait spans about 70 % of the width. Mine float on empty paper with 380 px portraits. The JSON had no density or scale value.
2. Reference bursts bring extra props in (red location pins, coral discs, magnifier rings, black balls, "?" marks). The PALETTE.md line "new props appear only inside a burst" was not a field, so I didn't build them.
3. The reference caveat plate C is built around the celebrity suspect's big portrait. I filled mine with notebook/caveat sheets because the JSON did not say what each plate shows.
4. Placeholder silhouettes cannot match the photographic B&W portraits and 3-D skull props. That is art-dependent.

## What the JSON was missing or ambiguous
- No per-plate spec (which beats, cut time, ground colour, hero, evidence).
- The cut rule conflicts: "under the last word" vs a test brief that cuts on first words. Cut 2 (29.03 s) sits mid-conflict at a chaos peak, and that was only in prose. No composition or density value, and no list of props that exist only during bursts.
- Subtitle layout (chunk size, single-word chunks, line chars, box) was only in prose and the in_anim string.
- hook_template.duration_s 3.0 vs the hook burst 0.5-4.6 s and the hook beat 0-4.9 s.
- No scale given for the mean-change numbers. measure.py's 18 threshold fires on chaos ramps (the reference does the same).
- bpm_range [null, null] still triggers a schema warning (left as is because it is intentional). Harness bug, not palette: measure.py crashes on json.dump of numpy bool. I ran a patched copy (/tmp, default=o.item()). The shared harness is unchanged.

## Palette fixes applied (r08/palette.json, valid JSON, backup /tmp/r08_palette_backup.json)
- scene_rhythm.cut_rule: last-word onset, or the chaos-ramp peak for cut 2; beats stay on sentence first words. scene_rhythm.plates[A-D]: beats, start/end, ground hexes, hero, evidence for each plate.
- animation_style.composition: edge-to-edge density; hero portrait ~70 % of width; subtitles over the board. motion.burst_only_props: pins, coral discs, balls, magnifiers, "?" marks, scraps.
- motion.measure_note: 54x96 luma scale; the 18 threshold fires in chaos ramps. typography.subtitle_layout: chunk 3.6 (1-7), single-word chunks, 2 lines × 18 chars, 830 px, pitch 96, centre 1595, box spec.
- hook_template.subject_on_screen_s = 0 and hook_template.note (3.0 s vs 4.6 s vs 4.9 s). narration.pause_between_sentences_s [0.5, 0.7] and narration.sentence_words_range [4, 17].

## Needs generated art (Flow assets)
| Name | Prompt one-liner | Type |
|---|---|---|
| bell_portrait | B&W 1870s head-and-shoulders photo of a bearded Victorian scientist, white sticker border | cut-out |
| gray / meucci / edison / reis mugs | B&W period mug-shot portraits of 19th-c. inventors, sticker edge, typed caption strip | cut-outs ×4 |
| board_A_newsprint | 1876 Boston newsprint collage with mustard torn paper, map card, red string, full frame | plate |
| board_B_cork | warm orange cork board in dark-wood frame, pins, red string web, red "?" marks | plate |
| board_C_folder | low-key dark wood desk, mustard case folder on newsprint, patent-office papers | plate |
| board_D_dossier | off-white dossier on near-black desk, evidence grid, strings converging to centre | plate |
| props | antique telephone/liquid-transmitter cut-out, patent document, notebook sketch page, red wax seal, map pins, magnifier, black balls | cut-outs |
| culprit_silhouette | black head-and-shoulders silhouette with red "?" on paper | cut-out |
