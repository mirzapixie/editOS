# Papercraft Pantomime
A wordless 3D papercraft / stop-motion-look micro-story: one handmade character, one small emotional problem, solved by a tiny visitor from the outside world — told only with poses, light and music.
**Best use case:** short emotional "creative block → spark" stories, mood pieces, brand-free storytelling about feelings (procrastination, loneliness, burnout, small joys) where silence and acting carry the story; 15–25 s vertical reels.

## Story structure (21.5 s reference; maps to the 10 decoded sections)
| Beat | Time | Share | Sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.0–1.4 s | 7 % | 1 | Wide: [HERO] sits at [WORKPLACE] facing an empty [TASK OBJECT]; a clock/[TIME CUE] on the wall; the light drops warm → cool. |
| Setup | 1.4–6.5 s | 23 % | 2, 3 | Closer: [HERO] side-eyes, sighs, eyes close; insert: [TOOL] hovers over [TASK OBJECT] but never touches. |
| Conflict | 6.5–14.3 s | 37 % | 4, 5, 6 | Frontal stare + slow blink → low tilted angle, eyes searching up → insert: one tiny mark, then [TOOL] is laid down (gives up). |
| Turning point | 14.3–18.2 s | 18 % | 7, 8 | Empty sunlit [OTHER PLACE] (ellipsis); [HERO] walks in with [COMFORT OBJECT] and looks out. |
| Resolution | 18.2–19.7 s | 7 % | 9 | Reverse angle from outside: a small, brightly coloured [VISITOR] arrives and settles near [HERO]. |
| Ending | 19.7–21.5 s | 8 % | 10 | [HERO] turns to the [VISITOR], eyes widen — hold on the spark. No text, no CTA (open ending). |

## Hook template (first 3 s)
Visual: locked-off wide of the character stuck at a desk with a blank sheet, slow linear push (+7 % over 1.4 s), light visibly dims warm → cool in 6 frames at ~1 s; hard cut on the music's entry (1.4 s) to a closer shot of the same pose, eyes darting sideways. Text/voice: none — two or three soft "tick" clicks before the music starts.

## Narration
Mode: none (music-only pantomime). WPM: 0 (no speech; transcript is noise). Avg sentence length: n/a. Tone is carried by acting: holds of 2–4 s, slow blinks, side-eyes, slumps.

## Animation style
3D render with a handmade **papercraft / cardboard stop-motion look**: paper-curl hair, folded-paper hands with visible facets, rolled-paper arms, corrugated-cardboard walls and facade, paper grain, soft cast shadows, shallow depth of field on inserts. Textured, mid-high detail on character, simple sets. Characters animated on twos (with some threes for stop-motion stagger, ≈13–15 poses/s); camera and fast actions (bird flight) on ones (30 fps).

## Character / protagonist treatment
One caricatured adult (long nose, big moustache, oversized hair) with large expressive eyes; no mouth acting needed. Emotion through eyes (side-eye, roll-up, blink, widen), head weight (cheek on fist, sink into palm) and posture. The "answer" is a second, tiny, highly saturated character (blue bird) — the only saturated hue besides one red prop.

## Scene rhythm
Average shot 2.69 s (8 shots in 21.5 s; min 1.17 s, max 3.87 s). Alternation long character shot ↔ short insert of the hands/tool (≈1.2 s). Scenes connect by hard cuts on the beat, match-on-action (pencil hand), and one in-frame entrance during a continuous push.

## Motion principles (measured)
- Camera: linear slow push-ins on almost every shot: +7.1 % / 42 f (shot 1), +12.8 % / 115 f with an orbit arc and +3.3° roll mid-shot (shot 2), +6.6 % / 93 f ease-out (shot 4), ≈+15 % (shot 5, low-angle Dutch ≈20°), +12.3 % / 114 f perfectly linear (window shot). Final shot locked (+0.5 %). Inserts: gentle handheld roll.
- Character: on twos; heavy, slow moves (head lift ≈15 f); follow-through on hair curls; no squash/stretch; overshoot not measured (small, organic settles).
- Lighting is animated as a story device: warm→cool dip over 6 f (stuck), cool→warm in two steps over 7 f (spark of hope).

## Character rig (measured)
- Build: **3D rig** on a faceted paper mesh, posed pose-to-pose like stop-motion. Rigid parts only: head block, rolled-paper arm tubes, 3-segment folded-paper fingers, vest shell. No mouth rig (moustache covers it); emotion = pupils, lid shells, brow strips, head weight.
- Timing: character time stepped **on twos 73 % / threes 27 %** (111 intervals; ≈13.2 unique poses/s); the walk-in is strictly on twos. Camera, lights and the bird stay on ones.
- Head lift: 13.7° roll over 18 f, ~2 % overshoot. Hair curls follow through: they lag 2–4 f, wobble ±1.2° and settle about 6 f after the head stops. Slow blink: 18 f (close 11, hold 3, open 5). Eyes lead the head by 2–4 f.
- Holds are dead still (no idle breathing). Median hold before a cut is 3 f; "thinking" shots hold 14–34 f. No squash or stretch.
- Props are parented to the palm and un-parented when laid down (pencil flop: about 70° in 8 f).
- Recipe: faceted head and decals → tube limbs → 8–12 hair strips with 2 bones each and spring lag → eyeballs, lids and brows → key poses → bake and step on twos (every 3rd–4th step held 3 f) → camera and creature on ones.

