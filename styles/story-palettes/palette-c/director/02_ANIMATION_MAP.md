# Reel 3 · 02_ANIMATION_MAP

## Frame cadence (measured)
913 frames, 386 unique (527 near-duplicates). Cadence 2-3-2-3 at 30 fps = **~12 unique poses/s** (12 fps / 24-on-twos
pulled down to 30). Palette C animates on **12 fps with a 3,2 hold pattern** (`unique_fps: 12`, `cadence: [3,2]`).

## Camera per shot (ORB tracker, native 720 px; ×1.5 for canvas)
Tracker sees moving characters/layers as camera, so pans in S2/S6/S7 are noisy: confirm on sheets before locking.
| Shot | Frames | Zoom % | Pan x / y px | LUT of | Lost |
|---|---|---|---|---|---|
| S1 door push | 0–40 | +45.9 | -236 / -766 | zoom | 2 |
| S2 room | 43–109 | +18.3 | -251 / -109 | zoom | 0 |
| S3a push to frame | 111–173 | -9.4 | +107 / +33 | zoom | 0 |
| S3b B alone | 179–233 | +19.6 | -136 / -164 | zoom | 0 |
| S4 wood wall plaques | 243–300 | +25.3 | -95 / +183 | zoom | 0 |
| S5 tilt to painter | 301–367 | +31.0 | -319 / -919 | zoom | 0 |
| S6 parchment map | 392–446 | +5.8 | -22 / -56 | zoom | 0 |
| S7 gallery | 447–519 | +10.3 | -18 / -93 | zoom | 1 |
| S8a swing-in 1911 | 520–575 | -21.7 | +108 / +425 | zoom | 4 |
| S8b sign | 576–627 | +17.6 | -109 / +22 | zoom | 1 |
| S8c thief gallery | 628–688 | +24.5 | +101 / -121 | zoom | 7 |
| S9 most famous | 689–761 | +31.4 | -87 / +19 | zoom | 0 |
| S10a editors | 770–800 | -12.9 | +47 / +92 | zoom | 1 |
| S10b scroll | 801–911 | +42.4 | -66 / +490 | zoom | 0 |

LUTs (2-frame progress) are in `camera_sections.json` → copied into blueprint `curves.CAM_<shot>`.

### Readings confirmed on sheets
| Shot | Move | Shape |
|---|---|---|
| S1 | push-in ×1.46 toward the note, then doors part and camera flies through (f36–42) | slow creep f0–22, then 3-step jump f24–30, hold, jump f36–40 (cadenced, not smooth) |
| S2 | push-in ×1.18, pan left/up, ease-out with ~12 % overshoot then settle (f60–80) | C_SETTLE |
| S3a | hold, then fast push+pan right onto the frame f163–173 | C_WHIP_IN (4 samples 0→.87→1) |
| S3b | slow drift then second push f230 into rack-focus exit | |
| S4 | crash-in 0→.81 in 6 samples then hold (plaques build on top) | C_CRASH (0,.28,.48,.63,.73,.81,.87,.90) |
| S5 | tilt down-right 919 px native, ease-out, ~29 % overshoot and settle back f350–367 | C_TILT_OVERSHOOT |
| S6 | slow push +5.8 % (tracker drift = moving cut-outs) | linear-ish |
| S8a | frame swings in (element, not camera) + camera −22 % pull-back | |
| S9 | push +31 %, ease-out (0 .33 .51 .62 .70 .76 …→1) | C_PUSH_EASE |
| S10b | scroll unroll drives camera down 490 px, two steps (f801–815, f850–865) | |

## Elements (to be tracked per element in build; first pass from sheets)
| Shot | Element | f in → f out | Property | From → To | Cause |
|---|---|---|---|---|---|
| S1 | note "why is this painting Worth" | 0 → 30 | y, scale with camera; ripped edge, tape corners | — | hook word "Why" f0 |
| S1 | two hands with ruffled cuffs | 16 → 30 | x from screen edges → on door, then doors swing out | — | "worth" f25 |
| S3 | speech label "get out" | 148 → 176 | burn-in (ink spreads from centre, 6 f) | 0 → 1 | A's gesture |
| S3 | name label | 152 → 236 | burn-in (pixel/ink scatter → solid, 8 f), then rides with B's frame | 0 → 1 | "Mona" f156 |
| S4 | plaque 1 "it's not just" (red accent) | 244 → 300 | shard-assemble 6 f | | "It's" f243 |
| S4 | plaque 2 "about how" | 252 → 300 | shard-assemble 6 f, previous plaques shift down | | "about" f258 |
| S4 | plaque 3 "it looks" | 272 → 300 | shard-assemble 6 f | | "it" f272 |
| S4 | framed painting | 256 → 300 | slides down from top, settles | | "about" |
| S5 | parchment name card + dates | 328 → 370 | torn-paper burn-in, letters reveal L→R | | "Leonardo" f324 |
| S6 | 3 peer portraits + labels | 380 → 446 | portrait fade/burn, label burn L→R, string lines draw | | "greatest artists" f379 |
| S7 | 6 works on wall | 451 → 480 | ink-blot burn reveal each, staggered ~4 f | | "few paintings" f455 |
| S7 | plaque "EVER FINISHED" | 488 → 519 | burn-in 8 f | | "ever" f483 |
| S8a | frame swing-in | 520 → 540 | rotation −35° → −8° → 0, x from left, motion blur | | "In" f525 |
| S8a | "in 1911" serif + red pin | 528 → 627 | letters drop in one per 2 samples (in, 1, 9, 1, 1) | | "1911" f528 |
| S8a | gloved hands | 560 → 580 | enter from both sides, grab frame, pull frame down/out | | "stolen" f581 |
| S8b | sign "from / the louvre" | 584 → 627 | ink burn from red blot, "from" red accent | | "from" f591 |
| S8c | thief B&W cut-out with frame | 632 → 688 | walks in from left, settle, grin | | "headlines" f634 |
| S9 | "THE MOST" / "PAINTING" | 689 → 766 | already on, slight drift | | |
| S9 | hero painting | 689 → 720 | tile assemble inside frame (grid of pieces fade/slide in) | | "turning" f687 |
| S9 | "FAMOUS" red distressed stamp | 712 → 766 | stamp: scale 1.25 → 1.0, opacity, grunge mask | | "famous" f716 |
| S9 | label "ON EARTH" | 738 → 766 | burn-in from left | | "on" f739 |
| S9→10 | white flash | 762 → 770 | screen fade to #FFFFFF 4 f, hold, fade to new scene | | after "earth" |
| S10 | red stamp word | 778 → 820 | stamp/burn | | "Editors" f774 |
| S10 | scroll unroll | 800 → 860 | rods enter from top, paper unrolls showing brand screen | | "Grab" f795 |
