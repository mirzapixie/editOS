# Archive Collage Origin Story
A sepia paper-and-cut-out collage documentary: archival props, typewriter captions and colourised portrait cut-outs on textured desks, every shot slowly moving, told as "nobody cared… until".
**Best use case:** the origin story of an everyday object or idea that was ignored for years and then took off because of an outside event (invention histories, product origins, "how X got its name").

## Story structure (40 s reference; timings measured)
| Beat | Time | Share | Decoded § | Fill-in-the-blank |
|---|---|---|---|---|
| Hook | 0.00–2.53 | 6 % | 1 | "The [object] was invented in [year]." — the object in use + the year handwritten |
| Setup | 2.53–8.17 | 14 % | 2, 3 | "Nobody cared for [N] years. [Person 1] [got/patented] it, then [dropped] it." |
| Conflict | 8.17–15.83 | 19 % | 4, 5 | "Another [maker] improved it in [year] at [public event]. Still nobody cared." |
| Turning point | 15.83–21.53 | 14 % | 6, 7 | "Then [outside event] hit. [Big buyer] needed [benefit]. [Object] went on [first real use]." |
| Resolution | 21.53–31.33 | 24 % | 8, 9 | "Suddenly, people noticed. But the moment that changed everything? A [type of company] put one on [their product] in [year]…" |
| Ending | 31.33–34.87 | 9 % | 10a | "…and named it after [the reason]. [One-word name]." — name lands as a stamp |
| CTA | 34.87–40.20 | 13 % | 10b | "[Your offer] on [your site]. [Verb] now." in the same paper world (book opens) |

## Hook template (first 3 s)
Visual: top-down vintage workbench; a hand uses the object (pulls it, opens it) in close-up, the camera drifts down ~40 % of frame height while pushing ×1.25 to a paper tag where a hand writes the year with a pen. Voice: "The [object] was invented in [year]." — the year is written on screen as the VO says it, and the cut to the next shot lands on the next sentence's first word ("Nobody…").

## Narration
VO (male, calm documentary storyteller, dry punchlines "Still nobody cared."), plus on-screen typed key phrases (not full subtitles). Pace **162 WPM** while speaking (78 words / 28.8 s of speech; 136 WPM over the 34.4 s story span); **6.5 words per sentence** average (12 sentences, range 1–21); ~0.6 s pause between sentences. Register: plain spoken English, short declaratives, one rhetorical question before the payoff, one-word closer.

## Animation style
2.5D cut-out collage: photo-real props, colourised archival portraits cut out with soft edges, torn/burnt paper labels, typewriter text, one hand-drawn line-art element; textured (paper grain, wood grain, stains), heavy oval vignette, shallow-focus blur; high detail. Animated at **12 fps** inside 30 fps (2 new frames per 5); fast flips at full 30 fps.

## Character / protagonist treatment
The object is the protagonist (shown in the hook and at the payoff); people are supporting cast as still, colourised archival portrait cut-outs (waist- or full-figure) dropped into period scenes, named with small cut-paper word chips. People never move their bodies — camera moves, props and hands do the acting. Hands (writing, placing, zipping) give the human touch.

## Scene rhythm
Average shot **2.9 s** (12 story shots in 34.9 s; min 1.0 s, max 5.4 s; 3.1 s incl. CTA). Each decoded section = 1 shot except the turning point (3 fast shots, 1.0–1.7 s). Cuts land on the first word of each new sentence (±0.1 s); portrait shots cut 0.2–0.5 s before the name. Scenes connect by match (same date, same man, same uniform, same paper world), not by graphics.

## Motion principles
- Easing: ease-in-out on camera pushes (peak speed mid-move), ease-out settles; stamped items drop in from ~125 % with blur and land without bounce.
- Every shot has a slow camera move: push ×1.25–1.30 over 2–2.5 s on story shots; **accent push ×1.73 in 26 f** with motion blur on a date reveal; push ×1.58 + roll −24° over ~3 s on the "suddenly" page; pull-back to ×0.70 then ease in to ×0.82 when the hero object drops in (two-stage, ~12 % back-swing); end pull-back ~21 % in 8 f on the name stamp.
- Text types in 0.8–1 char/frame; key words are stretched to the spoken word (0.33–0.4 c/f).
- Overshoot on props/text: ~0 % (soft landings); camera back-swing ~12 % on the reveal.

