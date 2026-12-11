# 02 · ANIMATION MAP: reel 2 (DgMuLglTJuL)

Units: frames at 30 fps (reference), px on the 720×1280 copy (×1.5 for 1080×1920). Camera scale 1.0 = the framing at f24.
Camera source: `director_data/camera.json` (tool `tools/cam.py`: ORB features on the chair, legs, shoes and floor, RANSAC similarity vs f24, **every frame**). The chart is `director_data/camera_chart.png`.
Element source: the sheets, read every 2nd frame, plus red-pixel boxes per screen zone (`director_data/elements_redmask.json`, tool `tools/elems.py`).
The tracker loses lock only inside f124–f132 (laser shake blur) and on f34 (ribbon blur). Those frames are read off the sheets.

## Camera
| Shot / move | Frames | Scale | Pan x / y (px @720) | 2-frame LUT (0→1) | Shape | Notes |
|---|---|---|---|---|---|---|
| C1_OPEN | f0–f2 hold, f2→f22 | 0.657 → 0.997 | 0 / +32 → 0 | 0, .339, .532, .665, .763, .836, .889, .929, .960, .984, 1 | exponential ease-out, τ ≈ 5.3 f (`1−0.343·e^(−(f−2.5)/5.3)`) | crash-in from the tiled wide frame, 34 % of the move in the first 2 f. Cause: first word "My" |
| C1_HOLD | f22–f31 | 1.000 | 0 / 0 | — | locked | VIKAS hold |
| C2_PULL | f30→f44 | 0.999 → 0.749 | 0 / +1 → +54 | 0, .240, .546, .758, .896, .970, 1.007, 1 | ease-out, ~1 % overshoot | under the ribbon wipe. Subject goes lower and smaller to make room for the Founder card |
| C2_HOLD | f44–f68 | 0.749 | 0 / +54 | — | locked (±0.003 noise) | |
| C3_PUSH | f68→f84 | 0.759 → 0.989 | 0 / +47 → −98 | 0, .295, .547, .729, .845, .936, .975, .995, 1 | ease-out | under the halftone + speed-pill. Content rises 98 px, so the head moves up to the CREATIVE line |
| C3_DRIFT | f84→f120 | 0.989 → 0.996 | 0 / −98 → +3 | 0, .040, .085, .146, .216, .283, .370, .432, .505, .568, .646, .711, .771, .826, .878, .927, .959, .979, 1 | slow ease-in-out (sine-like), 36 f | tilt down: the frame drifts back down while BRAND builds. The camera never stops |
| C5_PULL | f122→f138 | 0.992 → 0.750 | −5 → 0 / 0 → +53 | 0, .211, .433, .631, .766, .876, .933, .981, 1 (scale) | ease-out | inside the laser shake (f124–f132: horizontal shake blur, tracker partly lost) |
| C5_HOLD | f138–f202 | 0.750 | 0 / +54 | — | locked | client cards |
| C7_CUT+REFRAME | f202→f203 jump, f204→f222 | 0.751 → 0.82 (1 f) → 0.888 | 0 → +22 → +44 / +53 → −3 → −59 | 0, .503, .622, .733, .832, .894, .934, .974, 1.009, 1.023, 1 (scale) | hidden cut under the star flash, then ease-out with ~2 % overshoot | subject goes right (+44 px) and up (−59 px). Cause: the star flash, then "Turn their" |
| C7_HOLD | f222–f305 | 0.896 ±0.004 | +44 / −61 | — | locked | S8–S10 |

