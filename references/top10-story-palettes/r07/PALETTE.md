# Satellite Zoom Explainer
One continuous "virtual globe" camera that dives, pulls back and rolls over real satellite imagery while flat colour overlays, glowing labels, arrows and counters land on each narrated fact.
**Best use case:** geography / "did you know" place stories — a surprising distance, border, island, time zone, route or natural phenomenon explained in about a minute, where the map itself is the protagonist.

## Story structure (60 s, 10 decoded sections)
| Beat | Time | Share | Decoded sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.0–5.2 s | 9 % | 1 | "Not many people know that [PLACE A] and [PLACE B] are actually [SURPRISING RELATION] — just [NUMBER + UNIT]." (show the long way round first, then roll the globe to the short way) |
| Setup | 5.3–19.1 s | 23 % | 2, 3, 4 | "And more than that, they [EVEN BIGGER CLAIM]… sometimes. Here's why." → "They are separated by [NAMED FEATURE]. If we look closer, we see [HIDDEN DETAIL], only [NUMBER] apart." |
| Conflict | 19.2–41.1 s | 37 % | 5, 6, 7, 8 | "[SIDE A] belongs to [OWNER A] and is home to [SMALL PLACE] with [COUNT] [THINGS]. [SIDE B] belongs to [OWNER B] and is [CONTRAST FACT] (only [ODD DETAIL]). So [SMALL PLACE] is the [SUPERLATIVE] to [OWNER B], just [NUMBER] away." |
| Turning point | 41.2–49.6 s | 14 % | 9 | "And the point is: in [SEASON / CONDITION], [CHANGE HAPPENS], making it possible to [IMPOSSIBLE ACTION]." |
| Resolution | 49.7–57.5 s | 13 % | 10 (a–c) | "Even stranger, there's a [HIDDEN LINE / RULE] between them. The difference is [NUMBER + UNIT]. If you cross from [SIDE A]…" |
| Ending | 57.5–60.0 s | 4 % | 10 (d) | "…you'll [PAYOFF] — a kind of [MEMORABLE LABEL]." (no CTA, ends on a sticker/label pop) |

## Hook template (first 3 s)
- **Visual:** satellite globe; the subject's region is filled with a waving texture/colour fill; camera pulls back ×0.40 with ~−43° roll in 3.2 s (ease-in-out) to show the "obvious" long distance; a glowing line draws between the two places.
- **Text/voice:** VO starts on frame 0, fast and conversational: "Not many people know that [A] and [B] are [SURPRISING RELATION]…"; burned-in subtitle chunks of 3–5 words, lower third.
- At 3.7–4.4 s the globe rolls to the opposite side so the real, tiny gap appears; a number label ("[N] [unit]") blur-pops over the gap on the number word.

## Narration
- **Mode:** voice-over + burned-in subtitles (sentence case, short chunks).
- **Tone:** curious, friendly "fun fact" explainer, slightly informal ("And here is why", "Interesting that…"), one light joke beat.
- **Pace:** **218 WPM** (202 words ÷ 55.5 s speech × 60); 202 words in 60 s overall. Gaps between sentences 0.2–0.7 s.
- **Sentence length:** 11.9 words on average (17 sentences); subtitle chunks ≈4.4 words, ≈1.3 s each.
- **Register:** plain spoken English, numbers spoken as figures, place names repeated.

## Animation style
- 2.5D map motion graphics: real satellite imagery as a continuous zoomable world (Google-Earth-style), with flat 2D overlays (colour fills, flag/texture fills, dashed borders, arrows, pins, labels, particles).
- Look: photographic satellite base + flat or neon-glow fills; white glow strokes; one short flat pastel "map illustration" interlude.
- Detail level: high in the base imagery, low/flat in the overlays (icons are simple silhouettes).
- Frame rate: 30 fps, animated on ones (30 unique fps).

## Protagonist treatment
The places are the characters: each side gets its own colour/texture identity (side A cool blue/cyan + its flag fill, side B coral/red + its flag fill) that follows it through every scene. People appear only as simple silhouettes (pins, a hiker icon) and one small white-outlined sticker at the end.

