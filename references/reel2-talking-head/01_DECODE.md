# 01 · DECODE: "Founder intro" talking-head palette (reference r02, Instagram DgMuLglTJuL, v1_forge)

Reference: `ref/source.mp4` (720×1280 progressive copy, native 1080×1920, 9:16) · 30 fps · 10.23 s · 307 frames
Audio: `ref/audio.m4a`, the speaker's voice plus a light music/SFX bed. Format: **one talking-head shot, not before/after**, so the whole reel is copied.
Sheets: `sheets/sheet_00…06.jpg` (every 2nd frame, `fNNN t.tts` on each tile) · cuts: `sheets/cuts.txt`.

Words: no speech-to-text model could be downloaded here, so the lines below are the **on-screen words**. The spoken words between them (marked *guess*) are my best reading of the sequence and still need an ear check.
> My name is **VIKAS** · **Founder** of V1 Forge · a **CREATIVE** · video editing **BRAND** · *(we've worked with brands like)* CEAT · FBF Café · *(and creators)* · *(helping people)* **Turn their IDEAS** · into engaging videos

## Look (measured on pixels)
| Token | Hex | Where |
|---|---|---|
| cyc white | `#E9E4E2` (edges/floor `#DAD4D3`) | seamless warm-white studio, slight vignette, faint white sparkle twinkles bottom right |
| signal red | `#DD3333` core → glow `#F49997` | VIKAS, small words, star sparkle |
| deep red | `#B52928` → maroon `#850D02` | CREATIVE, IDEAS (left→right gradient red → maroon), card borders, pixel blocks |
| pill red | `#E02020`-ish, white text | "OF" / "V1 FORGE" tags |
| pink-red gradient | `#C03D3A` → `#E47575` | "Video editing / BRAND" 3D-ish block type |

Type: (1) **heavy grotesk** (Montserrat/Gilroy Black look) for VIKAS, IDEAS, BRAND, with a red glow on VIKAS; (2) **bold italic condensed sans** (Arial Black Italic look) for Founder and CREATIVE; (3) **small italic sans** for "My name is" and "Turn their"; (4) **medium sans** for "into engaging videos" and "Video editing".
Recurring props: **8-bit pixel blocks** (red/maroon squares that scatter and blink near each new word), **red 8-point star sparkle** pulsing beside the head, **halftone red dot field** (radial burst used on every big transition), **white perspective floor grid** (faint, S3–S4), **photo cards** (rounded, maroon 4 px border, tilted ±6°).
Layering: the big words sit **behind the head** (head cut-out in front) in S1, S6 and S9; BRAND sits **in front** of the body.

## Camera
Measured on every frame. The full table and the 2-frame LUTs are in `02_ANIMATION_MAP.md`; the chart is `director_data/camera_chart.png`.
There are only two framings, wide **0.75** and close **1.0**, plus a final **0.89** with the subject moved right. Every change between them is a **fast exponential ease-out** hidden under a transition, and a slow tilt drift runs through S3–S4. There is **no** push-in in S10 (my first read from the sheets was wrong: the scale holds at 0.896 from f222 to the end).
The reel is **30 unique fps** (not on twos): only 3 repeated frames in 307.

## 10 sections
| # | Frames | Time | Words | What happens on screen | Story job |
|---|---|---|---|---|---|
| 1 | f0–f31 | 0.00–1.06 | My name is **VIKAS** | Zoom-in from the tiled wide frame. "My" (f2), "name" (f4), "is" (f6) type in small, top-centre, with pixel blocks. **VIKAS** fades/blurs up f8→f14 (opacity 0.3→1, slight scale settle) behind the head, red glow blooms by f14. Pixel blocks scatter and clear by f22. Hold f22–f31. | hook: who I am |
| 2 | f32–f69 | 1.07–2.30 | **Founder** of V1 Forge | **Hand-off:** a red and white ribbon S-curve sweeps up through the body (f32), the frame motion-blurs (f34) and cuts to 0.75 scale. Halftone dot burst f36–f40. "Founder" (bold italic) skews in from a 3D tilt f36→f40. A B&W photo card of the speaker pops (scale 0.6→1, rotation −10°→−3°) above the head, behind it. Pills **OF** (left) and **V1 FORGE** (right) slide out from the card f38–f44. Hold with drifting pixel blocks. | credential |
| 3 | f70–f93 | 2.33–3.10 | a **CREATIVE** | **Hand-off:** halftone burst + a horizontal red speed-pill, Founder pushes up and out, the card squashes away. CREATIVE whips in from the right with blur (f72–f76), letters settle with a small bounce. Cut back to 1.0 scale. Pixel blocks top-left, star sparkle appears right of the head (f84), floor grid fades in. | the brand's adjective |
| 4 | f94–f123 | 3.13–4.10 | video editing **BRAND** | "Video editing" (medium, pink-red) and **BRAND** (heavy, gradient) rise letter by letter from the floor over the legs f90→f100, **in front** of the body. CREATIVE stays on top, star pulses. | what the brand is |
| 5 | f124–f181 | 4.13–6.05 | *(worked with)* CEAT · FBF | **Hand-off:** a vertical red laser drops through the head (f122–f126), horizontal shake blur, CREATIVE letters spin out to the right ("TIVE", f128), BRAND sinks and fades (f132–f136), halftone burst. Cut to 0.75 scale. Client card 1 (CEAT store) pops from a small tilted chip top-left f132→f136 with overshoot. Card 2 (FBF Café) pops overlapping it f148→f154. Star sits left of the head, pixel blocks trail each card. | proof: big clients |
| 6 | f182–f203 | 6.07–6.77 | *(and creators)* | Card 3 (a thumbnail of the speaker on the chair) grows from a chip bottom-right of the stack f182→f188 and joins the fan. **Hand-off:** a giant red 4-point star flash scales over the frame f200–f202 with a red tint. | proof: personal work |
| 7 | f204–f223 | 6.80–7.45 | *(helping people)* Turn their | Red horizontal speed lines shoot in from both sides (f204–f206). Reframe to 0.9 with the subject slightly right. "Turn their" (small italic) appears top-left with wide tracking that closes to normal f208→f220. Halftone burst f208–f212, pixel blocks. | set-up of the promise |
| 8 | f224–f239 | 7.47–7.97 | **IDEAS** | **IDEAS** (heavy, red→maroon gradient) builds from the left through a pixel-mosaic wipe: "ID" at f224, full word with the right letters still faded at f226, settled at f228. Pixel blocks break off the leading edge. | the hero word |
| 9 | f240–f267 | 8.00–8.90 | into engaging videos | "into" (f240), "engaging" (f242–f246, blur-in) and "videos" (f246) appear word by word under IDEAS, **behind the head** (the head covers part of "engaging"). Hold. | the promise, complete |
| 10 | f268–f306 | 8.93–10.23 | *(end)* | A red arc line draws up the left side f262–f270 and carries 3 vertical video-thumbnail cards (red border) that fly in along it and stack bottom-left f268–f276. The bottom card (a woman talking head, "SOMETIMES" caption) overshoots 1.15→1.0 f274–f282. Camera holds at 0.896. Hold to f305, hard cut. | proof wall / outro |

## Hand-offs (N → N+1)
1→2 ribbon S-curve wipe + blur · 2→3 halftone + speed-pill whip · 3→4 no cut (BRAND builds under CREATIVE) · 4→5 laser drop + shake + letters fly out · 5→6 no cut (third card joins) · 6→7 red star flash + side speed lines · 7→8 no cut · 8→9 no cut · 9→10 arc line draws in the cards.

## How Sarath's avatar maps in (for the build)
- Avatar source: `video-director/raw/sarath-claude-edit/` (HeyGen, 1080×1920, 25 fps, 34.6 s, cut-out `cutout.webm` ready).
- The reference is a **full-body seated shot on a white cyc**; Sarath's clip is a **waist-up standing shot in a room with a mic**. Plan: use the cut-out on a rebuilt warm-white cyc (`#E9E4E2`, vignette, floor tone `#DAD4D3`) at 9:16 1080×1920, with the body bleeding off the bottom. The head line sits where the reference head sits (≈ 30–36 % from the top), so every title zone (top stack, behind-head words, bottom BRAND, left card stack) keeps its place.
- The camera scales above are applied to Sarath's layer, so the punch-ins and push-ins stay the same.
- Words, cards and pills become slots (name, title, brand, adjective, client cards ×3, hero word, promise line, proof cards ×3).