## Character rig
Measured on the reference. Build: **2.5D cut-out layers** (After-Effects style rigid PNG layers on depth planes). Nobody gets a full-body rig.
- **Portraits** are one rigid cut-out on their own depth plane. They parallax about 2× the background (head −26 px vs plate −12 px over 12 f). They have no breath, blink, mouth or limb motion (own-affine residual 2.6–5.8 luma). An optional "living photo" head turn of ≤8° over ≥1.5 s is allowed (est).
- **Hands do the acting.** These are photo-real arm+hand cut-outs pivoted at an off-screen shoulder or elbow. They translate or rotate in 4–6 f with motion blur, swap between 2–3 poses (open → grip/pinch/pen) at contact, then hold. The pen hand writes a 4-digit year in ~24 f (~6 f per digit). The zip pull travels about ⅓ of the frame height in 16 f. The slam rotates est 25–30° in 6 f and holds 14–20 f.
- **Props** are rigid. Drops come in from ~125 % with motion blur and a DOF rack: boots take 20 f, the stamp 8 f. Overshoot is 0 % and there is no squash/stretch. Held props are parented to the hand, and name chips are parented to the portrait plane.
- **Timing:** everything moves on **12 fps** (3:2 cadence, measured 11.8–12.9 fps per shot), with pose-to-pose holds. Fast flips and drops run at 30 fps.
- **Cycles:** the only one is lantern glow flicker (24 f period, ±8 % luma). The reference never uses walk, talk, blink or breath cycles.
- **Recipe for a new character:** take one sheet portrait → colourise and age it, soft 2–4 px cut edge → put it on its own plane → (optional) small head turn → make 2–3 period-sleeve hand cut-outs → animate on floor(t·12)/12 → name it with cut-paper chips.

## Camera rules
- **Default:** the camera never sits still. Each shot **starts already moving**: it snaps in with an ease-out (50 % of the move is done by ~20 % of its duration) of ×1.25–1.35 push or ×0.74–0.84 pull over 22–36 f. It then drifts at ~2–11 %/s (typically ~6 %/s) until the cut. The camera steps on 12 fps with the animation.
- **Accent (one per section, ease-in-out, peak speed at 42–56 %):** date push ×1.04→×1.72 in 48 f with heavy motion blur (sharpness 49→6). On "Suddenly" the camera pushes ×1.62 in 75 f with a −1300 px lateral track, then rolls 0→−26° in 63 f while relaxing to ×1.48.
- **Two-stage pulls (back-swing 37–61 %):** hero drop ×1.01→×0.70 in 33 f, then back to ×0.81 in 30 f. Name board ×1.0→×0.81→×0.93, then stamp pull ×0.92→×0.73 in 24 f, starting 5 f after the stamp lands.
- Portrait shots push in to the chest (×1.27, 30 f), then pull back to ×1.04 when the ribbon phrase arrives. Prop slams get a pull ×0.95→×0.81, then a re-push to ×1.0 on the hit.
- **Across cuts:** each new shot resets to ×1.0 and starts at full speed. Defocus cuts blur over 6–12 f. The whip pans right (content moves left 91/202/126/73/50 px per unique frame, decelerating) with ~70 % sharpness loss.
- 2-frame curve LUTs for every move are in `palette.json → camera_rules.by_shot_type`.
- **Never:** locked-off shots, handheld shake (none measured), dolly-zoom, spring overshoot, spins >30°, or smooth 30 fps drift.

## Textures and overlays
| Layer | Blend | Amount (measured) | Animated |
|---|---|---|---|
| Paper/wood/plaster plates (stains, torn/burnt edges baked in) | normal, under | full frame | static (diff 0.00 on a hold) |
| Oval vignette | multiply | 1.0 to r 0.6 → 0.66 at edge midpoints → 0.42 at corners | static, centred on subject |
| Shallow DOF | per plane | bg est 4–8 px; full racks on defocus cuts 6–12 f | keyframed racks |
| Motion blur | — | only on accents, whips, drops | per frame |
| Warm grade | — | LAB b +8/+19/+22 (shadow/mid/high), R−B +45 | static |
| Glow (lamps) | screen/add | ±8 % luma pulse, 24 f | per unique frame |
| Smoke/particles, double exposure, burn wipe | screen / normal | only in their single beat | transition |
| Film grain | — | negligible (hp std 0.6–1.0), **not animated** | none |

