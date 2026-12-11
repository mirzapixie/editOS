# 06 · Recreate — "The patient editor" (editOS) v1

Render: `retro_editos_v1.mp4` (1080×1920, 30 fps, 41.5 s, VO `audio/vo_v1.mp3`). Side-by-side with the reference: `retro_editos_v1_vs_reference.mp4` (ours left, reference right, both from 0 — ours is 5.6 s shorter because the VO is shorter; beats are matched per section, not per absolute time).

Engine: `build/film.html` + `lib.js` + `s2part.js` + `sections.js` (Canvas 2D, `init()` → `renderAt(t)` in VO time, animation stepped on the reference's 16 fps grid). Render: `node render.mjs film.html out --fps 30`.

## Sections (our time · ref frames · what carries over · what we swapped)
| Sec | Ours | Ref | Kept from the reference | Swapped for the editOS story |
|---|---|---|---|---|
| S1 | 0.00–1.30 | f0–17 | white grid desk, tablet, push 1→1.38 (ref zoom keys), speech bubble on f2 | caricature = our Flow twin; bubble "I'm an editor" |
| S2 | 1.30–3.66 | f18–63 | paper-cut red/white rings from the silhouette distance field, zoom kick f19–f20, 300 card + red slam card, yellow write-on | "381" (hours), "hours of footage" |
| S3 | 3.66–7.39 | f64–136 | fan swings in −75°→0° about left-middle in 3 frames, slide-off down-right in 4, blue/white striped table framed by pens, grunge white type stack word-by-word, card slides in from the left in 6 frames | bills → B&W film strips; olive basket → film reel; coins → gold reels; Greece map → studio lot plan; "THAN A WHOLE FILM STUDIO" |
| S4 | 7.39–9.80 | f137–190 | portrait on a dark wall, yellow 2-line poster type popping per word, one/two/three counter cards on orange/grey/black (4 frames each), white "1 3 2 THREE YEARS" | man holding an SSD (Flow twin); "BUT HE IS NOT POSTING IT" |
| S5 | 9.80–14.06 | f191–280 | blue felt studio, zoom-out after cut, flying discs, "HE'S BEEN / ___" stack, chalkboard drops on its pin and swings to rest, letter type-on, magnifier lens wipe, chromatic "WENT UP", red "80%" | "STUDYING", board "SHORT-FORM / VIEWS" |
| S6 | 14.06–19.21 | f281–361 | green cutting mat, hands grab, hand rests, lens wipe onto open palm with red "WHY" sticker, push-in, "BECAUSE HE'S DONE THIS BEFORE" grey→white | instant photos instead of bills |
| S7 | 19.21–21.89 | f362–415 | blue paper, serif "In / And", pink years in dark-green boxes rising, red damask + gilt frame, "HE WAITED" wipe | 2016 / 2020 |
| S8 | 21.89–28.33 | f416–530 | ring zoom-out around the portrait, pixel words in dark boxes, dark scene pixel type with red second line, underline sweep, green grid red-box pixel digits 2→200→230, PERCENT type-on, stamp slides up with a face sticker | ring of film strips; "THEN POSTED BIG", "WHEN TRENDS EXPLODED", "& NOW SHORT-FORM"; VIEWS stamp + our twin's head (no real faces) |
| S9 | 28.33–36.38 | f531–665 | red "THAT'S VERY HIGH" stacking, blue portrait head-lid lift with a stack rising, black "WAITING" glitch, clipboard handwriting, cupped hands, falling discs, yellow card slam | stack of SSD drives instead of gold bars; "SO HE'S SITTING ON FOOTAGE", "OR DOES HE START EDITING" |
| S10 | 36.38–41.50 | f666–754 | sky world, floating props, red "EDITORS", second line, phone flies in rotating and settles, floating | earnedits site → editOS brand mark (kit layers, additive) popping in on "edit O S" with the brand pop curve; tagline BIG IDEAS. / BUILT FASTER. No hand-written logo. |

## Rules followed
- No real people: Buffett and the Trump face sticker are replaced by our Flow twin; the EarnEdits sign-off is replaced by the editOS CTA.
- Hits land on our VO words (word times from energy dips, see `VO_SCRIPT_v1.md`); move lengths keep the reference frame counts.
- Flow watermark removed from every still (grid-period patch on mats, inpaint elsewhere).

## Known gaps (v1)
- Missing Flow assets (tablet desk, studio-lot table, cupped hands, brass reel) were drawn procedurally or cut out (hands = mirrored open-palm cutout).
- S6 hands are stills cut on the words, not continuous hand motion like the reference.
- S10 props are the VIEWS stamp and SSD stack (stand-ins for the reference's camera and computer).
- No music/SFX (VO only).

## v2 (2026-12-05) — character rigs, smooth motion, texture
- Caricature rigged: head cut at the chin (`car_head.png`) on a neck pivot over `car_body.png`; idle sway plus a damped nod on every stressed VO word (BEATS list); body breathes from the feet. Used in S1 (tablet), S2 (rings), S8 (head sticker).
- S5 walker rigged (`std_head/std_body`): step bob, hip sway, forward walk scale, head counter-rotation.
- S4 portrait split into plate + person + head (`ssd_plate/ssd_body/ssd_head`): parallax push (person moves faster than the wall), breathing, head nods.
- S6 hands cut out (`hand_grabL/R`, `hand_rest`) and animated over the mat: two hands come in and grab, idle micro-motion, leave; resting hand lands from below and presses.
- Motion is continuous at 30 fps (no 16 fps hold); 7-sample motion blur on fast moves (fan swing, slide-off, card, board drop, lens wipes, ring zoom, stamp, phone).
- Finish layer on every frame: paper fibre overlay, film grain, dust and hairs (change every 2 frames), slight light breathing, vignette.
Render: `renders/retro_editos_v2.mp4`.