## Scene rhythm
- Average scene (camera move) **2.86 s** (21 moves in 60 s); min 0.70 s (whip zoom), max 5.3 s (hold under particles).
- Scenes connect mainly by zoom-through on one continuous camera (14 of 20 seams); the rest are dark-blob wipes (2), a whip zoom (1), cross-dissolves (3).

## Motion principles
- **Easing:** log-scale zoom with ease-in-out, slightly front-loaded (progress 0.01/0.13/0.47/0.81/0.96/1.00 at 0/20/40/60/80/100 %); whip zoom = ease-in (accelerating into the seam); label drop-in = exponential ease-out.
- **Speed:** big dives ×38–×177 in 2.8–8.2 s; pull-outs ×0.03–×0.06 in 1.7–3.2 s; drift/holds ±5–15 % zoom with slow roll.
- **Overshoot:** none measured on camera or labels (0 %); pops (pins, speech box, sticker) scale in over 4–16 f.
- **Camera moves:** constant roll on top of the zoom (+14° to −59° per move); see palette.json for the measured list.

## Character rig
- **Build:** cut-out layers. No acting characters: places are the characters (flag/colour fills clipped to the coastline, multiplied over terrain, with a lower-right dark halo); icons are flat silhouettes. Everything except subtitles and snow is parented to map space, so it rides the camera zoom/roll.
- **Pops:** pins 10 f (overshoot ≤2 % scale, 3 pins staggered ~3 f est), speech box 11 f (0 %), arrow grow 16 f / shrink-out 12 f about centre, counter pill ~8 f then count 32 f, sticker 12 f from a white dot. All land on their VO word.
- **Hiker (only moving figure):** pop-in 10 f, walks 6 px/f @1080 up-left, 27 f stride cycle (scaleX ±25 %, pose swap held 3 f once per cycle), shape changes every frame (on ones), shrink-out 6 f.
- **Flag fill:** fade in ~30 f, waves (displacement folds ~2-4 % of width, ~30 f period, est) while the camera moves; cross-dissolves to bare terrain in 12 f.
- **Recipe for a new icon:** flat silhouette (+2-3 alt poses) → parent to its map spot → pop 8-12 f ease-out on its word → walk: 27 f stride, 3 f swap → exit scale-to-0 in 6 f.

## Camera rules
- **Default:** never static. Drift 0.13-0.6 %/f log-zoom with 0.1-0.12°/f roll; zoom anchored on the centred subject (anchor within 2 % of centre on every straight dive). No shake (jitter <0.35 px).
- **Dives:** ×8-×45 in 60-85 f, peak 7.5-9.3 %/f around 15-45 % of the move (front-loaded ease-in-out). Big locate dive ×177 over 245 f.
- **Pull-outs:** ×0.03-×0.08 in 50-95 f, peak up to 14.8 %/f; may pan ≤18 % to re-centre the new pair; low-res tiles swap visibly at peak speed.
- **Roll:** ±14° to ±52° per move, always riding a zoom. Hook: pull ×0.40 with −43° in 95 f, then roll +35° to the short way.
- **Whip seam:** 21 f ease-in (×4.5, +18°, mostly translation up-left), directional motion blur (sharpness −78 %). The only move with blur.
- **Settles:** before a dive, a small reverse (0.4-0.6 of the move) as anticipation.
- **Across seams:** speed carries through (14/20 seams are the zoom itself); blob wipes keep the framing. Curves (curve_lut_2f) per shot type are in palette.json.
- **Forbidden:** shake, locked frame >5 s, camera overshoot, tilt/3D parallax (top-down only).

## Textures and overlays
- **Base:** satellite imagery, clean digital, **no grain** (flat navy high-pass std 0.08), **no frame vignette** (ice frames: corners within ±5 %).
- **Land halo:** multiply dark halo around filled land (sea luma 30 → 11 near / → 2 far side, 120-300 px feather @1080, offset lower-right).
- **Fills:** flag/colour fills multiply over terrain; neon fills screen-add with ~20-30 px glow (est); split tints plum #4D4656 / cobalt #254D82.
- **Glow:** white glow on places/lines, cyan on numbers, ~10-15 px @1080 (est).
- **Effects by beat:** tile-loading blocks on the fastest pull-out (6 f); snow particles (screen, 2-6 px est) + noise-matte ice reveal (22 f) on the twist; soft black blob wipe (5 f) at the two hard seams; white sticker stroke ~8-10 px at the end.
- **Grade:** crushed blacks (p0.5 luma 28, true 0 in halos), whites 255 on labels/ice, saturation high (S 0.56 mean), cool teal-navy cast.
- **Forbidden:** grain, paper/halftone, frame vignette, light leaks, scanlines, DOF bokeh, subtitle boxes.

