# Talking head edit palette 6: breakdown of the reference

Reference: Instagram reel De9DKKssi7a. 8.10 s, 243 frames, 1080x1920, 30 fps. No voice: the soundtrack is SFX only (risers, whooshes, clicks).
Recreated frame for frame (same frame counts, our time = reference time). Camera: `tools/th6_track.py` + `tools/th6_cam.py`.

## The 10 sections

| # | Frames | Time | Words | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-8 | 0.00-0.30 | You | Whip pull-back from a close-up (1.81x to 1.09x, blur on f0-2). A glass phone panel rises 170 px behind him, arrow pill slides in from the left, tilted badge from the right, scribble mark draws itself. A pixel-mosaic band sweeps down his body (f2-16). "You" fades in f5-9. | Stop the scroll |
| 2 | 9-35 | 0.30-1.20 | are / Growing | "are" f10-13, "Growing" (heavy) blurs in f13-19 from 1.08x. Camera settles to 1.0 by f21, holds. | Hook claim |
| 3 | 36-59 | 1.20-2.00 | - | The panel's top pill stretches into a glowing light streak that orbits him: over the top, down the left side (f40-56), then across the front (f57-59). Push-in accelerates from f33 (1.004x to 1.12x at f57). | Hold the eye |
| 4 | 60-68 | 2.00-2.30 | - | Whip pan right with horizontal blur (f60-61), the streak races right; hard cut to black on f62 where the streak enters from the left into a glass arrow card that slides in (centre x 660 to 570, scale 0.86 to 0.95). | Pattern break |
| 5 | 69-80 | 2.30-2.70 | Your profits aren't | Typed under the arrow one word every 4 frames (f66, f70, f74), each fading in from grey. The arrow turns from right to down-right (f68-80). A pale chart line zig-zags behind the card. | The twist |
| 6 | 81-98 | 2.70-3.30 | - | Red drop: rim, body, chart line and background glow turn red (f77-81), the arrow goes red, then pink, then white (f88-93). Slow push to 1.02x then pull-out. | The pain |
| 7 | 99-107 | 3.30-3.60 | - | A moss sphere forms out of glowing particles inside the card (right side first), a pale ring flashes out from 760 px radius, green light rises from the bottom; zoom-through into the green world (camera 1.34x on f103), light flash f105-107. | Turn |
| 8 | 108-140 | 3.60-4.70 | More customers mean / more tasks | Sphere in two rings on a green gradient with out-of-focus foliage at the top. Words typed f113, f116, f120 while lime pixel blocks (36 px grid) flicker around them (f109-127). "more" f127, neon script "tasks" flickers on f133-135. Slow pull-out. | The cause |
| 9 | 141-183 | 4.70-6.13 | (task cards) | 13 glass task cards pop in with an overshoot (f142-170) on the pull-out to 0.80x. f162-165: grey smeared glitch frame with a black/red bar on the left; f166: grey noisy frame, dark cards, red bar on the right. Push-in from f167, defocus f178-183 with a light lift on f183. | Proof / pile-up |
| 10 | 184-242 | 6.13-8.10 | more operational costs | Cut to the room in defocus (18 px to 0 by f190) on a push-in 0.85x to 1.0 (settles by f225). "more" f193, "operational" f198, "costs" (black weight) blurs in f202-211. Thought dots f211, f214, bubble pops f217-222 with an icon. | Payoff |

## Seams (hand-offs)

| Seam | Hand-off |
|---|---|
| 1 to 2 | Same shot, the pull-back keeps decelerating; words keep arriving. |
| 2 to 3 | Same shot: the panel's top pill becomes the streak on f36. |
| 3 to 4 | The streak crosses in front of him and the push-in turns into a whip pan right. |
| 4 to 5 | The streak carries across the cut (enters the black frame from the left at the same height) and lands in the card. |
| 5 to 6 | Same card; the arrow keeps turning down as the colour drops into red. |
| 6 to 7 | Same card; the sphere grows out of it. |
| 7 to 8 | Zoom-through: the sphere and ring become the green world's centre. |
| 8 to 9 | Same shot, pull-out continues, cards pop. |
| 9 to 10 | Push-in plus defocus on green, cut to the room in defocus, defocus clears on a push-in. |

## Measured

- Camera (per frame, chained ORB + RANSAC similarity on the reference): A f0-61 (anchor f30 = 1.0), card shot keyed on the card size (f62 0.86, f81 1.0, f89 1.02, f107 0.78), green C f103-183 (anchor f140), D f182-242 (anchor f242). Gaps on blurred frames filled from neighbours.
- Positions (room units at camera 1.0): panel 230,236 610x930 r78; "You are" y 462 (84 px, 500); "Growing" y 548 (126 px, 800); arrow pill 148,642 182x82; badge centre 872,422 144 px tilted 15°; card 660 px r120, line y 184 below centre (42 px); sphere centre 540,975 r245, ring r342; green line y 421 / 505 (58 px); end words y 430 (56 px) and 528 ("costs" 205 px, 900); bubble centre 232,412 r66.
- Colours: see `palette.json` look.colours.
- SFX: the reference track copied as is (`audio.m4a` is the reference audio stream).

## Presenter

Sarath avatar blue-room clip (from palette 1's footage), room mode: 62 frames from 24.0 s (hands together) for sections 1-4, 61 frames from 29.8 s (hands together) for section 10, packed with its matte in `footage.webm`.
Sizing (palette 3 lesson: bigger, his own room, no white box): the clip fills the full width (1.5x), pushed down 150 so the words sit just above his hair; the panel hangs behind him, chips in front.

## Flow assets

- `sphere.png`: moss sphere (Google Flow). Until it is in place the stage draws a procedural moss ball.
- `bubble_icon.png`: banknote with wings (Google Flow). Fallback: a drawn icon.
