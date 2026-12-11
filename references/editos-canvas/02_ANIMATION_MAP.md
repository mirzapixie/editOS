# 02 · ANIMATION MAP: editOS sections 5–10

Units: px on the native 1080×1920 frame, frames at 30 fps (the reference has 15 unique fps, so moves step every 2 f).
Camera numbers come from `analysis/r01/fullfps/camera/camera.json` via `tools/camera_sections.py`
(raw output: `director/camera_s5-10.json`). The tracker is noisy across cuts and heavy blur ("lost" column): where a LUT
jumps (0 → 1 in one step) the move happened inside a blur and must be read off the sheets instead. Cleaned curves below
are marked **use**; raw ones are kept for reference.

## Camera per shot
| Shot | Frames | Zoom % | Pan x / y | Lost f | Curve (2-frame progress) | Read |
|---|---|---|---|---|---|---|
| 5a Experiences | f268–f304 | +9 | −214 / 0 | 2 | hold, then push f300–f304 | **use** `C_CARDPUSH = 0 .22 1` (last 4 f, blur ramps) |
| 5b mind map | f306–f334 | 0 | 0 / −231 | 9 | whole move inside the whip f328–f336 | **use** `C_WHIP` (existing, f168–f176 shape) down 231 px |
| 5c to CAMPAIGNS | f336–f394 | +21 | −170 / −214 | 7 | `0 0 0 0 0 .37 .68 .68 .83 .93 1.02 1.08 1.11 1.13 1.14 1.15 1.15 1.11 1.10 1.05 1.04 1` | **use** `C_SETTLE`: ease-out with ~15 % overshoot, back by f394 |
| 6 pills field | f396–f452 | −45 | +24 / −202 | 10 | `0 0 0 0 0 .02 .02 .02 .03 .09 .19 .41 .64 .64 .64 .74 .74 .80 .86 .94 .98 .98 .98 1.05 1.05 1.08 1.08 1.05 1` | **use** `C_PULLOUT`: hold 18 f, then S-curve 24 f, small overshoot |
| 7 Solution/Strategy | f460–f548 | −33 (net) | −194 / −452 | 5 | crash in f476–f484, pull out f484–f496, then `… 1.65 1.61 1.53 1.41 1.31 1.22 1.15 1.11 1.07 1.04 1.02 1` from f520 | **use** `C_CRASH` (in, 8 f) + `C_RELAX` (out, last 26 f: a slow ease-out drift) |
| 8a collage | f552–f580 | +1 | −178 / −108 | 1 | `0 .38 .64 .80 .91 .91 .93 .95 .99 1.01 1.02 1.02 1.02 1.01 1` | **use** `C_COLLAGE`: fast start (38 % in the first step), settles by f570 |
| 8b Storytelling/STAY | f584–f662 | +11 | −24 / −188 | 1 | card slide `0 .11 .11 .53 .99 1.08 1.11 1.15 1.12 1.10 1.09 1.07 1.06 1.05 1.03` (f584–f612), hold f614–f660, STAY rise in the last steps | **use** `C_CARDIN` (with overshoot) + `C_RISE` (existing) for STAY |
| 9a search bar | f668–f770 | −10 (net) | −744 / −134 | 7 | slide in f668–f676, crash in f676–f686 (`0 .41 .74 .79 .80`), tracking pan with the caret f686–f740, pull out f744–f770 (`… .59 .46 .26 −.24 → end`) | **use** `C_CRASH` in, linear caret track, `C_PULLOUT` out |
| 9b Partner EXECUTE | f772–f822 | −15 | +41 / −20 | 9 | slow pull from f794: `.19 .11 .05 −.03 .09 .18 .22 .28 .35 .43 .53 .65 .84 1` | **use** `C_DRIFTOUT`: accelerating pull (ease-in) into the whip |
| 10a THINKS | f834–f848 | −18 | −87 / −10 | 0 | `0 .12 .18 .26 .39 .54 .76 1` | **use** `C_VERB` (ease-in, accelerating into the next whip) |
| 10b BUILDS | f860–f870 | −21 | −11 / −7 | 0 | `0 .19 .31 .46 .70 1` | **use** `C_VERB` time-scaled to 10 f |
| 10c DELIVERS | f882–f898 | −36 | −3 / +11 | 1 | `0 .11 .21 .29 .37 .49 .68 1 1` | **use** `C_VERB` time-scaled to 16 f |
| 10d logo wall | f900–f950 | push, overshoot | +34 / +12 | 4 | `0 .48 .83 1.11 1.34 1.51 1.65 1.75 1.79 1.80 1.77 1.70` (f900–f922), hold, then back `1.46 1.31 1.19 1.11 1.06 1.03 1.01 1` (f932–f946) | **use** `C_BOUNCE`: push to ×1.8 of the move, hold, settle back |
| 10e dark logo | f952–f1062 | −69 | +8 / −194 | 5 | `0 0 0 0 0 0 .07 .21 .30 .40 .48 .58 .63 .73 .80 .83 .87 .90 .92 .94 .96 .97 .98 .98 .98 .98 .98 .99 … 1` | **use** `C_REVEAL`: 12 f hold, long ease-out, 95 % by f994 |