The grade lifts the blacks and rolls off the whites. Luma p1/p50/p99 = 15/83/194 average, never 0 or 255. Saturation averages 46 % (HSV S 118). Luma per beat: 72 → 67 → 40 → 122 → 104 → 78 → 38 (darkest, glow) → 167 ("Suddenly", brightest) → 128 → 99 → CTA 106.
**Never:** animated grain/dust/scratches/flicker, scanlines/VHS/halftone, cool or teal grade, neon, flat vector textures, hard-edged cut-outs.

## Typography (1080×1920)
| Role | Closest Google font | Weight / case | Size px |
|---|---|---|---|
| Captions / labels | Special Elite (or Courier Prime Bold) | regular, lowercase | 70–110 |
| Punchline | Archivo Black + Alfa Slab One (second line) | black, lowercase, tight tracking | 110–140 |
| Year / number hero | Playfair Display Italic | bold italic | 150–360 |
| Section caps | Oswald | bold, UPPERCASE, gold bevel | ~130 |
| Badge / company | Libre Baskerville | bold, title case | ~130 |
| Name stamp | Alfa Slab One (distressed) | uppercase | ~180 |
In: typewriter type-on (1 c/f), burn-in labels, particle assemble for the punchline, ink-smear for badges, stroke-on red circle under the key year. Out: none — text leaves with the shot (cut, blur, burn). Highlight: the key word of a line switches from black ink to brick red (#954231 / #963628); key dates get a red hand-drawn circle.

## Color palette
| Role | Hex |
|---|---|
| Primary (aged paper) | #E2C9A8 (variants #EBD5AC, #E8CCA0, label #FBE8CF) |
| Secondary (wood / sepia) | #725A41, leather #49361F, plaster #CBAE89 |
| Accent | brick red #963628, stamp red #970A13, rust line-art #B05E23, navy #203546 |
| Background (dark desk) | olive #303625, vignette near-black #12120D |
| Text | ink #0F0000, sepia typed ink #513F26, cream on dark #E8D2AA |
Arc: warm amber workbench (hook) → dark olive/brown "neglect" desks → bright paper dossier for the second attempt → sepia crowd scene → darkest war/uniform shots (luma 32) → **light flip to bright paper on "Suddenly"** (luma 159) → cream paper wall for the payoff → brown wood board with a saturated red stamp for the name.

## Transitions
12 in 40.2 s = **17.9 per minute**: 7 hard cuts, 2 defocus cuts (blur out → blur in), 1 double-exposure dissolve (24 f), 1 burnt-paper wipe (~14 f, with blur), 1 whip-pan (8 f).

## Sound design
Music: understated cinematic/vintage underscore under the VO; beat tracker **105–110 BPM** (107.7 measured with librosa). Build: low end swells in the turning-point section (16–20 s), drops for the light flip, lifts again for the payoff and the stamp. SFX (inferred from onsets aligned to picture): zip pull 0.1 s; paper/page flips 2.5–4 s; cut thump 8.2 s; fire/whoosh on the burn wipe 15.7 s; prop slam 16.5 s; whoosh on whip 18.7 s; paper slide 21.6 s and 23.5 s; burn crackle 26.0 s; boot drops 28.9–29.5 s; stamp hit + zip 33.6–33.9 s; book open 34.9 s.

## Ideal length and aspect ratio
35–45 s (story ~35 s + 5 s CTA), 9:16, 1080×1920, 30 fps with 12 fps animation.

## Do's
1. Give every shot a slow camera move and one physical prop action (a hand writes, places, zips).
2. Repeat the "nobody cared" refrain, then flip the light (dark → bright paper) exactly on the turning word.
3. Land the name/answer as a one-word stamp in red, 0.2 s before the VO says it.

## Don'ts
1. Don't animate people's bodies — keep portraits as still cut-outs; move camera and props.
2. Don't put full subtitles on screen — type only the key phrase of each line.
3. Don't use clean flat colours or pure white/black — everything is aged paper, sepia ink and vignette.
