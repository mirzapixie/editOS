# Talking head edit palette 5: breakdown of the reference

Reference: Instagram reel DfZivEts0Fz. 8.87 s, 266 frames, 1080x1920, 30 fps. No voice: the soundtrack is SFX only (whooshes, clicks, glitches).
Recreated frame for frame (same frame counts, our time = reference time). Camera: `tools/th5_camera.py` (ECC per frame, scale + pan). Room plate: `tools/th5_plate.py`.

## The 10 sections

| # | Frames | Time | Words | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-17 | 0.00-0.60 | Congrats! / You built a | Lime tag flies in from 2.5x at the top left with blur and lands on f10 (rotated -14°), 6 lime sparks burst off it. Big word is random letters, new every frame. "You" f12, "built" f14, "a" f18, each grey for 2 frames. Camera push-in 0.86 to 0.91, cut on f10 to 0.72, push to 1.0 by f20. | Stop the scroll |
| 2 | 18-43 | 0.60-1.47 | product. | Big word resolves left to right (2 letters f18, 5 f20, all f22), lime period. Lime corner brackets top right and bottom left. Hold with a slight drift. | Praise / hook |
| 3 | 44-53 | 1.47-1.80 | | Pull-out starts: 0.97 to 0.79 (ease-in). | Set up the twist |
| 4 | 54-71 | 1.80-2.40 | But / Your's / Competitor's | Lime light streak whips from lower right up to an orb (f53-58). "But" in big grey pixels, top left, cropped by the frame. Lime bar with filled pixel heart pops 0.6x to 1x (f60-62), pale bar with outline heart 0.3x to 1x (f64-66). Glow ring grows behind them. Pull-out to 0.6x. | Twist |
| 5 | 72-95 | 2.40-3.17 | | Hold (pull-out ends at 0.56x on f80), then whip pan left with motion blur (f80-100). | Tension |
| 6 | 96-118 | 3.20-3.93 | does anyone understand it's / value, difference, advantage, uniqueness | Question card slides in from the right while world 1 leaves on the left. "?" in grey pixels, question types (3.3 letters a frame), list steps: value f96, difference f104, advantage f109, uniqueness f114 (selected item big and dark, a smear on each step, lime arrow). | The problem |
| 7 | 119-135 | 3.97-4.50 | | Whip tilt down: the card goes up, the presenter comes up from the bottom (ease-in then ease-out, peak 200 px a frame on f133). | Turn |
| 8 | 136-165 | 4.53-5.50 | let's show the world | Lime pixel clusters with a glow burst around the head (f136-157). Line types word by word, centred: let's f146, show f150, the f154, world f160. | Promise |
| 9 | 166-208 | 5.53-6.93 | why it / matters. | Lime tag pops 0.15x to 1.08x to 1x (f166-171). "matters" drops in letter by letter (one every 2 frames from f170, each from 0.3x with a back-ease), lime period f184. Slow pull-out 0.99 to 0.85; blur from f205. | Payoff |
| 10 | 209-265 | 6.97-8.87 | (brand) edits | Blur zoom cut (peak blur f209-210) to the brand card: name + lime tag (+8°), settles from 1.78x to 1.0 by f250 with a long ease-out, hold. | Brand / close |

## Seams (hand-offs)

| Seam | Hand-off |
|---|---|
| 1 to 2 | Same shot; the push-in lands on f20 as the word resolves. |
| 2 to 3 | Same shot; the pull-out begins from the hold. |
| 3 to 4 | The pull-out keeps going; the light streak enters on f53 and turns into the bars. |
| 4 to 5 | Same shot; the pull-out settles at 0.56x. |
| 5 to 6 | Whip pan left: world 1 leaves left while the question card enters from the right (both in frame f94-100). |
| 6 to 7 | The card is the top of the same world: the camera tilts down to the presenter (card 1330 above him). |
| 7 to 8 | The tilt lands on the presenter as the pixels burst. |
| 8 to 9 | Same shot; the line stays and the tag + big word build under it. |
| 9 to 10 | Pull-out with growing blur, blur zoom cut to the brand card. |

## Measured

- Camera: ECC chain on the reference frames (scale + pan, screen = s·world + t). World 1 = f30 framing (`CAM_A`), world 2 = f160 framing (`CAM_B`, list card at offset -108, -1330), brand card (`CAM_E`). Smoothed by hand where the stepping list throws the fit (f106-114).
- Colours (pixels): lime #dbfd00, pale bar #f5fca7, type #343434, grey word #a3a3a3, background #fdfdfd.
- Sizes (world units at camera 1.0): big word 730 wide, baseline 680; "You built a" 374 wide; "But" 916 wide; bars 1070 x 204 and 1150 x 290; question 626 wide; selected list item 105 px; line 522 wide; "matters" 735 wide; brand 480 wide.
- SFX: the reference track copied as is; our film's audio vs the reference, correlation 0.999 at 0 ms.

## Presenter

Sarath avatar blue-room clip (from palette 1's footage): 3.4 s from 1.5 s (open hands, a raised hand) for sections 1-5 and 2.8 s from 15.5 s (hands together, then spread open) for sections 7-9, packed with its matte in `footage.webm`.
Room mode by default (Sarath's rule from palette 3): he stays in his own room with his own colour, no box or cube, and is bigger than the reference presenter (head about 300 px wide at camera 1.0). The clip sits 200 down so the words sit above his head; his head is in front of the words (matte). The room beyond the clip is a clean plate of the same room (temporal median of the background over the 59 s clip), extended and blurred, so the measured pull-out to 0.56x and the tilt above the wall have room to show.