## Elements
| Shot | Element | f in → f out | Property | From → To | Curve | Cause |
|---|---|---|---|---|---|---|
| 5a | B&W photo full-bleed → card | f278 → f282 | rect (full frame → 820×1000 card, r 40), shadow on | full → card | `C_OPEN` | end of "experiences" |
| 5a | photo inside card | f284, f292 | image swap (hard) | — | step | every 8 f |
| 5a | "Experiences" | f268 (on) | fixed screen position, does not scale with the card | — | — | VO |
| 5b | orange stroke on each curve | f308 → f324 | stroke length % (from the chip outward, 2–3 dashes per curve) | 0 → 100 % | linear per segment, segments start 2 f apart | "communities" |
| 5c | vertical line | f336 → f356 | length (top → chip) | 0 → 100 % | ease-out | camera arrives |
| 5c | dashed select box | f356 | snap on (no fade) | — | step | "campaigns" |
| 5c | "but" "even" "the" | f376/f380/f388 | blur-in 2 steps | blur 8 → 0, alpha 0 → 1 | `C_WORD` | each VO word |
| 6 | Best Brands hero pill | f396 | on, centred, ~650 px wide | — | push-through | "best brands" |
| 6 | orange streak line | f404 → f412 | x travel across behind the pill | left → right | linear | — |
| 6 | "unheard" | f416 | blur-in | — | `C_WORD` | VO |
| 6 | field pills (~20) | f416 → f452 | appear as the camera pulls back; each pill blur = |z − focus| × 14 px | — | follows camera | "lost in noise" |
| 6 | "in the" / "Noise" | f436 / f440 | blur-in, black bold, on the focus plane | — | `C_WORD` | VO |
| 7 | "The Solution?" | f460 → f464 | blur-in | blur 10 → 0 | `C_WORD` | VO |
| 7 | orange block behind "Solution?" | f468 → f472 | scaleX from left | 0 → 1 | `C_OPEN` | VO stress |
| 7 | "isn't" / "more" | f480 / f484 | blur-in | — | `C_WORD` | VO |
| 7 | Ads button | f496 → f500 | y rise + blur | +60 px, blur 12 → 0 | `C_RISE` | "ads" |
| 7 | Ads → square | f504 → f508 | w/h collapse to 40×40, text gone | button → square | `SNAP` | "it's" |
| 7 | square → cursor | f520 → f532 | morph to arrow, path: down-right 120 px then up-left to Strategy's corner | — | `MOVE` then `SNAP` | travel to target |
| 7 | Strategy + select box | f532 | on with the click (box first frame, text same frame) | — | step | "strategy" |
| 8a | BOLDER / CONTENT | f560 / f568 | slide in from the right edge, rotated 90° | x +200 → 0 | `C_COLLAGE` | VO |
| 8a | tiles | f552 → f580 | each tile is a playing video; cuts at f568, f576 | — | step | rhythm |
| 8b | landscape card | f584 → f592 | x from −300, blur 16 → 0 | — | `C_CARDIN` | "storytelling" |
| 8b | "Storytelling" | f588 → f592 | drop in from above + blur | y −80 → 0 | `C_WORD` | VO |
| 8b | that/makes/people/stop/and | f604/f608/f612/f620/f636 | blur-in, justified positions | — | `C_WORD` | each VO word |
| 8b | card clip | f600, f632 | hard cut inside the card | — | step | rhythm |
| 8b | STAY | f644 → f656 | rises from the bottom edge, vertical blur, bottom fade | — | `C_RISE` | "stay" |
| 9a | search bar | f668 → f676 | x from +400, small | — | `ENTER` | "every" |
| 9a | typed text | f668 → f760 | characters per word, word starts on the VO word | — | linear per word | each VO word |
| 9a | mic + lens icons | on with the bar | — | — | — | — |
| 9b | A / Partner / that / doesn't / just / EXECUTE | f772 / f776 / f780 / f784 / f788 / f796 | blur-in, each word settles from a slight offset (+8 px y) | — | `C_WORD` | VO (leads by 2–4 f) |
| 10a–c | collage card | sharp on f832 / f860 / f880 | pull back with `C_VERB` | — | `C_VERB` | VO verb |
| 10a–c | whip between cards | f850–f856, f872–f878 | radial + motion blur, crash zoom ×2 into the next card | — | `C_WHIP` | — |
| 10d | logo wall | f900 | on (faded logos ~15 %) | — | — | "Creative" |
| 10d | "Creative" | f900 | on, black bold | — | — | VO |
| 10d | orange scribble logo | f924 → f932 | stroke write-on, left → right | 0 → 100 % | linear | "hyper-creative" |
| 10e | 3D embossed logo | f952 | on, extreme close-up | — | `C_REVEAL` pull | "hypervisuals" |
| 10e | spotlight | f960 → f976 | radial light x across the logo | left → right | `MOVE` | — |
| 10e | colour heat | f980 → f996 | grey/white → orange-red gradient, glow + flare open | — | `ENTER` | — |
| 10e | "BIG IDEAS." | f984 → f992 | fade + blur-in | — | `C_WORD` × 2 | VO |
| 10e | "BIGGER EXECUTION." | f1008 → f1016 | fade + blur-in | — | `C_WORD` × 2 | VO |