## Camera rules (measured, masked feature tracking)
- Default: **linear push-in on ones**, 0.11–0.17 %/f (+7 % to +13 % per shot) with a slight upward drift and **roll under 1°**. There is no shake on character shots (0.2–0.5 px jitter).
- Shot types: wide hook +7.5 %/42 f · MCU +13.3 %/115 f · frontal CU +6.4 %/93 f (linear; the decode read ease-out) · low dutch (~20° static) +19.4 %/103 f with +3° roll drift · interior wide +13.2 %/114 f (0.116 %/f, sd 0.021), carried through the entrance · **payoff exterior locked** (+0.5 %).
- Inserts are handheld: +9 %, a −8° roll drift over 35 f, 6–9 px rms jitter, very shallow DOF.
- Across cuts: hard cuts only, and each shot starts its own push from rest. Not used: whips, pull-backs, orbits, rack focus, moves faster than 0.25 %/f, or a camera on twos.

## Textures and overlays (measured)
- The texture lives **in the materials** (corrugated cardboard ridges, paper fibre, crease lines on facets, soft pink blush decals), lit in 3D. Flat-wall high-pass std is 0.3–0.7.
- **DOF** is the main "overlay". Inserts and window exteriors are fully soft (Laplacian var 0–4 vs 110 in focus). Character shots keep the wall soft. The payoff exterior is deep focus.
- Grade is warm kraft (Lab a* +10, b* +15). Blacks: p1 1–8 (13–30 on the bright inserts). Whites: p99 186–235 with no clipping, a soft roll-off. Saturation (S) runs 46 on the cool give-up insert to 159 on the warm conflict shots. Light level is animated per beat.
- Not used: film grain (locked-shot temporal noise is under 1 luma, codec only), vignette overlay (corner/centre ratio of 0.56–1.93 comes from the set light), bloom, light leaks, dust, scanlines, halftone, tape/doodles, glossy shading, flat 2D layers.

## Typography
None — the reference shows no on-screen text at all. Keep it wordless; if a platform requires a title, add it outside the story (not part of this palette).

## Color palette (hex measured on pixels)
- Primary: warm kraft/cardboard tan #967554 (wall), desk #AA8360
- Secondary: olive vest #4A3413, skin/paper-flesh #D59E76, hair brown #5E3726
- Accent: saturated blue #2270BF (the visitor) + red prop #833129 — saved for the payoff
- Background: cool grey-taupe #635850 (stuck), deep brown #492D19 (low point), shadow #170902 with sunlight patch #C08D67 (window)
- Text: n/a (no text); paper white #CDBBB3 / cool #D4D5E3 for the blank page
- Arc: warm tan → cool grey (hook) → brief re-warm → dark brown (conflict) → cool blue-white insert (give up) → chiaroscuro sunlight (turn) → open warm exterior with a blue + red pop (resolution).

## Transitions
7 hard cuts in 21.5 s = **19.5 per minute**; plus 2 in-shot lighting shifts and 2 in-frame entrances/landings. No dissolves, wipes or whips.

## Sound design
Music: soft, warm, low-centroid (≈400–1300 Hz) instrumental, tonal centre around C/G minor (estimated from chroma); pulse ≈152 BPM (half-time 76) — BPM range 74–152 from librosa beat tracking. Build: 0–1.2 s near-silence with sparse tick-like clicks (0.07, 0.49, 0.88 s), music enters ≈1.2 s, steady pulse to ≈16.3 s, then opens up brighter and loudest on the exterior cut (18.2 s, −16 dB, centroid ≈3 kHz — likely birdsong/flutter, estimated). SFX: ticks 0.07–0.9 s; bright flutter/chirp band 18.2–21.0 s (bird).

## Ideal length and aspect ratio
15–25 s, 9:16 (1080×1920), 30 fps container with characters on twos.

## Do's
1. Tell it without words: one clear emotion per shot, held 2–4 s.
2. Use light as the plot — dim it when the hero is stuck, warm it on the spark.
3. Keep the world desaturated kraft/cardboard and save one saturated colour for the thing that changes the story.

## Don'ts
1. Don't add VO, captions or a CTA — they break the pantomime.
2. Don't cut fast: no shot under ~1.1 s, no flashy transitions; cut on the music pulse.
3. Don't animate on ones for characters or use glossy/plastic shading — the handmade stagger and paper texture are the style.