## Elements (in → out, property, from → to, curve, cause)
| Sec | Element | Frames | Property | From → To | Curve | Cause |
|---|---|---|---|---|---|---|
| 1 | "My" | f2 in | opacity / type-on | 0 → 1, small italic sans ~28 px, top-centre (x≈150 y≈216) | step (type) | VO "My" |
| 1 | "name" | f4 in | type-on | — | step | VO "name" |
| 1 | "is" | f6 in | type-on | — | step | VO "is" |
| 1 | "My name is" group | f6→f14 | y, scale | moves up 216→163 and shrinks as VIKAS arrives | ease-out | VIKAS push |
| 1 | VIKAS | f8→f14 | opacity, blur, glow | 0.3 → 1, blur ~12 → 0 px, glow 0 → full by f14 | ease-out 6 f | VO "VIKAS" |
| 1 | VIKAS | f14–f31 | hold behind head | x 150–611, cap height ~70 px | — | |
| 1 | pixel blocks | f4–f22 | spawn / blink | 8–14 maroon squares (8–24 px) around the words, each lives 4–8 f | random on twos | each new word |
| 1→2 | ribbon S-curve | f30–f35 | stroke draw + whip | red and white ribbons rise from the shoes through the body | ease-in | seam |
| 2 | halftone field | f36–f42 | radial scale / opacity | dots ~6 px, pitch ~16 px, radius 0 → full frame, then fade | ease-out 6 f | seam |
| 2 | "Founder" | f36→f40 | 3D tilt (rotY ~35° → 0), blur | → bold italic, cap ~55 px, x 120–624 y 175 | ease-out 4 f, settles f44 | VO "Founder" |
| 2 | photo card | f36→f44 | scale, rot | 0.55 → 1.0, −10° → −3° (overshoot ~4 % at f40) | back-out | VO "Founder" |
| 2 | pill "OF" | f38→f44 | x slide from card edge, opacity | card edge → x≈70 | ease-out | |
| 2 | pill "V1 FORGE" | f38→f44 | x slide | card edge → right of card | ease-out | VO "V1 Forge" |
| 2 | card + Founder | f64–f69 | drift up, squash | Founder y 175 → 126; card blurs | ease-in | seam |
| 2→3 | speed-pill | f70–f74 | x streak | horizontal red pill streak across the head line | linear 4 f | seam |
| 3 | CREATIVE | f72→f80 | x whip from right + blur, letter bounce | blur 20 → 0, tilt; settles x 92–643 y 185 | ease-out + ~6 % bounce at f78 | VO "creative" |
| 3 | star sparkle | f84 in → f305 | scale pulse | 0 → 1 (4 f), then pulses ±15 % every ~12 f, 8-point, ~40 px | ease-out / sine | |
| 3 | floor grid | f80–f122 | opacity | 0 → 0.35, thin white perspective lines | linear | |
| 4 | "Video editing" | f90→f100 | letters rise from the floor, opacity | y +40 → 0, staggered ~1 f per letter | ease-out | VO "video editing" |
| 4 | BRAND | f92→f100 | letters rise, scale | 0 → 1, staggered, gradient + pink highlight | ease-out | VO "brand" |
| 4→5 | red laser | f120→f126 | vertical line drop | from the top to the chest through the head, 3–5 px | ease-in 4 f | seam |
| 4→5 | frame shake | f124–f132 | x shake + horizontal blur | ±12 px, blur ~25 px | noise | seam |
| 4→5 | CREATIVE exit | f124–f132 | letters spin out to the right | rotZ up to 25°, opacity → 0 | ease-in | |
| 4→5 | BRAND exit | f128–f138 | y sink + fade + blur | +40 px, opacity 1 → 0 | ease-in | |
| 5 | card 1 (CEAT) | f132→f136, settles f140 | scale, rot, pos | chip 0.25 → 1.05 → 1.0, rot −15° → −6°, centre (95,85) | back-out (~5 % overshoot) | VO "CEAT" |
| 5 | card 2 (FBF) | f148→f154, settles f158 | scale, rot | chip 0.2 → 1.05 → 1.0, rot +12° → +4°, overlapping card 1 to the right | back-out | VO "FBF" |
| 5 | pixel trail | f146–f152, f176–f180 | spawn | blocks fly out from the card corner | — | each card |
| 6 | card 3 (self) | f182→f188, settles f192 | scale, pos | chip 0.15 at bottom-right of the stack → 1.0, rot +6° | back-out | VO "creators" (guess) |
| 6→7 | giant star | f199–f203 | scale, red tint | 4-point star 0 → over-frame, red multiply over the subject | ease-in 3 f, hard out | seam (hides the camera cut) |
| 7 | speed lines | f204–f207 | x streak | red lines in from both sides at the head line | linear | seam |
| 7 | "Turn their" | f206→f220 | letter tracking | wide (+40 px between words) → normal, small italic, top-left | ease-out 14 f | VO "turn their" |
| 7 | halftone field | f208–f213 | radial | as in S2 | ease-out | |
| 8 | IDEAS | f224→f228 | pixel-mosaic wipe L→R | "ID" f224, full but right letters ghosted f226, solid f228; x 100–627 y 180, cap ~95 px | step mosaic (on twos) | VO "IDEAS" |
| 8 | IDEAS | f228–f240 | subtle scale drift | 1.0 → 1.02 | linear | |
| 9 | "into" | f240 in | blur-in | — | 2 f | VO "into" |
| 9 | "engaging" | f242→f246 | blur-in, behind the head | blur 10 → 0 | 4 f | VO "engaging" |
| 9 | "videos" | f246 in | blur-in | — | 2 f | VO "videos" |
| 9→10 | red arc line | f262→f270 | stroke draw | from bottom-left up the left side, arc radius ~300 px | ease-in-out 8 f | seam |
| 10 | proof card A (top) | f266→f272 | rides the arc, scale | 0.3 → 1, rot −8° | ease-out | arc |
| 10 | proof card B (mid) | f268→f274 | rides the arc | 0.3 → 1, rot −6° | ease-out | arc |
| 10 | proof card C (bottom, largest) | f270→f282 | scale overshoot | 0.4 → 1.15 (f274) → 1.0 (f282) | back-out, ~15 % overshoot | arc lands |
| 10 | hold | f282–f305, cut at f306 | — | — | — | end |

## Transitions
| Seam | Frames | Type | What carries it | Blur / overlap |
|---|---|---|---|---|
| 1→2 | f30–f36 | ribbon S-curve wipe + C2_PULL | ribbons start at the shoes and rise through the body | motion blur on f34, ribbons overlap the camera move by 4 f |
| 2→3 | f66–f74 | halftone burst + speed-pill + C3_PUSH | Founder and card push up out of frame, CREATIVE whips in on the same line | 6 f overlap |
| 3→4 | — | no cut | BRAND builds under CREATIVE while C3_DRIFT keeps moving | — |
| 4→5 | f120–f136 | laser drop + shake + C5_PULL | the laser goes through the head; CREATIVE flies out, BRAND sinks | horizontal shake blur ~25 px |
| 5→6 | — | no cut | the third card joins the stack | — |
| 6→7 | f199–f207 | giant star flash + hidden camera cut (0.75 → 0.82 in 1 f) + speed lines | star centred on card 3 / the head | red tint 3 f |
| 7→8, 8→9 | — | no cut | words add under the camera ease-out | — |
| 9→10 | f262–f272 | red arc line draws the cards in | arc from the bottom-left | — |