## Transitions
| Seam | Frames | Type | What carries it |
|---|---|---|---|
| 4 → 5a | f266–f268 | hard cut | the emoji world ends on "emotion"; the photo starts on "experiences" |
| 5a photo → card | f278–f282 | shrink-into-card | the photo itself becomes the card |
| 5a → 5b | f304–f306 | push + blur, hard cut | the card fills the frame |
| 5b → 5c | f328–f336 | whip down | the orange line (the camera follows it) |
| 5c → 6 | f392–f396 | push-through | the select box |
| 6 → 7 | f452–f460 | whip up, blur to clean paper | the pills smear |
| 7 → 8a | f550–f552 | hard cut | on "bolder" |
| 8a → 8b | f580–f584 | whip-blur cut | tiles smear left |
| 8b → 9a | f662–f668 | blur whip | STAY smears |
| 9a → 9b | f770–f772 | hard cut | after the bar settles |
| 9b → 10a | f822–f830 | whip zoom, radial blur | crash into the collage |
| 10a → 10b → 10c | f850–f856, f872–f878 | whip zoom | the accelerating pull-back ends in a whip |
| 10c → 10d | f898–f900 | cut | the logo wall |
| 10d → 10e | f950–f952 | hard cut to black | the brand moment |


## Section 10a–c card motion (decoded 2026-12-04, template tracking every 2 f)
Card scale S by ref frame (1 = rest frame):
| card | crash in | rest | goes back |
|---|---|---|---|
| THINKS (rest f840) | f822 3.2 · f826 2.4 · f828 1.9 · f830 1.40 · f832 1.16 · f834 1.04 | f838–f840 1.0 | f842 .967 · f844 .95 · f846 .915 · f848 .866 · f850 .80 |
| BUILDS (rest f862) | f848 3.6 · f852 2.6 · f856 1.395 · f858 1.16 · f860 1.04 | f862 1.0 | f864 .967 · f866 .932 · f868 .885 · f870 .82 · f872 .73 |
| DELIVERS (rest f884) | f870 3.6 · f874 2.6 · f876 1.75 · f878 1.30 · f880 1.12 · f882 1.04 | f884 1.0 | f886 .967 · f888 .932 · f890 .899 · f892 .835 · f894 .776 · f896 .67 |
- Word group and person group scale about different centres (arrival A, recede C), measured: THINKS Aw (597,1019) Am (306,957) Cw (−121,980) Cm (75,865); BUILDS Aw (259,849) Am (107,1033) Cw (771,904) Cm (586,998); DELIVERS Aw (565,905) Am (755,1078) Cw (582,942) Cm (472,924).
- Arrival tilt straightens as S → 1 (BUILDS person ~10° at S 1.2). Out of focus while S > 1.3 (in front of the lens); soft again when S < 0.8.
- Cut-out life on top: person pose jiggle every 2 f, sparks boil, bulb wobble; previous cards stay far behind, small and blurred.

## Section 10d-e logo reveal (r01 f898-f1062), copied for the EditOS CTA
| ref f | element | motion |
|---|---|---|
| 898-923 | logo wall | slow push (camera ×1.32 → 1 with overshoot) |
| 924-948 | logo on the wall | **pops in whole**: scale 0.435 → 0.62 → 0.74 → 0.84 → 0.896 → 0.93 → 0.954 → 0.981 → 1.0 (2-frame steps), fixed point 33 % / 43 % of the logo box |
| 952 | cut to black | giant matte logo ×8.4 of final, sage grey with halftone |
| 952-970 | logo | fast zoom-out ×8.4 → ×2.24 (ease-out), centre rises 100 px → 2 px above final; white glints with short tails run along the letter edges |
| 963-970 | light | grey spotlight behind, white rim on every edge, hot flash at the centre f970 |
| 970-988 | logo | ×2.24 → ×1.31; white-hot letters, pink neon glow |
| 985-1006 | light | rays burst from behind; colour pink → brand orange; warm red ambient fading |
| 988 / 1012 | tagline | line 1 / line 2 fade up from dark over 6 frames |
| 1012-1062 | logo | settles ×1.09 → ×0.99 |
