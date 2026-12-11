# Style pack: Cut-out motion graphics (editOS)

> **Logo rule (Sarath, 2026-12-11):** never use the editOS logo or the CTA layers. The end card shows the word "editOS" written in this style instead. This wins over anything below.

**Sarath, 2026-12-05:** storytelling film v1 + cut-out retro editOS v3 are ONE style. Every section of both films is a
reusable **beat**. A new idea picks beats in a new, seeded order, so no two videos look alike, while every beat keeps
the exact moves, rig, overlays and texture that made the source film work. (The editOS canvas one-shot is its own
style: `styles/canvas-oneshot/`.)

## Production-ready rules (Sarath, 2026-12-06): every film from this style must pass all four
1. **Connected camera:** every scene hands its camera move into the next one, as the reference does. No visible cut,
   lag or static frame between beats (the composer writes a seam for every cut; `render_plan.mjs` plays it).
2. **Shuffled beats still connect:** whatever order the seed picks, each handoff flows like the reference's.
3. **One theme, one colour:** set one `"theme"` in film.json. The LUT puts every beat into it. Never mix themes in a video.
4. **Fits the storyboard:** each storyboard scene gets a role, and the beats are picked by role. Every beat keeps its
   source wonder movement untouched.
Check before delivery: a frame strip across every seam (−5 … +7 frames), plus a contact sheet of the whole film in one palette.

## The library: 16 beats (`library/beats.json`)
| Beat | From | Role(s) | World | Wow moment (engine does it) |
|---|---|---|---|---|
| r_s1 | retro v3 | hook | grid desk | tablet push-in, rigged twin in the screen, speech bubble |
| r_s2 | retro v3 | number, hook | paper rings | rings burst from the twin, zoom kick, red card SLAMS the digits, handwriting |
| r_s3 | retro v3 | compare | striped table | prop swings in, word stack, map card on a spring |
| r_s4 | retro v3 | twist | portrait poster | parallax portrait + nodding head, poster type, counter cards on the beat |
| r_s5 | retro v3 | action | studio + chalkboard | twin WALKS in, chalkboard drops and swings, lens wipe, red number |
| r_s6 | retro v3 | contrast | felt mat + hands | hands grab and leave, calm hand presses, lens wipe to the palm sticker |
| r_s7 | retro v3 | proof | damask + gilt frame | years in green boxes rising, word wipe |
| r_s8 | retro v3 | number, payoff | dark pixel | film-strip ring, pixel words, digit boxes drop on springs and flip, stamp |
| r_s9 | retro v3 | tension | red + head lid | stacking words, head lid lifts, clipboard handwriting, falling discs, card slam |
| r_s10 | retro v3 | cta | sky | phone flies in on a spring, editOS mark (brand layers) |
| st_poster | story v1 | hook, open | poster + statue | statue card, giant poster word with paragraphs, settle, blur-out |
| st_decision | story v1 | statement, contrast | ball + walk | suit-man twin walks in (WebGL mesh rig), slam word, big word typed per letter |
| st_tvman | story v1 | statement, twist | fog + viewfinder | object-head man rises from fog, brackets, typed paragraph, hard cut to the hit word |
| st_walker | story v1 | action, statement | doodle walker | object walks in on paper-strip legs and waves, words slide in, serif hit word |
| st_feeling | story v1 | feeling | heart + paper | cut-out tumbles in and settles, knock-out type with underline draw |
| st_cta | story v1 | cta | brand | editOS CTA (brand layers) |

Every beat carries its own locked layers (world plate, props with soft shadows, character rig, kinetic type, paper
fibre, vignette, light breathing, grain, dust, motion blur on fast moves). Nothing is rebuilt per film.

## How a new film is made (one flow)
1. `film.json`: title, seed, the **roles** in story order (e.g. `hook, number, statement, twist, action, feeling, cta`).
2. `python3 tools/compose.py plan films/<name>/film.json` → `plan.md`: the beats picked for this seed, each with its
   cue tags, slots and the source line. Rules: no beat twice, never the same world back to back, never 3 beats in a row
   from one engine, and among the near-best plans (least like every film in `library/history.json`) the seed picks one.
3. Write `script.txt`: one line per beat, the beat's cue tags right before the words they hit (`{s8_flip}sixty`,
   `{st_tvman.story}story`). Fill `slots` (on-screen words) and `img` (new cut-out PNGs) in `film.json`.
4. VO: `python3 -I tools/vo_tts.py script.txt vo` (draft voice, exact word times). For the real take, run `align_vo.py`.
5. `python3 tools/compose.py build films/<name>/film.json --record` → per-beat specs + `render.json` (and adds the
   plan to the history so the next film moves away from it).
6. `node engine/render_plan.mjs films/<name>/render.json films/<name>/video_silent.mp4`, then mux the VO.

Timing rule (same as the retro kit): each hit lands on its tagged word; right after a hit the move plays 1:1 at its
source frame count, spare or missing time goes into the hold before the next hit.

## Slots
- Story pages: a swapped word keeps the original word's on-screen width (auto-fit), a swapped image is fitted into the
  original image's canvas (bottom-centred), so pivots, rigs and limbs still line up (`engine/story/slots.js`).
- Retro pages: text slots as in the retro-collage kit (`TX`/`WL`), image slots through `img` in film.json.
- Keep a swapped word close to the original's length; the feeling beat's three words have fixed positions.

## New cut-outs from Flow
Screenshot the full-size image pixel-exact (no download), then `tools/prep_png.py in.jpg out.png --cut` removes the
Flow sparkle watermark and the background (rembg isnet). Paper / card props with an off-white face: cut by flood fill
from the edge instead (see the stamp in `assets/sound/`). Never a real person's face: twin characters only.

## One theme, one colour (Sarath, 2026-12-06)
A shuffled film must never look like several themes stitched together. `film.json` → `"theme"` (default `paper-red`;
also `night-gold`, `blueprint` in `themes/themes.json`). `tools/theme_lut.py` turns the theme into a 3D LUT that the
render applies to every frame: all neutrals go onto the theme's ink → paper ramp, and only true reds/oranges survive,
recoloured to the theme's ONE accent (brand orange kept). Blue felt, gold frames, yellow limbs, skin casts: all pulled
into the same palette, so every beat reads as one film.

## Connected camera at every cut (Sarath, 2026-12-06)
Measured on the source films (ORB global-motion per frame around every cut): the camera's momentum crosses the cut.
Outgoing shots accelerate into a push-in or whip (with blur); the next shot lands still moving the same way and
settles in 5–8 frames (v3: per-frame scale 1.19 → 1.12 → 1.09 → 1.03, or a 42 → 20 → 5 px slide). The composer now
writes a seam for every cut and `render_plan.mjs` plays it:
- **push** (≈60 %): out 1 → 1.18 in 6 f (ease-in), in lands at 1.2 and settles to 1 in 8 f (ease-out)
- **whip x / y** (≈40 %): out slides 35 % of the frame in 6 f, in arrives from the far side in the same direction in 8 f
- 7-sample motion blur on every carried frame; beats with their own exit move (poster blur-out, decision push,
  walker blur) keep it and only get the matching landing.
