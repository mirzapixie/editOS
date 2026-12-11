# Talking head edit palette 3: breakdown of the reference

Reference: Instagram reel DfWvqYMM7uA. 6.77 s, 203 frames, 1080x1920, 30 fps. No voice: the soundtrack is SFX only.
Recreated frame for frame (same frame counts, our time = reference time). Measurements: `tools/th3_measure.py`.

## The 10 sections

| # | Frames | Time | Words | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-7 | 0.00-0.27 | Why | Whip pull-back from a close-up (scale 2.3 to 1.23, vertical motion blur). "Why" falls through screen space: y 180 to 720, width 1.6x to 0.9x, then blinks out on f7. Portal panel rises in. | Stop the scroll |
| 2 | 8-44 | 0.27-1.50 | Why | "Why" settles in the portal. 4 corner dots slide in from the portal edges (f8-14, ease-out). Camera keeps pulling out to 1.00 by f26, holds, push-in starts f37. Ghost on f12 as the word pops 0.88x to 1x. | Hook question |
| 3 | 45-62 | 1.50-2.10 | waste / hours / on / work | Hard word swaps on f45, f52, f56, f60 (1-frame ghost on each). Push-in 1.00 to 1.29x about the presenter (f37-57). | Hook question |
| 4 | 63-72 | 2.10-2.43 | work | White pixel: 198 px at the top left (f63-64), 50 px at the "w" (f65-66), 405 px over the face (f67-69), 120 px at the chest (f70), 100 px lower right (f71-72). Whip pan right from f62 (tx -157 to -483) with horizontal blur; word ghosts. | Pattern break |
| 5 | 73-104 | 2.43-3.50 | that should take minutes? | Cut to black with crimson glow left. The pixel slides on (blurred f73-74), steps up to 150 px, 100 px. Line types word by word from f78; every word is a punch-in (scale 1.49, 1.35, 1.08, 1.00) that drifts out to 0.90 while the line slides left (centre 886 to 533). 3-dot loader f91-101. | The pain |
| 6 | 105-118 | 3.50-3.97 | Focus | Line smears sideways and fades (f102-108). Pixel dots pop in on a wide ring that contracts with the group; centre pixel slides in from the right (x 897 to 679). "Focus" above. | Turn |
| 7 | 119-138 | 3.97-4.63 | on / what / matters | Word swaps f119, f125, f131. Starburst: 14 lines grow from the centre pixel to the dots in 4 frames (f125-129), dots shrink to 22 px. | The fix |
| 8 | 139-147 | 4.63-4.93 | matters | Centre pixel turns accent (#d47453) on f139. f143 it opens into a white card 804 px with the burst, shrinking 784, 748, 692; f147 the card fills the frame (grey flash). | Reveal |
| 9 | 148-166 | 4.93-5.57 | (brand line) | White card: brand line + burst; dark bands top and bottom close by f151; slow pull-out 1.00 to 0.66 (ease-in). | Brand |
| 10 | 167-202 | 5.57-6.77 | Handle the rest. | Cut to the room: vertical whip pull-back (scale 1.75 to 1.00 by f192, overshoot f170-172). "Handle" f170 (ghosts f170-172), "the" f175, brackets slide out f176-180, "rest" + red dot f179. | Promise / close |

## Seams (hand-offs)

| Seam | Hand-off |
|---|---|
| 1 to 2 | Same shot, camera keeps decelerating; "Why" blinks out on f7 and lands in the portal on f8. |
| 2 to 3 | Same shot, push-in already running from f37; word cut on f45. |
| 3 to 4 | Push-in settles at 1.29x on f57; the pixel appears on f63 while the pan starts. |
| 4 to 5 | Whip pan at full speed (horizontal blur) cuts to black on f73; the pixel carries over at y 1223, still blurred. |
| 5 to 6 | Line smears out to the left (f102-108); the dots arrive from the right on f109. |
| 6 to 7 | Same group, still sliding left; word swap only. |
| 7 to 8 | Same starburst; the centre pixel changes colour. |
| 8 to 9 | The card fills the frame on f147; f148 is the white card with the brand line. |
| 9 to 10 | Pull-out on white cuts to the room on a vertical whip (f167). |

## Measured

- Camera: presenter LUT fitted per frame (white-clothes mask, scale search 0.85-2.6, IoU) → `CAM_A` (f0-72), `CAM_B` (f167-202). Portal LUT measured on the portal edges → `CAM_P` (the portal sits on the back wall, so it scales less than the presenter: at f8 portal 1.22x, presenter 1.20x; at f5 1.30x vs 1.31x but a different vertical path).
- Colours (pixels): wall #1c0809 to #3a0f10, floor #843b3e, portal #0b0103, glow #5a0017, accent #d47453, dot #d9164a, card text #0d0d0d.
- Type: low-resolution bitmap grotesk. Portal words 205 px font in 10 px steps, typed line 66 px in 3 px steps, starburst words 150 px in 5 px steps, end word 215 px in 10 px steps.
- SFX: the reference track has no voice (vocal stem peaks at -54 dB). Hits every 2 frames on the word swaps and pixel moves (f64-78, f110-128), single hits on f144, f148, f152, f170, f175, f179, f184. Copied as is: our film's audio vs the reference, correlation 0.999 at 0 ms.

## Presenter

Sarath avatar blue-room clip (from palette 1's footage): 2.5 s from 24.0 s (hands together, talking) for sections 1-4 and 1.3 s from 38.3 s (open palm) for section 10, packed with its matte in `footage.webm`.
Default is **room mode** (Sarath, 2026-12-06): he stays in his own room with his own colour, no cube; the clip is pushed down 380 so the words sit above his head, top darkened; the portal hangs behind him (matte in front). `footage_mode: "studio"` gives the earlier crimson-studio version behind a white cube.