## Typography (sizes on a 1080×1920 frame)
| Role | Closest free font | Weight / case | Size | Notes |
|---|---|---|---|---|
| Subtitles | Roboto | Medium 500, sentence case | 52 px (cap 38 px), centred, baseline y≈1565 | near-white #D6E4EC, no box; hard cut out, 2 f gap, 3 f fade in |
| Region labels | Inter | ExtraBold 800, ALL CAPS | ≈118 px (cap 86 px) | white, drop in from top, scale 1.45→1.0, slide ~130 px, ease-out 35 f |
| Place labels | Inter | Bold 700, Title Case | ≈96 px | white with soft white outer glow; typed ≈0.45 char/f or blur-in per word (≈8 f/word); exit = grow + ghost fade |
| Data labels (distance, clock) | Inter | ExtraBold 800 / Bold 700 | 66–80 px | rotated along the arrow/line; numbers can count up |
| Joke speech box | Inter | Black 900, ALL CAPS | ≈60 px | white text on black box, white stroke, pops from a pin |
- **Highlighting:** no per-word highlight in subtitles; the hero word is shown as a map label/graphic instead.

## Color palette (measured hex)
- **Background (primary):** deep navy sea #0E1F2D (also #0F2431 at the end)
- **Secondary:** satellite ocean teal #2C7380 / globe ocean #03344A / date-line map teal #2C6474
- **Accent pair (side A / side B):** cyan #60ECFE vs coral #FB6442 (neon), periwinkle #7693FE vs coral #FD6B6B (flat), cobalt #254D82 vs plum #4D4656 (split tints)
- **Data accent:** counter yellow #EBEE24; pin teal #027E96; red dashed border #D6586E; laser magenta #E250BA
- **Text:** labels #FFFFFF, subtitles #D6E4EC
- **Arc:** natural satellite + flag fills (hook) → bright pastel flat map (tease) → dark satellite with neon sides (locate) → deep navy, natural islands (reveal) → two-tone split tints (divide) → natural/flag fills (sides) → all-white ice #DEECF5 with ink #1B2432 icons (twist) → teal map fading to near-black navy with pure white lines (closer).

## Transitions
| Type | Count |
|---|---|
| Zoom-through on continuous camera | 14 |
| Dark-blob wipe (soft black disc sweeps across, 5 f) + whoosh | 2 |
| Whip zoom with roll + motion blur (21 f) | 1 |
| Cross-dissolve / texture morph (10–22 f) | 3 |
Per minute: 6 hard/soft transitions + 14 zoom-through seams (20 seams/min).

## Sound design
- **Music:** very quiet tonal ambient bed (≈−40 dB in VO gaps, energy 150–500 Hz, ≈25 dB under the VO); no clear beat.
- **BPM range:** 100–120 — estimated from onsets (librosa 112), unreliable because the track is VO-dominated.
- **Build:** flat; energy comes from VO pace and camera moves, not from the music.
- **SFX:** whoosh on the dark-blob wipes (5.2–6.0 s, 9.9–10.4 s, broadband/noisy). Other hits (pin pops, whip, ice, sticker) are not measurable under the VO; add soft pops/whooshes on them.

## Ideal length and aspect ratio
45–75 s (reference 60 s), 9:16, 1080×1920, 30 fps.

## Do's
1. Keep one continuous zoomable world and travel through it; let zoom-throughs be the cuts.
2. Give each side of the story one colour/texture identity and keep it in every scene.
3. Land every graphic (label, arrow, counter, pin) on its VO word, and turn every number into a visual (arrow + count-up).

## Don'ts
1. Don't hold a static frame longer than ~5 s; always drift, roll or zoom.
2. Don't put per-word highlighting or boxes on subtitles — keep them small and calm; the map carries the emphasis.
3. Don't use bouncy overshoot on the camera; moves are smooth ease-in-out on log zoom.
