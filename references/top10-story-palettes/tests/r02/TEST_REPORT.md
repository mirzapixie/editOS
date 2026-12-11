# r02 Crimson Collage Essay — palette test
**Verdict: PASS WITH FIXES.** The JSON was enough to build a new 27.1 s video ("What if laziness was never the problem, but burnout was?") with matching timing, colour arc and type. The gaps were the text layout, the reference colours that were only in PALETTE.md, and the basis for the WPM and type sizes.

Files: story.json, stage.html (real DM Serif Display woff2 from fonts.gstatic.com, embedded), test_r02.mp4 (24 fps, piper VO + synthetic 95 BPM pulse, -16.6 LUFS), sheet.jpg, measure.json.
| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length / aspect | 20–30 s, 9:16 1080x1920 | 27.1 s (content 21.75 + 5.35 own end card), 1080x1920 | OK |
| WPM | 224 speech / 196 whole window | 212 speech (silence-detect) / 197 whole (71 words, 21.58 s, piper length-scale 1.0) | OK (-5 %) |
| Sentence length | 10.1 words, 7 sentences, one 3-word list | 71 / 7 = 10.1; list "Planners, supplements, productivity apps." | OK |
| Hook | subject on screen from 0 s; ribbon at ~1.2 s; half face/skull on BUT | LAZINESS at 0.20 s; ribbon wipe 0.96–1.46 s (measured 1st cut 1.33 s); split on BUT at 2.06 s, in #9d5d60 | OK |
| Beat shares (of 27.1) | 14.6/11.5/13.7/15.2/10.7/14.5/19.8 | 10.6/13.4/14.6/15.4/10.3/15.9/19.7 | Hook short (VO is quicker than the template) |
| Turning point | 10.79 s = 39.8 % | 10.48 s = 38.7 % | OK |
| Shots | 11 in 21.75 s, avg 1.98, min 0.79, max 3.17 | 12 declared, avg 1.81, min 1.07, max 2.80 (the detector finds 11 cuts, avg 2.26 incl. the CTA; same-luma face swaps and the iris are missed) | OK |
| Cut on first word of each sentence | ±2 f | all 7 sentence starts are cuts (word times from faster-whisper, snapped to silences) | OK |
| Transitions/min | 27.6 (3 cut, 2 cut+invert, 2 ribbon/paper wipe, 1 crash zoom, 1 liquid 2 f, 1 iris) | 11 seams in 21.75 s = 30.3/min, same mix (crash zoom ×2.27 hold 2 f; liquid 2 f at 13.49 s; iris 16.85–17.62 s) | OK |
| Frame rate | 24 fps, 18 unique | every 4th frame held; 14.6 changed frames/s measured | OK |
| Camera | +44 %/28 f ease-in; ×0.75/12 f then ×1.11/24 f; ×0.73+×0.84 to iris; ×2.19/16 f ease-out | all implemented as specified | OK |
| Type sizes (cap) | 150 / 240 / 58 / 30 / 20 | 150 / 240 / 58 / 30 / 20; long hero words were shrunk to fit, down to 48 cap | Partly (see fixes) |
| Text in/out | 1-f pop, typewriter 0.7 ch/f, RGB glitch, echo ×3 with one mirrored, letter spray; no fades | all used; out = carried by the cut | OK |
| Colour arc | muted hook → greyscale setup → saturated conflict → … → iris to black → warm verdict | saturation per beat 0.60 / 0.23 / 0.73 / 0.73 / 0.71 / 0.63; resolution darkest (luma 28.6); amber lamp + pink heart at the end | OK |
| Turn darkest (harness) | n/a for this palette | false: the darkest beat is the resolution (iris), as the arc says | Expected |
| Colour coverage (ΔE<40) | primary #430506, bg #200000 | primary 49 %, bg 64 %, accent 0 % (accent is only used in thin dotted lines) | OK |
| Don'ts | no flat vector, no sans, no shot >3.2 s, no slow fades, no real faces | serif only, all faces invented, no fades; procedural art is flatter than the reference (placeholder) | OK* |

