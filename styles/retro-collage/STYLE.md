# Style pack: retro-collage (editOS) — from "The patient editor" v3

> **Logo rule (Sarath, 2026-12-11):** never use the editOS logo or the CTA layers. The end card shows the word "editOS" written in this style instead. This wins over anything below.

Give it an idea, get the v3 film back with your words: same 10 beats, same wow moments, same moves and frame counts,
same texture. Only the VO, the on-screen words and (optionally) the props change.

## Why v3 works (Sarath, 2026-12-05): the combination is locked
The film works because **overlays + exact character rig + texture overlay** are combined correctly on every frame.
The kit never re-builds them per film: they live in the engine and every film inherits them untouched.

| Layer (back → front, every frame) | Where | Locked values |
|---|---|---|
| 1. World plate (paper / felt / mat / damask / sky), slow push-in 2–5 %/s | `sections.js` sN() | per-section zoom keys |
| 2. Props & cut-outs with soft drop shadows (blur 30–50, dy 12–26, rgba(0,0,0,.45–.6)) | `shadowed()` | |
| 3. Character rig: body breathes from the feet (±0.8 %, 0.32 Hz), head on a neck pivot: idle sway 1.8° @0.42 Hz + 0.8° @1.07 Hz, **damped nod on every stressed VO word** (4.2°, 7 px, e^-5.5t·sin 15t) | `drawRig()`, `photoRig()`, `headMotion()` | `RIG` pivots |
| 4. Walk cycle (S5): step bob −12 px·|sin|, hip sway 1.3°, forward scale +7 %, head counter-rotation | `s5()` | |
| 5. Hands (S6/S9): enter 7 frames eOut, idle drift 5 px, press 2.5 % spring, exit 5 frames eIn | `handLayer()` | |
| 6. Kinetic / screen-design type: one word per spoken word, 115–125 % → 100 % in 2–3 frames + fade; grunge speckle punch-out | `wordLine()`, `grunge()`, `yellow()`, `pixWord()`, `chroma()` | fonts in `engine/fonts` |
| 7. Paper fibre overlay (overlay 22 %) | `finish()` | |
| 8. Vignette (per section .3–.62) | `finish()` | `SECS[i][3]` |
| 9. Light breathing (±2.5 %, screen/multiply) | `finish()` | |
| 10. Film grain (overlay 12 %, new frame at 16 fps) | `grain()` | |
| 11. Dust & hairs (80 %, change every 2 frames) | `finish()` | |
| + 7-sample motion blur (shutter .3) on every fast move | `MB`, `renderMB()` | |
| Output | 1080×1920, **30 fps continuous** (no 16 fps hold), no caption pill | `render.mjs` |

## The 10 beats (story arc any idea must fit)
| Sec | Job | Wow moment (engine does it) | Slots you fill |
|---|---|---|---|
| S1 | Meet the subject | tablet on grid desk, push 1→1.38, rigged twin in the screen, speech bubble pops f2 | `s1_bubble` |
| S2 | Shock number | paper-cut red/white rings burst from the twin's silhouette, zoom kick 1→1.30, base card then red card SLAMS the last two digits, yellow handwriting writes on | `s2_number` (3 digits), `s2_hand` |
| S3 | Scale comparison | prop fan swings in −75°→0° (3 f), slides off (4 f), striped table, grunge word stack, map card slides in + spring | `s3_stack` (4 lines), `s3_card` |
| S4 | Twist + duration | parallax portrait (plate / body / nodding head), yellow poster type per word, counter cards one/two/three cut on the beat, "1 N 2" card | `s4_line1`, `s4_line2`, `s4_n` (1–3), `s4_years` |
| S5 | Contrarian action | twin WALKS in (bob/sway), discs fly, chalkboard drops on its pin and swings (damped pendulum), type-on, magnifier lens wipe, chromatic words, red number | `s5_pre`, `s5_word`, `s5_boardA/B`, `s5_lens`, `s5_num` |
| S6 | Everyone else vs him | two hands grab prints and leave, calm hand lands and presses, lens wipe onto palm with sticker, push-in, grey→white type | `s6_sticker`, `s6_line1`, `s6_line2` |
| S7 | Proof from history | serif In/And with years in green boxes rising, damask wall + gilt frame, word wipe | `s7_year1/2`, `s7_a`, `s7_b` |
| S8 | Payoff + present | film-strip ring zoom-out, pixel words, dark pixel lines + red flicker, underline sweep, red pixel digit boxes drop on springs and flip, type-on unit, stamp + head sticker slide up | `s8_w1..3`, `s8_when`, `s8_line2`, `s8_hot`, `s8_topic`, `s8_num` (3 digits), `s8_unit` |
| S9 | Tension + open question | red stacking yellow words, head-lid lifts and a drive stack rises, glitch word, clipboard handwriting, hands + falling discs, yellow card slam with shake | `s9_high` (3), `s9_sit` (3), `s9_wait`, `s9_hand`, `s9_card1..3` |
| S10 | editOS CTA | sky, floating props, EDITORS, phone flies in on a spring, editOS mark pops (kit brand layers, never hand-drawn), tagline | fixed (brand) |

## Timing: cues, not seconds
Each wow moment is triggered by a **cue** (`s4_hero`, `s5_lens`, `s8_flip`…, 59 in all, list in
`tools/compile_spec.py`). You tag the cue word in the script; the VO decides the time. `kitcore.js` warps film time
onto the v3 clock: right after a cue the move plays 1:1 (v3 frame counts), the spare or missing time goes into the
hold before the next cue. Texture (grain, dust, light) runs on real film time so it never slows down.
