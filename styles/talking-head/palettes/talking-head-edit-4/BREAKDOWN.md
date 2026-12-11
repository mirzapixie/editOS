# Talking head edit palette 4: breakdown of the reference

Reference: Instagram reel DgVOTNLs27H. 9.0 s, 270 frames, 1080x1920, 30 fps. No voice: the soundtrack is SFX only (a click on every word in section 6, whooshes and risers on the cuts).
Recreated frame for frame (same frame counts, our time = reference time). Measurements: `tools/th4_measure.py` (camera) plus per-frame colour-mask boxes.

## The 6 sections

| # | Frames | Time | Words | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-38 | 0.00-1.30 | Build your / future | Low shot of the presenter. Camera pulls back from 1.79x (f0) to 1.00 (f20, ease-out), holds at 0.986, then drifts left faster and faster (tx 0 to -106 by f38). On f1, f3, f5, f7 the presenter turns into a white silhouette (strobe). A violet glass card rises behind him (f1 small at y 1460, full size by f3, settles at y 689 by f25), share icon + "Build your" + "future" on it, his head covers the bottom of "future". A white line sweeps across at chest height (f29-38). | Promise, stop the scroll |
| 2 | 39-72 | 1.30-2.43 | Imagine being | Hard cut to white (#fff f39-42, then #f8f8f8). Everything slides in from the left (-362 px to 0 by f72, ease-out, blurred on f39-41). Violet capsule counts 0 to 17 % (f39-64, ease-out) with a blue arc on its white disc and "of life". Outlined pill icon wobbles on a spring and settles flat. "Imagine" then "being" type one letter a frame (f43-55), each new letter smeared. A blue dot sits after "being", jumps after "Imagine" (f57), then drops into the capsule (f67-72). | The what-if |
| 3 | 73-97 | 2.43-3.27 | (Imagine being) | The capsule bursts into blue "x" and "o" marks that fly out and fade. The portrait card blurs and springs in (scale 0.5 to 1.03 overshoot on f78, 790 px), then shrinks to 0.82 and tilts to -10 deg. f84-97 camera whips left (accelerating, -13 to -330 px), card spins to -38 deg with blur, text blurs out. | Make it personal |
| 4 | 98-149 | 3.27-4.97 | and already having | Team card enters from the left blurred at +25 deg, snaps to -45 deg (f101) and springs back to -2 deg (f146); "employees," label on the photo. "and already" types f100-109, "having" f109-114. Slow pull-out to 0.94 (f112-137), then faster to 0.78 (f149) about (530, 920). | The twist |
| 5 | 150-179 | 5.00-5.97 | Sounds unrealistic? | Back on the presenter: pull-back 1.22x to 1.00 (f165), then drift left/down accelerating. White "Sounds unrealistic?" in world space. Thinking bubble: two trail dots (f150-151), bubble pops with overshoot (f152-155). f176-179 a blue brush streak slashes across him and breaks into particles. | Voice the doubt |
| 6 | 180-269 | 6.00-9.00 | That's because most students never get the chance to build one. | White. One word at a time at 205 px over faint radar rings (two circles, rotating spokes, arcs). "That's" slides in from the left blurred with the blue particles; every later word cuts in at x 502 and drifts right about 38 px (ease-out). Beats: f180, 188, 196, 204, 221, 232, 236, 240, 248, 253, 261. The last word pulls out to 0.79 (f261-269). | The answer |

## Seams (hand-offs)

| Seam | Hand-off |
|---|---|
| 1 to 2 | Camera drift left at full speed; the card text dims (f36-38); cut to white with the capsule arriving blurred from the left. |
| 2 to 3 | The blue dot drops into the capsule; the capsule bursts into marks and the portrait card grows out of the burst. |
| 3 to 4 | Whip left with blur (card spins out); the team card arrives from the left still spinning, same direction. |
| 4 to 5 | Pull-out on white cuts to the presenter on a pull-back. |
| 5 to 6 | The blue streak breaks into particles; the particles carry over onto "That's". |

## Measured

- Camera (sections 1 and 5): similarity fit per frame from LK optical flow on the reference presenter shot (scale, tx, ty; identity at f20 and f165) → `CAM_A`, `CAM_B` in the stage. Frames 1 and 3 (white strobe) and 0 (blur) fixed by the zoom centre (480, 877).
- White sections: element centres per frame from colour masks → `PAN2` (slide-in and whip), card keys, type sizes.
- Colours (pixels): card edge #e2dff4 to core #1000e9, accent #1a0ee8, paper #f8f8f8 (#ffffff on the cut frames), ink #151314.
- Type: tight neo-grotesk. Typed lines 110 px, card "future" 168 px, question 96-104 px, section 6 words 205 px.
- SFX: the reference track copied (padded to 9.0 s). Our film's audio vs the reference: correlation 0.999 at 0 ms.

## Presenter and cards

Sarath avatar blue-room clip (from palette 1's footage): 1.3 s from 24.0 s (hands together, talking) for section 1, 1.0 s from 38.3 s (open palm) for section 5, packed with its matte in `footage.webm`.
Room mode (default): he stays in his own room, scaled 1.15x and pushed down 240 so his head sits in the card's lower half like the reference; the card hangs behind him (matte in front), no box, no studio.
Photo cards: `card_portrait.jpg` (Sarath on mint green) and `card_team.jpg` (three Sarath poses, warm grade), made from the same clip. Flow prompts for replacements: `FLOW_PROMPTS.md`.