## Side-by-side with reference sheets (sheet_01, sheet_05)
- Same family: crimson radial field with a lit centre, a heavy vignette, a single centred head that reappears, red dotted surgical marks over a grey face, cream DM Serif caps with a glow, a half face / half skull, and a closing pink heart on dark crimson.
- Different: the reference sets words over and around the hero, often overlapping it and cropped off the frame edge. My captions sit in top and bottom bands, which reads more like a poster than a collage. The reference collage is dense (props stacked behind the head, paper rings, floating dust); mine has one prop per shot. The reference faces are photoreal and fill about 60 % of the frame width; mine are flat stand-ins at about 45 %.
- Grain and dust were too weak in the first render. I strengthened the grain and added dust specks, but the reference shows more texture than the JSON describes.

## Missing or ambiguous in the JSON (concrete fields)
1. `typography.size_basis`: PALETTE.md says the sizes are cap height; the JSON did not. *Added.*
2. `typography.layout`: no text placement rule (over the hero or in bands; what happens to a hero word wider than the frame). *Added a note from the side-by-side.* Later: per-role anchor positions.
3. `narration.wpm` basis: speech-only versus whole window was only in the .md. *Added wpm_basis, wpm_whole_window, speech_s, words, sentences.*
4. `colors`: the turn red, cyan flash, lamp, heart, engraving ink/paper and lit centre were only in the .md. *Added colors.extra.* Still missing: coin copper and the skin-tone hexes for the resolution.
5. `colors.darkest_beat`: the harness assumes the turning point is darkest, which is wrong here. *Added.*
6. `frame_rate.repeat_pattern`: *Added.* `scene_rhythm.content_shots` / `applies_to`: CTA rules were unspecified. *Added.*
7. Not fixed (needs a re-decode): `hook_template.duration_s` 3.0 against the hook beat end of 3.96; a time for each transition (only the ribbon at 1.2 s and the flash at 9.5 s are known); the counter's meaning (the reference counts years); texture density (props per shot, dust amount); the sound mix (music level against VO).

## Palette fixes applied (r02/palette.json, still valid JSON; original saved at /tmp/r02_work/palette.orig.json)
- typography.size_basis; typography.fonts += sub-label 20 px wide-tracked; typography.layout
- narration.wpm_basis, wpm_whole_window 196, speech_s 19.02, sentences 7, words 71
- colors.extra {lit_centre, halftone_light, engraving_ink, engraving_paper, background_alt, turn_word, invert_flash, lamp, heart}; colors.darkest_beat
- animation_style.frame_rate.repeat_pattern; scene_rhythm.content_shots 11, scene_rhythm.applies_to
## Harness note
measure.py crashes at json.dump because numpy bools are not JSON-serializable. I ran a copy patched with `default=lambda o:o.item()` from /tmp and left the shared harness untouched.

## Can't be tested without generated art (Flow assets)
| Name | Prompt one-liner | Type |
|---|---|---|
| portrait_halftone | invented adult face, front, neutral, B&W hex-dot halftone, eye line 1/3 | cut-out |
| portrait_engraved + skull_engraved | same face as a stipple/line engraving on cream paper, plus a matching skull | cut-out (pair, aligned for the half/half split) |
| tired_face_aging | same face, dark hair → grey hair, tired eyes, halftone, warm light | cut-out (2 states for the morph) |
| pillow_halftone | rumpled pillow, top view, B&W halftone | cut-out |
| stopwatch_engraved | vintage alarm clock, engraving style | cut-out |
| price_tag | paper price tag on string, halftone, no logo | cut-out |
| planner / supplement_bottle / phone_apps | generic productivity planner, unbranded pill bottle, phone with app grid (no logos), engraved | cut-outs |
| desk_lamp_warm | vintage desk lamp switching on, amber glow | cut-out |
| burnt_heart | anatomical heart, cracked and ember-lit, pink engraving | cut-out |
| crimson_paper_plate | dark crimson paper texture, grain, scratches, vignette | plate |
| liquid_macro | red/pink liquid bubbles macro, 2 frames | plate |
