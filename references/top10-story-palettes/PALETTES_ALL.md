# The 10 storytelling palettes

Style-only presets decoded from the Top 10 Pinterest storytelling reels (5 Dec 2026), with test fixes and the measured rig, camera and texture rules. Each one: full palette spec, then its JSON.

---

## Archive Collage Origin Story
A sepia paper-and-cut-out collage documentary: archival props, typewriter captions and colourised portrait cut-outs on textured desks, every shot slowly moving, told as "nobody cared… until".
**Best use case:** the origin story of an everyday object or idea that was ignored for years and then took off because of an outside event (invention histories, product origins, "how X got its name").

### Story structure (40 s reference; timings measured)
| Beat | Time | Share | Decoded § | Fill-in-the-blank |
|---|---|---|---|---|
| Hook | 0.00–2.53 | 6 % | 1 | "The [object] was invented in [year]." — the object in use + the year handwritten |
| Setup | 2.53–8.17 | 14 % | 2, 3 | "Nobody cared for [N] years. [Person 1] [got/patented] it, then [dropped] it." |
| Conflict | 8.17–15.83 | 19 % | 4, 5 | "Another [maker] improved it in [year] at [public event]. Still nobody cared." |
| Turning point | 15.83–21.53 | 14 % | 6, 7 | "Then [outside event] hit. [Big buyer] needed [benefit]. [Object] went on [first real use]." |
| Resolution | 21.53–31.33 | 24 % | 8, 9 | "Suddenly, people noticed. But the moment that changed everything? A [type of company] put one on [their product] in [year]…" |
| Ending | 31.33–34.87 | 9 % | 10a | "…and named it after [the reason]. [One-word name]." — name lands as a stamp |
| CTA | 34.87–40.20 | 13 % | 10b | "[Your offer] on [your site]. [Verb] now." in the same paper world (book opens) |

### Hook template (first 3 s)
Visual: top-down vintage workbench; a hand uses the object (pulls it, opens it) in close-up, the camera drifts down ~40 % of frame height while pushing ×1.25 to a paper tag where a hand writes the year with a pen. Voice: "The [object] was invented in [year]." — the year is written on screen as the VO says it, and the cut to the next shot lands on the next sentence's first word ("Nobody…").

### Narration
VO (male, calm documentary storyteller, dry punchlines "Still nobody cared."), plus on-screen typed key phrases (not full subtitles). Pace **162 WPM** while speaking (78 words / 28.8 s of speech; 136 WPM over the 34.4 s story span); **6.5 words per sentence** average (12 sentences, range 1–21); ~0.6 s pause between sentences. Register: plain spoken English, short declaratives, one rhetorical question before the payoff, one-word closer.

### Animation style
2.5D cut-out collage: photo-real props, colourised archival portraits cut out with soft edges, torn/burnt paper labels, typewriter text, one hand-drawn line-art element; textured (paper grain, wood grain, stains), heavy oval vignette, shallow-focus blur; high detail. Animated at **12 fps** inside 30 fps (2 new frames per 5); fast flips at full 30 fps.

### Character / protagonist treatment
The object is the protagonist (shown in the hook and at the payoff); people are supporting cast as still, colourised archival portrait cut-outs (waist- or full-figure) dropped into period scenes, named with small cut-paper word chips. People never move their bodies — camera moves, props and hands do the acting. Hands (writing, placing, zipping) give the human touch.

### Scene rhythm
Average shot **2.9 s** (12 story shots in 34.9 s; min 1.0 s, max 5.4 s; 3.1 s incl. CTA). Each decoded section = 1 shot except the turning point (3 fast shots, 1.0–1.7 s). Cuts land on the first word of each new sentence (±0.1 s); portrait shots cut 0.2–0.5 s before the name. Scenes connect by match (same date, same man, same uniform, same paper world), not by graphics.

### Motion principles
- Easing: ease-in-out on camera pushes (peak speed mid-move), ease-out settles; stamped items drop in from ~125 % with blur and land without bounce.
- Every shot has a slow camera move: push ×1.25–1.30 over 2–2.5 s on story shots; **accent push ×1.73 in 26 f** with motion blur on a date reveal; push ×1.58 + roll −24° over ~3 s on the "suddenly" page; pull-back to ×0.70 then ease in to ×0.82 when the hero object drops in (two-stage, ~12 % back-swing); end pull-back ~21 % in 8 f on the name stamp.
- Text types in 0.8–1 char/frame; key words are stretched to the spoken word (0.33–0.4 c/f).
- Overshoot on props/text: ~0 % (soft landings); camera back-swing ~12 % on the reveal.

### Character rig
Measured on the reference. Build: **2.5D cut-out layers** (After-Effects style rigid PNG layers on depth planes). Nobody gets a full-body rig.
- **Portraits** are one rigid cut-out on their own depth plane. They parallax about 2× the background (head −26 px vs plate −12 px over 12 f). They have no breath, blink, mouth or limb motion (own-affine residual 2.6–5.8 luma). An optional "living photo" head turn of ≤8° over ≥1.5 s is allowed (est).
- **Hands do the acting.** These are photo-real arm+hand cut-outs pivoted at an off-screen shoulder or elbow. They translate or rotate in 4–6 f with motion blur, swap between 2–3 poses (open → grip/pinch/pen) at contact, then hold. The pen hand writes a 4-digit year in ~24 f (~6 f per digit). The zip pull travels about ⅓ of the frame height in 16 f. The slam rotates est 25–30° in 6 f and holds 14–20 f.
- **Props** are rigid. Drops come in from ~125 % with motion blur and a DOF rack: boots take 20 f, the stamp 8 f. Overshoot is 0 % and there is no squash/stretch. Held props are parented to the hand, and name chips are parented to the portrait plane.
- **Timing:** everything moves on **12 fps** (3:2 cadence, measured 11.8–12.9 fps per shot), with pose-to-pose holds. Fast flips and drops run at 30 fps.
- **Cycles:** the only one is lantern glow flicker (24 f period, ±8 % luma). The reference never uses walk, talk, blink or breath cycles.
- **Recipe for a new character:** take one sheet portrait → colourise and age it, soft 2–4 px cut edge → put it on its own plane → (optional) small head turn → make 2–3 period-sleeve hand cut-outs → animate on floor(t·12)/12 → name it with cut-paper chips.

### Camera rules
- **Default:** the camera never sits still. Each shot **starts already moving**: it snaps in with an ease-out (50 % of the move is done by ~20 % of its duration) of ×1.25–1.35 push or ×0.74–0.84 pull over 22–36 f. It then drifts at ~2–11 %/s (typically ~6 %/s) until the cut. The camera steps on 12 fps with the animation.
- **Accent (one per section, ease-in-out, peak speed at 42–56 %):** date push ×1.04→×1.72 in 48 f with heavy motion blur (sharpness 49→6). On "Suddenly" the camera pushes ×1.62 in 75 f with a −1300 px lateral track, then rolls 0→−26° in 63 f while relaxing to ×1.48.
- **Two-stage pulls (back-swing 37–61 %):** hero drop ×1.01→×0.70 in 33 f, then back to ×0.81 in 30 f. Name board ×1.0→×0.81→×0.93, then stamp pull ×0.92→×0.73 in 24 f, starting 5 f after the stamp lands.
- Portrait shots push in to the chest (×1.27, 30 f), then pull back to ×1.04 when the ribbon phrase arrives. Prop slams get a pull ×0.95→×0.81, then a re-push to ×1.0 on the hit.
- **Across cuts:** each new shot resets to ×1.0 and starts at full speed. Defocus cuts blur over 6–12 f. The whip pans right (content moves left 91/202/126/73/50 px per unique frame, decelerating) with ~70 % sharpness loss.
- 2-frame curve LUTs for every move are in `palette.json → camera_rules.by_shot_type`.
- **Never:** locked-off shots, handheld shake (none measured), dolly-zoom, spring overshoot, spins >30°, or smooth 30 fps drift.

### Textures and overlays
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

### Typography (1080×1920)
| Role | Closest Google font | Weight / case | Size px |
|---|---|---|---|
| Captions / labels | Special Elite (or Courier Prime Bold) | regular, lowercase | 70–110 |
| Punchline | Archivo Black + Alfa Slab One (second line) | black, lowercase, tight tracking | 110–140 |
| Year / number hero | Playfair Display Italic | bold italic | 150–360 |
| Section caps | Oswald | bold, UPPERCASE, gold bevel | ~130 |
| Badge / company | Libre Baskerville | bold, title case | ~130 |
| Name stamp | Alfa Slab One (distressed) | uppercase | ~180 |
In: typewriter type-on (1 c/f), burn-in labels, particle assemble for the punchline, ink-smear for badges, stroke-on red circle under the key year. Out: none — text leaves with the shot (cut, blur, burn). Highlight: the key word of a line switches from black ink to brick red (#954231 / #963628); key dates get a red hand-drawn circle.

### Color palette
| Role | Hex |
|---|---|
| Primary (aged paper) | #E2C9A8 (variants #EBD5AC, #E8CCA0, label #FBE8CF) |
| Secondary (wood / sepia) | #725A41, leather #49361F, plaster #CBAE89 |
| Accent | brick red #963628, stamp red #970A13, rust line-art #B05E23, navy #203546 |
| Background (dark desk) | olive #303625, vignette near-black #12120D |
| Text | ink #0F0000, sepia typed ink #513F26, cream on dark #E8D2AA |
Arc: warm amber workbench (hook) → dark olive/brown "neglect" desks → bright paper dossier for the second attempt → sepia crowd scene → darkest war/uniform shots (luma 32) → **light flip to bright paper on "Suddenly"** (luma 159) → cream paper wall for the payoff → brown wood board with a saturated red stamp for the name.

### Transitions
12 in 40.2 s = **17.9 per minute**: 7 hard cuts, 2 defocus cuts (blur out → blur in), 1 double-exposure dissolve (24 f), 1 burnt-paper wipe (~14 f, with blur), 1 whip-pan (8 f).

### Sound design
Music: understated cinematic/vintage underscore under the VO; beat tracker **105–110 BPM** (107.7 measured with librosa). Build: low end swells in the turning-point section (16–20 s), drops for the light flip, lifts again for the payoff and the stamp. SFX (inferred from onsets aligned to picture): zip pull 0.1 s; paper/page flips 2.5–4 s; cut thump 8.2 s; fire/whoosh on the burn wipe 15.7 s; prop slam 16.5 s; whoosh on whip 18.7 s; paper slide 21.6 s and 23.5 s; burn crackle 26.0 s; boot drops 28.9–29.5 s; stamp hit + zip 33.6–33.9 s; book open 34.9 s.

### Ideal length and aspect ratio
35–45 s (story ~35 s + 5 s CTA), 9:16, 1080×1920, 30 fps with 12 fps animation.

### Do's
1. Give every shot a slow camera move and one physical prop action (a hand writes, places, zips).
2. Repeat the "nobody cared" refrain, then flip the light (dark → bright paper) exactly on the turning word.
3. Land the name/answer as a one-word stamp in red, 0.2 s before the VO says it.

### Don'ts
1. Don't animate people's bodies — keep portraits as still cut-outs; move camera and props.
2. Don't put full subtitles on screen — type only the key phrase of each line.
3. Don't use clean flat colours or pure white/black — everything is aged paper, sepia ink and vignette.


#### palette.json

```json
{
 "id": "archive_collage_origin_story",
 "name": "Archive Collage Origin Story",
 "description": "Sepia paper-and-cut-out collage documentary: archival props, typewriter captions and colourised portrait cut-outs on textured desks, every shot slowly moving, told as 'nobody cared... until'.",
 "best_use_case": "Origin story of an everyday object or idea that was ignored for years and took off because of an outside event (invention histories, product origins, how X got its name).",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 2.53,
   "share_pct": 6.3,
   "template": "The [object] was invented in [year].",
   "decoded_sections": [
    1
   ],
   "role": "object + year, object in use on screen"
  },
  {
   "beat": "setup",
   "start_s": 2.53,
   "end_s": 8.17,
   "share_pct": 14.0,
   "template": "Nobody cared for [N] years. [Person 1] [got/patented] it, then [dropped] it.",
   "decoded_sections": [
    2,
    3
   ],
   "role": "first neglect: who made it and why nobody cared (refrain #1)"
  },
  {
   "beat": "conflict",
   "start_s": 8.17,
   "end_s": 15.83,
   "share_pct": 19.1,
   "template": "Another [maker] improved it in [year] at [public event]. Still nobody cared.",
   "decoded_sections": [
    4,
    5
   ],
   "role": "second attempt/exposure that still fails (refrain #2 \"Still nobody cared.\")"
  },
  {
   "beat": "turning_point",
   "start_s": 15.83,
   "end_s": 21.53,
   "share_pct": 14.2,
   "template": "Then [outside event] hit. [Big buyer] needed [benefit]. [Object] went on [first real use].",
   "decoded_sections": [
    6,
    7
   ],
   "role": "the single cause that changed things (outside event OR a trick/decision); darkest shots"
  },
  {
   "beat": "resolution",
   "start_s": 21.53,
   "end_s": 31.33,
   "share_pct": 24.4,
   "template": "Suddenly, people noticed. But the moment that changed everything? A [type of company] put one on [their product] in [year]...",
   "decoded_sections": [
    8,
    9
   ],
   "role": "light flip on \"Suddenly\"; rhetorical question; the decisive adoption"
  },
  {
   "beat": "ending",
   "start_s": 31.33,
   "end_s": 34.87,
   "share_pct": 8.8,
   "template": "...and named it after [the reason]. [One-word name].",
   "decoded_sections": [
    10
   ],
   "role": "name/answer as one-word red stamp"
  },
  {
   "beat": "cta",
   "start_s": 34.87,
   "end_s": 40.2,
   "share_pct": 13.2,
   "template": "[Your offer] on [your site]. [Verb] now.",
   "decoded_sections": [
    10
   ],
   "role": "offer in the same paper world"
  }
 ],
 "hook_template": {
  "visual": "Top-down vintage workbench; a hand uses the object in close-up while the camera drifts down ~40% of frame height and pushes x1.25 to a paper tag where a hand writes the year.",
  "text_or_voice": "VO: 'The [object] was invented in [year].' Year handwritten on screen as it is spoken.",
  "duration_s": 2.53
 },
 "narration": {
  "mode": "VO + typed key phrases (no full subtitles)",
  "tone": "calm documentary storyteller with dry punchlines",
  "wpm": 162,
  "avg_sentence_words": 6.5,
  "language_register": "plain spoken English, short declaratives, one rhetorical question before the payoff, one-word closer",
  "sentence_pause_s": 0.6,
  "words_story": 78
 },
 "animation_style": {
  "dimension": "2.5D cut-out collage",
  "look": "textured: aged paper, wood grain, stains, torn/burnt edges, oval vignette, shallow-focus blur; photo-real props + colourised archival portrait cut-outs + one line-art element",
  "detail_level": "high",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 12,
   "pattern": "2 new frames per 5 (hold 3,2) = 12 unique fps; quantise animation time to floor(t*12)/12; transitions and fast flips at full 30 fps"
  }
 },
 "protagonist": {
  "treatment": "The object is the hero (hook and payoff); people are still colourised archival portrait cut-outs named with cut-paper word chips.",
  "notes": "Bodies never animate; camera, props and hands do the acting."
 },
 "scene_rhythm": {
  "avg_scene_s": 2.91,
  "min_scene_s": 1.03,
  "max_scene_s": 5.43,
  "connection": "Cuts on the first word of each sentence (+-0.1 s), portrait shots 0.2-0.5 s before the name; shots linked by matches (same date, same person, same uniform, same paper world)."
 },
 "motion": {
  "easing": [
   "ease-in-out camera pushes",
   "ease-out settles",
   "drop-in from ~125% with blur, no bounce",
   "typewriter type-on 0.8-1 char/frame, key words stretched to 0.33-0.4 char/frame"
  ],
  "speed": "slow constant drift on every shot, one fast accent push per section",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "push + tilt down",
    "amount": "x1.25, 780 px",
    "frames": 70,
    "curve": "ease-in-out"
   },
   {
    "type": "push",
    "amount": "x1.30",
    "frames": 52,
    "curve": "ease-out"
   },
   {
    "type": "accent push with motion blur",
    "amount": "x1.73",
    "frames": 26,
    "curve": "ease-in-out"
   },
   {
    "type": "push + roll",
    "amount": "x1.58, -24 deg, relax to x1.43",
    "frames": 93,
    "curve": "ease-in-out then ease-out back"
   },
   {
    "type": "pull-back on hero drop",
    "amount": "x0.70 then x0.82 (12% back-swing)",
    "frames": 40,
    "curve": "fast out, slow in"
   },
   {
    "type": "pull-back on name stamp",
    "amount": "-21%",
    "frames": 8,
    "curve": "ease-in"
   }
  ],
  "story_shot_push": "x1.25-1.30 ease-in-out over the first 2-2.5 s, then continue a slow linear drift (~2 %/s) until the cut"
 },
 "typography": {
  "fonts": [
   {
    "role": "captions/labels",
    "family": "Special Elite",
    "weight": "400",
    "case": "lowercase",
    "size_px": 90
   },
   {
    "role": "punchline",
    "family": "Archivo Black + Alfa Slab One",
    "weight": "900",
    "case": "lowercase",
    "size_px": 135
   },
   {
    "role": "year/number hero",
    "family": "Playfair Display Italic",
    "weight": "700",
    "case": "numerals",
    "size_px": 360
   },
   {
    "role": "section caps",
    "family": "Oswald",
    "weight": "700",
    "case": "uppercase",
    "size_px": 130
   },
   {
    "role": "badge/company",
    "family": "Libre Baskerville",
    "weight": "700",
    "case": "title",
    "size_px": 130
   },
   {
    "role": "name stamp",
    "family": "Alfa Slab One",
    "weight": "400",
    "case": "uppercase",
    "size_px": 180
   }
  ],
  "in_anim": "typewriter type-on, burn-in labels, particle assemble, ink-smear badge, stroke-on red circle",
  "out_anim": "none; text leaves with the shot (cut, blur, burn)",
  "highlight": "key word switches from black ink to brick red; key date gets a hand-drawn red circle",
  "layout": "key phrase overlaid large directly on the scene (often mid-frame, 70-140 px), not on a separate card; the hook year is handwritten in-shot (Playfair Display Italic stand-in), revealed left-to-right as the VO speaks it",
  "font_notes": "Archivo Black ships only weight 400 on Google Fonts (use 400, not 900)."
 },
 "colors": {
  "primary": "#E2C9A8",
  "secondary": "#725A41",
  "accent": "#963628",
  "background": "#303625",
  "text": "#0F0000",
  "arc": [
   {
    "beat": "hook",
    "shift": "warm amber workbench"
   },
   {
    "beat": "setup",
    "shift": "dark olive/brown desks, low light"
   },
   {
    "beat": "conflict",
    "shift": "bright paper dossier, then sepia crowd scene"
   },
   {
    "beat": "turning_point",
    "shift": "darkest shots (luma ~32), war browns and olive"
   },
   {
    "beat": "resolution",
    "shift": "light flip to bright paper (luma ~159) on 'Suddenly', cream wall for payoff"
   },
   {
    "beat": "ending",
    "shift": "brown wood board with saturated red stamp #970A13"
   }
  ],
  "arc_luma_target": {
   "hook": 80,
   "setup": 55,
   "conflict": 95,
   "turning_point": 32,
   "resolution": 159,
   "ending": 90
  }
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 7,
    "duration_frames": 0
   },
   {
    "type": "defocus cut",
    "count": 2,
    "duration_frames": 12
   },
   {
    "type": "double-exposure dissolve",
    "count": 1,
    "duration_frames": 24
   },
   {
    "type": "burnt-paper wipe",
    "count": 1,
    "duration_frames": 14
   },
   {
    "type": "whip pan",
    "count": 1,
    "duration_frames": 8
   }
  ],
  "per_minute": 17.9
 },
 "sound": {
  "music": "understated cinematic/vintage underscore under VO",
  "bpm_range": [
   105,
   110
  ],
  "build": "low-end swell in the turning point (16-20 s), drop at the light flip, lift into payoff and stamp",
  "sfx": [
   {
    "sfx": "zip pull",
    "hits_on": "0.1 s"
   },
   {
    "sfx": "page flips",
    "hits_on": "2.5-4.0 s"
   },
   {
    "sfx": "cut thump",
    "hits_on": "8.2 s"
   },
   {
    "sfx": "fire whoosh (burn wipe)",
    "hits_on": "15.7 s"
   },
   {
    "sfx": "prop slam",
    "hits_on": "16.5 s"
   },
   {
    "sfx": "whoosh (whip)",
    "hits_on": "18.7 s"
   },
   {
    "sfx": "paper slide",
    "hits_on": "21.6 s, 23.5 s"
   },
   {
    "sfx": "burn crackle",
    "hits_on": "26.0 s"
   },
   {
    "sfx": "object drops",
    "hits_on": "28.9-29.5 s"
   },
   {
    "sfx": "stamp hit",
    "hits_on": "33.6-33.9 s"
   },
   {
    "sfx": "book open",
    "hits_on": "34.9 s"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   35,
   45
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Give every shot a slow camera move and one physical prop action by a hand.",
  "Repeat the 'nobody cared' refrain, then flip dark to bright paper exactly on the turning word.",
  "Land the name/answer as a one-word red stamp 0.2 s before the VO says it."
 ],
 "donts": [
  "Don't animate people's bodies; keep portraits as still cut-outs.",
  "Don't put full subtitles on screen; type only each line's key phrase.",
  "Don't use clean flat colours or pure white/black; everything is aged paper, sepia ink and vignette."
 ],
 "source": {
  "rank": 1,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShyOkOzdj41gEi0sBaGxgVWR6yWLn5iDYyGQ91ABrnc3DRGggg/",
  "decoded_from": "r01/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/28/e5/e1/28e5e169e33c0cf42d824d621f5e8b63_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "what_moves": "No full-body character rig. People are still colourised archival portrait cut-outs; the acting is done by photo-real ARM+HAND cut-outs entering from the frame edge, rigid props (boots, rifle, lanterns, stamps, paper chips/ribbons) and the camera.",
  "build": "cut-out layers (2.5D, After-Effects style): rigid photo-real PNG layers on separate depth planes; hands = arm cut-outs pivoted off-screen with 2-3 hand-pose swaps (est; may be keyed stock hand clips); portraits = single rigid layer (optional subtle 'living photo' head turn, est)",
  "parts": [
   {
    "part": "portrait (head+torso, one piece)",
    "pivot": "feet/bottom edge of cut-out",
    "moves": "translate (parallax only)",
    "range": "moves ~2x the background plate under the same camera (head patch -26 px vs bg -12 px over 12 f, 1080 scale); no limb, breath, blink or mouth motion (own-affine residual 2.6-5.8 luma = grain/text overlap)",
    "notes": "waist- or full-figure, soft cut edge; f192 vs f240 shows a small head turn toward camera, est <=8 deg yaw over 1.6 s, treat as optional"
   },
   {
    "part": "forearm+hand (writing)",
    "pivot": "elbow/shoulder off-screen bottom edge",
    "moves": "translate along the stroke path + small rotate",
    "range": "est +-15 px x, ~+65 px y (1080) over f44-67 while 4 digits are written; ~6 f per digit",
    "notes": "pen held rigid in hand; ink strokes revealed on twos, matched to the hand position"
   },
   {
    "part": "hand (zip pull)",
    "pivot": "wrist, arm enters from top edge",
    "moves": "translate up the zip + pose swap (open -> pinch grip)",
    "range": "travel ~ zip length (~1/3 frame height) in 16 f (f20-36)",
    "notes": "zip tape colour revealed behind the hand (track matte follows hand)"
   },
   {
    "part": "arm+hand (slam)",
    "pivot": "shoulder off-screen bottom-left",
    "moves": "rotate in + swap (blurred -> open palm flat)",
    "range": "est 25-30 deg in 6 f (f494-500), motion blur on entry frames, then hold 14 f",
    "notes": "lands without bounce; camera answers with a pull x0.95->x0.81 then re-push to x1.0"
   },
   {
    "part": "two fists (jacket zip)",
    "pivot": "arms off-screen right",
    "moves": "translate (top fist rides up the zip)",
    "range": "est ~200 px (1080) in 8 f (f596-604)",
    "notes": "bottom fist holds still; jacket is one rigid cut-out"
   },
   {
    "part": "lanterns (prop)",
    "pivot": "top hook",
    "moves": "translate in from top + glow pulse",
    "range": "swing-in f600-612; glow luma pulse +-8 % (top-region luma 41-60)",
    "notes": "glow is a screen/add layer, not paint"
   },
   {
    "part": "hero object drop (boots, stamp)",
    "pivot": "centre of object",
    "moves": "translate down + scale 125%->100% with motion blur",
    "range": "boots: in from top f866-886 (20 f); stamp ZIP: 8 f (f1008-1016)",
    "notes": "no bounce, no squash; DOF racks from blurred to sharp as it lands"
   },
   {
    "part": "paper chips / ribbon text",
    "pivot": "chip centre; ribbon wraps around figure on a 3D arc",
    "moves": "scale-up from blur (pop) / rotate around Y",
    "range": "chips pop in ~4-6 f; ribbon swing f208-224",
    "notes": "text types in on the chip/ribbon after it lands"
   }
  ],
  "pose_method": "pose-to-pose holds with rigid translate/rotate tweens; hands use pose swaps (2-3 drawings); no in-between redraws",
  "frame_rate": {
   "unique_fps": 12,
   "on": "mixed: 12 fps (cadence 3:2 = 'U.U..' in 30 fps) for all character/prop/camera motion; measured per shot 11.8-12.9 fps; full 30 fps only during fast moves (accent push f290-310 ~16 fps shot avg, book page flip 26.8 fps, hero drop f868-890)"
  },
  "cycles": [
   {
    "name": "lantern glow flicker",
    "period_frames": 24,
    "amplitude": "+-8 % luma in the lantern area (measured f598-645)"
   },
   {
    "name": "walk / blink / breath / talk",
    "period_frames": null,
    "amplitude": "none - never used (measured: portraits rigid)"
   }
  ],
  "acting": {
   "expression_changes": 0,
   "hold_frames_before_cut": "every action resolves then holds to the cut: hand slam holds 14-20 f, pen holds ~10 f after the last digit, portraits hold whole shot",
   "overshoot_pct": 0,
   "squash_stretch": "none"
  },
  "secondary": [
   "paper ribbon follow-through as it wraps the figure (3D arc)",
   "lantern glow pulse",
   "zip tape colour reveal following the hand",
   "motion blur + DOF rack on drops",
   "paint-smoke band drifting across a hold (f452-464)"
  ],
  "prop_attach": "props held by hands are parented to the hand layer (pen in writing hand, zipper pull in pinch); dropped props are free layers with their own drop + blur; text chips are parented to the portrait plane so they parallax with it",
  "rig_recipe": "1) From the Flow character sheet take ONE waist-up/full-figure portrait, colourise/age it (sepia, warm), cut out with a 2-4 px soft edge + soft contact shadow; it stays rigid. 2) Put it on its own depth plane (z between background plate and text) so it parallaxes ~2x the plate. 3) Optional est: a 'living photo' head turn <=8 deg over >=1.5 s via image-to-video, no mouth/blink. 4) For human touch generate 2-3 photo-real ARM+HAND cut-outs in period sleeves (open, grip/pinch, pen-hold); pivot each at an off-screen shoulder/elbow; animate translate/rotate on 12 fps (floor(t*12)/12), swap pose at contact, 4-6 f entry with motion blur, then hold. 5) Parent the held prop to the hand. 6) Name the person with cut-paper word chips that pop from blur on the portrait plane. 7) Never add walk, talk, blink or breathing cycles."
 },
 "camera_rules": {
  "default": "Every shot starts already moving: a snap-in ease-out move (50 % of the move done by ~20 % of its duration) of x1.25-1.35 push or x0.74-0.84 pull over 22-36 f, then a slow drift until the cut (measured drift 2-11 %/s scale, typ. ~6 %/s; slowest -3 %/s on long holds). Nothing is ever locked off. Camera motion is rendered on 12 fps with the animation (whole-frame duplicates), fast accents on 30.",
  "by_shot_type": [
   {
    "shot_type": "hook top-down workbench (object + date)",
    "move": "push + tilt/drift down to the date tag",
    "amount": "x1.00->x1.25, ty -685 px, tx +380 px (1080 scale)",
    "frames": 73,
    "curve_lut_2f": [
     0.0,
     0.14,
     0.24,
     0.24,
     0.24,
     0.31,
     0.37,
     0.42,
     0.46,
     0.46,
     0.49,
     0.51,
     0.53,
     0.54,
     0.54,
     0.55,
     0.57,
     0.59,
     0.64,
     0.69,
     0.69,
     0.74,
     0.79,
     0.82,
     0.85,
     0.85,
     0.88,
     0.91,
     0.89,
     0.9,
     0.9,
     0.92,
     0.91,
     0.94,
     0.95,
     1.0,
     1.0
    ],
    "anchor": "object first, then the date tag",
    "trigger": "push at cut-in; tilt starts with the hand/pen (f37)",
    "motion_blur": "light during tilt",
    "depth_layers": 3
   },
   {
    "shot_type": "neglect / time-passing (book page flip)",
    "move": "snap push then hold, push again on book close",
    "amount": "x1.00->x1.35 in 27 f, settle back x1.30, then ->x1.44 f119-134",
    "frames": 57,
    "curve_lut_2f": [
     0.0,
     0.3,
     0.53,
     0.53,
     0.67,
     0.78,
     0.86,
     0.91,
     0.91,
     0.93,
     0.96,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "book centre",
    "trigger": "cut on 'Nobody'; re-push on the close/'70 years'",
    "motion_blur": "none (pages flip at 30 fps)",
    "depth_layers": 2
   },
   {
    "shot_type": "portrait / person intro",
    "move": "ease-out push in to chest, then pull back when the ribbon/phrase arrives",
    "amount": "x1.00->x1.27 (30 f) ; x1.27->x1.04 (30 f)",
    "frames": 70,
    "curve_lut_2f": [
     0.0,
     0.2,
     0.43,
     0.61,
     0.61,
     0.74,
     0.82,
     0.89,
     0.89,
     0.95,
     0.95,
     0.95,
     0.97,
     0.99,
     1.0,
     1.0
    ],
    "curve_lut_2f_pullback": [
     -0.0,
     -0.0,
     0.16,
     0.41,
     0.58,
     0.58,
     0.71,
     0.77,
     0.77,
     0.81,
     0.88,
     0.92,
     0.92,
     0.93,
     0.99,
     1.0
    ],
    "anchor": "face / name chips",
    "trigger": "push on the name, pull on 'then ignored it'",
    "motion_blur": "none",
    "depth_layers": "3 (bg room, portrait, chips) - portrait parallax ~2x bg"
   },
   {
    "shot_type": "date / accent reveal (dossier)",
    "move": "accent push, ease-in-out",
    "amount": "x1.04->x1.72",
    "frames": 48,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.05,
     0.05,
     0.08,
     0.12,
     0.18,
     0.18,
     0.27,
     0.42,
     0.42,
     0.6,
     0.72,
     0.79,
     0.79,
     0.84,
     0.88,
     0.92,
     0.92,
     0.94,
     0.96,
     0.96,
     0.98,
     1.0,
     1.0
    ],
    "anchor": "the date numerals",
    "trigger": "the spoken year (peak speed at 42 % of move, f~296)",
    "motion_blur": "heavy: Laplacian sharpness 49 -> 6 at peak",
    "depth_layers": 3
   },
   {
    "shot_type": "public stage / crowd plate",
    "move": "snap pull then slow ease-back push",
    "amount": "x1.00->x0.74 (30 f), x0.74->x0.86 (66 f)",
    "frames": 96,
    "curve_lut_2f": [
     -0.0,
     0.43,
     0.63,
     0.63,
     0.75,
     0.83,
     0.88,
     0.88,
     0.93,
     0.96,
     0.98,
     0.98,
     0.99,
     1.0,
     1.0,
     1.0
    ],
    "curve_lut_2f_easeback": [
     0.0,
     0.0,
     0.01,
     0.01,
     0.04,
     0.06,
     0.09,
     0.09,
     0.12,
     0.2,
     0.2,
     0.29,
     0.36,
     0.41,
     0.41,
     0.46,
     0.49,
     0.52,
     0.52,
     0.54,
     0.58,
     0.58,
     0.74,
     0.78,
     0.81,
     0.81,
     0.84,
     0.87,
     0.87,
     0.87,
     0.88,
     0.99,
     0.99,
     1.0
    ],
    "anchor": "figure centre",
    "trigger": "enters on the dissolve; ease-back under the punchline",
    "motion_blur": "none",
    "depth_layers": 3
   },
   {
    "shot_type": "turning-point desk + prop slam",
    "move": "pull on entry, re-push on the slam",
    "amount": "x0.95->x0.81 (21 f) ; x0.81->x1.00 (15 f, ease-in)",
    "frames": 42,
    "curve_lut_2f": [
     -0.0,
     -0.0,
     0.27,
     0.49,
     0.66,
     0.79,
     0.88,
     0.95,
     0.95,
     0.98,
     1.0
    ],
    "curve_lut_2f_repush": [
     0.0,
     0.05,
     0.13,
     0.13,
     0.25,
     0.43,
     0.68,
     1.0
    ],
    "anchor": "stamped title",
    "trigger": "burn wipe in; re-push lands on the slam/'hit'",
    "motion_blur": "on arm entry",
    "depth_layers": 3
   },
   {
    "shot_type": "fast montage portrait (soldier/officer)",
    "move": "snap push + tilt-roll (est, noisy) / whip-in then pull",
    "amount": "x1.00->x1.31 in ~8 f, roll est -12 deg; officer: x0.98->x0.72 ease-in to the cut",
    "frames": "22-35",
    "curve_lut_2f": [
     -0.0,
     0.05,
     0.05,
     0.11,
     0.16,
     0.21,
     0.29,
     0.4,
     0.4,
     0.54,
     0.72,
     1.0
    ],
    "anchor": "figure",
    "trigger": "cut on 'The military'; whip on 'faster'",
    "motion_blur": "yes on whip",
    "depth_layers": 2
   },
   {
    "shot_type": "adoption close-up (dark)",
    "move": "ease-out pull + slight roll",
    "amount": "x1.00->x0.84, roll est -9 deg",
    "frames": 36,
    "curve_lut_2f": [
     -0.0,
     0.18,
     0.18,
     0.34,
     0.46,
     0.56,
     0.64,
     0.72,
     0.72,
     0.77,
     0.82,
     0.88,
     0.91,
     0.92,
     0.97,
     0.97,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "zip line",
    "trigger": "cut on 'Zippers'",
    "motion_blur": "none",
    "depth_layers": 3
   },
   {
    "shot_type": "light-flip newsprint ('Suddenly')",
    "move": "long push with lateral track, then roll",
    "amount": "x1.00->x1.62 (75 f) + tx -1300 px; roll 0 -> -26 deg (63 f) while scale relaxes to x1.48",
    "frames": 128,
    "curve_lut_2f": [
     0.0,
     0.06,
     0.11,
     0.11,
     0.15,
     0.19,
     0.21,
     0.24,
     0.26,
     0.26,
     0.29,
     0.31,
     0.33,
     0.35,
     0.38,
     0.42,
     0.42,
     0.45,
     0.5,
     0.56,
     0.62,
     0.69,
     0.69,
     0.75,
     0.8,
     0.83,
     0.86,
     0.89,
     0.89,
     0.91,
     0.94,
     0.95,
     0.97,
     0.98,
     0.98,
     0.99,
     1.0,
     1.0
    ],
    "curve_lut_2f_roll": [
     -0.0,
     0.01,
     0.03,
     0.05,
     0.05,
     0.08,
     0.13,
     0.2,
     0.28,
     0.38,
     0.46,
     0.46,
     0.55,
     0.62,
     0.66,
     0.7,
     0.75,
     0.75,
     0.78,
     0.81,
     0.84,
     0.86,
     0.89,
     0.89,
     0.92,
     0.93,
     0.95,
     0.96,
     0.97,
     0.97,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "typed word being spoken (camera follows the typing line)",
    "trigger": "cut on 'Suddenly'; roll starts as the question card slides in",
    "motion_blur": "light",
    "depth_layers": 2
   },
   {
    "shot_type": "payoff wall + hero drop",
    "move": "small push while labels type, then pull-back with the drop, then back-swing",
    "amount": "x1.00->x1.06->x1.01; drop x1.01->x0.70 (33 f); back-swing ->x0.81 (30 f)",
    "frames": 163,
    "curve_lut_2f": [
     -0.0,
     0.05,
     0.05,
     0.19,
     0.42,
     0.42,
     0.6,
     0.73,
     0.82,
     0.82,
     0.87,
     0.93,
     0.96,
     0.96,
     0.98,
     0.99,
     1.0
    ],
    "curve_lut_2f_backswing": [
     0.0,
     0.0,
     0.0,
     0.31,
     0.58,
     0.73,
     0.73,
     0.82,
     0.89,
     0.89,
     0.95,
     0.97,
     0.98,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "label stack -> hero object",
    "trigger": "pull starts with the drop (f866), back-swing on the year tag (f888-900)",
    "motion_blur": "heavy on the drop (sharpness 265 -> 12), DOF rack in",
    "depth_layers": "3 (wall, labels, hero object)"
   },
   {
    "shot_type": "name reveal stamp board",
    "move": "pull, re-push, then fast stamp pull",
    "amount": "x1.00->x0.81 (33 f); ->x0.93 (30 f); stamp pull x0.92->x0.73 (24 f, ease-in-out)",
    "frames": 100,
    "curve_lut_2f": [
     -0.0,
     0.2,
     0.2,
     0.38,
     0.5,
     0.61,
     0.61,
     0.69,
     0.76,
     0.83,
     0.83,
     0.88,
     0.93,
     0.96,
     0.96,
     1.0,
     1.0
    ],
    "curve_lut_2f_stamp": [
     -0.0,
     0.01,
     0.06,
     0.15,
     0.15,
     0.33,
     0.68,
     0.84,
     0.84,
     0.93,
     0.97,
     0.97,
     1.0
    ],
    "anchor": "stamp",
    "trigger": "stamp pull starts 5 f after the stamp lands (f1013), ~0.2 s before the spoken name",
    "motion_blur": "stamp only",
    "depth_layers": 3
   },
   {
    "shot_type": "CTA book",
    "move": "push on page turn, hold, pull out at end",
    "amount": "x1.05->x1.25 (30 f); hold 57 f; x1.25->x0.88 (39 f)",
    "frames": 159,
    "curve_lut_2f": [
     0.0,
     0.0,
     0.28,
     0.45,
     0.45,
     0.61,
     0.73,
     0.82,
     0.82,
     0.89,
     0.93,
     0.97,
     0.97,
     1.0,
     1.0,
     1.0
    ],
    "curve_lut_2f_end": [
     -0.0,
     0.01,
     0.03,
     0.06,
     0.06,
     0.11,
     0.17,
     0.25,
     0.25,
     0.38,
     0.55,
     0.55,
     0.72,
     0.84,
     0.91,
     0.91,
     0.95,
     0.98,
     0.99,
     0.99,
     1.0
    ],
    "anchor": "left page screenshot",
    "trigger": "page turn / end card",
    "motion_blur": "none",
    "depth_layers": 2
   }
  ],
  "curve_families": {
   "snap_ease_out": "used on every shot entry (peak speed at 0-10 % of move; 50 % done by ~20 %)",
   "ease_in_out_accent": "used once per section for the date/stamp/'suddenly' accent (peak speed at 42-56 % of move)",
   "two_stage_pull": "pull then ease back 37-61 % of the pull (hero drop, name board) - a deliberate back-swing, not a spring"
  },
  "transitions_camera": "Cuts reset the camera to x1.00 and the new shot starts at full speed (snap ease-out), so speed carries over visually. Defocus cuts: last shot blurs out 6-12 f while the next racks in. Whip (f557-569): content moves LEFT (camera pans right) 91/202/126/73/50 px per unique frame (1080 scale), decelerating, still on 12 fps, sharpness drops ~70 %. Dissolve: both layers keep drifting during the 24 f double exposure.",
  "shake": "none (no handheld jitter; residual frame-to-frame noise below ORB measurement noise)",
  "forbidden": [
   "locked-off static shots",
   "handheld shake",
   "dolly-zoom",
   "bouncy/spring overshoot camera",
   "fast spin > 30 deg",
   "30 fps smooth drift (drift must step on 12 fps)"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "aged paper / wood / plaster plates",
    "type": "paper",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "full-frame plates with stains, burnt/torn edges baked in",
    "animated": "static (moves only with camera)",
    "measured": "frame diffs on a static hold (f850-853) = 0.00; no texture boil"
   },
   {
    "name": "oval vignette",
    "type": "vignette",
    "order": "over",
    "blend": "multiply",
    "opacity": "edge midpoints -34 %, corners -51..-58 %",
    "size_or_scale": "flat to r=0.6, 0.90 at r=0.8, 0.66 at r=1.0, 0.49 at r=1.2, 0.42 at r=1.4 (r=1 at frame edge midpoints)",
    "animated": "static, re-centred per shot on the subject",
    "measured": "radial luma profile / centre luma, 100 frames f0-1040; per-shot centre/corner e.g. newsprint 176/64, dossier 146/76, portrait 49/19"
   },
   {
    "name": "shallow depth of field",
    "type": "DOF blur",
    "order": "over (per depth plane)",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "background plane blurred est 4-8 px (1080) behind portraits/labels; racks to full blur on defocus cuts in 6-12 f",
    "animated": "keyframed racks (defocus cuts f136-148, f775-776; boot drop rack f870-886)",
    "measured": "Laplacian variance per frame (sharp ~500-600, racked ~10-50)"
   },
   {
    "name": "motion blur",
    "type": "DOF blur",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "only on accent pushes, whips, drops: sharpness 49->6 (push), 130->38 (whip), 265->12 (drop)",
    "animated": "per frame on fast moves",
    "measured": "Laplacian variance"
   },
   {
    "name": "warm grade",
    "type": "grade",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "global",
    "animated": "static per shot",
    "measured": "LAB means: shadows b +8, mids b +19, highlights b +22, a +4..+7"
   },
   {
    "name": "lantern / lamp glow",
    "type": "glow",
    "order": "over",
    "blend": "screen/add",
    "opacity": "pulse +-8 % luma, period ~24 f",
    "size_or_scale": "large soft bloom around light sources",
    "animated": "per unique frame",
    "measured": "top-region luma f598-645 (38->60->41->51)"
   },
   {
    "name": "paint smoke / particles",
    "type": "light leak",
    "order": "over",
    "blend": "screen/normal",
    "opacity": "est 60-80 %",
    "size_or_scale": "one horizontal red/blue band; particle swarm assembles text",
    "animated": "per frame, only in the 'still nobody cared' beat (f404-464)",
    "measured": "visual (sheets)"
   },
   {
    "name": "double exposure",
    "type": "overlay",
    "order": "over",
    "blend": "screen/normal 50 %",
    "opacity": "crossfade 24 f",
    "size_or_scale": "full frame",
    "animated": "transition only (f336-360)",
    "measured": "visual (sheets)"
   },
   {
    "name": "burnt-paper wipe",
    "type": "overlay",
    "order": "over",
    "blend": "normal with glowing ember edge",
    "opacity": 1.0,
    "size_or_scale": "full frame",
    "animated": "14 f transition (f466-480)",
    "measured": "visual (sheets) + cut list"
   },
   {
    "name": "film grain",
    "type": "grain",
    "order": "over",
    "blend": "overlay",
    "opacity": "none/negligible",
    "size_or_scale": "fine high-pass std 0.6-1.0 luma at 720 px (sigma 1)",
    "animated": "none measured - grain does not change between frames on a static hold",
    "measured": "high-pass std + diff of consecutive unique frames on static plaster wall f820-853 (diff pattern = camera micro-drift, not noise)"
   }
  ],
  "grade": {
   "black_point": "luma p1 = 15 avg (4 darkest portrait shot .. 29 newsprint); never pure black",
   "white_point": "luma p99 = 194 avg (133 dark uniform shot .. 230 pinboard); never pure white",
   "saturation": "HSV S mean 118/255 (46 %); range 82 (paper wall) .. 156 (dark uniform)",
   "tint": "warm amber/sepia: R-B +45 avg (+28..+66); LAB b +8 shadows / +19 mids / +22 highlights, no teal shadows",
   "contrast_curve": "luma percentiles 1/5/25/50/75/95/99 = 9/17/45/83/161/207/217 - lifted blacks, soft rolled-off highlights, wide mid S"
  },
  "per_section": "Grade and vignette stay; luma arc changes per beat: hook 72, neglect 67, portrait 40 (dark brown), dossier 122, fair 104, war 78-88, uniform 38 (darkest, lantern glow added), 'Suddenly' 167 (brightest, vignette strongest relative), payoff 128, name 99, CTA 106. Smoke/particles only in 'still nobody cared'; double exposure only 2nd-inventor -> public stage; burn wipe only into the turning point; glow only in the darkest beat.",
  "forbidden": [
   "animated film grain / dust / scratches / flicker",
   "scanlines, VHS, halftone",
   "pure white or pure black",
   "cool/teal grade",
   "neon colours",
   "flat vector textures without paper/wood plates",
   "hard-edged (unfeathered) cut-outs"
  ]
 }
}
```

---

## Crimson Collage Essay
Kinetic serif typography over a dark-crimson, halftone/engraved photo-collage world: a fast voice-over essay that reframes a familiar belief in ~22 s.
**Best use case:** "the real problem isn't X, it's Y" idea-history / critique stories (how an industry, habit or myth shaped what people believe), told as a 7-sentence argument with one bold visual metaphor per sentence.

### Story structure (content 0–21.75 s + CTA slot; decoded sections in brackets)
| Beat | Time | Share | Fill-in-the-blank template | Sections |
|---|---|---|---|---|
| Hook | 0.00–3.96 s | 14.6 % | "What if [common fear/thing] was never the problem, but [hidden cause] was?" | 1, 2 |
| Setup | 3.96–7.08 s | 11.5 % | "For [time span], [industry/group] turned [neutral fact] into [flaw]…" | 3, 4 |
| Conflict | 7.08–10.79 s | 13.7 % | "…and [thing] into something to fight. And once you feared [thing]…" | 5, 6 |
| Turning point (escalation) | 10.79–14.92 s | 15.2 % | "…there was always something to sell you. [Product 1], [product 2], [product 3]." | 7, 8 |
| Resolution | 14.92–17.83 s | 10.7 % | "[Solution] can [small benefit], but it can't [impossible thing]." | 9 |
| Ending (verdict) | 17.83–21.75 s | 14.5 % | "[Group] didn't invent [thing]. It just learned how to profit from your [hidden cause]." | 10 |
| CTA slot | 21.75–27.1 s | 19.8 % | your own end card (reference's CTA not copied) | — |

### Hook template (first 3 s)
Visual: open mid-move on a centred halftone portrait in a crimson vignette, push-in +44 % over 1.2 s (accelerating); the hook's first 3 words already on screen as a giant cream serif block bottom-left, the remaining words scattered small around the subject, "?" marks spiralling; at ~1.2 s a dark-red ribbon sweeps L→R and carries a second, engraved version of the subject that splits into "half face / half skull" (or half [before]/[after]) on the turn word.
Text/voice: VO question "What if [X] was never the problem, but [Y] was?" — turn word ("BUT") in the red accent, the rest stacked one word per VO word.

### Narration
- Mode: voice-over + kinetic captions (every key word is on screen).
- Tone: calm, low, conspiratorial documentary; rhetorical question → declarative verdicts.
- Pace: **224 WPM** while speaking (71 words ÷ 19.02 s of speech × 60); 196 WPM over the whole 21.75 s.
- Sentence length: **10.1 words avg** (7 sentences, 71 words); one 3-word list sentence for rhythm.
- Register: plain conversational English, second person ("you", "your fear").

### Animation style
2.5D kinetic typography + photo/engraving collage. Look: textured — hex/dot halftone on photos, engraved B&W cut-outs (stipple/line), paper deckle edges, chalk scratches, film grain, heavy vignette, soft bloom on text. Detail level: high in the centre object, sparse elsewhere. 18 unique fps inside a 24 fps file (every 4th frame repeated).

### Protagonist treatment
No character: the protagonist is a **recurring human face** standing for "everyone" — one centred portrait (photo with halftone) that reappears (match-back in section 3), alternates with engraved heads/skulls (rapid swaps every 4 frames) and finally ages on screen (morph from dark hair to grey). Faces always centred, eye line ~⅓ from top. Use invented/generated faces only.

### Scene rhythm
- Average shot **1.98 s** (11 shots in 21.75 s); min 0.79 s, max 3.17 s.
- One hard cut per sentence, landing on its first word (±2 frames); inside a shot each VO word gets its own caption pop.
- Scenes connect by a centred object handing over to the next centred object, by in-frame wipes (ribbon, torn strip, sliding collage) and by flashes.

### Motion principles
- Easing: push-ins accelerate (ease-in: +10 % then +15 % per 12 f); arrivals decelerate (heart push ×2.19 in 16 f, ease-out); crash-zooms are one step (×2.27 between two unique frames).
- Speed: fast — something moves in every frame; type pops in 1 unique frame, counters tick ≈ +25 units/frame, typing ≈ 0.7 char/frame.
- Overshoot: none measured (pops are cut-in, not bounced).
- Camera: push-in +44 % over 28 f (hook); pull-back ×0.75 over 12 f then push ×1.11 over 24 f (head swaps); crash-in ×2.27 in 1 step before a cut; pull-out ×0.73 (12 f) + ×0.84 (8 f) into an iris close; final push ×2.19 over 16 f; diagonal push/pan down-left on the last metaphor object (not measured precisely).

### Character rig
- **Build:** cut-out layers. Every face, head and object is a still that moves only as a whole layer (scale/translate), plus image swaps. Image-to-video is used for one face shot (aging plus expression) and for the liquids. There are no bones, no mesh, no blinks and no lip-sync. Measured as optical-flow residual after fitting a similarity transform: 0.1–0.4 px on the faces in S1, S2 and S6, against a noise floor of 0.3–1.6 px.
- **Swaps:** 4 engraved heads, including a skull, are aligned on the eyes and cycle every 3–4 f (14 swaps, f171–227). For half face / half skull, two aligned engravings meet at a vertical seam through the nose, and the right half swaps on the turn word (f56–60).
- **Part animation (only one):** in S9 the face ages from dark to grey hair f388–404 (residual 1.5–4.6 px). The brow then furrows and the mouth opens f404–418 (residual 8–10 px). The heart, piggy bank and portraits are still images.
- **Props:** separate cut-outs on their own paths. Coins burst out on a ring (f276–284), the banknote fan rotates in, microscope parts slide in from the frame edge, and the collage slides in and out from the left at 17–57 px/f. The cream extrudes and the drop falls as i2v clips under a halftone.
- **Timing:** 18 unique fps (every 4th frame repeats), poses are swaps, overshoot 0, no squash and stretch. Holds before a cut are 0–2 f. The longest hold is 20 f (S3 photo), and the S9 face holds 12 f at peak scale.
- **Recipe:** front neutral portrait still, eye line at ⅓ → engraved version + aligned skull → cut out with alpha → 3 more invented heads for the swap cycle → at most 1 i2v clip for an age or emotion change → move only the layer, on the curves below.

### Camera rules
- **Default:** never fully static. The camera is a 2D layer transform that drifts or pushes 0.1–0.5 %/f; for example, S2 pushes ×1.05 and rolls +4.1° over 30 f. The only near-static hold is the history photo (≤0.6 px/f), and its props move instead. No shake.
- **Measured moves (720 px):** hook face push ×1.33 over f4–30, ease-in (the whole frame moves ×1.46, so type and particles move faster than the face) · cut-out on ribbon ×1.29 + drift (−174, −79) px over 16 f, accelerating into the split · pull-back ×0.50 over 16 f into the match-back · head swaps: pull ×0.75, then push ×1.11, then heads slide up 4–25 px/f · emotion head rises 322 px + ×1.20 over 24 f, ease-in-out · burst pull ×0.74 over 16 f (ease-out), then push ×1.20 over 7 f, then a 1-step crash ×2.0–2.27, hold 2 f, cut · product push ×1.28 + 1.9° roll · S9 face push ×1.55 over 24 f, hold 12 f, pull ×0.62 over 24 f into the iris (centre drops 276 px) · microscope diagonal ×2.16 + (−660, −162) px over 48 f · heart arrival ×2.14 over 16 f, ease-out (LUT 0, .39, .65, .71, .86, .90, .96, .98, 1).
- **Across cuts:** speed carries into the next shot; 1-frame invert flashes at f230 and f502; iris-out rides a pull-out.
- **Never:** handheld shake, whip pans, 3D orbits, rack focus, motion-blur trails, slow crossfades.

### Textures and overlays
- **Under:** crimson radial field (#752021 centre → #430506 → #200000 edge) + low-frequency paper mottle (50–150 px blotches, est. 10–15 %).
- **Vignette (multiply):** mean luma 128 at the centre → 92 at r 0.5 → 49 at r 0.9 → 27.5 in the corners (corner/centre 0.21).
- **On heroes:** hex halftone, 11.7 px pitch on portraits; 6–8 px line or dot screen on objects; engravings in #111 ink on #dfdbd3 paper.
- **Over:** text bloom (halo ≈20–40 px, est.), chalk scratches, tally marks, red crosses, an ECG line, a chalk ellipse with an arrow, glowing dotted surgical lines (#d74f5e), sparks and dust specks, deckle paper edges and torn strips, the furry iris (10 f) and the warm light cone (#c19060, add).
- **Glitch:** RGB split appears only on the echo text copies (est. 6–10 px). The frame's own channels stay aligned (0.0–0.3 px). Invert flashes are 1 frame, mean #95bcb9.
- **Grade:** black point 9 (soft toe) and white point 219 (whites never clip); median luma 48. Saturation by section: S2 49 → S3/S4 73–80 → S5 164 → S7 144 → S9 108 → heart 205. Shadows are tinted red.
- **Never:** visible fine film grain (the reference is smooth; codec high-pass ≤0.6), clipped white, global chromatic aberration, flat vector fills, full-frame light-leak washes.

### Typography
- Font: high-contrast condensed display serif with wedge serifs, all caps → **DM Serif Display** (alt. Gloock). Same face for all sizes.
- Sizes on 1080×1920 (cap height): hero word 150 px; giant cropped kicker word 240 px; secondary stack 57–60 px; tiny labels / orbiting words ~30 px; wide-tracked sub-labels ~20 px.
- In: word pops on its VO word (1 frame), typewriter for nouns (≈0.7 char/frame), RGB-split glitch for emotion words, letters spraying out for the list's last item, echo copies (same word repeated 3–4× smaller, one mirrored).
- Out: carried out by the transition (wipe/cut), not faded.
- Highlight: turn word in desaturated red #9d5d60; hand-drawn chalk ellipse + arrow around the key phrase; soft bloom on all text.

### Color palette (measured on pixels, 720 frame)
- Primary (crimson field): #430506 mid-field, lit centre up to #752021
- Secondary (halftone greys): #808080–#bcbab8 photo mid-tones, engravings black #111 on #dfdbd3
- Accent: surgical red #d74f5e (dotted lines), turn-word red #9d5d60, warm lamp #c19060, pink heart #ae7671
- Background: vignette edge #200000 / #160809
- Text: warm off-white #dcd5d5
- Arc: hook in muted, half-desaturated crimson + grey photo → setup almost greyscale (photo + red marks only) → conflict cut to fully saturated crimson → escalation adds glitch/cyan invert flashes (#93bec1) → resolution goes to colour skin tones then iris to black → verdict ends warm (amber lamp, pink glowing heart).

### Transitions
10 shot seams in 21.75 s = **27.6 per minute**: hard cut 3, hard cut + 1-frame invert flash 2, paper/ribbon in-frame wipe 2, crash-zoom-into-cut 1, 2-frame liquid-macro interstitial cut 1, iris-out to black + build-on 1. In-shot replacements: 14 head swaps (every 4 f), 2 morphs (face→skull, young→old), 2 collage slide-in/out.

### Sound design
- Music: dark cinematic ambient pulse under VO; **BPM ≈ 90–100** (librosa beat_track on the mix: 95.7; VO-dominated, low confidence).
- Build: low end rises from ~21 dB (1–6 s) to ~27 dB from 17 s on (verdict); hook opens with a low boom (0.0 s).
- SFX (inferred from onset/spectral peaks, not identified by ear): boom 0.0 s; hit 2.3 s (half-skull reveal); ticks 5.3–6.2 s (counter/red lines); whoosh 9.2 s into the flash cut (9.5 s); coin burst 11.9 s; liquid/bubble highs 13–14 s; mechanical clicks/light-on 18.9–20.0 s (microscope); flash hit 20.9 s.

### Ideal length and aspect ratio
20–30 s (22 s content + ~5 s end card), 9:16, 1080×1920.

### Do's
1. Cut on the first word of every sentence and pop each key word on its VO word.
2. Keep one centred hero object per shot (face, bank, tube, lamp, heart) in halftone/engraving on crimson with a heavy vignette.
3. Escalate colour: grey/desaturated during setup, full crimson for conflict, warm light for the verdict.

### Don'ts
1. Don't use clean flat vector art or sans-serif captions — the look depends on grain, halftone and a condensed display serif.
2. Don't hold any shot longer than ~3.2 s or let text fade out slowly.
3. Don't use real people's faces, brand logos or the reference creator's end card / script.


#### palette.json

```json
{
 "id": "crimson_collage_essay",
 "name": "Crimson Collage Essay",
 "description": "Kinetic condensed-serif captions over a dark-crimson halftone/engraved photo collage; a fast VO essay that reframes a familiar belief in ~22 s.",
 "best_use_case": "'The real problem isn't X, it's Y' idea-history / critique stories about how an industry, habit or myth shaped a belief.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 3.96,
   "share_pct": 14.6,
   "template": "What if [common fear] was never the problem, but [hidden cause] was?",
   "decoded_sections": [
    1,
    2
   ]
  },
  {
   "beat": "setup",
   "start_s": 3.96,
   "end_s": 7.08,
   "share_pct": 11.5,
   "template": "For [time span], [industry/group] turned [neutral fact] into [flaw]...",
   "decoded_sections": [
    3,
    4
   ]
  },
  {
   "beat": "conflict",
   "start_s": 7.08,
   "end_s": 10.79,
   "share_pct": 13.7,
   "template": "...and [thing] into something to fight. And once you feared [thing]...",
   "decoded_sections": [
    5,
    6
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 10.79,
   "end_s": 14.92,
   "share_pct": 15.2,
   "template": "...there was always something to sell you. [Product 1], [product 2], [product 3].",
   "decoded_sections": [
    7,
    8
   ]
  },
  {
   "beat": "resolution",
   "start_s": 14.92,
   "end_s": 17.83,
   "share_pct": 10.7,
   "template": "[Solution] can [small benefit], but it can't [impossible thing].",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "ending",
   "start_s": 17.83,
   "end_s": 21.75,
   "share_pct": 14.5,
   "template": "[Group] didn't invent [thing]. It just learned how to profit from your [hidden cause].",
   "decoded_sections": [
    10
   ]
  },
  {
   "beat": "cta",
   "start_s": 21.75,
   "end_s": 27.1,
   "share_pct": 19.8,
   "template": "Own end card (reference CTA not copied).",
   "decoded_sections": []
  }
 ],
 "hook_template": {
  "visual": "Open mid-move on a centred halftone portrait in a crimson vignette, push-in +44% over 1.2 s (accelerating); hook words as a giant cream serif block bottom-left, other words orbiting small, '?' marks spiralling; at ~1.2 s a dark-red ribbon sweeps L->R carrying an engraved version of the subject that splits half face / half skull on the turn word.",
  "text_or_voice": "VO: 'What if [X] was never the problem, but [Y] was?'; turn word 'BUT' in red, rest stacked one word per VO word.",
  "duration_s": 3.0
 },
 "narration": {
  "mode": "voice-over + kinetic captions",
  "tone": "calm, low, conspiratorial documentary; rhetorical question then declarative verdicts",
  "wpm": 224,
  "avg_sentence_words": 10.1,
  "language_register": "plain conversational English, second person",
  "wpm_basis": "224 = words / speech time excluding pauses",
  "wpm_whole_window": 196,
  "speech_s": 19.02,
  "sentences": 7,
  "words": 71
 },
 "animation_style": {
  "dimension": "2.5D kinetic typography + photo/engraving collage",
  "look": "textured: hex/dot halftone photos, engraved B&W cut-outs, deckle paper edges, chalk scratches, grain, heavy vignette, text bloom",
  "detail_level": "high on the centred hero object, sparse elsewhere",
  "frame_rate": {
   "fps": 24,
   "unique_fps": 18,
   "repeat_pattern": "every 4th frame repeats the previous one (24 fps file, 18 unique)"
  }
 },
 "protagonist": {
  "treatment": "no character; a recurring centred human face stands for everyone",
  "notes": "same portrait returns (match-back), alternates with engraved heads/skulls swapped every 4 f, finally ages on screen (dark -> grey hair morph); invented faces only"
 },
 "scene_rhythm": {
  "avg_scene_s": 1.98,
  "min_scene_s": 0.79,
  "max_scene_s": 3.17,
  "connection": "one hard cut per sentence on its first word (+-2 f); centred object hands over to centred object; in-frame ribbon/torn-strip/collage wipes; invert flashes; iris to black",
  "content_shots": 11,
  "applies_to": "content 0-21.75 s; CTA slot not measured (keep CTA shots <= 3.2 s too)"
 },
 "motion": {
  "easing": [
   "ease-in push (accelerating +10% then +15% per 12 f)",
   "ease-out arrival push (x2.19 in 16 f)",
   "one-step crash zoom (x2.27 between two unique frames)",
   "1-frame word pops"
  ],
  "speed": "fast: constant motion, typing ~0.7 char/f, counter ~+25 units/f",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "push-in",
    "amount": "+44%",
    "frames": 28,
    "curve": "accelerating"
   },
   {
    "type": "pull-back",
    "amount": "x0.75",
    "frames": 12,
    "curve": "linear-ish"
   },
   {
    "type": "push-in",
    "amount": "+11%",
    "frames": 24,
    "curve": "linear drift"
   },
   {
    "type": "crash-zoom",
    "amount": "x2.27",
    "frames": 1,
    "curve": "step, hold 2 f, cut"
   },
   {
    "type": "pull-out to iris",
    "amount": "x0.73 then x0.84",
    "frames": 20,
    "curve": "decelerating"
   },
   {
    "type": "push-in",
    "amount": "x2.19",
    "frames": 16,
    "curve": "ease-out"
   },
   {
    "type": "diagonal push/pan down-left",
    "amount": "not measured",
    "frames": 70,
    "curve": "slow drift"
   }
  ]
 },
 "typography": {
  "fonts": [
   {
    "role": "hero word",
    "family": "DM Serif Display (alt Gloock)",
    "weight": 400,
    "case": "upper",
    "size_px": 150
   },
   {
    "role": "giant cropped kicker",
    "family": "DM Serif Display",
    "weight": 400,
    "case": "upper",
    "size_px": 240
   },
   {
    "role": "secondary stack",
    "family": "DM Serif Display",
    "weight": 400,
    "case": "upper",
    "size_px": 58
   },
   {
    "role": "tiny orbit labels",
    "family": "DM Serif Display",
    "weight": 400,
    "case": "upper",
    "size_px": 30
   },
   {
    "role": "wide-tracked sub-label",
    "family": "DM Serif Display",
    "weight": 400,
    "case": "upper",
    "size_px": 20,
    "tracking": "wide"
   }
  ],
  "in_anim": "1-frame pop on VO word; typewriter ~0.7 char/f; RGB-split glitch for emotion words; letter spray; echo copies (3-4 smaller, one mirrored)",
  "out_anim": "carried out by the transition (wipe/cut), no fades",
  "highlight": "turn word in red #9d5d60, chalk ellipse + arrow around key phrase, soft bloom",
  "size_basis": "cap_height_px (font-size = cap / ~0.70 for DM Serif Display)",
  "layout": "words sit over/around the centred hero object (overlapping it), not confined to top/bottom bands; hero words that exceed the frame width are cropped kickers, not shrunk (from test side-by-side, not measured)"
 },
 "colors": {
  "primary": "#430506",
  "secondary": "#808080",
  "accent": "#d74f5e",
  "background": "#200000",
  "text": "#dcd5d5",
  "arc": [
   {
    "beat": "hook",
    "shift": "muted crimson + grey halftone photo"
   },
   {
    "beat": "setup",
    "shift": "near greyscale photo, only red surgical marks"
   },
   {
    "beat": "conflict",
    "shift": "hard cut to saturated crimson; cyan invert flash #93bec1"
   },
   {
    "beat": "turning_point",
    "shift": "crimson with grey halftone props, warm coin copper"
   },
   {
    "beat": "resolution",
    "shift": "colour skin tones, then iris to black"
   },
   {
    "beat": "ending",
    "shift": "warm amber lamp #c19060 and pink glowing heart #ae7671"
   }
  ],
  "extra": {
   "lit_centre": "#752021",
   "halftone_light": "#bcbab8",
   "engraving_ink": "#111111",
   "engraving_paper": "#dfdbd3",
   "background_alt": "#160809",
   "turn_word": "#9d5d60",
   "invert_flash": "#93bec1",
   "lamp": "#c19060",
   "heart": "#ae7671"
  },
  "darkest_beat": "resolution (iris to black); the turning point is NOT the darkest beat in this palette"
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 3
   },
   {
    "type": "hard cut + 1-frame invert flash",
    "count": 2
   },
   {
    "type": "ribbon/torn-paper in-frame wipe",
    "count": 2
   },
   {
    "type": "crash-zoom into cut",
    "count": 1
   },
   {
    "type": "2-frame liquid macro interstitial cut",
    "count": 1
   },
   {
    "type": "iris-out to black + build-on",
    "count": 1
   }
  ],
  "per_minute": 27.6
 },
 "sound": {
  "music": "dark cinematic ambient pulse under VO",
  "bpm_range": [
   90,
   100
  ],
  "build": "low end rises ~21 dB (1-6 s) to ~27 dB from 17 s; opens on a low boom",
  "sfx": [
   {
    "sfx": "low boom",
    "hits_on": "0.0 s open"
   },
   {
    "sfx": "hit",
    "hits_on": "2.3 s half-skull reveal"
   },
   {
    "sfx": "ticks",
    "hits_on": "5.3-6.2 s counter/red lines"
   },
   {
    "sfx": "whoosh",
    "hits_on": "9.2 s into flash cut 9.5 s"
   },
   {
    "sfx": "coin burst",
    "hits_on": "11.9 s"
   },
   {
    "sfx": "liquid/bubbles",
    "hits_on": "13-14 s"
   },
   {
    "sfx": "mechanical clicks / light-on",
    "hits_on": "18.9-20.0 s"
   },
   {
    "sfx": "flash hit",
    "hits_on": "20.9 s"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   20,
   30
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Cut on the first word of every sentence and pop each key word on its VO word.",
  "Keep one centred hero object per shot in halftone/engraving on crimson with a heavy vignette.",
  "Escalate colour: desaturated setup, full crimson conflict, warm light verdict."
 ],
 "donts": [
  "Don't use clean flat vector art or sans-serif captions.",
  "Don't hold any shot longer than ~3.2 s or fade text out slowly.",
  "Don't use real faces, brand logos or the reference creator's end card/script."
 ],
 "source": {
  "rank": 2,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShx9N4XcghWoy2fdxitPx4tsnEtSGQg6vrBE7wFnRQTw58TjPA/",
  "decoded_from": "r02/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/f5/e7/b0/f5e7b0c1e9abb325ad0e749ea04fab6a_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "build": "cut-out layers (rigid stills, moved as whole layers, plus image swaps); image-to-video only for one face shot (aging + expression) and the liquids",
  "measured_on": "720x1280 ref; optical-flow residual after fitting a similarity transform to each face/object crop (rigid layer = residual median <=0.5 px; noise floor on the static photo f150-168 = 0.3-1.6 px)",
  "parts": [
   {
    "part": "hero face / head (photo or engraving)",
    "pivot": "face centre (eye line ~1/3 from top of the head)",
    "moves": "scale/translate only",
    "range": "scale x0.50-x2.16 per shot, translate up to 322 px@720 per shot, roll <=4 deg",
    "notes": "rigid: residual 0.1-0.4 px on S1 f4-22, S2 f40-56, S6 f232-256; no blinks, no lip movement, no head turns anywhere"
   },
   {
    "part": "head swap set (4 engraved heads incl. skull)",
    "pivot": "eyes aligned to the same screen point",
    "moves": "swap",
    "range": "cycle skull -> old man A -> old woman -> old man B -> skull, one swap every 3-4 f (14 swaps f171-227)",
    "notes": "swap frames show residual 12-27 px, between swaps residual 0.15 px = stills"
   },
   {
    "part": "half face / half skull",
    "pivot": "vertical seam through the nose",
    "moves": "swap (right half replaced)",
    "range": "f56-60, 1 swap on the turn word",
    "notes": "two aligned engravings of the same head, split, not morphed"
   },
   {
    "part": "aging face (S9)",
    "pivot": "face centre",
    "moves": "image-to-video morph",
    "range": "dark -> grey hair + wrinkles f388-404 (residual 1.5-4.6 px); brow furrow + mouth opens f404-418 (residual 8-10 px)",
    "notes": "the only part animation in the video; no blinks"
   },
   {
    "part": "eyes / lids / mouth / hair",
    "pivot": "-",
    "moves": "none",
    "range": "0",
    "notes": "never rigged; only changed inside the S9 i2v clip"
   },
   {
    "part": "cream tube + swirl",
    "pivot": "tube nozzle",
    "moves": "i2v extrude + layer push",
    "range": "flow 5-9 px/f non-rigid (inliers 6-13 %), whole layer x1.28 f302-318",
    "notes": "halftone filter over a generated clip"
   },
   {
    "part": "dropper drop",
    "pivot": "dropper tip",
    "moves": "i2v stretch and fall",
    "range": "drop stretches f322-334 then falls; residual 10-47 px",
    "notes": "bubbles rise in front"
   },
   {
    "part": "piggy bank",
    "pivot": "centre",
    "moves": "scale/translate",
    "range": "x0.74 f276-292 then x1.20 f292-299",
    "notes": "still (residual 0.2-1.1 px when coins clear)"
   },
   {
    "part": "heart",
    "pivot": "centre",
    "moves": "scale",
    "range": "x2.14 f504-520",
    "notes": "still, no beat (residual 0.3-1.2 px)"
   },
   {
    "part": "props: coins, banknote fan, microscope parts, collage items, ribbon, torn strip",
    "pivot": "own centre / frame edge",
    "moves": "translate/rotate/scale",
    "range": "coins burst out on a ring f276-284; banknote fan rotates in f456-500; microscope parts slide/build in from the frame edge f432-448; collage slides in from L f116-124 and out L f136-170 (17-57 px/f)",
    "notes": "each prop is one rigid cut-out"
   }
  ],
  "pose_method": "swaps (no in-betweened poses); hero stills hold one pose and only the layer moves",
  "frame_rate": {
   "unique_fps": 18,
   "on": "mixed: 3:4 pulldown, every 4th 24-fps frame repeats the previous one (images held 1 or 2 frames)"
  },
  "cycles": [
   {
    "name": "head-swap loop",
    "period_frames": "4 heads x 3-4 f = ~14 f",
    "amplitude": "whole head replaced"
   },
   {
    "name": "blink / breath / talk / walk",
    "period_frames": "none",
    "amplitude": "0 (none measured)"
   }
  ],
  "acting": {
   "expression_changes": "1 (S9: neutral -> furrowed brow -> mouth open, f404-418)",
   "hold_frames_before_cut": "0-2 f usually (crash-in holds 2 f); longest hold 20 f on the static S3 photo (f150-170); S9 face holds 12 f at peak scale (f388-400)",
   "overshoot_pct": 0,
   "squash_stretch": "none"
  },
  "secondary": [
   "silk ribbon waves while crossing (f28-56)",
   "torn paper strip peels away L (f96-104)",
   "coins burst on a ring",
   "bubbles rise (S8)",
   "sparks / white specks drift (S6, S7, S10)",
   "clock rings drift (S9)",
   "light cone switches on f456-470"
  ],
  "prop_attach": "props are separate cut-outs, not parented to the face; they move on their own paths (slide in from frame edges, burst on a ring, rotate in); type is a separate layer that moves less than the hero (parallax)",
  "rig_recipe": "1) From the Flow character sheet make 1 front, neutral, centred portrait still (eye line 1/3 from top), plus an engraved B&W version and a matching skull aligned on the eyes. 2) Cut each out with alpha; no bones or mesh. 3) For swaps make 3 more invented heads at the same eye positions and cycle them every 3-4 f. 4) For a half/half reveal split the face and skull on a vertical seam through the nose and swap the right half on the turn word. 5) If the story needs the face to change (age, emotion), make 1 image-to-video clip from the still (age morph ~16 f, then expression ~14 f), no blinks or lip-sync. 6) Animate only the layer: scale/translate per the camera_rules curves, at 18 unique fps (hold every 4th frame)."
 },
 "camera_rules": {
  "default": "never fully static: the hero layer drifts or pushes 0.1-0.5 %/f (S2 x1.05 with a +4.1 deg roll over 30 f); the only near-static hold is the history photo f124-170 (scale x1.00, drift <=0.6 px/f), where props slide in instead. The 'camera' is a 2D layer transform (no 3D camera).",
  "measured_on": "template matching (multi-scale NCC) on the hero crop, plus ORB/RANSAC and Farneback flow between unique frames; scales at 720x1280",
  "by_shot_type": [
   {
    "shot_type": "hook portrait",
    "move": "push-in on face layer; type and ? particles move faster (whole frame x1.46 f2-32)",
    "amount": "x1.33",
    "frames": "f4-30 (26)",
    "curve_lut_2f": [
     0,
     0.13,
     0.07,
     0.07,
     0.13,
     0.13,
     0.26,
     0.45,
     0.58,
     0.58,
     0.65,
     0.71,
     0.84,
     1.0
    ],
    "anchor": "face centre, drifts ~60 px",
    "trigger": "opens mid-move at 0 s",
    "motion_blur": "none",
    "depth_layers": "bg crimson field / photo / type + particles (parallax)"
   },
   {
    "shot_type": "cut-out arriving on ribbon",
    "move": "push + drift up-left, accelerating into the split",
    "amount": "x1.29, (-174,-79) px",
    "frames": "f40-56 (16)",
    "curve_lut_2f": [
     0,
     0.06,
     0.16,
     0.2,
     0.29,
     0.33,
     0.45,
     0.55,
     1.0
    ],
    "anchor": "engraved face",
    "trigger": "turn word BUT",
    "motion_blur": "none",
    "depth_layers": "faded photo / ribbon / cut-out / type"
   },
   {
    "shot_type": "reframe hold",
    "move": "slow push + roll",
    "amount": "x1.05, +4.1 deg",
    "frames": "f60-90 (30)",
    "curve_lut_2f": "linear (est)",
    "anchor": "frame centre",
    "trigger": "word stack",
    "motion_blur": "none",
    "depth_layers": "3"
   },
   {
    "shot_type": "pull-back to match-back",
    "move": "pull-out of the photo layer",
    "amount": "x0.50",
    "frames": "f88-104 (16)",
    "curve_lut_2f": "accelerating (per-frame scale 0.997 -> 0.91)",
    "anchor": "face",
    "trigger": "ribbon tears away",
    "motion_blur": "none",
    "depth_layers": "photo / torn strip"
   },
   {
    "shot_type": "static history photo",
    "move": "hold; props slide in/out instead",
    "amount": "x1.00 (drift <=0.6 px/f)",
    "frames": "f124-170",
    "curve_lut_2f": "n/a",
    "anchor": "face",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "photo / collage / type / red lines"
   },
   {
    "shot_type": "head-swap montage",
    "move": "pull then push, then heads slide up",
    "amount": "x0.75 then x1.11; slide up 4-25 px/f accelerating",
    "frames": "f176-188, f194-208, f216-224",
    "curve_lut_2f": "pull ease-out (per-frame 0.994,0.983,0.969,0.918,0.975), push ease-out (1.034,1.03,1.02,1.011,1.005)",
    "anchor": "eyes",
    "trigger": "cut on 'aging'",
    "motion_blur": "none",
    "depth_layers": "field / head / giant word / chalk marks"
   },
   {
    "shot_type": "emotion head (glitch)",
    "move": "rise + push",
    "amount": "x1.20, rise 322 px@720",
    "frames": "f232-256 (24)",
    "curve_lut_2f": [
     0,
     0.01,
     0.04,
     0.06,
     0.16,
     0.23,
     0.5,
     0.67,
     0.88,
     0.92,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "head",
    "trigger": "cut on 'feared'",
    "motion_blur": "none",
    "depth_layers": "field / glitch type copies / head / crosses + sparks"
   },
   {
    "shot_type": "object burst then crash-in",
    "move": "pull-out as coins burst, push-in, then 1-step crash",
    "amount": "x0.74; x1.20; crash x2.0-2.27",
    "frames": "f276-292; f292-299; f299->300 (hold 2 f, cut f302)",
    "curve_lut_2f": [
     0,
     0,
     0.28,
     0.49,
     0.82,
     0.88,
     0.99,
     1.0,
     1.0
    ],
    "anchor": "object centre then hero word SELL",
    "trigger": "coin burst on 'something'; crash on 'you'",
    "motion_blur": "none",
    "depth_layers": "field / coins / pig / type"
   },
   {
    "shot_type": "product macro",
    "move": "push + slight roll",
    "amount": "x1.28, +1.9 deg",
    "frames": "f302-318 (16)",
    "curve_lut_2f": "slowing (per-frame 1.024 -> 1.009)",
    "anchor": "nozzle",
    "trigger": "cut on list item",
    "motion_blur": "none",
    "depth_layers": "field / product / labels"
   },
   {
    "shot_type": "portrait push, hold, pull into iris",
    "move": "collage pops and grows, face push, hold, pull-out + centre drops",
    "amount": "collage x1.66 (f358-376); face x1.55 (f364-388); hold 12 f; pull x0.62 (f400-424), centre y 470 -> 746 px",
    "frames": "24 + 12 + 24",
    "curve_lut_2f": "push per 4 f [0,0.24,0.40,0.59,0.91,0.99,1.0]; pull per 4 f [0,0.07,0.30,0.45,0.59,0.89,1.0]",
    "anchor": "face",
    "trigger": "cut on 'Skin'; pull starts on 'but'",
    "motion_blur": "none",
    "depth_layers": "field / collage props / face / clock rings / type / iris"
   },
   {
    "shot_type": "build-on from black",
    "move": "pull-out while parts slide in",
    "amount": "x0.73",
    "frames": "f428-456",
    "curve_lut_2f": "est linear",
    "anchor": "stage",
    "trigger": "'The'",
    "motion_blur": "none",
    "depth_layers": "field / microscope / light cone / type"
   },
   {
    "shot_type": "diagonal push on metaphor object",
    "move": "push + travel down-left (object exits top-left)",
    "amount": "x2.16, (-660,-162) px",
    "frames": "f452-500 (48)",
    "curve_lut_2f": [
     0,
     0,
     -0.01,
     0,
     0.04,
     0.09,
     0.22,
     0.25,
     0.32,
     0.33,
     0.37,
     0.38,
     0.43,
     0.45,
     0.48,
     0.5,
     0.53,
     0.54,
     0.56,
     0.58,
     0.62,
     0.67,
     0.78,
     0.83,
     1.0
    ],
    "anchor": "objective lenses",
    "trigger": "light switches on 'invent'",
    "motion_blur": "none",
    "depth_layers": "field / microscope / banknote fan / type"
   },
   {
    "shot_type": "final arrival",
    "move": "push-in, ease-out",
    "amount": "x2.14",
    "frames": "f504-520 (16)",
    "curve_lut_2f": [
     0,
     0.39,
     0.65,
     0.71,
     0.86,
     0.9,
     0.96,
     0.98,
     1.0
    ],
    "anchor": "heart centre (drifts 14 px)",
    "trigger": "cut after invert flash, on 'fear'",
    "motion_blur": "none",
    "depth_layers": "field / heart / type"
   }
  ],
  "transitions_camera": "speed is carried, not stopped: a push into a cut is followed by a new move from the first frame of the next shot; crash-in is one step (x2.0-2.27 between two unique frames), hold 2 f, hard cut; flashes (f230, f502) are 1-frame inverts at the cut; iris-out ends with a pull-out; no whip pans",
  "shake": "none (static photo jitter <=0.6 px/f, roll <=0.1 deg/f outside planned rolls)",
  "forbidden": [
   "handheld shake",
   "whip pans",
   "3D orbit / parallax camera moves around an object",
   "rack focus / DOF pulls",
   "motion-blur trails",
   "slow eased crossfades between shots",
   "locked-off shots longer than ~2 s without props moving"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "crimson field with lit centre",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "full frame radial gradient: centre #752021 -> mid #430506 -> edge #200000",
    "animated": "static (changes per shot)",
    "measured": "pixel sampling per shot"
   },
   {
    "name": "heavy vignette",
    "type": "vignette",
    "order": "over",
    "blend": "multiply",
    "opacity": "mean luma centre 128 -> r0.5 92 -> r0.9 49 -> corner 27.5 (corner/centre 0.21)",
    "size_or_scale": "elliptical, follows the 9:16 frame",
    "animated": "static",
    "measured": "mean luma by normalised radius over every 6th content frame"
   },
   {
    "name": "halftone on photos / objects",
    "type": "halftone",
    "order": "over hero only",
    "blend": "multiply",
    "opacity": "strong on objects, faint hex on portraits",
    "size_or_scale": "hex dot pitch 11.7 px@720 (S1 portrait, 1.6 % of width); line/dot screen 6-8 px on objects (tube 6.1, screaming head 7.9 px, horizontal)",
    "animated": "static (moves with its layer)",
    "measured": "FFT peak on crops f10, f312, f244"
   },
   {
    "name": "engraving / stipple cut-outs",
    "type": "paper",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "ink #111 on paper #dfdbd3, hard alpha edge",
    "animated": "static",
    "measured": "pixel sampling (from PALETTE)"
   },
   {
    "name": "low-frequency paper mottle",
    "type": "paper",
    "order": "under",
    "blend": "overlay",
    "opacity": "est 10-15 %",
    "size_or_scale": "blotches 50-150 px@720",
    "animated": "static",
    "measured": "contrast-stretched crops of flat field (f452, f512); fine grain is crushed by the codec: high-pass std <=0.6 on flat fields, temporal change 0.11 on the static photo"
   },
   {
    "name": "text bloom",
    "type": "glow",
    "order": "over text",
    "blend": "screen",
    "opacity": "est +10-40 luma",
    "size_or_scale": "halo ~20-40 px@720 around 150-px caps (est)",
    "animated": "static",
    "measured": "luma vs distance from letter mask (noisy, est)"
   },
   {
    "name": "1-frame invert flash",
    "type": "grade",
    "order": "over",
    "blend": "difference",
    "opacity": 1.0,
    "size_or_scale": "full frame, mean RGB (149,188,185) = #95bcb9",
    "animated": "1 frame at f230 and f502",
    "measured": "frame mean BGR"
   },
   {
    "name": "RGB-split glitch copies",
    "type": "glow",
    "order": "over",
    "blend": "screen",
    "opacity": "text copies only",
    "size_or_scale": "est 6-10 px channel offset; the global frame stays aligned (phase-correlation R/B shift 0.0-0.3 px)",
    "animated": "per unique frame",
    "measured": "phase correlation on f232-244"
   },
   {
    "name": "chalk scratches, tally marks, red crosses, ECG line, chalk ellipse + arrow",
    "type": "doodle",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "strokes 6-12 px@720 (est)",
    "animated": "pop / draw on, on 18 fps",
    "measured": "visual (sheets 02)"
   },
   {
    "name": "glowing dotted surgical lines",
    "type": "doodle",
    "order": "over face",
    "blend": "add",
    "opacity": 1.0,
    "size_or_scale": "#d74f5e dots ~6 px, gap ~6 px (est)",
    "animated": "draw on f136-156",
    "measured": "visual"
   },
   {
    "name": "sparks / dust specks",
    "type": "dust",
    "order": "over",
    "blend": "add",
    "opacity": "est 60-100 %",
    "size_or_scale": "2-6 px dots and 10-30 px streaks",
    "animated": "per unique frame (drift)",
    "measured": "visual (S6, S7, S10)"
   },
   {
    "name": "deckle paper arc / torn strip",
    "type": "paper",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "rough white edge 10-20 px",
    "animated": "slides with its layer",
    "measured": "visual (S3)"
   },
   {
    "name": "furry iris vignette",
    "type": "vignette",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "closes from full frame to black in 10 f (f416-426)",
    "animated": "per frame",
    "measured": "visual"
   },
   {
    "name": "warm light cone",
    "type": "light leak",
    "order": "over",
    "blend": "add",
    "opacity": "est 70 %",
    "size_or_scale": "trapezoid under the lens, #c19060",
    "animated": "switches on f456-470",
    "measured": "pixel sampling (from PALETTE)"
   }
  ],
  "grade": {
   "black_point": "luma 0.5 % percentile median 9 (1 % percentile 6-23 per section): soft lifted toe",
   "white_point": "99.5 % percentile median 219 (only flashes reach 253): whites never clip",
   "saturation": "mean HSV S by section: S1 102, S2 49, S3 73, S4 80, S5 164, S6 102, S7 144, S8 119, S9 108, iris 98, S10 microscope 159, heart 205",
   "tint": "red shadows: frame edges #2b181a -> #190c0f (setup) -> #29090a (conflict) -> #1e0001 (heart)",
   "contrast_curve": "dark mid (median luma 48), soft toe, rolled-off highlights at ~220"
  },
  "per_section": "setup S2-S4 near greyscale (sat 49-80); conflict S5 and S7 full crimson (sat 144-164); S6 adds glitch + sparks; S8 adds bubbles; S9 adds colour skin then the iris; S10 adds the warm cone and the most saturated heart (sat 205); invert flashes only at f230 and f502",
  "forbidden": [
   "clean flat vector fills",
   "clipped pure white",
   "global chromatic aberration (only on glitch text)",
   "colour grades outside crimson / grey / the cyan flash / amber lamp / pink heart",
   "slow film-burn or light-leak washes over the whole frame",
   "visible fine film grain (the reference is smooth; use paper mottle instead)"
  ]
 }
}
```

---

## Silent Sacrifice Toon

**One line:** a music-only, flat cel-shaded 2D cartoon "day in the life" that shows a quiet hero's daily grind, reveals *why* he endures in one insert shot, and ends on a bittersweet visual twist — no voice, no captions.
**Best use case:** short emotional slice-of-life stories about hidden sacrifice (the worker, parent, student or carer who swallows the day's pain for someone they love); relatable "this is so me" reels; any story whose payoff is a single visual reveal.

Decoded from `r03/director/01_DECODE.md` (23.83 s, 30 fps, 13 shots, 10 sections).

---

### Story structure (beats, measured on the reference)

| Beat | Time (s) | Share | Decoded sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.00–1.90 | 8 % | 1 | Hero stands still in a crowded **[everyday place: bus / train / queue]**, front-on, full body, holding **[two daily props]**; the crowd is flat grey silhouettes. |
| Setup | 1.90–5.67 | 16 % | 2, 3 | Hero arrives at **[the place with a one-word sign: OFFICE / SCHOOL / CLINIC]** (back view) → dip to black → someone dumps **[a pile of labelled work items]** in front of him; worried face, push-in. |
| Conflict | 5.67–10.37 | 20 % | 4, 5, 6 | Dip to black → **[authority figure]** shouts behind a nameplate **[ROLE]** (over-shoulder) → reverse: hero head bowed, push-in → back at his place, fist clenched, says nothing. |
| Turning point | 10.37–13.37 | 13 % | 7 | Insert of **[a note/list on a screen or paper: IMPORTANT → [bill 1] / [bill 2] / [duty 3] / [big cost]]** sharp in the foreground → rack focus to **[photo of the people he does it for]** in the background; music swells here. |
| Resolution | 13.37–20.13 | 28 % | 8, 9 | Time-lapse at the same place: window goes day → night, the pile moves from "to do" side to "done" side (truck across) → same commute as the hook, now dim and drained → walks up to **[home door with warm-lit windows]** at night (back view, pull-back). |
| Ending | 20.13–23.83 | 16 % | 10 | Front view outside home: hero lifts **[a smiling mask / a forced smile prop]** to his tired face and puts it on (pull-back, hold on the fake grin) → cut back to the door: he faces it. No end card, no text. |

### Hook template (first 3 s)
- **Visual:** 0.00–1.90 s — locked, centred, front-on full-body hero in a packed **[commute place]**; neutral-tired face, tiny body sway; crowd as a flat grey (#5F5D5E) silhouette mass; linear push-in +8 % over 57 f. 1.90 s hard cut to his back facing **[destination]** with a one-word sign; 2.73–2.97 s fade to black, black to 3.17 s.
- **Text / voice:** none. The only word is diegetic signage (**[PLACE]**). Music starts soft (≈ −22 dB) under the first frame.

### Narration
- **Mode:** text-free, VO-free. Music only; meaning is carried by props, faces and one readable insert.
- **Tone:** melancholic, quiet, empathetic; sad-sweet twist at the end.
- **Pace:** 0 WPM (Whisper output is a single junk token "chanting"; 0 spoken words ÷ 0 speech s). Readable prop words: 2 single words (sign, nameplate) + one 5-line list held ≈ 3 s.
- **Sentence length:** n/a (no sentences). List items 2–3 words each.
- **Register:** everyday, list-style labels in caps (bills, dates, amounts) — concrete numbers make the reason hit.

### Animation style
- **Dimension:** 2D.
- **Look:** flat cel-shaded cartoon — clean dark outlines, flat fills with one hard shadow tone, soft painted-gradient backgrounds (sky, glass, night), light depth-of-field blur on backgrounds in inserts.
- **Detail level:** medium; characters simple and readable, backgrounds more detailed (office glass, brick walls, train interior). Crowds reduced to flat grey silhouettes.
- **Frame rate:** 30 fps, **30 unique fps** (camera moves on ones); facial lip poses in dialogue-like moments held 3–6 frames (limited animation).

### Protagonist treatment
- One everyman hero in the same costume in every shot (white shirt, striped tie, dark trousers, shoulder bag, a daily carry item) — instantly re-identifiable from front or back.
- Shown front-on (feelings) or back-on (going somewhere); back views open and close the day.
- Emotion carried by small face changes: worried open mouth → bowed head → frown + clenched fist → half-closed tired eyes → forced grin. He never speaks.
- Other characters are types (helper, authority figure, family in a photo) defined by one prop or label.

### Scene rhythm
- **Average shot:** 1.83 s (55 f); **min** 0.70 s (21 f); **max** 3.00 s (90 f, the "reason" insert gets the longest hold).
- 13 shots over 10 sections; each shot = one held pose + one camera move.
- **Connection:** hard cuts on shot/reverse-shot and cut-ins (wide → detail); two dips to black mark time skips in the first half; a hook-mirroring shot (same commute set-up, darker light) brings the day full circle.

### Motion principles (measured, 30 fps, 720 frame → ×1.5 for 1080)
- **Easing:** linear for slow drifts and fades; ease in-out for mid-shot pushes and trucks; ease-out (fast start, long settle) for emotional push-ins and the final pull-back. **No overshoot (0 %).**
- **Speed:** slow; camera never moves faster than ≈ 3.5 % zoom per 10 f.
- **Camera moves:**
  - Hook push-in +8.1 %, 57 f, linear.
  - Desk push-in +21.4 %, f134–154 (20 f), ease in-out (stress beat).
  - Shame push-in +17.9 % + tilt-up 48 px (72 px @1080), ≈ 51 f, ease-out.
  - Insert drift 28 px (42 px @1080) over 90 f, linear + rack focus 10 f (0.33 s) foreground → background.
  - Time-lapse truck right 207 px (311 px @1080), f415–479 (64 f), ease in-out, after a 14 f hold.
  - Home approach pull-back −9.7 %, 60 f, ≈ linear.
  - Mask pull-back −26.6 %, ≈ 51 f ease-out, then 29 f hold.
- Fades: linear, 6–8 f out, 3–6 f black, 6–8 f in.

### Character rig (measured)
- **Build:** image-to-video. Each shot is a flat cel still animated by a generator for one short action, and the last frame is then frozen. It is **not** a bone rig or cut-out layers. Evidence: in the truck the wall moves −202 px and the hero −208 px (one plane), and 86 of 714 frames are exact duplicates in 8 freeze runs.
- **Pose method:** one action per shot (4–47 f, on ones), then a frozen hold until the cut. Frozen holds before cuts are 6 / 6 / 27 / 3 / 6 / 20 f (median 6 f), and the mask grin holds 32 f while the camera still moves.
- **Parts:** the head sways ±4 px (hook) / ±6 px (tired reprise) @720, so ±6/±9 px @1080, over a period of about 60 f (est). The hand on the strap jitters 3–5 px/f in bursts. No blinks, no hair follow-through, no walk cycle: back-view "approach" shots are a standing hero with a camera pull.
- **Mouth:** the boss shout redraws the mouth on **every frame** for 6 f (f178–184), then freezes for 27 f. This corrects the decode's "3–6 f lip holds".
- **Gestures:** binder stack drop 4 f (ease-in, 10→30 px/f). Fist clench is a 2 f pop, then settle. Mask raise: 47 f, arm 2.5→8.8 px/f, then a one-frame snap onto the face. 0 % overshoot, no squash/stretch.
- **Recipe for a new character:** make one cel still per shot from the Flow sheet (pose and expression baked in), then run image-to-video with ONE action and a locked camera. Trim to the action, freeze the last frame to fill the shot, and add every camera move afterwards in 2D.

### Camera rules (measured, 720-wide → ×1.5 @1080)
- **Default:** one slow 2D scale or pan of the flat frame per shot. No parallax, no shake, no motion blur, 0 % overshoot, and every move settles before the cut (speed is never carried across).
- **Hook / arrival:** push +8.1 % over 57 f, linear (LUT 0, .03, .06, .12 … .93, .97, 1). Arrival push is +2.4 % over 26 f, then the dip.
- **Stress push:** +21.4 % over 20 f (f134–154) after 18 f locked, ease-in-out (LUT .07, .1, .17, .25, .36, .5, .64, .76, .86, .93, .98, 1), aimed at the face.
- **Shame reverse:** +17.9 % and a tilt-up of −48 px over 59 f, ease-out (LUT 0, .07, .14, .2, .27 … .95, .97, 1).
- **Insert:** drift −28 px over 90 f, ease-out (settles ≈f390), with a 10 f rack focus on the music swell. **Time-lapse:** truck −206.5 px (−310 @1080) over 64 f, ease-in-out, after a 14 f frozen hold.
- **Ending:** home pull-back −9.7 % over 60 f, ≈ linear. Mask pull-back −26.6 % moves for about 51 f (ease-out), then holds about 29 f. The final shot drifts −1 %.
- **Never:** whips, handheld shake, roll, bounce, multiplane parallax, motion blur, or more than ~3.5 % scale per 10 f.

### Textures and overlays (measured)
- **Layers:** pure-black outline 3–4 px @720 (5–6 px @1080); one hard cel shadow per form (×0.75 luma); painted vertical background gradients (office wall 105→135 luma); DOF blur only in the insert (rack focus over 10 f); linear fades to black for the 2 dips.
- **Grade:** blacks sit at p1 18–21 by day and 1–4 at night; whites peak at p99 236–252. Saturation: office S 32–40 (muted), boss room 99, night 87–123. Interiors are warm (B−R −10…−25) and exteriors cool (+18…+34). The reprise is the hook set-up darkened about ×0.55–0.85 with a warmer cast (est).
- **Per section:** no overlay layer changes from beat to beat; only the grade and the time-of-day colour change.
- **Forbidden:** grain/noise (flat-area std 0.0–0.1), paper texture, vignette (flat rows are constant from edge to edge), light leaks, dust, halftone, scanlines, bloom, stickers, borders, caption overlays.

### Typography
No overlay type at all. Words exist only as in-world props, read in place:
- **Place sign / nameplate:** heavy grotesque caps, white on a slate sign — closest free font **Archivo Black**; sign cap height 55 px on 1080×1920 (font-size ≈ 76 px).
- **Labels on work items:** bold sans caps, black on white strips ("[ITEM] - [LETTER]") — **Montserrat ExtraBold**, cap ≈ 18 px (≈ 25 px font) @1080.
- **"Reason" note:** heading bold condensed caps, list in condensed caps with "->" bullets and (brackets) for dates/amounts, black ink on pale yellow — **Oswald** 700 heading / **Oswald** 400 list (or Bebas Neue), cap ≈ 18–19 px (≈ 26 px font) @1080 at the insert framing.
- **In / out:** none — text arrives with the shot (hard cut) and leaves by rack-focus blur (sharpness falls ≈ 99 % in 10 f) or a cut.
- **Highlight:** none; emphasis is by framing (insert, longest hold) not by colour.

### Color palette (hex measured on pixels)
| Role | Hex | Where |
|---|---|---|
| Primary (world neutral) | #706B6B | office wall grey (also crowd silhouettes #5F5D5E) |
| Secondary | #8EDBEC | daylight sky through office windows / glass #ABE3F6 |
| Accent | #E39E6C | warm lit home windows at night (also note yellow #F6F3C4, wood desk #A4684D) |
| Background | #1B2D46 | night sky / home scene (deepest #0C111B); day scenes on #706B6B |
| Text | #1E1718 | dark ink on labels/notes; white #E5EDF2 on signs |
| Hero | shirt #E8ECF0 · tie #464E78 · hair #302E2F · skin #ECB98C · trousers #2E2C34 · bag #772C01 | every shot |

**Colour arc:** warm beige commute (#DDB586) → cool blue-white office exterior → flat grey office (#706B6B) with cyan windows → warm red-wood boss room (#AA533E, anger) → cyan screen + pale-yellow note (clarity, the reason) → window sky drains #8EDBEC → #203E5B (day → night) → dim brown train (#8E5B36) → navy night (#1B2D46 / #0C111B) with orange windows (#E39E6C) as the only warmth = home.

### Transitions
| Type | Count | Notes |
|---|---|---|
| Hard cut | 10 | shot/reverse-shot, cut-in to detail, cut back to wide |
| Dip to black | 2 | linear 6–8 f out / 3–6 f black / 6–8 f in; both in the first 6 s (time skips) |
| Rack focus (in-shot) | 1 | 10 f, foreground note → background photo |
**Per minute:** 12 shot transitions / 23.83 s = **30.2 per minute** (25.2 cuts + 5.0 dips).

### Sound design
- **Music:** one emotional/melancholic track with a soft vocal hum/chant (Whisper heard only "chanting"); no VO.
- **BPM:** ≈ 92 (librosa beat track; alternative tempo candidates 68 / 117) → use 88–96.
- **Build:** quiet bed ≈ −22 dB from 0–11.9 s → **+8 dB swell at 11.97 s exactly on the rack focus to the family photo** → full level ≈ −15 dB to 21 s → fade to −27.6 dB by 23.8 s. Before the swell cuts sit off-beat; after it every cut lands on a beat (Δ 0.00–0.10 s).
- **SFX:** none detectable by onset analysis; strongest onsets are musical (0.09 s, 3.13 s near the first fade-in, 11.98 s swell, 18.16 s on the cut to home). SFX could not be confirmed without listening.

### Ideal length and aspect ratio
- 20–30 s (reference 23.8 s); 9:16, 1080×1920, 30 fps.

### Do's
1. Keep the hero's costume and props identical in every shot so front and back views read as one person; mirror the hook's set-up later in darker light.
2. Put the whole "why" into one readable insert (concrete list with dates/amounts) held ≈ 3 s, then rack-focus to the people it's for — and hit the music swell on that focus pull.
3. One held pose + one slow, un-bouncy camera move per shot (push for pressure, pull-back for loneliness); let colour temperature tell the time of day.

### Don'ts
1. Don't add VO or captions — the silence is the style; words appear only on props.
2. Don't use overshoot, whip pans or flashy transitions; only hard cuts, short dips to black and one rack focus.
3. Don't explain the twist — end on the image (mask on, facing the door) with no end card or moral text.


#### palette.json

```json
{
 "id": "silent_sacrifice_toon",
 "name": "Silent Sacrifice Toon",
 "description": "Music-only, flat cel-shaded 2D cartoon day-in-the-life: a quiet hero's daily grind, one insert that reveals why he endures, and a bittersweet visual twist ending; no voice, no captions.",
 "best_use_case": "Short emotional slice-of-life stories about hidden sacrifice (worker, parent, student, carer) whose payoff is a single visual reveal.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 1.9,
   "share_pct": 8.0,
   "template": "Hero stands still in a crowded [everyday place], front-on, full body, holding [two daily props]; crowd as flat grey silhouettes.",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 1.9,
   "end_s": 5.67,
   "share_pct": 15.8,
   "template": "Hero arrives at [place with one-word sign] (back view) -> dip to black -> someone dumps [pile of labelled work items] in front of him; worried face, push-in.",
   "decoded_sections": [
    2,
    3
   ]
  },
  {
   "beat": "conflict",
   "start_s": 5.67,
   "end_s": 10.37,
   "share_pct": 19.7,
   "template": "Dip to black -> [authority figure] shouts behind a [ROLE] nameplate (over-shoulder) -> reverse: hero head bowed, push-in -> back at his place, fist clenched, silent.",
   "decoded_sections": [
    4,
    5,
    6
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 10.37,
   "end_s": 13.37,
   "share_pct": 12.6,
   "template": "Insert of a note: IMPORTANT -> [bill 1] / [bill 2] / [duty 3] / [big cost], sharp in foreground -> rack focus to [photo of the people he does it for]; music swells on the focus pull.",
   "decoded_sections": [
    7
   ]
  },
  {
   "beat": "resolution",
   "start_s": 13.37,
   "end_s": 20.13,
   "share_pct": 28.4,
   "template": "Time-lapse at the same place, window day -> night, pile moves from to-do side to done side (truck) -> same commute as the hook, dim and drained -> walks to [home door with warm-lit windows] at night (back view, pull-back).",
   "decoded_sections": [
    8,
    9
   ]
  },
  {
   "beat": "ending",
   "start_s": 20.13,
   "end_s": 23.83,
   "share_pct": 15.5,
   "template": "Front view outside home: hero puts on [a smiling mask / forced smile prop] over his tired face (pull-back, hold on the grin) -> cut back to the door; he faces it. No end card.",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Locked, centred, front-on full-body hero in a packed [commute place], grey silhouette crowd, linear push-in +8% over 57 f; hard cut at 1.90 s to his back facing [destination] with a one-word sign; fade to black 2.73-2.97 s, black to 3.17 s.",
  "text_or_voice": "None; only a diegetic one-word sign [PLACE]. Soft music bed (~-22 dB) from frame 1.",
  "duration_s": 3.17
 },
 "narration": {
  "mode": "none (music only, no captions; words only on props)",
  "tone": "melancholic, quiet, empathetic; sad-sweet twist",
  "wpm": 0,
  "avg_sentence_words": 0,
  "language_register": "everyday caps labels and a concrete list (bills, dates, amounts), 2-3 words per item"
 },
 "animation_style": {
  "dimension": "2D",
  "look": "flat cel-shaded cartoon, dark outlines, flat fills with one hard shadow tone, soft painted-gradient backgrounds, light depth-of-field blur in inserts",
  "detail_level": "medium (simple characters, detailed backgrounds, crowds as flat grey silhouettes)",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 30
  }
 },
 "protagonist": {
  "treatment": "one everyman hero, identical costume and props in every shot; front-on for feelings, back-on for going somewhere; never speaks",
  "notes": "emotion by small face changes: worried open mouth -> bowed head -> frown + clenched fist -> half-closed tired eyes -> forced grin; side characters are types defined by one prop or label; lip poses held 3-6 f"
 },
 "scene_rhythm": {
  "avg_scene_s": 1.83,
  "min_scene_s": 0.7,
  "max_scene_s": 3.0,
  "connection": "hard cuts (shot/reverse-shot, cut-in to detail, back to wide); two dips to black for time skips in the first half; a hook-mirroring shot in darker light closes the day"
 },
 "motion": {
  "easing": [
   "linear (drifts, fades, hook push)",
   "ease-in-out (mid-shot push, time-lapse truck)",
   "ease-out (emotional push-in, final pull-back)"
  ],
  "speed": "slow; max ~3.5% zoom per 10 f",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "push-in (hook)",
    "amount": "+8.1%",
    "frames": 57,
    "curve": "linear"
   },
   {
    "type": "push-in (stress)",
    "amount": "+21.4%",
    "frames": 20,
    "curve": "ease-in-out"
   },
   {
    "type": "push-in + tilt-up (shame)",
    "amount": "+17.9%, 72 px @1080",
    "frames": 51,
    "curve": "ease-out"
   },
   {
    "type": "drift + rack focus (insert)",
    "amount": "42 px @1080; focus pull fg->bg",
    "frames": 90,
    "curve": "linear; focus 10 f"
   },
   {
    "type": "truck right (time-lapse)",
    "amount": "311 px @1080",
    "frames": 64,
    "curve": "ease-in-out after 14 f hold"
   },
   {
    "type": "pull-back (home approach)",
    "amount": "-9.7%",
    "frames": 60,
    "curve": "linear"
   },
   {
    "type": "pull-back (mask)",
    "amount": "-26.6%",
    "frames": 51,
    "curve": "ease-out, then 29 f hold"
   },
   {
    "type": "fade",
    "amount": "to/from black",
    "frames": 8,
    "curve": "linear (6-8 f out, 3-6 f black, 6-8 f in)"
   }
  ]
 },
 "typography": {
  "fonts": [
   {
    "role": "place sign / nameplate (diegetic)",
    "family": "Archivo Black",
    "weight": 400,
    "case": "upper",
    "size_px": 76,
    "note": "Archivo Black ships one weight (400, already black); 900 does not exist"
   },
   {
    "role": "labels on work items (diegetic)",
    "family": "Montserrat",
    "weight": 800,
    "case": "upper",
    "size_px": 25
   },
   {
    "role": "reason note heading (diegetic)",
    "family": "Oswald",
    "weight": 700,
    "case": "upper",
    "size_px": 26
   },
   {
    "role": "reason note list (diegetic)",
    "family": "Oswald",
    "weight": 400,
    "case": "upper",
    "size_px": 26
   }
  ],
  "in_anim": "none (arrives with the shot on a hard cut)",
  "out_anim": "rack-focus blur (10 f) or cut",
  "highlight": "none; emphasis by insert framing and the longest hold"
 },
 "colors": {
  "primary": "#706B6B",
  "secondary": "#8EDBEC",
  "accent": "#E39E6C",
  "background": "#1B2D46",
  "text": "#1E1718",
  "arc": [
   {
    "beat": "hook",
    "shift": "warm beige commute #DDB586 with grey crowd #5F5D5E"
   },
   {
    "beat": "setup",
    "shift": "cool blue-white exterior #ABE3F6 -> flat grey office #706B6B"
   },
   {
    "beat": "conflict",
    "shift": "warm red-wood boss room #AA533E (anger); #AA533E is the dominant desk/wood, the room behind the authority figure has glass windows (city skyline); the reverse shame shot sits in a glass-walled room"
   },
   {
    "beat": "turning_point",
    "shift": "cyan screen #5ED0F9 + pale yellow note #F6F3C4"
   },
   {
    "beat": "resolution",
    "shift": "window sky #8EDBEC -> #203E5B (day to night); dim brown train #8E5B36"
   },
   {
    "beat": "ending",
    "shift": "navy night #1B2D46 / #0C111B, warm home windows #E39E6C the only warmth"
   }
  ],
  "crowd": "#5F5D5E",
  "hero": {
   "shirt": "#E8ECF0",
   "tie": "#464E78",
   "hair": "#302E2F",
   "skin": "#ECB98C",
   "trousers": "#2E2C34",
   "bag": "#772C01"
  },
  "sign": {
   "slate": "#3D4752 (approx., not measured)",
   "text": "#E5EDF2"
  },
  "arc_rule": "Colour follows the story clock: warm commute -> cool/grey workplace -> warm-red authority -> cyan/pale-yellow reason (brightest beat, NOT darkest) -> drain to navy; the ending is the darkest beat and warm windows #E39E6C are its only warmth. For night-shift stories run the time-lapse night -> pre-dawn but keep the ending navy."
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 10
   },
   {
    "type": "dip to black",
    "count": 2
   },
   {
    "type": "rack focus (in-shot)",
    "count": 1
   }
  ],
  "per_minute": 30.2,
  "dips": [
   {
    "out_f": [
     82,
     89
    ],
    "black_f": [
     89,
     95
    ],
    "in_f": [
     95,
     102
    ],
    "note": "dip 1, 2.73-3.40 s"
   },
   {
    "out_f": [
     164,
     170
    ],
    "black_f": [
     170,
     174
    ],
    "in_f": [
     174,
     181
    ],
    "note": "dip 2 around the setup->conflict boundary 5.67 s"
   }
  ]
 },
 "sound": {
  "music": "single melancholic/emotional track with soft vocal hum/chant; no VO",
  "bpm_range": [
   88,
   96
  ],
  "build": "quiet bed ~-22 dB 0-11.9 s; +8 dB swell at 11.97 s on the rack focus; ~-15 dB to 21 s; fade to -27.6 dB by 23.8 s; cuts off-beat before the swell, on-beat after (delta 0.00-0.10 s)",
  "sfx": [
   {
    "sfx": "none detectable by onset analysis (not confirmed by ear)",
    "hits_on": "n/a"
   }
  ],
  "beat_grid": "anchor the beat grid on the swell (11.97 s = rack focus); every cut after it lands on a beat (delta <=0.10 s); before it, cuts sit off-beat"
 },
 "format": {
  "ideal_length_s": [
   20,
   30
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Keep the hero's costume and props identical in every shot; mirror the hook's set-up later in darker light.",
  "Put the whole 'why' into one readable insert (concrete list with dates/amounts) held ~3 s, then rack-focus to the people it is for, on the music swell.",
  "One held pose + one slow, un-bouncy camera move per shot; let colour temperature tell the time of day."
 ],
 "donts": [
  "Don't add VO or captions; words appear only on props.",
  "Don't use overshoot, whip pans or flashy transitions; only hard cuts, short dips to black and one rack focus.",
  "Don't explain the twist; end on the image with no end card or moral text."
 ],
 "source": {
  "rank": 3,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShwAfz1cTc_JHDUhBuDpaKHMQnSU9kqfhKgPu-u29roZFEGS/",
  "decoded_from": "r03/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/720p/4f/02/2f/4f022f263238c9147aa7de826f1a82a3.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "shot_list": [
  {
   "n": 1,
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 1.9,
   "shot": "front full-body hero in commute crowd",
   "move": "push-in +8.1% 57 f linear"
  },
  {
   "n": 2,
   "beat": "setup",
   "start_s": 1.9,
   "end_s": 3.17,
   "shot": "back view facing one-word sign",
   "move": "static",
   "out": "dip 1"
  },
  {
   "n": 3,
   "beat": "setup",
   "start_s": 3.17,
   "end_s": 5.67,
   "shot": "pile dumped at his place, worried",
   "move": "push-in +21.4% f134-154 ease-in-out",
   "out": "dip 2"
  },
  {
   "n": 4,
   "beat": "conflict",
   "start_s": 5.67,
   "end_s": 7.4,
   "shot": "over-shoulder: authority shouts behind nameplate",
   "move": "static, lip poses 3-6 f"
  },
  {
   "n": 5,
   "beat": "conflict",
   "start_s": 7.4,
   "end_s": 8.9,
   "shot": "reverse: hero head bowed",
   "move": "push-in +17.9% + tilt-up 72 px, 51 f ease-out"
  },
  {
   "n": 6,
   "beat": "conflict",
   "start_s": 8.9,
   "end_s": 10.37,
   "shot": "back at his place, fist clenched",
   "move": "none/slow"
  },
  {
   "n": 7,
   "beat": "turning_point",
   "start_s": 10.37,
   "end_s": 13.37,
   "shot": "insert: reason note -> rack focus to the people",
   "move": "drift 42 px 90 f linear, focus pull 10 f at 11.97 s"
  },
  {
   "n": "8-11",
   "beat": "resolution",
   "start_s": 13.37,
   "end_s": 20.13,
   "shot": "time-lapse (14 f hold + truck 311 px 64 f) -> hook-mirror commute dim -> (optional cut-in) -> home door back view",
   "move": "home approach pull-back -9.7% 60 f linear"
  },
  {
   "n": "12-13",
   "beat": "ending",
   "start_s": 20.13,
   "end_s": 23.83,
   "shot": "front view: forced-smile prop on -> cut back to the door",
   "move": "pull-back -26.6% 51 f ease-out + 29 f hold"
  }
 ],
 "shot_list_note": "Times for shots 4-6 and the split of 8-13 were derived in tests/r03 from beats + camera_moves (not measured); 13 shots total, avg 1.83 s.",
 "character_rig": {
  "applies": true,
  "build": "image-to-video (AI-generated short motion clips from a flat cel-shaded still), each clip ends in a frozen last frame; NOT a bone/mesh rig and NOT cut-out layers (measured: hero and background move as one plane, no per-part pivots; a 2D camera crop/scale is added on top in the edit)",
  "build_evidence": "phase-correlation in the f415-479 truck: wall/window -202 px vs hero+desk -208 px (same plane, no parallax); 86 of 714 frames are exact duplicates of the previous frame, in 8 runs at shot ends/starts (f90-94, 156-161, 169-170, 184-210, 268-270, 305-310, 381-400, 402-414); moving segments change on every frame",
  "parts": [
   {
    "part": "head",
    "pivot": "neck (generated, no fixed pivot)",
    "moves": "rotate/translate",
    "range": "idle sway +-4 px x (hook), +-6 px x (tired train reprise) @720; bowed head is a held pose, not animated",
    "notes": "measured by background-compensated Farneback flow on head box"
   },
   {
    "part": "torso",
    "pivot": "hips",
    "moves": "translate",
    "range": "<=1 px/frame residual = breathing/sway only",
    "notes": "body never changes pose inside a shot except the mask gesture"
   },
   {
    "part": "upper/lower arm + hand",
    "pivot": "shoulder/elbow",
    "moves": "rotate/translate",
    "range": "strap hand jitter 3-5 px/f bursts (train rocking); boss fist pound 2.7 px/f p90 for 3 f (f180-183); mask arm raise 2.5 -> 8.8 px/f then eases to 0 (f604-651)",
    "notes": "one gesture per shot, then freeze"
   },
   {
    "part": "mouth",
    "pivot": "n/a (redrawn by the generator)",
    "moves": "swap",
    "range": "boss shout: new mouth shape on EVERY frame f178-184 (mouth-box pixel diff 3.7-11.8 per frame), then frozen 27 f",
    "notes": "corrects 01_DECODE: no 3-6 f lip holds; the 'hold' is a freeze of the last generated frame"
   },
   {
    "part": "eyes/lids",
    "pivot": "n/a",
    "moves": "swap",
    "range": "no blinks detected in any shot",
    "notes": "expression is set per shot by the still (worried / bowed / frown / half-closed / grin)"
   },
   {
    "part": "hair",
    "pivot": "n/a",
    "moves": "none",
    "range": "0 px measured",
    "notes": "no follow-through"
   },
   {
    "part": "props (binder stack, mask, lunch tin, bag)",
    "pivot": "carried by hand",
    "moves": "translate",
    "range": "binder stack drop f103-106 (4 f, 10->30 px/f accelerating, ease-in) then frozen; mask travels 12 px x / 31 px y @720 relative to the body, then a 25-31 px one-frame snap onto the face at f651",
    "notes": "prop motion is part of the generated clip"
   }
  ],
  "pose_method": "pose-to-pose holds: one generated motion beat (4-47 f) per shot, then the last frame is frozen until the cut",
  "frame_rate": {
   "unique_fps": 30,
   "on": "ones during motion, then freeze (no twos/threes)"
  },
  "cycles": [
   {
    "name": "idle sway (standing hero)",
    "period_frames": "~60 (est; one full left-right in the 62 f train reprise)",
    "amplitude": "+-4 px (hook) / +-6 px (reprise) @720 = +-6 / +-9 px @1080"
   },
   {
    "name": "train-rock hand bursts",
    "period_frames": "irregular, bursts of 5-10 f every ~15-25 f",
    "amplitude": "3-5 px/f on the strap hand"
   },
   {
    "name": "blink",
    "period_frames": "none",
    "amplitude": "0"
   },
   {
    "name": "walk",
    "period_frames": "none (back-view 'approach' shots: hero stands, camera pulls back)",
    "amplitude": "0"
   },
   {
    "name": "talk",
    "period_frames": "1 (new mouth each frame) for 6 f, then hold",
    "amplitude": "full mouth shape change"
   }
  ],
  "acting": {
   "expression_changes": "0 inside a shot (one expression per shot); 1 gesture per shot max (stack drop, fist pound, fist clench pop f278-279, writing hand, mask on)",
   "hold_frames_before_cut": "frozen runs before cuts: 6, 6, 27, 3, 6, 20 f (median 6 f = 0.2 s; max 27 f on the boss); the mask ending holds the grin 32 f with only the camera moving",
   "overshoot_pct": 0,
   "squash_stretch": "none (0 measured; volumes stay rigid)"
  },
  "secondary": [
   "background-family smile inside the photo frame during the rack-focus insert (animates, then frozen f381-400)",
   "day->night sky change in the window during the truck",
   "binder pile disappears left / finished pile appears right (time-lapse swap)"
  ],
  "prop_attach": "props are drawn into the still and move with the generated hand; nothing is parented in an editor",
  "rig_recipe": "1) From the Flow character sheet make one flat cel still per shot (pose + expression baked in: front worried, front bowed, desk frown, tired, back view). 2) Image-to-video each still with ONE action prompt (e.g. 'lowers the stack onto the desk', 'pounds fist once while shouting', 'lifts the smiling mask to his face'), low motion, locked camera, 2-4 s. 3) Trim to the action (4-47 f) and freeze the last frame to fill the shot (hold 3-32 f). 4) For idle shots ask only for 'subtle breathing and sway' (+-6-9 px @1080, no blinks). 5) Do not animate camera in the generator: apply all pushes/pulls/trucks afterwards as a 2D crop on the flat frame (see camera_rules). 6) Keep costume/props identical across stills so front/back read as one person."
 },
 "camera_rules": {
  "default": "one 2D digital move per shot on the flat frame (scale/crop/pan of the whole image, no parallax, no 3D); slow, monotonic, 0 % overshoot; a held/frozen end before the cut",
  "by_shot_type": [
   {
    "shot_type": "hook wide (front, full body, commute)",
    "move": "push-in",
    "amount": "+8.1 % scale (+ x wander -4 -> +5 -> +2 px @720)",
    "frames": 57,
    "curve_lut_2f": [
     0.0,
     0.03,
     0.06,
     0.12,
     0.15,
     0.18,
     0.23,
     0.26,
     0.3,
     0.34,
     0.37,
     0.4,
     0.43,
     0.46,
     0.51,
     0.56,
     0.59,
     0.62,
     0.65,
     0.69,
     0.73,
     0.76,
     0.79,
     0.84,
     0.87,
     0.91,
     0.93,
     0.97,
     1.0
    ],
    "anchor": "hero torso centre",
    "trigger": "first frame",
    "motion_blur": "none",
    "depth_layers": "1 (flat)"
   },
   {
    "shot_type": "arrival back view (destination sign)",
    "move": "push-in + slight tilt",
    "amount": "+2.4 % scale, -3.4 px y @720",
    "frames": 26,
    "curve_lut_2f": [
     0.0,
     0.1,
     0.2,
     0.29,
     0.4,
     0.51,
     0.61,
     0.68,
     0.75,
     0.82,
     0.87,
     0.93,
     0.98,
     1.0
    ],
    "anchor": "hero head / sign",
    "trigger": "cut, runs into the dip-out f82-89",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "action wide (someone does something to the hero)",
    "move": "locked",
    "amount": "0",
    "frames": "14-33",
    "curve_lut_2f": [
     0,
     0
    ],
    "anchor": "-",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "stress push (worried face at desk)",
    "move": "push-in toward face (scale + up-right offset)",
    "amount": "+21.4 % scale, +37.7 x / -37.2 y px @720",
    "frames": "20 (f134-154) after 18 f locked",
    "curve_lut_2f": [
     0.07,
     0.1,
     0.17,
     0.25,
     0.36,
     0.5,
     0.64,
     0.76,
     0.86,
     0.93,
     0.98,
     1.0,
     1.0
    ],
    "anchor": "hero face",
    "trigger": "after the helper exits (character beat finished)",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "shame reverse (front, head bowed)",
    "move": "push-in + tilt-up",
    "amount": "+17.9 % scale, -48 px y @720 (-72 @1080)",
    "frames": "59 (moving ~51)",
    "curve_lut_2f": [
     0.0,
     0.07,
     0.14,
     0.2,
     0.27,
     0.34,
     0.4,
     0.46,
     0.51,
     0.57,
     0.62,
     0.67,
     0.71,
     0.76,
     0.81,
     0.83,
     0.86,
     0.87,
     0.89,
     0.92,
     0.93,
     0.95,
     0.96,
     0.97,
     0.98,
     0.99,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "bowed head",
    "trigger": "hard cut on the shout",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "anger wide (desk, fist)",
    "move": "push-in",
    "amount": "+2.6 % scale, -4.7 px y",
    "frames": "39 (settles by f305, frozen 6 f)",
    "curve_lut_2f": [
     0.0,
     0.12,
     0.21,
     0.29,
     0.46,
     0.58,
     0.66,
     0.72,
     0.77,
     0.81,
     0.86,
     0.89,
     0.92,
     0.95,
     0.96,
     0.98,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "hero",
    "trigger": "cut",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "reason insert (note fg, photo bg)",
    "move": "lateral drift + rack focus",
    "amount": "-28.1 px x @720 (-42 @1080); focus pull 10 f f357-367",
    "frames": 90,
    "curve_lut_2f": [
     -0.0,
     0.06,
     0.12,
     0.19,
     0.23,
     0.28,
     0.33,
     0.37,
     0.42,
     0.46,
     0.5,
     0.54,
     0.59,
     0.62,
     0.65,
     0.68,
     0.71,
     0.73,
     0.77,
     0.79,
     0.81,
     0.83,
     0.84,
     0.86,
     0.87,
     0.89,
     0.9,
     0.91,
     0.93,
     0.94,
     0.95,
     0.95,
     0.96,
     0.97,
     0.98,
     0.98,
     0.99,
     0.99,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "note, then photo",
    "trigger": "rack focus lands on the music swell (11.97 s)",
    "motion_blur": "none",
    "depth_layers": "2 (fg note sharp / bg photo blurred, swapped by the focus pull)"
   },
   {
    "shot_type": "time-lapse wide (desk)",
    "move": "truck (content moves left = camera right)",
    "amount": "-206.5 px x @720 (-310 @1080)",
    "frames": "80 (14 f frozen hold, then 64 f move)",
    "curve_lut_2f": [
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     0.0,
     0.0,
     0.01,
     0.02,
     0.03,
     0.05,
     0.07,
     0.09,
     0.12,
     0.16,
     0.2,
     0.24,
     0.28,
     0.33,
     0.39,
     0.44,
     0.5,
     0.55,
     0.61,
     0.66,
     0.71,
     0.75,
     0.79,
     0.83,
     0.86,
     0.89,
     0.92,
     0.94,
     0.96,
     0.97,
     0.99,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "desk/hero",
    "trigger": "cut on beat",
    "motion_blur": "none",
    "depth_layers": "1 (wall and hero move the same, -202 vs -208 px)"
   },
   {
    "shot_type": "reprise wide (same set-up as hook, dim)",
    "move": "locked",
    "amount": "-0.26 % (noise)",
    "frames": 63,
    "curve_lut_2f": [
     0,
     0
    ],
    "anchor": "-",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "home approach (back view at door)",
    "move": "pull-back + tilt",
    "amount": "-9.7 % scale, +24 px y @720",
    "frames": 60,
    "curve_lut_2f": [
     -0.0,
     0.04,
     0.1,
     0.11,
     0.13,
     0.16,
     0.23,
     0.26,
     0.3,
     0.34,
     0.37,
     0.38,
     0.39,
     0.4,
     0.47,
     0.54,
     0.59,
     0.64,
     0.67,
     0.7,
     0.75,
     0.79,
     0.83,
     0.86,
     0.9,
     0.93,
     0.95,
     0.96,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "hero head / porch lamp",
    "trigger": "cut on beat",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "twist reveal (front, mask)",
    "move": "pull-back",
    "amount": "-26.6 % scale",
    "frames": "80 (moves ~51, holds ~29)",
    "curve_lut_2f": [
     -0.0,
     0.08,
     0.15,
     0.21,
     0.27,
     0.34,
     0.4,
     0.45,
     0.49,
     0.55,
     0.61,
     0.65,
     0.69,
     0.73,
     0.78,
     0.82,
     0.85,
     0.88,
     0.9,
     0.92,
     0.94,
     0.96,
     0.97,
     0.98,
     0.99,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "face + mask",
    "trigger": "cut on beat",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "final back view",
    "move": "slow pull drift",
    "amount": "-1.0 % scale, +6 px y",
    "frames": 31,
    "curve_lut_2f": [
     -0.0,
     0.03,
     0.07,
     0.11,
     0.14,
     0.22,
     0.32,
     0.44,
     0.6,
     0.72,
     0.79,
     0.8,
     0.83,
     0.91,
     0.93,
     1.0
    ],
    "anchor": "door",
    "trigger": "cut",
    "motion_blur": "none",
    "depth_layers": "1"
   }
  ],
  "transitions_camera": "speed is NOT carried across cuts: every move ends settled (LUT reaches 1.0) or frozen before the cut, and the next shot starts from rest; dips to black are linear 6-8 f; no whips",
  "shake": "none (static shots: <0.3 % scale noise, 0 px handheld)",
  "forbidden": [
   "whip pan",
   "handheld shake",
   "zoom overshoot / bounce",
   "rotation / dutch roll",
   "3D orbit or multiplane parallax",
   "motion blur",
   "snap zooms",
   "moves faster than ~3.5 % scale per 10 f"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "black outline",
    "type": "border",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "3-4 px @720 (5-6 px @1080), pure black (luma 0-2)",
    "animated": "per frame (part of the art)",
    "measured": "luma profile across the hero's shirt edge f240 / f0"
   },
   {
    "name": "single hard cel shadow",
    "type": "grade",
    "order": "over",
    "blend": "multiply (look)",
    "opacity": "shirt 235 -> 170-180 luma (x0.75)",
    "size_or_scale": "one shadow band per form",
    "animated": "static",
    "measured": "row profiles on the shirt"
   },
   {
    "name": "painted background gradient",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "office wall luma 105 top -> 135 bottom; flat 78 top band; no horizontal falloff",
    "animated": "static",
    "measured": "row/column profiles f140, f290, f420"
   },
   {
    "name": "depth-of-field blur (inserts only)",
    "type": "DOF blur",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "rack focus: note sharpness 3400 -> 25, photo 10 -> 840 (Laplacian var) in 10 f",
    "animated": "per frame during the pull",
    "measured": "01_DECODE Laplacian variance"
   },
   {
    "name": "fade to black",
    "type": "grade",
    "order": "over",
    "blend": "normal",
    "opacity": "0 -> 1 linear",
    "size_or_scale": "6-8 f out / 3-6 f black / 6-8 f in",
    "animated": "per frame",
    "measured": "cuts.txt luma steps f83-89, f163-176"
   }
  ],
  "grade": {
   "black_point": "day shots p1 luma 18-21, night shots 1-4",
   "white_point": "p99 luma 236-252 (no blown 255 areas)",
   "saturation": "HSV S mean: office 32-40 (muted grey), commute 45, boss 99, night 87-123",
   "tint": "warm interiors (B-R -10 to -25), cool day/night exteriors (B-R +18 to +34); tired train reprise = same set-up darkened ~x0.55-0.85 with a warm shift (est, framing differs)",
   "contrast_curve": "clean, linear; no crushed blacks except at night, no lifted blacks"
  },
  "per_section": "no overlay layers change by beat; only the grade does: warm beige commute -> neutral grey office -> warm red boss room -> cyan/yellow insert with DOF -> day->night sky in the truck -> dim brown train -> navy night with orange windows",
  "forbidden": [
   "film grain / noise (flat-area high-pass std 0.00-0.10)",
   "paper or canvas texture",
   "vignette (flat rows constant edge to edge)",
   "light leaks, dust, scratches",
   "halftone, scanlines",
   "bloom/glow",
   "stickers, tape, doodles, borders/frames",
   "captions or text overlays"
  ]
 }
}
```

---

## Sunset Poster History
Flat geometric vector explainer in a three-colour dusk palette (crimson / orange / plum + cream), told as a fast "rise and fall" mini-history with VO and one keyword per scene.
**Best use case:** "What happened to ___?" stories — a job, object, trade or tradition that boomed, was made obsolete by a chain of causes, and survives in a changed form today (lighthouse keepers, milkmen, typewriters, switchboard operators, ice delivery).

### Story structure (51.7 s reference; decoded sections in brackets)
| Beat | Time | Share | Fill-in-the-blank template | Sections |
|---|---|---|---|---|
| Hook | 0.0–4.3 s | 8 % | "What happened to [SUBJECT]? Once a symbol of [PLACE/ERA], where did they go?" — symbol shot at dusk, then the symbol prop alone with the question | 1 |
| Setup | 4.3–17.2 s | 25 % | "In the [ERA], [ACTIVITY] was booming. [CUSTOMERS] needed to [TASK] from [A] to [B]. And [SUBJECT] were the ones who did it. Spending [LONG TIME] [HARD WORK]." — big year stamp → route on a map → time rolling | 2, 3, 4 |
| Conflict | 17.2–33.7 s | 32 % | "But by the [NEW ERA], things changed. [CAUSE 1] … Not to mention [CAUSE 2] made [OLD WAY] a thing of the past. And [CAUSE 3] meant [RESULT]. No [SUBJECT] needed." — new year stamp, then one shot per cause, ending on a verdict | 5, 6, 7, 8 |
| Turning point | 33.7–36.6 s | 6 % | "So, did [SUBJECT] disappear? Well, not exactly." — lonely symbol prop in an empty, desaturated scene | 9a |
| Resolution | 36.6–44.0 s | 14 % | "Today, [MODERN PEOPLE] still [SAME VERBS], but with [TOOL 1], [TOOL 2] and [TOOL 3] instead of [OLD TOOLS]." — bright modern scene, tools drive in, stacked list | 9b |
| Ending | 44.0–51.7 s | 15 % | "[THE OLD ERA] may be history, but [SUBJECT] are still here, just not the way [POP CULTURE] remembers them." — a history book closes, the symbol's shadow stays; 2.6 s music hold | 10 |

### Hook template (first 3 s)
- **Visual:** wide dusk poster — crimson sky, big orange sun disc on the horizon, plum hill with a tiny silhouette of the subject on the crest; at 1.2–1.5 s push into the crest and hard cut to the subject's symbol prop (e.g. a hanging sign with an icon) swinging into frame on a damped pendulum.
- **Text/voice:** VO asks "What happened to [SUBJECT]?" on frame 0; small plum kicker "What happened to" builds word-by-word, then the subject as huge cream serif caps on the VO word (0.67 s). Second line "Once a symbol of [X], where did they go?" with "Where did they go?" as a small caption under the prop.

### Narration
- **Mode:** VO (single male narrator, ~112 Hz) + keyword on-screen text (not subtitles).
- **Tone:** curious, friendly documentary; rhetorical questions at the open and at the twist; ends warm/wry.
- **Pace:** **202 WPM** (159 words ÷ 47.1 s of speech × 60) — fast, almost no gaps (longest pause 0.9 s).
- **Sentence length:** avg **10.6 words** (15 sentences; range 3–23). Short punches ("No [SUBJECT] needed." 3, "Well, not exactly." 3) after long causal sentences.
- **Register:** plain spoken English, connective words drive the arc ("But by…", "Not to mention…", "And…", "So, …", "Well, …", "Today, …").

### Animation style
- 2D flat vector with a 2.5D feel (cards and props tilt in perspective, long hard drop shadows, layered parallax planes).
- Flat fills, no outlines (except thin crimson grid lines and hairline page lines), fine film grain + soft colour gradient toward one edge.
- Medium-low detail: geometric silhouettes, poster composition, one strong prop per scene. Animated on ones at 24 fps (delivered in a 30 fps file).

### Character / protagonist treatment
- The protagonist is a **type, never a person**: faceless plum silhouettes (rider, profile with hat brim), or cream flat horse + tiny plum rider. No facial features except a single eye on animals.
- The protagonist is carried by a **recurring symbol** (hat): on the sign, tumbling in the desert, as a shadow over the closing book. Re-use one symbol across hook, twist and ending.

### Scene rhythm
- Average shot **3.2 s** (16 shots / 51.7 s), min 1.2 s, max 7.4 s. One sentence ≈ one shot.
- Hard cuts land 0–0.15 s before the first word of the next sentence; inside sections, scenes connect with designed moves (vertical push, panel wipe, crane reveal, light flood, page flip) and colour/shape rhymes (sun disc → fridge light → train sun; box → boxcar; hat → hat shadow).

### Motion principles
- **Easing:** ease-out for entrances (sun slide-in 16 f; field rise ≈26 f; book pull-back expo-out: 50 % of move in 5 f, 90 % in 24 f), ease-in-out for pushes (+9 % in 8 f), linear for walks and train travel.
- **Speed:** fast in, long hold. Most element entrances take 4–16 frames (0.13–0.5 s) and then hold under VO.
- **Overshoot:** none on text and camera; physical props only — hanging sign enters at −21° and swings +5.4° / −7.7° before settling at −2° (≈25 % overshoot, period ≈1.5 s); "Not Exactly." drops in with a small bounce.
- **Camera moves (measured, 720-px tracking, % of frame):** push +9 % over 8 f (era stamp), push +10 % over 6 f (fridge reveal), crane-up + push +8 % over ~10 f (train reveal), dolly-left ≈90 % of frame width over 108 f ease-out (calendar), pull-back −45 % expo-out over ~30 f (book page), slow settle drifts of 2–5 % on holds.
- Secondary motion everywhere: spur rowel spins, dashed route draws on, sparkles twinkle, steam puffs, dust rings expand.

### Character rig
- **Build: cut-out layers** (flat vector parts on pivots, no mesh, no redraw), tweened **on ones at 24 fps** (no twos, even on cycles). Props are single-pivot cut-outs driven by physics.
- **Parts (horse + rider):** barrel (bob + pitch ~±5° est), neck/head on withers (nose swings 72 px@720 → ~±10°), 4 two-segment legs (upper ±35°, lower fold to 90°, est), tail triangle flicking once per cycle, rider = rigid torso/head/hat parented to the saddle (<±4°), arm on shoulder.
- **Walk/canter cycle: 17 f @30 ≈ 0.57 s (~14 f @24)**, body bob 35 px@1280 (2.7 % of frame height) once per cycle; character stays in place, the world barely moves (~0.3 px/f).
- **Props:** hanging sign = damped pendulum (−21° → +5.4° / −7.7° → rest −2°, period 1.5 s, τ 0.8 s); spur rowel spins ~2.5°/frame (≈60°/s CCW); hat tumbles −36° → +8° over 25 f on an ease-out arc, no bounce, contact shadow grows; horse rears ~45° on hind hooves over 12 f as an exit gesture.
- **Acting:** faceless people, zero expression changes; at most one animal eye-lid half-blink (30 f). No squash/stretch, no overshoot on characters (props only). Cycles run right up to the cut.
- **Recipe for a new character:** side-profile flat silhouette from the Flow sheet → cut body, neck/head, 4×(upper+lower leg), tail, rider group → pivots at hips/shoulders/knees/withers/rump/saddle with overlapping rounded joints → 4-pose cycle over 14 f @24 → tween on ones → keep in place, let the camera travel.

### Camera rules
- **Default:** never dead still — hold drift +0.5 % per ~40 f or a ~0.2 px/f vertical slide. **Every move is ease-out** (fast start, long settle; measured with ECC tracking). No shake, no whips, no roll.
- **Era stamp:** push +12.3 % over 20 f @30 (LUT 0, .18, .43, .53, .69, .80, .85, .92, .95, .98, 1). **Prop reveal:** push +9.8 % in 6 f.
- **Time passing:** 3D dolly-left −570 px@720 (≈79 % width) + −17 % scale over 104 f, 50 % in ~20 f, 3 parallax planes, motion blur on the fast first 10 f.
- **Cause reveal:** crane-up multiplane — ground drops out, arches ~+30 %, rider ~+45 %, sky fixed, ~16 f ease-out (est; layers break tracking).
- **Pull-backs:** conflict −38.6 %/34 f, twist −23 %/26 f, book −46 %/26 f expo-out (34 % of the move in 2 f), music tail −13.4 %/60 f then still.
- **Across cuts:** energy is carried by layers (vertical push, panel wipe, light flood, page flip); a new shot starts its ease-out move within 0–4 f of the cut.
- **Forbidden:** handheld shake, whip pans, dutch roll, ease-in starts, dead holds > ~1 s, orbits.

### Textures and overlays
- **Flat fills first:** 4–5 palette colours, constant to ±1 level; no vignette (corners = centre), no outlines.
- **Edge gradient:** bottom ~25 % fades orange #EC9A46 → crimson #E03C42 on light shots; pale sand top→mid gradient in the twist.
- **Shadows:** hard plum extrusions/long drop shadows (2–4 % offset) under type, book, props; soft large-radius plum/navy shading (est 40–60 %, multiply) around props in the dark turn shot.
- **Grain:** very faint (high-pass sd 0.2–0.6 levels, at the compression floor), 1–2 px, per frame (est).
- **Dust specks:** 2–3 px orange-brown dots, ~280/frame, re-randomised every frame — only in the twist/sand shot; sparse elsewhere.
- **Light:** one solid light cone (fridge) that floods to 90 % as a transition; motion blur only on moves > 20 px/f (edge sharpness −17…−27 %).
- **Grade:** black = navy #020427 (luma 6), white = cream #FCD3A9 (luma 218), no pure black/white; mean saturation 0.71 (twist 0.43); warm tint; posterised 5-colour contrast, no curve.
- **Forbidden:** vignette, outlines, paper/halftone, scanlines, flares/bloom, bokeh, blurred text shadows.

### Typography (sizes on a 1080×1920 frame)
| Role | Closest Google font | Weight / case | Size | Colour |
|---|---|---|---|---|
| Hero word / title | EB Garamond (alt. Libre Caslon Text) | 700–800, ALL CAPS | cap ≈105–135 px (font ≈150–190 px), fitted to ~90 % width | cream #FCD3A9 on crimson, orange on crimson, crimson on orange, plum on cream |
| Giant year | Inter | 800, numerals | 1-line cap ≈285 px (font ≈400 px) with plum extruded shadow; or 2-line stacked ≈850 px | cream or orange |
| Scene title / subhead | Inter | 600–700, Title Case | ≈60 px, 2 lines centred | cream or crimson |
| Kicker / small label | Inter | 600, Title Case | ≈40–50 px | plum #4B173D or orange |
| Stacked list | Inter | 700, Title Case, stair-stepped indent | ≈45 px | plum |
- **In:** word-by-word fade + 10–15 px rise, one word every 4 f; hero caps fade from 40 % to 100 % in 4 f; years wipe up per digit pair (8 f); months roll like an odometer (4–6 f); lists letter-by-letter with tracking-in (≈1 letter/2 f); labels roll up from a mask.
- **Out:** fade over 4–8 f or carried out by the scene move (slide down, panel push).
- **Highlight:** no karaoke highlight; emphasis = size + serif caps for the one hero word per scene.

### Color palette (hex measured on pixels)
- **Primary:** crimson #E12D45 (skies, fields, props)
- **Secondary:** orange #EC9747 (sun, alternate backgrounds, light)
- **Accent:** cream #FCD3A9 (hero text, animals, light on floors) + deep navy #020427 for the darkest shadows
- **Background:** alternates crimson #E12D45 / orange #EC9747 / plum #4B173D scene by scene; muted crimson #D53742 for "the past" scenes; pale sand #F9D1A4 → #E7A054 for the empty twist scene
- **Text:** cream #FCD3A9 on dark/crimson, plum #4B173D on orange/sand
- **Arc:** hook crimson dusk → setup alternates crimson/plum/orange (warm, busy) → turn drops to navy + crimson → causes alternate orange, muted crimson, plum night → twist goes pale sand (the only desaturated, emptiest frame) → resolution back to full crimson/orange saturation → ending muted crimson "book" table.

### Transitions
- 9 hard cuts + 5 designed transitions (vertical push, split-panel wipe, crane-up reveal, light-flood match, page flip) = 14 → **≈16 per minute**.
- Hard cuts at sentence starts; designed transitions inside a beat to keep one idea flowing.

### Sound design
- **Music:** light, steady instrumental bed (western-tinged documentary feel by ear not verified), ≈7 dB under the VO; **112–118 BPM** (librosa beat/tempo estimate, onsets); no drops or builds measured — level stays flat, fades to −33 dB in the 2.6 s outro hold.
- **Build:** the story builds through VO pace and colour, not music.
- **SFX (inferred from high-frequency peaks near transitions, not confirmed by listening):** soft whoosh on the crest push-in/sign entry (~1.5–1.9 s), whoosh on the barbed-wire sun slide (~22.7 s), light-flood whoosh (~30.3 s), hat tumble (~33.9 s), book pull-back / page riffle (~44.2 s and ~45.0 s).

### Ideal length and aspect ratio
45–60 s, 9:16 vertical, 1080×1920 (reference delivered at 720×1280), 24 fps animation.

### Do's
1. Give every sentence its own poster-like shot with one keyword in big type and cut right before the next sentence starts.
2. Keep the 3-colour dusk palette strict (crimson / orange / plum + cream) and flip the background colour each shot so cuts read instantly.
3. Carry one symbol prop (hat-like icon) through hook, twist and ending, and rhyme shapes across shots (sun → light → wheel).

### Don'ts
1. Don't put full subtitles on screen — 1–3 words per scene only.
2. Don't draw faces, outlines or gradients-heavy rendering; no realistic textures beyond fine grain.
3. Don't let the camera sit dead still or overshoot — pushes and pull-backs are ease-out and end in a hold; bounce only on hanging/dropping props.


#### palette.json

```json
{
 "id": "sunset-poster-history",
 "name": "Sunset Poster History",
 "description": "Flat geometric vector explainer in a three-colour dusk palette (crimson / orange / plum + cream), told as a fast rise-and-fall mini-history with VO and one keyword per scene.",
 "best_use_case": "'What happened to ___?' stories: a job, object or tradition that boomed, was made obsolete by a chain of causes, and survives in a changed form today.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 4.3,
   "share_pct": 8,
   "template": "What happened to [SUBJECT]? Once a symbol of [PLACE/ERA], where did they go?",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 4.3,
   "end_s": 17.2,
   "share_pct": 25,
   "template": "In the [ERA], [ACTIVITY] was booming. [CUSTOMERS] needed to [TASK] from [A] to [B]. And [SUBJECT] were the ones who did it, spending [LONG TIME] [HARD WORK].",
   "decoded_sections": [
    2,
    3,
    4
   ]
  },
  {
   "beat": "conflict",
   "start_s": 17.2,
   "end_s": 33.7,
   "share_pct": 32,
   "template": "But by the [NEW ERA], things changed. [CAUSE 1]. Not to mention [CAUSE 2] made [OLD WAY] a thing of the past. And [CAUSE 3] meant [RESULT]. No [SUBJECT] needed.",
   "decoded_sections": [
    5,
    6,
    7,
    8
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 33.7,
   "end_s": 36.6,
   "share_pct": 6,
   "template": "So, did [SUBJECT] disappear? Well, not exactly.",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "resolution",
   "start_s": 36.6,
   "end_s": 44.0,
   "share_pct": 14,
   "template": "Today, [MODERN PEOPLE] still [SAME VERBS], but with [TOOL 1], [TOOL 2] and [TOOL 3] instead of [OLD TOOLS].",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "ending",
   "start_s": 44.0,
   "end_s": 51.7,
   "share_pct": 15,
   "template": "[THE OLD ERA] may be history, but [SUBJECT] are still here, just not the way [POP CULTURE] remembers them.",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Wide dusk poster: crimson sky, orange sun disc, plum hill with a tiny silhouette of the subject on the crest; push into the crest at 1.2-1.5 s, hard cut to the subject's symbol prop swinging in on a damped pendulum.",
  "text_or_voice": "VO asks 'What happened to [SUBJECT]?' at 0 s; small plum kicker builds word-by-word, then the subject in huge cream serif caps on the VO word (0.67 s); 'Where did they go?' as a small caption under the prop.",
  "duration_s": 3.0
 },
 "narration": {
  "mode": "VO + keyword on-screen text (no subtitles)",
  "tone": "curious, friendly documentary; rhetorical questions at hook and twist; warm, wry ending",
  "wpm": 202,
  "avg_sentence_words": 10.6,
  "language_register": "plain spoken English driven by connectives (But by / Not to mention / And / So / Well / Today)",
  "max_sentence_words": 23,
  "wpm_note": "202 = words / speech span (first word start to last word end), excluding the 2.6 s outro hold"
 },
 "animation_style": {
  "dimension": "2D flat with 2.5D perspective cards and parallax planes",
  "look": "flat fills, no outlines, long hard drop shadows, fine film grain, soft edge gradient",
  "detail_level": "medium-low: geometric silhouettes, one strong prop per scene",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 24,
   "frame_unit": "all frame counts in motion/typography are 24 fps animation frames (1 f = 41.7 ms)"
  },
  "ambient_decor": "small cream/orange triangle sparkles and tiny cacti-type props scattered in skies and fields, twinkling; keep 3-8 per frame"
 },
 "protagonist": {
  "treatment": "faceless type, never a person: plum silhouettes or cream flat figure with tiny plum rider",
  "notes": "carried by one recurring symbol prop (hat) in hook, twist and ending; animals get a single eye, people get no features"
 },
 "scene_rhythm": {
  "avg_scene_s": 3.23,
  "min_scene_s": 1.17,
  "max_scene_s": 7.37,
  "connection": "hard cuts 0-0.15 s before each new sentence; designed in-beat moves (vertical push, panel wipe, crane reveal, light flood, page flip) and colour/shape rhymes",
  "cut_exceptions": "hook cuts at sentence 2 start (push-in fills the gap); 'So, did X disappear? Well, not exactly.' stays ONE shot (text drops in, no cut); 3-word verdict ('No X needed.') may run ~1 s"
 },
 "motion": {
  "easing": [
   "ease-out entrances (expo-out: 50% in 5 f, 90% in 24 f)",
   "ease-in-out pushes",
   "linear walks and travel",
   "damped pendulum on hanging props"
  ],
  "speed": "fast in (4-16 frames), long hold under VO",
  "overshoot_pct": 25,
  "camera_moves": [
   {
    "type": "push-in",
    "amount": "+9%",
    "frames": 8,
    "curve": "ease-in-out"
   },
   {
    "type": "push-in",
    "amount": "+10%",
    "frames": 6,
    "curve": "ease-out"
   },
   {
    "type": "crane-up + push",
    "amount": "+8%",
    "frames": 10,
    "curve": "ease-out"
   },
   {
    "type": "dolly-left",
    "amount": "~90% of frame width",
    "frames": 108,
    "curve": "ease-out (50% in 25 f)"
   },
   {
    "type": "pull-back",
    "amount": "-45%",
    "frames": 30,
    "curve": "expo-out"
   },
   {
    "type": "settle drift",
    "amount": "2-5%",
    "frames": 60,
    "curve": "linear"
   }
  ]
 },
 "typography": {
  "fonts": [
   {
    "role": "hero word / title",
    "family": "EB Garamond (alt. Libre Caslon Text)",
    "weight": "700-800",
    "case": "upper",
    "size_px": 170,
    "position": "upper third (baseline ~20-40% of frame height), one per scene, fitted to <=90% width"
   },
   {
    "role": "giant year",
    "family": "Inter",
    "weight": "800",
    "case": "numerals",
    "size_px": 400,
    "fit_to_width_pct": 86,
    "layout": "1 line for 4 characters; decades like '1950s' fit to 86% width (font shrinks to ~260 px) or stack 2 lines (19 / 50s) at ~850 px block height",
    "shadow": "plum extrusion down-right, ~6% of font size, hard edged"
   },
   {
    "role": "scene title / subhead",
    "family": "Inter",
    "weight": "600-700",
    "case": "title",
    "size_px": 60
   },
   {
    "role": "kicker / small label",
    "family": "Inter",
    "weight": "600",
    "case": "title",
    "size_px": 45
   },
   {
    "role": "stacked list",
    "family": "Inter",
    "weight": "700",
    "case": "title",
    "size_px": 45
   }
  ],
  "in_anim": "word-by-word fade + 10-15 px rise every 4 f; hero caps fade 40->100% in 4 f; years wipe up per digit pair; months roll like an odometer; lists letter-by-letter with tracking-in",
  "out_anim": "fade 4-8 f or carried out by the scene move",
  "highlight": "none; emphasis = one hero word per scene in serif caps",
  "hanging_prop_pendulum": {
   "enter_deg": -21,
   "rest_deg": -2,
   "period_s": 1.5,
   "decay_tau_s": 0.8,
   "note": "first swing peak +5.4, second -7.7 as measured; tau 0.8 s reproduces the first peak"
  }
 },
 "colors": {
  "primary": "#E12D45",
  "secondary": "#EC9747",
  "accent": "#FCD3A9",
  "background": "#4B173D",
  "text": "#FCD3A9",
  "arc": [
   {
    "beat": "hook",
    "shift": "crimson dusk sky, orange sun, plum hill; then orange"
   },
   {
    "beat": "setup",
    "shift": "alternates crimson / plum / orange, warm and busy"
   },
   {
    "beat": "conflict",
    "shift": "drops to navy #020427 + crimson at the turn, then orange, muted crimson #D53742, plum night"
   },
   {
    "beat": "turning_point",
    "shift": "pale sand #F9D1A4 -> #E7A054, the only desaturated, empty scene"
   },
   {
    "beat": "resolution",
    "shift": "back to full-saturation crimson field + orange sky"
   },
   {
    "beat": "ending",
    "shift": "muted crimson #D53742 table, cream page, plum shadows"
   }
  ],
  "turning_point_luma": "the turning_point beat is the BRIGHTEST and least saturated beat (pale sand); the darkest frame is the era turn at conflict start ('But by the [NEW ERA]', navy #020427). Do not test 'turn is darkest' on the turning_point beat."
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 9
   },
   {
    "type": "vertical push",
    "count": 1
   },
   {
    "type": "split-panel wipe",
    "count": 1
   },
   {
    "type": "crane-up reveal",
    "count": 1
   },
   {
    "type": "light-flood match",
    "count": 1
   },
   {
    "type": "page flip",
    "count": 1
   }
  ],
  "per_minute": 16.3,
  "placement": {
   "vertical push": "setup, era-year shot -> route/map shot",
   "split-panel wipe": "conflict, cause 1 -> cause 2",
   "crane-up reveal": "conflict, cause 2 -> cause 3",
   "light-flood match": "turning point -> resolution (or inside a cause shot)",
   "page flip": "ending, open book -> closed book with symbol shadow",
   "hard cut": "every other sentence start"
  }
 },
 "sound": {
  "music": "light steady instrumental bed about 7 dB under VO, no drops; fades in the 2.6 s outro hold",
  "bpm_range": [
   112,
   118
  ],
  "build": "flat music level; build carried by VO pace and colour changes",
  "sfx": [
   {
    "sfx": "whoosh (inferred)",
    "hits_on": "1.5-1.9 s crest push / sign entry"
   },
   {
    "sfx": "whoosh (inferred)",
    "hits_on": "22.7 s sun slide-in"
   },
   {
    "sfx": "whoosh (inferred)",
    "hits_on": "30.3 s light flood"
   },
   {
    "sfx": "tumble/swish (inferred)",
    "hits_on": "33.9 s hat falls"
   },
   {
    "sfx": "page riffle (inferred)",
    "hits_on": "44.2-45.0 s book pull-back and flip"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   45,
   60
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Give every sentence its own poster-like shot with one keyword in big type; cut right before the next sentence starts.",
  "Keep the strict dusk palette (crimson / orange / plum + cream) and flip the background colour each shot.",
  "Carry one symbol prop through hook, twist and ending and rhyme shapes across shots."
 ],
 "donts": [
  "Don't put full subtitles on screen: 1-3 words per scene only.",
  "Don't draw faces, outlines or realistic textures beyond fine grain.",
  "Don't leave the camera dead still or overshoot it; bounce only on hanging or dropping props."
 ],
 "source": {
  "rank": 4,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShwt3brEN5QTfvYLVynzTRwVeETIPKuanozL8C0FFsQza7ty/",
  "decoded_from": "r04/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/22/cb/5a/22cb5aae924c6f6dfb47efe80a91bb0e_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "build": "cut-out layers (flat vector parts on pivots, 2D; no mesh deformation, no cel redraw). Props are separate cut-outs on single pivots.",
  "measured_on": "ref f583-670 (plum rider on horse, walk/canter), f46-128 (hanging sign), f1011-1060 (hat tumble), f540-582 (spur rowel), f744-830 (cow head + eye), f188-212 (horse rear)",
  "parts": [
   {
    "part": "horse body (barrel)",
    "pivot": "centre of barrel",
    "moves": "rotate + translate Y",
    "range": "bob 35 px@1280 (2.7 % of frame height) peak-to-peak once per cycle; pitch ~±5 deg (est)",
    "notes": "one solid plum shape with a rounded rump; rider is parented to it"
   },
   {
    "part": "horse neck + head",
    "pivot": "withers (neck base)",
    "moves": "rotate",
    "range": "nose tip swings 72 px@720 horizontally per cycle -> ~±10 deg (est from 200 px neck)",
    "notes": "angular wedge head, no eye on silhouettes at this scale; nods in phase with the bob"
   },
   {
    "part": "legs (4)",
    "pivot": "hip/shoulder, then knee/hock",
    "moves": "rotate (2-segment chain: upper leg + lower leg with small hoof wedge)",
    "range": "upper leg ±35 deg, lower leg 0-90 deg fold (est from frames f600-617)",
    "notes": "straight-edged tapered limbs, diagonal pairs opposite phase; no squash"
   },
   {
    "part": "tail",
    "pivot": "rump",
    "moves": "rotate + swap (2-3 angled triangle drawings)",
    "range": "±15 deg (est)",
    "notes": "separate spiky triangle, flicks once per cycle (tail min-x jumps 34 px@720 every cycle)"
   },
   {
    "part": "rider torso + head + hat",
    "pivot": "saddle (hip)",
    "moves": "rotate small",
    "range": "<±4 deg (est); rides the body bob 1:1",
    "notes": "rigid silhouette, faceless; hat is part of the head layer"
   },
   {
    "part": "rider arm",
    "pivot": "shoulder",
    "moves": "rotate",
    "range": "±10 deg (est)",
    "notes": "short block holding reins, hidden mostly behind neck"
   },
   {
    "part": "hanging sign (prop)",
    "pivot": "two chain tops on the overhead bar",
    "moves": "rotate (damped pendulum) + bar translate",
    "range": "enters -21 deg, peaks +5.4 / -7.7 deg, rests -2 deg",
    "notes": "see typography.hanging_prop_pendulum: period 1.5 s, tau 0.8 s; chains are rigid straight lines"
   },
   {
    "part": "spur rowel (prop)",
    "pivot": "wheel centre",
    "moves": "rotate continuous",
    "range": "~2.5 deg per unique frame (~60 deg/s) counter-clockwise, measured f556-575",
    "notes": "spins under the hold; secondary motion"
   },
   {
    "part": "hat (symbol prop)",
    "pivot": "crown centre",
    "moves": "translate on arc + rotate",
    "range": "from -36 deg to +8 deg over 25 f while falling ~500 px down-left, ease-out; lands with no bounce",
    "notes": "navy contact shadow scales up under it as it lands (f1011-1048)"
   },
   {
    "part": "animal eye (cow)",
    "pivot": "eye centre",
    "moves": "lid mask slides down (swap/mask)",
    "range": "open half-disc -> half closed over ~30 f (f800-830)",
    "notes": "only feature allowed on any figure; single yellow/orange eye"
   },
   {
    "part": "cream horse (era shot)",
    "pivot": "hind hooves",
    "moves": "rotate",
    "range": "rear-up ~45 deg (est) over 12 f (f200-212)",
    "notes": "exit gesture before the vertical push transition"
   }
  ],
  "pose_method": "in-betweened (smooth tweens between key poses, no held drawings); characters loop cycles, props use procedural physics (pendulum, spin)",
  "frame_rate": {
   "unique_fps": 24,
   "on": "ones (one duplicate every 5th frame in the 30 fps file = 24 fps pulled up; no twos stepping anywhere, incl. walk cycle)"
  },
  "cycles": [
   {
    "name": "horse walk/canter (in place, world almost static)",
    "period_frames": "17 f @30 = 0.57 s (~14 f @24), measured by mask self-similarity f596-628",
    "amplitude": "body bob 35 px@1280 p-p; nose 72 px@720 p-p; horse drifts forward only ~0.3 px/frame"
   },
   {
    "name": "tiny rider gallop on hill crest (hook)",
    "period_frames": "est 12-16 f @30 (too small to measure; hill push masks it)",
    "amplitude": "est"
   },
   {
    "name": "spur rowel spin",
    "period_frames": "~150 f @24 per revolution",
    "amplitude": "continuous"
   },
   {
    "name": "sparkle twinkle",
    "period_frames": "~20 f @30 (f716-736)",
    "amplitude": "scale 0 -> 1 -> 0, 4-point star"
   },
   {
    "name": "blink",
    "period_frames": "single slow half-blink 30 f (cow f800-830), not a loop",
    "amplitude": "lid to 50 %"
   }
  ],
  "acting": {
   "expression_changes": "none on people (faceless); one eye-lid change on an animal per video at most",
   "hold_frames_before_cut": "characters keep cycling right up to the cut (no freeze); props hold at rest 0.5-1.5 s before the cut",
   "overshoot_pct": "0 on characters; props only: pendulum first swing back 26 % of entry angle (+5.4 of -21), drop-in text small bounce",
   "squash_stretch": "none (rigid cut-out parts)"
  },
  "secondary": [
   "tail flick once per cycle",
   "horse neck nod in phase with body bob",
   "spur rowel spin",
   "dust rings expand (plum -> cream outline, f188-204)",
   "steam puffs from train funnel",
   "4-point sparkles twinkle",
   "hat contact shadow grows on landing",
   "fridge door swing reveals light cone"
  ],
  "prop_attach": "props are separate cut-out layers parented to one pivot (sign -> bar, rowel -> boot, hat -> head layer or free when falling); characters ride vehicles/animals by parenting the whole rider group to the mount's body",
  "rig_recipe": "1) From the Flow character sheet take a SIDE-PROFILE flat silhouette (single plum or cream fill, no outline, no face). 2) Cut into layers: body/barrel, neck+head, 4 x (upper leg, lower leg+hoof), tail, rider torso+head+hat, rider arm. 3) Set pivots: hips/shoulders on the body, knees mid-leg, neck at withers, tail at rump, rider at saddle. Hide joints by overlapping rounded ends in the same fill colour. 4) Key a 4-pose cycle over 14 frames @24 (contact, down, passing, up), diagonal leg pairs opposite, upper leg ±35 deg, lower leg fold up to 90 deg; body bobs 2.7 % of frame height once per cycle with the neck nodding ±10 deg; tail flicks once per cycle. 5) Tween on ones at 24 fps, linear-ish (sine) in the cycle, no holds. 6) Keep the character in place; move the world very slowly (or not at all) and let the camera do the travelling. 7) Props: one pivot each, physics only (damped pendulum tau 0.8 s, constant spin ~60 deg/s, ease-out falls). 8) Animals may get one eye; people never get features."
 },
 "camera_rules": {
  "default": "never dead still: on holds a very slow drift, either push +0.5 % per ~40 f (f150-190) or vertical slide ~0.2 px/frame (f1130-1205); all bigger moves are ease-OUT (fast start, long settle), measured with ECC affine tracking on 180x320 frames",
  "by_shot_type": [
   {
    "shot_type": "era stamp / giant year",
    "move": "push-in (scale)",
    "amount": "+12.3 %",
    "frames": "20 @30 (f132-152)",
    "curve_lut_2f": [
     0,
     0.18,
     0.43,
     0.53,
     0.69,
     0.8,
     0.85,
     0.92,
     0.95,
     0.98,
     1.0
    ],
    "anchor": "frame centre, slight lift (-10 px@1280)",
    "trigger": "right after the year lands on its VO word",
    "motion_blur": "none (move is slow enough)",
    "depth_layers": "1 (flat poster)"
   },
   {
    "shot_type": "reveal / object pops (fridge)",
    "move": "push-in",
    "amount": "+9.8 %",
    "frames": "6 @30 (f844-850)",
    "curve_lut_2f": [
     0,
     0.56,
     0.74,
     1.0
    ],
    "anchor": "the prop",
    "trigger": "prop pop-in",
    "motion_blur": "none",
    "depth_layers": "1"
   },
   {
    "shot_type": "time passing (calendar world)",
    "move": "tracked dolly/pan left with slight pull-out",
    "amount": "-570 px@720 (79 % frame width) + scale -17 %",
    "frames": "104 @30 (f408-512)",
    "curve_lut_2f": [
     0,
     0.07,
     0.17,
     0.25,
     0.29,
     0.35,
     0.37,
     0.42,
     0.47,
     0.49,
     0.52,
     0.54,
     0.57,
     0.6,
     0.61,
     0.64,
     0.65,
     0.67,
     0.68,
     0.69,
     0.7,
     0.71,
     0.72,
     0.73,
     0.74,
     0.74,
     0.75,
     0.75,
     0.76,
     0.76,
     0.76,
     0.77,
     0.77,
     0.78,
     0.78,
     0.78,
     0.79,
     0.79,
     0.8,
     0.8,
     0.81,
     0.82,
     0.82,
     0.83,
     0.83,
     0.85,
     0.87,
     0.88,
     0.9,
     0.91,
     0.94,
     0.98,
     1.0
    ],
    "anchor": "scene centre, 3D world with foreground pillars",
    "trigger": "enters on the previous wipe, months roll on VO",
    "motion_blur": "yes on the first ~10 f (edge sharpness -25 %)",
    "depth_layers": "3 (pillars near, calendar grid mid, header far) - parallax"
   },
   {
    "shot_type": "cause reveal (crane-up multiplane)",
    "move": "crane up + multiplane push: ground plane drops out of frame, mid (arches) scales ~+30 %, near (rider) ~+45 %, sky decor stays",
    "amount": "est from frames (ECC fails on layers)",
    "frames": "~16 @30 (f626-642), ease-out",
    "curve_lut_2f": "est ease-out 0,0.25,0.55,0.75,0.88,0.95,1",
    "anchor": "rider",
    "trigger": "VO mid-sentence ('cutting the need') to reveal the cause object above",
    "motion_blur": "mild (sharpness -17 % at peak)",
    "depth_layers": "4 (sky+clouds, train/arches, rider, ground)"
   },
   {
    "shot_type": "conflict close-up (sun shrink / pull-back)",
    "move": "pull-back",
    "amount": "-38.6 %",
    "frames": "34 @30 (f744-778)",
    "curve_lut_2f": [
     0,
     0.29,
     0.37,
     0.46,
     0.51,
     0.62,
     0.75,
     0.8,
     0.87,
     0.89,
     0.92,
     0.95,
     0.96,
     0.97,
     0.98,
     0.99,
     1.0,
     1.0
    ],
    "anchor": "drifts right/down (+260 px x) as new foreground (post, cow) enters",
    "trigger": "foreground object wipes in",
    "motion_blur": "none",
    "depth_layers": "3 (sun, wire, post/cow)"
   },
   {
    "shot_type": "twist (lone symbol in sand)",
    "move": "pull-back + rise",
    "amount": "-23 %",
    "frames": "26 @30 (f1060-1086)",
    "curve_lut_2f": [
     0,
     0.17,
     0.3,
     0.58,
     0.77,
     0.83,
     0.9,
     0.93,
     0.96,
     0.98,
     0.99,
     0.99,
     1.0,
     1.0
    ],
    "anchor": "the symbol prop",
    "trigger": "answer text ('Not Exactly.') drops in",
    "motion_blur": "none",
    "depth_layers": "2 (dunes, hat)"
   },
   {
    "shot_type": "ending (book page)",
    "move": "pull-back (expo-out)",
    "amount": "-46 %",
    "frames": "26 @30 (f1320-1346)",
    "curve_lut_2f": [
     0,
     0.34,
     0.56,
     0.63,
     0.72,
     0.79,
     0.82,
     0.86,
     0.88,
     0.92,
     0.94,
     0.95,
     0.98,
     1.0
    ],
    "anchor": "page centre, drifts +180 px x / +275 px y",
    "trigger": "cut on the first word of the closing sentence",
    "motion_blur": "none",
    "depth_layers": "2 (table, book)"
   },
   {
    "shot_type": "music-only tail hold",
    "move": "slow pull-back",
    "amount": "-13.4 %",
    "frames": "60 @30 (f1471-1531) then still",
    "curve_lut_2f": [
     0,
     0.09,
     0.24,
     0.31,
     0.42,
     0.52,
     0.56,
     0.63,
     0.66,
     0.71,
     0.76,
     0.78,
     0.82,
     0.83,
     0.86,
     0.89,
     0.9,
     0.92,
     0.93,
     0.94,
     0.96,
     0.96,
     0.97,
     0.98,
     0.99,
     0.99,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "closed book",
    "trigger": "VO ends",
    "motion_blur": "none",
    "depth_layers": "2"
   },
   {
    "shot_type": "modern answer (field rise)",
    "move": "tilt-up / ground plane rises from bottom",
    "amount": "field rises ~45 % of frame height (est)",
    "frames": "~26 @30 (f1099-1125) ease-out",
    "curve_lut_2f": "est ease-out",
    "anchor": "horizon",
    "trigger": "hard cut on 'Today'",
    "motion_blur": "yes first 3 f (sharpness -27 %)",
    "depth_layers": "3 (sky, field, props)"
   }
  ],
  "transitions_camera": "speed is carried into the next shot as layer movement, not camera whips: vertical push (scene slides down 8 f, next card rises from bottom), panel wipe (leftward energy continues as the calendar dolly-left), light flood, page flip. Hard cuts land on a static-start frame and the new shot begins its ease-out move within 0-4 f.",
  "shake": "none (frame-to-frame residual <1 px on holds)",
  "forbidden": [
   "handheld shake",
   "whip pans with blur streaks",
   "rotation/dutch roll of the camera",
   "ease-in starts (moves never accelerate from rest; all ease-out)",
   "dead-still holds longer than ~1 s",
   "orbit/3D camera around a character"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "flat colour fills",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "whole frame, 4-5 palette colours",
    "animated": "static",
    "measured": "strip samples: sky/field constant to ±1 level across the frame"
   },
   {
    "name": "edge colour gradient",
    "type": "grade",
    "order": "over",
    "blend": "normal (gradient fill on the background layer)",
    "opacity": "0->100 %",
    "size_or_scale": "bottom ~25 % of frame, orange #EC9A46 -> crimson #E03C42 (sign shot f60: y 960->1248 rgb 236,153,71 -> 224,60,66); pale sand top->mid gradient in twist",
    "animated": "static",
    "measured": "vertical RGB strip profiles"
   },
   {
    "name": "soft blurred shadow/shade",
    "type": "glow",
    "order": "over",
    "blend": "multiply (est)",
    "opacity": "est 40-60 %",
    "size_or_scale": "large radius (~40-80 px@720) dark plum/navy shading around props (spur, boot)",
    "animated": "static",
    "measured": "visual crop f560"
   },
   {
    "name": "long hard drop shadows / extrusions",
    "type": "border",
    "order": "under the object",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "plum offset 2-4 % of object size (year numerals, book, hat shadow)",
    "animated": "static (shadow grows with landing props)",
    "measured": "frames f190, f1390"
   },
   {
    "name": "film grain",
    "type": "grain",
    "order": "over",
    "blend": "overlay",
    "opacity": "very faint: high-pass sd 0.2-0.6 levels (8-bit) on flat areas, at the compression floor",
    "size_or_scale": "1-2 px",
    "animated": "per unique frame (est; temporal residual correlation 0.6-0.99, compression-dominated)",
    "measured": "64x64 flat patches, high-pass sigma 3"
   },
   {
    "name": "dust specks",
    "type": "dust",
    "order": "over",
    "blend": "normal",
    "opacity": "~70 %, colour orange-brown on sand",
    "size_or_scale": "2-3 px@720 dots, ~20 per 256x256 px (≈ 280 per frame) in the twist sand shot; sparse (10-50 per frame) elsewhere",
    "animated": "per frame / on ones (positions re-randomised; consecutive-frame overlap ~0)",
    "measured": "blackhat blob count on flat areas, f1020-1027"
   },
   {
    "name": "light cone / glow",
    "type": "light leak",
    "order": "over",
    "blend": "screen (est)",
    "opacity": "cone solid orange #EC9A46, floor light cream #FCD3A9",
    "size_or_scale": "one shot (fridge) floods to 90 % of frame as a transition",
    "animated": "door swing f856-872, flood f908-916",
    "measured": "decode + frames"
   },
   {
    "name": "motion blur",
    "type": "DOF blur",
    "order": "over",
    "blend": "normal",
    "opacity": "-",
    "size_or_scale": "directional on moves >20 px/frame only",
    "animated": "per frame",
    "measured": "99.5th pct Sobel magnitude drops 17-27 % during fast moves (f410, f634, f1100)"
   }
  ],
  "grade": {
   "black_point": "navy #020427 (luma ~6); p0.1 luma 6, no pure black elsewhere",
   "white_point": "cream #FCD3A9 (luma ~218, p99.9 223); no pure white",
   "saturation": "very high: mean HSV S 0.71 (0.43 twist sand shot - 0.84)",
   "tint": "warm (red channel dominates, blue max 233); dusk crimson/orange",
   "contrast_curve": "flat graphic: hard 5-colour posterisation, no midtone curve; contrast comes from plum/navy vs orange/cream"
  },
  "per_section": "hook/setup/conflict: flat fills + bottom gradient + faint grain; turn (1900s): navy darkness with soft blurred plum shading; twist: desaturated pale sand gradient + animated dust specks (the only textured shot); ending: muted crimson #D43642 table, flat, long shadows",
  "forbidden": [
   "vignette (corners measured equal to centre)",
   "outlines/strokes on figures",
   "heavy paper or halftone textures",
   "scanlines/VHS",
   "lens flares, bloom halos",
   "photographic DOF bokeh",
   "pure white or pure black",
   "drop-shadow blur on text (text shadows are hard extrusions)"
  ]
 }
}
```

---

## Silent Twist Short

**One line:** a wordless 2D cartoon micro-story in about 30 s. A character sets out to do something bad, finds three things that make them change their mind, and does the opposite. It is told only through expressions, held poses and inserts of objects, with music and SFX.
**Best use case:** heartwarming or ironic "turn-around" stories with one character and one location: a thief, bully, inspector or rival who sees the other side and changes, and the twist is an act of kindness. It works in any language because it has no words.

### Story structure (measured on the reference, 31.3 s)
| Beat | Time (s) | Share | Decoded § | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.00–3.77 | 12 % | 1 | A [villain-type character] sneaks up to [the door / gate of a target] at [night], with [a sign of their intent]. |
| Setup | 3.77–11.27 | 24 % | 2, 3 | They get in, freeze in a shock pose, and we see through their eyes that [the target place] is [poor / sad / bare]: [3 details of lack]. |
| Conflict | 11.27–21.27 | 32 % | 4, 5, 6, 7 | They go for [object 1] → it is [broken / worthless] → [panic close-up]. They try [object 2] → [nothing worth taking] → [comic detail cut-in: e.g. a spider, dust, a fly]. |
| Turning point | 21.27–26.20 | 16 % | 8 | [Object 3] is the last straw (e.g. [a single worn everyday item]) → "???" spiral → the first tear. |
| Resolution | 26.20–28.57 | 8 % | 9 | Crying, they take [their own valuable] out and leave it [next to the sleeping owner's everyday item]. |
| Ending | 28.57–31.30 | 9 % | 10 | A held wide shot: [the character] alone [on a roof / bench], looking over [the town at night]. Hard cut to black. No CTA. |

### Hook template (first 3 s)
Visual: a locked-off wide night shot of [target building/door]. The character enters from the frame edge in a crouched tiptoe walk (≈13 fps), and there is one comic sky detail (e.g. [a sleeping moon], [a cat], [a sign]). Warm window light on blue night.
Text/voice: none. Sneaky staccato music starts on frame 0, with a hit roughly every 0.55 s.

### Narration
- Mode: **no VO, no captions.** The only "dialogue" is non-verbal character sounds: a scream, a mumble, "Huh!", "Hah?". These come in at 3 points: §5, §6–7 and §8.
- Tone: comic-pathetic, turning bittersweet.
- Pace: **0 WPM** (no speech). Whisper returned 13 "words", but they are hallucinations over music and grunts and do not count. Average sentence length: n/a (0).
- Register: wordless and universal. Symbols (z z z, sweat drops, "?", tears) do the work that words would do.

### Animation style
- 2D cartoon with thick dark outlines. Characters are flat cel colours. Backgrounds are softly painted and lit (night exteriors and warm interiors), and some close-ups sit on flat grey or white cards.
- Detail level: rich backgrounds in the wides; plain flat backgrounds in the emotional close-ups (§5 #d9d7d6, §9 #373132).
- Frame rate: 30 fps container, **≈12.8 unique fps** on average. It is held-pose animation, not on twos: shots range from 1.5 to 30 unique fps.

### Character / protagonist treatment
A single silent protagonist with an iconic, high-contrast silhouette: a mostly black body against a white face, which reads at thumbnail size. They have oversized round eyes with dot pupils, and all acting goes through the eyes, brows and mouth. Emotions are shown with cartoon symbols: sweat beads, tear streams, a "?" spiral, "z z z". The victim is never shown up close (a sleeping shape in the background, a hand at most). The audience stays with the protagonist's point of view. Design your own character; do not reuse the reference's.

### Scene rhythm
- **Average shot length 2.41 s** (13 shots in 31.3 s). Min 0.63 s (object insert), max 5.27 s (entry).
- Shape: long establishing shots (3.8 s, 5.3 s), then a fast middle that cuts every 0.6–2.0 s around the objects, then a slow held coda (2.7 s).
- Shots connect by eyeline (look → POV/OTS), object match (socket → phone), cause → reaction (screen → face), axial cut-in on the same set (×1.97), and a shared element (cobweb, tears).

### Motion principles
- **Camera locked off** in 12 of 13 shots (measured scale 0.994–1.001, drift ≤ 5 px).
- One **linear POV pan**: content slides 37.5 % of the frame width over 66 f (4.1 px/f at 720 w = 6.1 px/f at 1080 w). No ease-in or ease-out, and a slight scale of 0.991.
- One **axial cut-in ×1.97** in place of a zoom.
- **Pose pops**: hold the drawing, then snap to an extreme expression with no in-betweens (3 pops: 8.80 s, 15.77 s, 23.70 s). No overshoot was measured (0 %).
- Secondary loops keep holds alive: sweat trembling at ~23 unique fps, a spider bob, cigarette smoke, tears falling. Object moves (a door swing of ~30 f, a drawer slide of ~32 f) are simple ease-out.

### Character rig
- **Build: image-to-video, not a rig.** Painted key stills are animated as AI clips at 24 fps, then padded to 30 fps by duplicating a frame about every 5th frame (measured dup spacing 4/5/6 f). Holds are freeze frames (10–21 f), and inserts are single stills (phone: 1 frame for 19 f). Per-frame change stays local (0.4–1.9 % of pixels) while the background does not move.
- **Pose pops are still swaps on the same plate**: f711 swaps the whole figure in 1 frame (12 % of pixels, background scale 1.000, 0 change 3 f either side). f264 snaps over 3 frames (8.6/11.3/6.6 %). No in-betweens, 0 % overshoot, no squash/stretch. Hold ≥ 6 f after a pop.
- **Acting parts**: the eyes swap from a mask slit to huge round discs; brows and mouth are swaps; sweat drops multiply after each pop; a tear forms at f752 and runs f756–785. Props are painted into the hand and move with it.
- **Walk**: crouched tiptoe, +1.8 px/f @720 (2.7 @1080), bob 13.5 px @720, about one step per music beat (~16.5 f, est). Close-up tremble at 24 fps; sobbing ~10–11 f period (est). No blinks.
- **Recipe**: character sheet → one key still per pose on the final plate → i2v at 24 fps with small motion only and a static camera → duplicate frames to 30 fps → hard swap for pops → freeze between actions. Fallback: cut-out swaps with the same timing.

### Camera rules
- **Default: locked off.** On 10 shots, first→last affine gives scale 0.994–1.0007 and |t| ≤ 2.4 px @720. Mean frame-to-frame shift ≤ 0.53 px. No shake.
- **One POV/OTS pan** (f271–337, 66 f): content slides −243 to −266 px @720 (34–37 % of width), scale 0.991. Curve LUT (10 % steps) 0, .09, .17, .28, .39, .51, .62, .73, .81, .89, 1: near-linear. The foreground head silhouette is anchored bottom-left. Ends on the object the next insert opens on.
- **Scale changes are made by cutting**: reverse angle, OTS, axial cut-in ×1.97. Hard cuts carry no speed.
- **Forbidden**: zooms/push-ins, whips, handheld, parallax dolly, dutch tilt, speed ramps, more than one move per video.

### Textures and overlays
- **All texture is baked into painted plates**. Flat-area high-pass std is 0.3–0.95 luma. Lamp/window glow #d09b5d and the light falloff are painted in (edge/centre luma 0.34–0.47 on night/dim shots).
- **Flat cards have no texture**: panic card #d9d7d6 (corners 216–218, std 0.03); sorrow card luma 50–54, flat. Neither has a vignette.
- **Over layers**: blue-teal phone-screen glow on the face (f364–376); white doodle "?" glyphs (~33 px @1080); outlines ~12 px @1080 in close-ups, ~6 px in mediums, 1–5 px @720 in painted wides.
- **Grade**: blacks p1 0–4, whites p99 94–250 by shot. Saturation goes 174 (night) → 119 (interior) → 18–27 (cards/wardrobe) → 112 (cash insert) → 90 (coda). Tint R−B goes −23 → +14 → 0 → −8.
- **Forbidden**: animated grain (a held 19-f insert has 0 change), overlay vignettes, light leaks, dust, scanlines, halftone, bloom, DOF blur, borders, stickers.

### Typography
- None in the reference. The only marks are **hand-drawn "?" glyphs**, white, rounded marker strokes, ≈33 px tall on a 1080×1920 frame (22 px at 720 w). They appear one every 2–3 frames along a curling path toward the head (12 glyphs in 24 f). There is no out animation; they disappear on the next pose.
- Closest free font for such symbols: **Patrick Hand** (or Gochi Hand), 400, about 33–48 px. Keep any on-screen words at 0; if a platform forces a title, put it outside the story frames.
- Highlighting: none.

### Color palette (hex measured from frames)
| Role | Hex | Where |
|---|---|---|
| Primary (night) | #08173b | night sky / exterior (with #070b1b shadow) |
| Secondary (interior) | #725c4f / #38200e | warm beige walls, brown wood floors |
| Accent (warm light) | #d09b5d | lit windows, lamps — "home" warmth |
| Accent 2 (object pop) | #e79228 | the key prop's colour tag (rubber bands on the phone); screen blue #2057a9 |
| Background (emotion cards) | #d9d7d6 (panic) · #373132 (sorrow) | flat close-up backdrops |
| Character | #0c090b body / #ded7d4–#f9f8f6 face | |
| Text / symbols | #ffffff | "?" glyphs, z z z, highlights |
Colour arc: blue night with warm windows (luma 31) → warm interior (56) → greys drain in as the poverty shows (§6–8 are near-monochrome greys #191918–#6e6b6a, luma 35–60) → the brightest flat card at the panic peak (128) → dark-grey sorrow → back to blue night for the coda (luma 26). It is a bookend.

### Transitions
- **Hard cuts only**: 12 in 31.3 s = **23 per minute**, plus one 1-frame cut to black at the very end. There are no dissolves, whips or wipes. Variety comes from cut *type* (reverse angle, POV, insert, axial cut-in), not from effects.

### Sound design
- Music: a sneaky, staccato "tiptoe" comedy cue. **≈100–115 BPM** (librosa beat track 107.7 BPM, beat ≈0.55 s). It is busiest in the sneak section (strong onsets 0.2–8.5 s), then becomes a softer bed under the sad part. The emotional peak comes from the picture, not from a music swell.
- SFX / vocal hits (times from onsets and Whisper; identified from those, not by listening): footsteps on the beat 1.3, 1.86, 2.39 s · door/entry hits around 3.8–4.0 s · shock sting 8.5 s (pop at 8.80) · screen-reveal hit 13.65 s · scream 15.28–16.62 s · mumble 17.3–20.6 s (wardrobe) · "Huh!" 21.1 s (drawer cut) · "Hah?" 25.0 s (end of ??? spiral).

### Ideal length and aspect ratio
25–35 s, 9:16, 1080×1920 (the reference is 720×1280 at 30 fps).

### Do's
1. Hold the drawings and let **pose pops** and small secondary loops (sweat, tears, a bug, smoke) carry the acting.
2. Use **three escalating objects** (rule of three), each with its own insert or cut-in, before the turn.
3. Bookend the colours: start and end in the same night palette, and drain the middle to greys as the sympathy grows.

### Don'ts
1. Don't add narration or captions. The joke and the heart must read without words.
2. Don't move the camera for decoration. Keep it locked, with one motivated POV pan at most.
3. Don't end on a punchline card or CTA. End on a quiet held wide shot and cut to black.


#### palette.json

```json
{
 "id": "silent_twist_short",
 "name": "Silent Twist Short",
 "description": "Wordless 2D cartoon micro-story: a character sets out to do something bad, finds three things that change their mind, and does the opposite; told only through held poses, expression pops and object inserts, with music and SFX.",
 "best_use_case": "Heartwarming or ironic turn-around stories with one character and one location (thief/bully/inspector/rival who sees the other side); language-free.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 3.77,
   "share_pct": 12.0,
   "template": "A [villain-type character] sneaks up to [the door/gate of a target] at [night] with [a sign of their intent].",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 3.77,
   "end_s": 11.27,
   "share_pct": 24.0,
   "template": "They get in, freeze in a shock pose, and through their eyes we see [the target place] is [poor/sad/bare]: [3 details of lack].",
   "decoded_sections": [
    2,
    3
   ]
  },
  {
   "beat": "conflict",
   "start_s": 11.27,
   "end_s": 21.27,
   "share_pct": 31.9,
   "template": "They go for [object 1], which is [broken/worthless], then a [panic close-up]; they try [object 2], find [nothing worth taking], then a [comic detail cut-in].",
   "decoded_sections": [
    4,
    5,
    6,
    7
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 21.27,
   "end_s": 26.2,
   "share_pct": 15.8,
   "template": "[Object 3] is the last straw ([a single worn everyday item]): a ??? spiral, then the first tear.",
   "decoded_sections": [
    8
   ]
  },
  {
   "beat": "resolution",
   "start_s": 26.2,
   "end_s": 28.57,
   "share_pct": 7.6,
   "template": "Crying, they take out [their own valuable] and leave it [next to the owner's everyday item].",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "ending",
   "start_s": 28.57,
   "end_s": 31.3,
   "share_pct": 8.7,
   "template": "A held wide shot: [the character] alone [on a roof/bench] over [the town at night]; hard cut to black, no CTA.",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Locked-off night wide of [target door]; character tiptoes in from the frame edge (~13 fps walk); one comic sky detail; warm window light on blue night.",
  "text_or_voice": "None. Sneaky staccato music from frame 0, a hit about every 0.55 s.",
  "duration_s": 3.77
 },
 "narration": {
  "mode": "none (no VO, no captions; non-verbal character grunts only)",
  "tone": "comic-pathetic turning bittersweet",
  "wpm": 0,
  "avg_sentence_words": 0,
  "language_register": "wordless and universal; symbols (z z z, sweat, ?, tears) instead of words"
 },
 "animation_style": {
  "dimension": "2D",
  "look": "thick-outline cartoon; flat cel characters on softly painted, lit backgrounds; flat grey/white cards for emotional close-ups",
  "detail_level": "rich backgrounds in wides, minimal in close-ups",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 12.8
  },
  "unique_fps_by_shot": {
   "walk": 13,
   "held_dialogue_free_medium": "1-8",
   "sweat_or_buzz_loops": 23,
   "camera_pan": 30,
   "coda": 1.5,
   "target_mean": 12.8
  },
  "outline_px_at_1080": "~8-10 (estimate from look; not measured)",
  "rendering": "backgrounds are painted with soft lighting/gradients and texture (not flat fills); characters flat cel with thick outline; character shown in 3/4 and from behind (OTS), crouched/acting body poses, not front-on"
 },
 "protagonist": {
  "treatment": "single silent protagonist with an iconic high-contrast silhouette (dark body, light face) and oversized round eyes; all acting through eyes/brows/mouth plus cartoon symbols",
  "notes": "Victim never shown close (sleeping shape, a hand at most); audience stays in the protagonist's POV. Design an original character."
 },
 "scene_rhythm": {
  "avg_scene_s": 2.41,
  "min_scene_s": 0.63,
  "max_scene_s": 5.27,
  "connection": "hard cuts by eyeline (look to POV/OTS), object match, cause-to-reaction, axial cut-in, shared element (cobweb, tears)"
 },
 "motion": {
  "easing": [
   "hold + pose pop (no in-betweens)",
   "linear camera pan",
   "ease-out object moves (door swing ~30 f, drawer slide ~32 f)"
  ],
  "speed": "mostly still; secondary loops (sweat ~23 unique fps, spider bob, smoke, tears) keep holds alive",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "locked off",
    "amount": "scale 0.994-1.001, drift <= 5 px",
    "frames": "12 of 13 shots",
    "curve": "none"
   },
   {
    "type": "POV pan (content slides left)",
    "amount": "37.5% of frame width (270 px @720w = 405 px @1080w), scale 0.991",
    "frames": "66 (f271-337)",
    "curve": "linear, 4.1 px/f @720w"
   },
   {
    "type": "axial cut-in",
    "amount": "x1.97",
    "frames": "cut f556/557",
    "curve": "instant (cut)"
   }
  ],
  "pose_pops_s": [
   8.8,
   15.77,
   23.7
  ],
  "hold_after_pop_before_cut_f": 6
 },
 "typography": {
  "fonts": [
   {
    "role": "doodle symbols (? glyphs)",
    "family": "Patrick Hand",
    "weight": 400,
    "case": "symbol",
    "size_px": 33
   }
  ],
  "in_anim": "glyphs appear one every 2-3 frames along a curling path toward the head (12 in 24 f)",
  "out_anim": "disappear on the next pose (cut-off)",
  "highlight": "none",
  "symbol_glyphs": [
   "?",
   "z z z",
   "sweat drops",
   "tear streams"
  ]
 },
 "colors": {
  "primary": "#08173b",
  "secondary": "#725c4f",
  "accent": "#d09b5d",
  "background": "#d9d7d6",
  "text": "#ffffff",
  "arc": [
   {
    "beat": "hook",
    "shift": "blue night #08173b/#070b1b with warm window light #d09b5d (luma 31)"
   },
   {
    "beat": "setup",
    "shift": "warm beige interior #725c4f, wood #613b20 (luma 56), then dim grey-brown room (39)"
   },
   {
    "beat": "conflict",
    "shift": "object accents pop (#e79228 band, #2057a9 screen), brightest flat card #d9d7d6 at panic (luma 128), then greys #191918-#6e6b6a"
   },
   {
    "beat": "turning_point",
    "shift": "near-monochrome dark greys #100e14-#47454b (luma 37)"
   },
   {
    "beat": "resolution",
    "shift": "flat dark-grey sorrow card #373132, light-blue tears; warm brown table #403028"
   },
   {
    "beat": "ending",
    "shift": "back to night blue #1a243b/#0d0e12 (luma 26), bookending the hook"
   }
  ],
  "key_prop": "#e79228",
  "sorrow_card": "#373132",
  "luma_targets": {
   "hook": 31,
   "setup": 56,
   "conflict_panic_card": 128,
   "turning_point": 37,
   "resolution": "~55",
   "ending": 26
  },
  "arc_check": "bookend: the ENDING is the darkest beat (luma 26), not the turning point (37); a 'turn is darkest' check does not apply to this palette"
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 12
   },
   {
    "type": "cut to black (1 frame, end)",
    "count": 1
   }
  ],
  "per_minute": 23.0
 },
 "sound": {
  "music": "sneaky staccato comedy 'tiptoe' cue, busy during the sneak, softer bed under the sad part",
  "bpm_range": [
   100,
   115
  ],
  "build": "densest onsets 0.2-8.5 s, then thins; no swell at the twist (picture carries the emotion)",
  "sfx": [
   {
    "sfx": "tiptoe footsteps on beat",
    "hits_on": "1.3, 1.86, 2.39 s"
   },
   {
    "sfx": "door/entry hit",
    "hits_on": "3.8-4.0 s (cut f113)"
   },
   {
    "sfx": "shock sting",
    "hits_on": "8.5 s (pose pop 8.80 s)"
   },
   {
    "sfx": "screen reveal hit",
    "hits_on": "13.65 s (insert cut 13.33 s)"
   },
   {
    "sfx": "character scream",
    "hits_on": "15.28-16.62 s (pose pop 15.77 s)"
   },
   {
    "sfx": "character mumble",
    "hits_on": "17.3-20.6 s (wardrobe)"
   },
   {
    "sfx": "'Huh!' grunt",
    "hits_on": "21.1 s (5 f before drawer cut)"
   },
   {
    "sfx": "'Hah?' grunt",
    "hits_on": "25.0 s (end of ??? spiral)"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   25,
   35
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Hold drawings; let pose pops and small secondary loops (sweat, tears, a bug, smoke) do the acting.",
  "Use three escalating objects, each with its own insert or cut-in, before the turn.",
  "Bookend the colours: same night palette at start and end, drain the middle to greys as sympathy grows."
 ],
 "donts": [
  "Don't add narration or captions; the joke and the heart must read without words.",
  "Don't move the camera for decoration; locked off, one motivated POV pan at most.",
  "Don't end on a punchline card or CTA; end on a quiet held wide and cut to black."
 ],
 "source": {
  "rank": 5,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShzsDvMU-kk9L6s2S-rNiFqzUMC1HetPFL1aNYUmLYBu0f7jTg/",
  "decoded_from": "r05/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/d8/69/dd/d869ddd41bbdec05d23d09e4058da074_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "shot_grammar": [
  {
   "shot": 1,
   "start_s": 0.0,
   "end_s": 3.77,
   "beat": "hook",
   "framing": "locked-off night wide of the target door",
   "job": "who + intent; walk-in ~13 unique fps"
  },
  {
   "shot": 2,
   "start_s": 3.77,
   "end_s": 9.03,
   "beat": "setup",
   "framing": "reverse angle inside, same door",
   "job": "door swing ease-out ~30 f, steps in, pose pop 8.80 then hold ~6 f before cut"
  },
  {
   "shot": 3,
   "start_s": 9.03,
   "end_s": 11.27,
   "beat": "setup",
   "framing": "OTS/POV from behind his head (foreground silhouette)",
   "job": "the linear POV pan over 3 details of lack; victim as a sleeping shape"
  },
  {
   "shot": "4-6",
   "start_s": 11.27,
   "end_s": 14.2,
   "beat": "conflict",
   "framing": "insert -> MCU -> insert (0.6-2.0 s each)",
   "job": "object 1, object match into the insert"
  },
  {
   "shot": 7,
   "start_s": 14.2,
   "end_s": 16.2,
   "beat": "conflict",
   "framing": "big CU on flat #d9d7d6 card",
   "job": "panic, pose pop 15.77, sweat ~23 fps"
  },
  {
   "shot": "8-9",
   "start_s": 16.2,
   "end_s": 21.27,
   "beat": "conflict",
   "framing": "object 2 medium, then axial cut-in x1.97 on the same set",
   "job": "object 2 + comic detail gag"
  },
  {
   "shot": 10,
   "start_s": 21.27,
   "end_s": 26.2,
   "beat": "turning_point",
   "framing": "one held medium on object 3 (no cut; pose pop 23.70 inside the shot)",
   "job": "object 3, ??? spiral, first tear"
  },
  {
   "shot": "11-12",
   "start_s": 26.2,
   "end_s": 28.57,
   "beat": "resolution",
   "framing": "MCU on flat #373132 card, then hands insert on the table",
   "job": "gives his own valuable"
  },
  {
   "shot": 13,
   "start_s": 28.57,
   "end_s": 31.27,
   "beat": "ending",
   "framing": "held night wide, character small and alone",
   "job": "coda ~1.5 unique fps, 1 black frame"
  }
 ],
 "character_rig": {
  "applies": true,
  "build": "image-to-video (AI clips from painted key stills, native 24 fps padded to 30 fps by duplicating ~every 5th frame) + freeze-frame holds + still-swap pose pops; NOT a cut-out or bone rig",
  "build_evidence": "duplicate-frame spacing 4/5/6 f (mean 5) in shots f426-485, f557-637, f786-812 = 24->30 fps padding; per-frame change is organic and local (median 0.4-1.9 % of pixels, background bit-static), no rigid part transforms; character style differs between painted wides (f0-425) and flat grey cards (f426+), i.e. separately generated stills; pop f711 swaps the whole figure (12 % of pixels in 1 frame) on an identical background (affine scale 1.000)",
  "parts": [
   {
    "part": "whole body (walk)",
    "pivot": "feet/ground line",
    "moves": "translate",
    "range": "x +165 px @720 over 92 f (1.8 px/f @720 = 2.7 px/f @1080); vertical bob p5-p95 13.5 px @720",
    "notes": "crouched tiptoe, knees bent, arms up at chest; measured on face centroid f0-112"
   },
   {
    "part": "head",
    "pivot": "neck",
    "moves": "rotate/translate (i2v drift)",
    "range": "est +-5 deg; peek-in translate ~60 px f128-190",
    "notes": "head leads body when peeking round the door"
   },
   {
    "part": "eyes",
    "pivot": "eye centre",
    "moves": "swap + pupil translate",
    "range": "swap: narrow slit in mask (sneak) -> huge round white disc ~1/4 face width (shock); pupil dart est +-8 px",
    "notes": "the main acting part; big round eyes from the first shock onward"
   },
   {
    "part": "brows/lids",
    "pivot": "above eye",
    "moves": "swap",
    "range": "angry-down (sneak) / raised (shock) / sagging (sad)",
    "notes": "changes only on pose pops"
   },
   {
    "part": "mouth",
    "pivot": "mouth centre",
    "moves": "swap",
    "range": "smirk / gritted teeth / open O scream / wobbling frown",
    "notes": "gritted-teeth tremble in close-up f426-472 at 24 fps"
   },
   {
    "part": "upper/lower arm + gloved hand",
    "pivot": "shoulder / elbow / wrist",
    "moves": "rotate",
    "range": "est 0-90 deg reach",
    "notes": "reach to knob f92, pull drawer f640-672, hold phone up f357-399, pull notes from wallet f786-812"
   },
   {
    "part": "legs",
    "pivot": "hip / knee",
    "moves": "rotate",
    "range": "est 20-40 deg stride (tiptoe)",
    "notes": "only in shot 1 and the entry step-in"
   },
   {
    "part": "sweat drops",
    "pivot": "forehead",
    "moves": "translate + swap",
    "range": "3-6 drops, est 5-15 px slide",
    "notes": "added on panic poses; more drops after each pop"
   },
   {
    "part": "tears",
    "pivot": "lower lid",
    "moves": "translate down + scale",
    "range": "first tear f752, runs f756-785; streams in f786-812",
    "notes": "light blue"
   },
   {
    "part": "props",
    "pivot": "hand",
    "moves": "translate with hand",
    "range": "phone, drawer handle, wallet, banknotes, cigarette",
    "notes": "see prop_attach"
   }
  ],
  "pose_method": "pose-to-pose holds with i2v micro-motion inside the hold; pose changes are swaps (no in-betweens)",
  "frame_rate": {
   "unique_fps": "native clip rate 24 fps in moving shots (measured dup every ~5th frame); freeze holds 1 unique frame for 11-21 f; inserts 1 frame for 19 f; mean across video 12.8 (decode) with a strict threshold",
   "on": "mixed: ones at 24 fps inside clips, long freezes between"
  },
  "cycles": [
   {
    "name": "tiptoe walk",
    "period_frames": "~16.5 (one step per music beat 0.55 s; est, autocorr unclear)",
    "amplitude": "vertical bob 13.5 px @720 (20 px @1080), forward 1.8 px/f @720"
   },
   {
    "name": "panic tremble (close-up)",
    "period_frames": "irregular, 24 fps jitter",
    "amplitude": "1.9 % of pixels change per frame (median), est 2-4 px"
   },
   {
    "name": "spider bob (secondary)",
    "period_frames": "irregular, slow drift",
    "amplitude": "31.7 px @720 total over 80 f"
   },
   {
    "name": "sobbing",
    "period_frames": "est 10-11 (diff-centroid autocorr 0.41)",
    "amplitude": "0.23 % px/frame"
   },
   {
    "name": "cigarette smoke (coda)",
    "period_frames": "est 9-15",
    "amplitude": "0.05 % px/frame; body fully still"
   },
   {
    "name": "blink",
    "period_frames": "none observed",
    "amplitude": "-"
   }
  ],
  "acting": {
   "expression_changes": "3 big pose pops (f264, f473, f711) + 1 tear onset f752; f264 snaps over 3 frames (8.6 % / 11.3 % / 6.6 % pixels changed), f711 in 1 frame (12.0 %) with 0 change for 3 f either side",
   "hold_frames_before_cut": "6 after the f264 pop; 13 after the f711 pop before tears start; coda held 81 f",
   "overshoot_pct": 0,
   "squash_stretch": "none (shapes are rigid drawings; emotion = eye size swap)"
  },
  "secondary": [
   "sweat drops multiply after each pop",
   "tear forms on lid then runs (f752-785)",
   "spider bob on thread",
   "cigarette smoke curl",
   "phone screen glow lights the face (f364-376)",
   "'?' glyphs spiral down 1 per 2-3 f (doodle overlay, not rig)"
  ],
  "prop_attach": "props are painted into each key still in the hand and move with the i2v motion (no separate layer); inserts show the prop alone in a held still (phone f338-356: 1 unique frame)",
  "rig_recipe": "1) From the Flow character sheet make an original dark-bodied, light-faced character with oversized round eyes and a simple mask/hat silhouette. 2) For each shot paint/generate ONE key still per pose on the final background plate (same plate for pose A and pose B of a pop). 3) Animate each still with image-to-video at 24 fps, prompt for small motion only (tiptoe steps, tremble, sweat, tears, smoke), camera static; reject clips with camera drift > 0.6 % scale. 4) Convert 24->30 fps by frame duplication (no interpolation). 5) Pose pop = hard swap from clip A's last frame to pose-B still/clip on the same plate, 1-3 frames, no in-betweens, then hold >= 6 f. 6) Between actions, freeze the last frame (holds 10-20 f). 7) Add sweat/tear/'?' symbols as extra drawn elements if the i2v pass did not create them. Fallback if no i2v: cut-out layers (body, head, eyes, brows, mouth swaps, arms) with the same swap-and-hold timing."
 },
 "camera_rules": {
  "default": "locked off: no push, no drift. Measured first->last affine on 10 held shots: scale 0.994-1.0007, translation <= 2.4 px @720 (except character-dominated cards); mean frame-to-frame shift <= 0.53 px",
  "by_shot_type": [
   {
    "shot_type": "establishing night wide (hook, coda)",
    "move": "locked off",
    "amount": "scale 1.0002, |t| 0.1 px",
    "frames": "113 / 81",
    "curve_lut_2f": null,
    "anchor": "house door / roof edge",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "one painted plate; character on it"
   },
   {
    "shot_type": "interior medium (entry, wardrobe, drawer)",
    "move": "locked off",
    "amount": "scale 1.0002-1.0007, |t| <= 1.2 px",
    "frames": "158 / 71 / 148",
    "curve_lut_2f": null,
    "anchor": "door / wardrobe",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "one plate"
   },
   {
    "shot_type": "POV/OTS reveal",
    "move": "horizontal pan, content slides left",
    "amount": "-243 to -266 px @720 (34-37 % of width; phase-corr sum vs first-last), slight scale 0.991",
    "frames": "66 (f271-337)",
    "curve_lut_2f": [
     0.0,
     0.092,
     0.168,
     0.284,
     0.391,
     0.507,
     0.623,
     0.726,
     0.809,
     0.894,
     1.0
    ],
    "anchor": "foreground head silhouette stays bottom-left",
    "trigger": "cut on the shock pop; ends on the wall socket (object match to next insert)",
    "motion_blur": "none",
    "depth_layers": "est 2 (foreground head silhouette + room plate) moving together"
   },
   {
    "shot_type": "MCU with prop / sorrow card",
    "move": "locked off (micro scale drift)",
    "amount": "scale 0.994-0.997 over 26-43 f (treat as locked)",
    "frames": "43 / 27",
    "curve_lut_2f": null,
    "anchor": "face",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "flat card or plate"
   },
   {
    "shot_type": "panic close-up on flat card",
    "move": "locked off",
    "amount": "card corners constant (luma 216-218); character fills frame",
    "frames": "60",
    "curve_lut_2f": null,
    "anchor": "face centre",
    "trigger": "pop at f473",
    "motion_blur": "none",
    "depth_layers": "flat card + character"
   },
   {
    "shot_type": "detail gag",
    "move": "axial cut-in x1.97 (a cut, not a zoom)",
    "amount": "x1.97",
    "frames": "cut at f557",
    "curve_lut_2f": null,
    "anchor": "cobweb/spider",
    "trigger": "after the clothes reveal",
    "motion_blur": "none",
    "depth_layers": "one plate"
   },
   {
    "shot_type": "insert (phone, cash on table)",
    "move": "locked off",
    "amount": "0 px",
    "frames": "19-44",
    "curve_lut_2f": null,
    "anchor": "object",
    "trigger": "object match from previous shot",
    "motion_blur": "none",
    "depth_layers": "one plate"
   }
  ],
  "transitions_camera": "hard cuts only; no speed is carried across a cut; no whips; scale changes happen by cutting (reverse angle, OTS, x1.97 cut-in), never by zooming",
  "shake": "none (frame-to-frame shift <= 0.53 px mean outside the pan); panic tremble is in the character, not the camera",
  "forbidden": [
   "zooms/push-ins",
   "whip pans",
   "handheld shake",
   "dolly/parallax moves",
   "dutch tilts",
   "speed ramps",
   "more than one camera move per video"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "painted plate texture",
    "type": "paper",
    "order": "under",
    "blend": "normal (baked into background)",
    "opacity": 1.0,
    "size_or_scale": "fine brush/wall texture, high-pass std 0.3-0.95 luma in flat areas",
    "animated": "static",
    "measured": "high-pass (sigma 3) std on low-gradient pixels per shot"
   },
   {
    "name": "baked painted light (lamp/window glow, warm wall light cone)",
    "type": "glow",
    "order": "under",
    "blend": "normal (baked)",
    "opacity": 1.0,
    "size_or_scale": "window/lamp #d09b5d; entry-shot wall light makes edges 2.16x brighter than centre",
    "animated": "static",
    "measured": "edge/centre luma ratio per shot"
   },
   {
    "name": "baked painted vignette/falloff in night and dim shots",
    "type": "vignette",
    "order": "under",
    "blend": "normal (baked)",
    "opacity": "edge/centre luma 0.34-0.47",
    "size_or_scale": "whole frame",
    "animated": "static",
    "measured": "mean luma r>1.1 vs r<0.4 (night wide 0.42, POV 0.34, roof coda 0.75)"
   },
   {
    "name": "flat emotion cards",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "panic card #d9d7d6 (corner luma 216-218, high-pass std 0.03 = no texture, no vignette); sorrow card luma 50-54 flat",
    "animated": "static",
    "measured": "corner/centre samples f430, f789"
   },
   {
    "name": "screen glow on face",
    "type": "glow",
    "order": "over",
    "blend": "screen/add (est)",
    "opacity": "est 0.4-0.6",
    "size_or_scale": "blue-teal pool on mask/eyes, p99 luma 227",
    "animated": "per frame (f364-376)",
    "measured": "p99 luma f357-399"
   },
   {
    "name": "doodle '?' glyphs",
    "type": "doodle",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "~22 px tall @720 (33 @1080), white",
    "animated": "one added every 2-3 f",
    "measured": "decode crops f728-752"
   },
   {
    "name": "character outline",
    "type": "border",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "close-up card ~8 px @720 (12 @1080); medium shots ~4 px @720 (6 @1080); wides 1-5 px @720",
    "animated": "static",
    "measured": "dark run-lengths between bright pixels on scanlines (f460, f600, f700, f200, f30)"
   }
  ],
  "grade": {
   "black_point": "p1 luma 0-4 (true black)",
   "white_point": "p99 luma 94 (coda) / 136-173 (night, interiors) / 227-250 (phone, panic card)",
   "saturation": "HSV mean S: hook 174, entry 119, POV 85, phone insert 135, panic card 18, wardrobe 23-27, drawer 59, sorrow 40, cash insert 112, coda 90",
   "tint": "R-B: night -23 (blue), interior +14 (warm), wardrobe/cards 0 (neutral grey), cash insert +16, coda -8",
   "contrast_curve": "high: deep blacks (outline/body) against mid-tone painted plates; no lifted blacks, no bloom"
  },
  "per_section": "hook/coda: blue night, saturated, baked falloff; setup: warm interior light; conflict: saturation collapses to ~20 from the panic card on (neutral greys); turn: greys + small blue accents (tears); resolution: warm insert then blue night coda",
  "forbidden": [
   "animated film grain (held 19-f insert has 0 unique change)",
   "overlay vignette on cards",
   "light leaks",
   "dust/scratches",
   "scanlines/VHS",
   "halftone",
   "bloom",
   "DOF blur",
   "borders/frames",
   "stickers/tape",
   "lifted-black film looks"
  ]
 }
}
```

---

## Caricature Diorama Chronicle
A rise-and-fall history told in 34 s: a big-headed 3D caricature in a tilt-shift miniature world, cut against flat textured colour cards with symbolic grayscale props. A fast, confident VO carries it, and bold wide caps in white with one yellow hero word.
**Best use case:** "the craze / bubble / obsession that rose and collapsed" stories. Economic manias, fads, booms and busts, and any historical episode with a clear peak and fall and a one-line moral.

### Story structure (decoded from r06/director/01_DECODE.md, story part 0–34.13 s; reference CTA excluded)
| Beat | Time (s) | Share | Decoded § | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.00–2.94 | 9 % | 1 | "People became so obsessed with one ___, they ___." Caricature hero reacts big. The object appears and the hero leaps out. Caption: "ONE ___". |
| Setup | 2.94–9.12 | 18 % | 2–4 | Proof card: "They started trading ___ for it" (two collage hands swap the two objects) → era/place stamp "In ___ century ___" (roman numeral + place) → value: "___ became incredibly valuable" (price tag swings onto the object). |
| Conflict (the rise) | 9.12–15.63 | 19 % | 5–6 | Name the craze: "During ___ mania, ___ were traded at ___ prices," (object becomes a rising bar chart) → "as people hoped to ___ even more." (world blooms, light beam rises, camera pushes through it). |
| Turning point | 15.63–17.50 | 5 % | 7 | "Then, ___ collapsed." Flat yellow card, black caps only. |
| Resolution (fall + reframe) | 17.50–26.94 | 28 % | 8–9 | "Prices fell ___, leaving many ___ with huge ___." (same set as the value beat, now cheap tags; hero loses the ___ with a SOLD tag) → "Historians still debate how ___ the ___ really was," (dark evidence desk, exhibit frame). |
| Ending (moral + triplet) | 26.94–34.13 | 21 % | 10 | "…a famous example of how ___ can push ___ far beyond ___." (callback to hook location, metaphor object floats away) → "It wasn't ___, it wasn't ___, it was a ___." (one flash-cut card per item). Your own CTA (optional, ≤5 s) goes after this. |

### Hook template (first 3 s)
- **Visual:** a full-bleed miniature diorama. A big-head caricature hero stands centre with arms spread and a manic face. The camera pushes +12 % in 0.75 s. The object of obsession bursts onto or out of the hero (0.75–1.0 s). Then the hero leaps up out of frame with motion blur (1.75–2.25 s) and leaves the object alone in the centre. A 1-frame inverted-colour flash cuts to the next card.
- **Text/voice:** the VO says the absurd claim at once, starting at 0.0 s: "People became so obsessed with one ___…". On the object's noun, the caption "ONE ___" dissolves in (white, ~100 px font, centre).
- **Duration:** 2.9 s.

### Narration
- **Mode:** voice-over plus key-word captions (not full subtitles). Captions show 2–5 key words per card.
- **Tone:** confident explainer storyteller with a light, wry edge. Calm and authoritative, never shouty.
- **Pace:** **171 WPM** (88 words ÷ 30.9 s of speech). Overall 159 WPM over the 33.2 s story.
- **Sentence length:** avg **12.6 words** (7 sentences: 13 / 9 / 19 / 3 / 9 / 25 / 10). Long sentences are split across 2–3 cards with a comma pause. The turn is a 3-word sentence.
- **Register:** plain spoken English with one textbook term per sentence ("speculation", "confidence collapsed").

### Animation style
- **Dimension:** 2.5D. Generated 3D-render stills and plates (miniature diorama with tilt-shift depth of field) are animated with camera moves, element pops, morphs and short character actions. Flat 2D collage cards are intercut.
- **Look:** realistic textured 3D (warm, painterly lighting, heavy vignette, autumn foliage framing the top) alternates with textured flat colour cards (crimson paper, charcoal, saturated yellow). The cards carry grayscale photo-collage props (hands, coin sack, floating land) or embossed or illustrated objects.
- **Detail level:** high on the plates (cobbles, facades, fabrics) and low on the cards (one prop and one caption).
- **Frame rate:** 16 fps, **on ones** (94 % unique frames; holds only on type cards).

### Character / protagonist treatment
One recurring "everyman of the era" caricature: a big head (~1/3 of body height), wild hair, exaggerated expressions, period costume. He appears **only twice**: manic in the hook, and broken in the fall, where he holds a wilted object in front of the house he lost. This makes the two ends of the story into a before/after pair. Between those, the **object itself is the protagonist** (obsession object → stamp → bouquet → bar → globe-beam → balloon → giant flower). No dialogue, and his face does the acting.

### Scene rhythm
- **Average shot length 2.13 s** (16 shots / 34.13 s). Min 0.94 s (triplet card), max 3.44 s (moral/balloon shot).
- Shots run 1.6–2.9 s through the build and fall. The closing triplet drops to ~1.0 s per card.
- Scenes connect by **hard cuts on the first word of the next idea**. Colour/object match cuts are common (object → object, beam → yellow card). Location callbacks are deliberate: the stall in VALUE comes back in FALL, and the hook's hill comes back in MORAL.

### Motion principles
- **Every shot moves.** A slow push-in of 10–35 % per shot, ease-out on entry. In most shots it **accelerates into the seam** (speed-ramp exit). Measured: hook +35 % in 30 f (ease-in, with the hero leap); stall +31 % in 37 f; globe +28 % ease-out over 24 f, then a +148 % push-through in 10 f; mansion +12 % in 15 f; final flower +10 % ease-out in 24 f.
- **Breathing / overshoot:** some shots pull back, then return. Street −11 % ease-out in 14 f, then +7 % back. Exhibit −5 % then +8 %. Balloon +35 %, then it settles back to +24 % (≈ 30 % overshoot of the peak).
- **Element motion:** tags swing in on a pendulum with 1–2 overshoot swings (4–6 f). Hands slide in from the frame edge (6–8 f). Bars grow upward one after another, left to right. Morphs (object → bars) take 6–8 f. There is one motion-blur whip: the hero throws the object at the lens over 6 f to reveal the next plate.
- **Speed:** fast but readable. Each new visual event comes every 0.5–1.0 s.

### Character rig
- **Build: image-to-video**, not a puppet rig. The hero is a 3D-render caricature still, animated by i2v at 16 fps on ones (1 near-duplicate frame in 546). Motion is continuous, with real motion blur and parallax and no part swaps.
- **Framing:** a medium close-up. Head and hair take 30–35 % of frame width, and the face sits at x 50 %, y 31–34 %.
- **One action per shot, with no cycles.** There are no blinks, no lip sync and no walk. The expression is fixed within a shot (manic in the hook, broken in the fall).
  - Hook: idle sway (head −17 px x / −24 px y @720 over 10 f). The object bursts out of his hair (4 f, f12–16), he holds for 10 f, then leaps up out of the top of frame in 10 f with an ease-in. During the leap, sharpness drops 63 %.
  - Fall: his head drifts down and left as he looks at the object (13 f). He then whips the object at the lens over 6 f (sharpness −94 %), which reveals the next plate.
- **No squash/stretch.** Motion blur does that job. Hair and coat follow through 2–4 f (i2v secondary).
- **Props:** the object is baked into the i2v source still, held or worn. Card props are grayscale 2D cut-outs that pop in over 2 f (85→100 % scale, −6→0°) and then drift +4 %. Tags swing in as a pendulum from about −60° with 1–2 overshoots of about ±20° and settle in about 12 f (est).
- **Recipe for a new hero:** render 2 stills from the Flow sheet (hook pose and fall pose, on their plates). Run i2v for 2–3 s each with a locked camera and ONE action in the prompt. Add the camera zoom in the edit. Cut the hook when the feet leave the frame, then hold the empty plate with the object for 10 f.

### Camera rules
- **Digital zoom only.** Measured with a similarity fit: roll <1° and pan <15 px @720. There is no shake. The anchor is the subject (frame height 52–74 %).
- **Every shot zooms, using one of two shapes.** Entry is always an expo ease-out (about 47 % of the move in the first 2 f).
  - **PUSH, accelerating into the seam.** Stall +39 %/41 f, LUT 0,.10,.16,.20,.23,…,.56,.62,.68,.78,1. Hook +23 %/24 f, then +37 % with the leap. Globe +30 %/26 f, then a push-through into the beam. Mansion +11.6 %/15 f. A late-start push is used on the yellow turn card (+20.5 %, starting on the 2nd word) and on the fall stall (+9.5 %, last 8 f only).
  - **BREATHE.** Zoom to a peak at 40–50 % of the shot, hold, then reverse with an ease-in, returning 60–80 % before the cut. Street −8.6 %, exhibit −9.2 %, proof card +9.5 %, balloon +11 %, desk +31 % → +17 %. LUT 0,.48,.72,.83,.90,.95,.98,1,1,1,.98,.95,.87,.73,.42.
- **Closer cards:** ease-out +10 % (final flower, LUT 0,.37,.55,.68,.77,.84,.88,.92,.95,.97,.98,.99,1). Prop cards push +4 % and come back.
- **Across cuts:** speed carries over. A PUSH ramp hands into a fast-start entry. There are no camera whips (the only whip is a subject whip).
- **Forbidden:** pans, roll, handheld shake, static frames, and a pull-out as an exit.

### Textures and overlays
- **Tilt-shift DOF**, baked into the plates. The sharp band sits at 30–70 % of frame height. The top 10 % has 20–25 % of the band's sharpness and the bottom 10 % has 30–50 %.
- **Heavy multiply vignette.** Corner/centre luma is 0.19–0.23 on cards and the hook plate, 0.29 on the yellow card, 0.10 on the final card and 0.71 on the stall (the lightest). The desk uses a **black ink-smoke vignette** at 0.07–0.09.
- **Card paper:**
  - Crimson: static mottle (std 1/255 at 2–12 px, frame correlation 0.97) plus a faint embossed silhouette of the topic.
  - Charcoal: chalk smudge (low-frequency std 4.7/255) with very fine per-frame noise.
  - Props carry a soft drop shadow.
- **Glow/bloom** on the gold accents (bars, beam, tulip), with a halo of about 20–40 px (est).
- **One-offs at seams:**
  - White smoke wipe: 5 f, peaking at 23 % of pixels above 200 luma.
  - 1-f partial-invert flash: crimson → cyan, which matches true inversion only weakly (correlation 0.25–0.39).
  - One glitch scanline (f180).
- **Grade:**
  - Black point Y 13, white point Y 199 (226–235 on daylight plates, about 110 on crimson cards).
  - Saturation median 0.43: plates 0.31–0.46, crimson 0.67–0.84, yellow 0.91, charcoal 0.16.
  - Warm tint (R>G>B), with dark, moody mids.
- **Forbidden:** film grain (high-pass noise ≤1/255, so none was found), colour light leaks, halftone/doodles/tape/stickers, persistent scanlines, borders, and clean untextured cards.

### Typography
- **Font:** a very heavy, wide grotesque in all caps with rounded corners, a soft drop shadow and a slight emboss. Closest free Google font: **Archivo Black** (alternatives: Dela Gothic One, Rubik Black).
- **Sizes on a 1080×1920 frame** (measured cap heights ×1.5 from the 720 source): body line cap ≈ 70 px (font ≈ 100 px); hero-word line cap ≈ 95 px (font ≈ 130 px); single moral word ("REALITY") cap ≈ 130 px (font ≈ 180 px); yellow-card black text cap ≈ 96 px (font ≈ 130 px). The text block spans 60–75 % of frame width, centred. It sits at y ≈ 14–20 % on cards with a prop, and y ≈ 42–50 % on plates and plain cards.
- **In:** noisy "disintegrate-in" dissolve (particles resolve into letters) over 4–6 f, line 2 enters 4–8 f after line 1. Alternative: an outline stroke that fills in (2 f), with an occasional scanline glitch.
- **Out:** disintegrate-out or straight cut. On plates, the text is locked into the 3D scene (behind awnings, tracking the camera).
- **Highlight:** one hero word or line per card in **yellow (#E6A527)**, the rest white (#EEEEEE). On the yellow card, all text is near-black (#291C0C).

### Color palette (measured hex)
| Role | Hex | Where |
|---|---|---|
| Primary | **#83221E** crimson card (dark shade #4D0E0E) | proof / name / triplet cards |
| Secondary | **#4F3429** warm umber (plates' dominant), sky **#969DA9** | diorama plates |
| Accent | **#EEA70F** saturated gold-yellow (text yellow #E6A527) | hero words, bars, beam, turn card |
| Background | **#141313** charcoal | rise card, historian desk |
| Text | **#EEEEEE** white / **#291C0C** near-black on yellow | captions |
Vignette on everything: the corners fall to ~25 % of the centre's luminance (yellow card #EEA70F centre → #412E07 corner).
**Colour arc:** warm autumn naturalism (hook, setting) → crimson card (trade, name) → charcoal + glowing gold (the rise) → the frame floods with pure yellow (turn) → warm daylight again but desaturated (fall) → near-black (historians) → daylight sky + red balloon (moral) → crimson cards with grayscale props, ending on a big red flower.

### Transitions
- 15 seams in 34.1 s = **26.4 per minute**.
- Hard cut ×9. Inverted-colour 1-frame flash cut ×4 (hook exit and each triplet item). White smoke/cloud wipe ×1 (5 f). Zoom push-through into a light beam ×1 (12 f). There is also one in-frame motion-blur whip (6 f) that is not a cut.

### Sound design
- **Music:** continuous cinematic bed with a pulsing low end under the VO, documentary/trailer feel. **BPM ≈ 115–125**, estimated with librosa onsets (percussive estimate 123). The VO makes this uncertain.
- **Build:** full and bass-heavy through the rise (0–17 s, VO-gap level ≈ −16 dB RMS). It thins after the collapse, then almost drops out before the closer (30–34 s at −25…−28 dB with the bass gone), so the triplet lands nearly dry.
- **SFX:** whoosh/impact on cuts and flashes (0.12 s hook hit, 6.69 s cut to stall, 13.51 s globe, 24.92 s exhibit, 27.00 s balloon, 30.35 s / 31.67 s / 32.37 s triplet flashes). Paper/tag swing tick on price tags (8.64 s, 18.5 s, 20.6 s "SOLD!"). Whoosh on the smoke wipe (9.26 s).

### Ideal length and aspect ratio
30–40 s of story (+ ≤5 s optional CTA). 9:16, 1080×1920, 16 fps on ones (or 24/30 fps with camera moves on ones).

### Do's
1. Bookend the story: open and close on the same location and object, and bring back one set (the stall) for the fall so the viewer sees the price difference.
2. Give each idea its own symbol card (one prop, one caption, one yellow hero word), and cut on the first word of the idea.
3. Mark the turn with a full-frame flat colour card and a 3-word line, and pull the music down before the closing triplet.

### Don'ts
1. Don't caption every word. Use 2–5 key words per card, max 2 lines.
2. Don't hold a static frame. Every shot needs a push or a breathe, and the push should accelerate into the cut.
3. Don't add more than one character or any dialogue. The object carries the middle of the story, and the caricature only reacts at the peak and the fall.


#### palette.json

```json
{
 "id": "caricature_diorama_chronicle",
 "name": "Caricature Diorama Chronicle",
 "description": "A rise-and-fall history told in ~34 s: a big-headed 3D caricature in a tilt-shift miniature world, cut against flat textured colour cards with symbolic grayscale props, fast confident VO and bold wide caps (white + one yellow hero word).",
 "best_use_case": "Craze / bubble / obsession stories that rose and collapsed: economic manias, fads, booms and busts, any historical episode with a clear peak, a fall and a one-line moral.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 2.94,
   "share_pct": 9,
   "template": "People became so obsessed with one ___, they ___. (caricature hero reacts, object appears, hero leaps out; caption 'ONE ___')",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 2.94,
   "end_s": 9.12,
   "share_pct": 18,
   "template": "They started trading ___ for it. / In ___ century ___, / ___ became incredibly valuable. (swap card, era stamp, price tag on object)",
   "decoded_sections": [
    2,
    3,
    4
   ]
  },
  {
   "beat": "conflict",
   "start_s": 9.12,
   "end_s": 15.63,
   "share_pct": 19,
   "template": "During ___ mania, ___ were traded at ___ prices, as people hoped to ___ even more. (object becomes rising bars; world blooms; push-through a light beam)",
   "decoded_sections": [
    5,
    6
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 15.63,
   "end_s": 17.5,
   "share_pct": 5,
   "template": "Then, ___ collapsed. (flat yellow card, black caps only)",
   "decoded_sections": [
    7
   ]
  },
  {
   "beat": "resolution",
   "start_s": 17.5,
   "end_s": 26.94,
   "share_pct": 28,
   "template": "Prices fell ___, leaving many ___ with huge ___. / Historians still debate how ___ the ___ really was, (same set with cheap tags; hero loses the ___ with SOLD tag; dark evidence desk; exhibit)",
   "decoded_sections": [
    8,
    9
   ]
  },
  {
   "beat": "ending_cta",
   "start_s": 26.94,
   "end_s": 34.13,
   "share_pct": 21,
   "template": "...a famous example of how ___ can push ___ far beyond ___. It wasn't ___, it wasn't ___, it was a ___. (hook-location callback with floating metaphor; one flash-cut card per triplet item; own CTA optional after, <=5 s)",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Full-bleed miniature diorama, big-head caricature hero centre, arms spread, manic face; push +12% in 0.75 s; the obsession object bursts onto the hero at 0.75-1.0 s; hero leaps up out of frame with motion blur at 1.75-2.25 s leaving the object alone centre; 1-frame inverted flash cut.",
  "text_or_voice": "VO opens instantly with the absurd claim 'People became so obsessed with one ___...'; caption 'ONE ___' (white heavy wide caps, ~100 px, centre) dissolves in on the noun.",
  "duration_s": 2.9,
  "camera_note": "Hook push = +12% ease-out in the first 0.75 s, then accelerate to ~+35% total into the flash cut (this is the same move as motion.camera_moves[0]; the two numbers are stages, not alternatives).",
  "cut_note": "The hook sentence (~13 words) is longer than 2.9 s at 171 WPM: cut out of the hook mid-sentence on the second clause ('they ___'), which opens the first setup card."
 },
 "narration": {
  "mode": "voice-over + key-word captions (2-5 words per card, not full subtitles)",
  "tone": "confident, calm explainer storyteller with a light wry edge",
  "wpm": 171,
  "avg_sentence_words": 12.6,
  "language_register": "plain spoken English, one textbook term per sentence; turn is a 3-word sentence; closer is a 'not X, not Y, it was Z' triplet"
 },
 "animation_style": {
  "dimension": "2.5D (generated 3D-render stills/plates animated with camera moves, pops, morphs, short character actions; intercut with flat 2D collage cards)",
  "look": "realistic textured 3D tilt-shift diorama with warm painterly light, heavy vignette and autumn foliage framing, alternating with textured flat colour cards (crimson paper, charcoal, yellow) carrying grayscale photo-collage or embossed props",
  "detail_level": "high on plates, minimal on cards (one prop + one caption)",
  "frame_rate": {
   "fps": 16,
   "unique_fps": 15.0
  },
  "card_texture": "crimson/charcoal cards carry paper grain plus a faint same-colour embossed silhouette of a related object (e.g. a house) behind the grayscale prop"
 },
 "protagonist": {
  "treatment": "one recurring big-head (~1/3 body height) period-costume caricature 'everyman', shown only at the hook (manic) and the fall (broken, wilted object, lost house); the object itself carries the middle",
  "notes": "no dialogue; face does the acting; before/after pairing of the two appearances",
  "framing": "medium close-up, knees/waist up, hero fills ~70% of frame height, head ~35-40% of frame width, centred; in the fall he stands foreground-left with the lost house behind, then exits frame to reveal the house + SOLD tag"
 },
 "scene_rhythm": {
  "avg_scene_s": 2.13,
  "min_scene_s": 0.94,
  "max_scene_s": 3.44,
  "connection": "hard cuts on the first word of the next idea; colour/object match cuts (object->object, beam->yellow card); location callbacks (value set returns in fall, hook location returns in moral); closing triplet ~1 s per card with inverted flashes",
  "shot_count": 16
 },
 "motion": {
  "easing": [
   "ease-out on shot entry",
   "ease-in/accelerating push into the seam (speed-ramp exit)",
   "pendulum swing with 1-2 overshoot swings on tags",
   "sequential grow for bars"
  ],
  "speed": "a new visual event every 0.5-1.0 s; elements enter in 4-8 frames at 16 fps",
  "overshoot_pct": 30,
  "camera_moves": [
   {
    "type": "push-in (with hero leap)",
    "amount": "+35%",
    "frames": 30,
    "curve": "ease-in (accelerating)"
   },
   {
    "type": "pull-out then return (breathe)",
    "amount": "-11% then +7%",
    "frames": 28,
    "curve": "ease-out then ease-in"
   },
   {
    "type": "push-in",
    "amount": "+31%",
    "frames": 37,
    "curve": "ease-out then accelerating into cut"
   },
   {
    "type": "push-in then push-through into light beam",
    "amount": "+28% then +148%",
    "frames": 34,
    "curve": "ease-out (24 f) then ease-in (10 f)"
   },
   {
    "type": "push-in",
    "amount": "+25%",
    "frames": 14,
    "curve": "accelerating"
   },
   {
    "type": "push-in then pull-back",
    "amount": "+30% then -15%",
    "frames": 52,
    "curve": "ease-in-out"
   },
   {
    "type": "breathe",
    "amount": "-5% then +8%",
    "frames": 30,
    "curve": "ease-out then ease-in"
   },
   {
    "type": "push-in with settle",
    "amount": "+35% peak, settles to +24%",
    "frames": 53,
    "curve": "ease-out with overshoot"
   },
   {
    "type": "push-in",
    "amount": "+10%",
    "frames": 24,
    "curve": "ease-out"
   }
  ]
 },
 "typography": {
  "fonts": [
   {
    "role": "caption body line",
    "family": "Archivo Black",
    "weight": 900,
    "case": "upper",
    "size_px": 100
   },
   {
    "role": "hero word / line (yellow)",
    "family": "Archivo Black",
    "weight": 900,
    "case": "upper",
    "size_px": 130
   },
   {
    "role": "single moral word",
    "family": "Archivo Black",
    "weight": 900,
    "case": "upper",
    "size_px": 180
   },
   {
    "role": "turn card (black on yellow)",
    "family": "Archivo Black",
    "weight": 900,
    "case": "upper",
    "size_px": 130
   }
  ],
  "in_anim": "noisy disintegrate-in dissolve over 4-6 frames, line 2 enters 4-8 frames after line 1; alt: outline stroke -> fill with brief scanline glitch",
  "out_anim": "disintegrate-out or straight cut; on plates text is locked into the 3D scene and tracks the camera",
  "highlight": "one hero word/line per card in yellow #E6A527, rest white #EEEEEE, soft drop shadow; on the yellow card all text near-black #291C0C",
  "max_width_pct": 75,
  "position": {
   "card_with_prop_y_pct": [
    14,
    20
   ],
   "plate_y_pct": [
    14,
    50
   ],
   "plain_card_y_pct": [
    42,
    50
   ],
   "note": "on plates the caption sits in clear sky/upper area (y 14-20%) when the set fills the lower half (stall), else centre (42-50%); long hero words shrink to max_width_pct rather than wrap"
  }
 },
 "colors": {
  "primary": "#83221E",
  "secondary": "#4F3429",
  "accent": "#EEA70F",
  "background": "#141313",
  "text": "#EEEEEE",
  "arc": [
   {
    "beat": "hook",
    "shift": "warm autumn naturalism, umber #4F3429 + sky #969DA9"
   },
   {
    "beat": "setup",
    "shift": "crimson card #83221E then warm plates"
   },
   {
    "beat": "conflict",
    "shift": "charcoal #141313 with glowing gold #EEA70F"
   },
   {
    "beat": "turning_point",
    "shift": "full-frame yellow #EEA70F, vignette to #412E07"
   },
   {
    "beat": "resolution",
    "shift": "warm daylight again, then near-black desk #12100E"
   },
   {
    "beat": "ending_cta",
    "shift": "sky + red balloon, then crimson cards with grayscale props, final big red flower"
   }
  ],
  "extra": {
   "primary_dark": "#4D0E0E",
   "sky": "#969DA9",
   "text_yellow": "#E6A527",
   "ink_on_yellow": "#291C0C",
   "desk": "#12100E",
   "yellow_vignette_corner": "#412E07",
   "vignette": "corners ~25% of centre luminance on every shot"
  },
  "turn_luma": "the turn card is the BRIGHTEST, most saturated frame (full yellow), not the darkest; the darkest beats are the rise (charcoal) and the historian desk"
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 9
   },
   {
    "type": "inverted-colour 1-frame flash cut",
    "count": 4
   },
   {
    "type": "white smoke/cloud wipe (5 f)",
    "count": 1
   },
   {
    "type": "zoom push-through into light beam (12 f)",
    "count": 1
   },
   {
    "type": "in-frame motion-blur whip (not a cut)",
    "count": 1
   }
  ],
  "per_minute": 26.4
 },
 "sound": {
  "music": "continuous cinematic documentary/trailer bed with pulsing low end under the VO",
  "bpm_range": [
   115,
   125
  ],
  "build": "full and bass-heavy through the rise (VO-gap level ~-16 dB RMS, 0-17 s), thins after the collapse, nearly drops out before the closer (-25...-28 dB, bass gone, 30-34 s) so the triplet lands almost dry",
  "sfx": [
   {
    "sfx": "impact/whoosh hook hit",
    "hits_on": "0.12 s"
   },
   {
    "sfx": "whoosh on cut",
    "hits_on": "6.69 s cut to stall"
   },
   {
    "sfx": "tag swing tick",
    "hits_on": "8.64 s, ~18.5 s, ~20.6 s (SOLD!)"
   },
   {
    "sfx": "smoke whoosh",
    "hits_on": "9.26 s"
   },
   {
    "sfx": "impact on cut",
    "hits_on": "13.51 s globe, 24.92 s exhibit, 27.00 s balloon"
   },
   {
    "sfx": "flash hits on triplet",
    "hits_on": "30.35 s, 31.67 s, 32.37 s"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   30,
   40
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Bookend: open and close on the same location/object, and revisit one set (e.g. the stall) in the fall so the price drop is visible.",
  "One symbol card per idea: one prop, one caption, one yellow hero word; cut on the idea's first word.",
  "Mark the turn with a full-frame flat colour card and a 3-word line; pull the music down before the closing triplet."
 ],
 "donts": [
  "Don't caption every word: 2-5 key words per card, max 2 lines.",
  "Don't hold a static frame: every shot pushes or breathes, and the push accelerates into the cut.",
  "Don't add a second character or dialogue: the object carries the middle, the caricature only reacts at peak and fall."
 ],
 "source": {
  "rank": 6,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShyQvLlqcJpVSpeblHRzYGebL971BqUVMix4ca5_jBG7s4aj4w/",
  "decoded_from": "r06/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/45/41/d3/4541d39842e1b75097c46797b233cac5_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "build": "image-to-video",
  "build_note": "No puppet rig. The hero is a generated 3D-render caricature still animated by image-to-video: continuous on-ones motion with real motion blur and parallax against the plate, no layer seams, no part swaps. Card props (grayscale collage cut-outs) are 2D layers with transform pops. Measured: residual after removing camera zoom stays high only where the hero moves (hook leap resid 19/255, whip 34/255, static plates 1.6-2.6).",
  "parts": [
   {
    "part": "head",
    "pivot": "neck base (whole-body i2v, not separable)",
    "moves": "translate/rotate (i2v)",
    "range": "hook idle f0-10: x -17 px, y -24 px @720 (template track) while camera +12 %; fall f308-321: drifts up-left 34 px x / 183 px y in 13 f as he looks down at the prop",
    "notes": "head with hair = 30-35 % of frame width (medium close-up), face centred at x 50 %, y 31-34 % in the hook"
   },
   {
    "part": "hair",
    "pivot": "scalp",
    "moves": "follow-through (i2v)",
    "range": "wild strands lag 2-4 f on the leap and on the fall drift",
    "notes": "secondary only, never key-animated"
   },
   {
    "part": "arms + hands",
    "pivot": "shoulders",
    "moves": "rotate (i2v)",
    "range": "hook: arms spread, fingers flex/splay (small, est +-10 deg); fall: forearm raises the prop then swings it at the lens over 6 f (f322-328)",
    "notes": "hands are the main acting part after the face"
   },
   {
    "part": "eyes / lids",
    "pivot": "-",
    "moves": "none measured",
    "range": "no blink in 46 f hook or 16 f fall (est)",
    "notes": "eyes stay wide (manic) or downcast (sad); expression is fixed per shot"
   },
   {
    "part": "mouth",
    "pivot": "-",
    "moves": "held",
    "range": "open manic grin held f0-26; closed down-turned in the fall",
    "notes": "no lip sync; the hero never speaks"
   },
   {
    "part": "whole body",
    "pivot": "feet",
    "moves": "translate (leap)",
    "range": "leap up and out of top of frame f26-36 (10 f), ease-in, ~70-100 px/f @720 at exit (est from contact sheet)",
    "notes": "no anticipation crouch measured"
   },
   {
    "part": "prop on hero (object of obsession)",
    "pivot": "head top / hand",
    "moves": "morph-in / swing",
    "range": "tulip crown bursts out of the hair f12-16 (4 f) and holds; wilted tulip whipped at camera f322-328 (6 f) revealing next plate",
    "notes": "object is the true protagonist; it stays when the hero leaves"
   },
   {
    "part": "card props (2D cut-outs)",
    "pivot": "centre",
    "moves": "scale+rotate pop, then slow drift",
    "range": "coin sack / land island: in 2 f from ~85 % scale and -6 deg to 100 %/0 deg, then +4 % push and back (measured f487-502); hands slide in from frame edge 6-8 f",
    "notes": "grayscale, soft drop shadow, never squash"
   },
   {
    "part": "tags",
    "pivot": "string top",
    "moves": "rotate (pendulum)",
    "range": "SOLD tag swings in at ~-60 deg, 1-2 overshoot swings +-20 deg, settles in ~12 f (f328-340, est)",
    "notes": "tick SFX on landing"
   }
  ],
  "pose_method": "in-betweened (continuous i2v performance), one action per shot",
  "frame_rate": {
   "unique_fps": 16,
   "on": "ones",
   "measured": "1 near-duplicate frame of 546 (mean abs diff <0.3); holds still carry camera motion"
  },
  "cycles": [
   {
    "name": "idle (hook)",
    "period_frames": "none - single 12 f sway, not a loop",
    "amplitude": "head 17-24 px @720"
   },
   {
    "name": "blink",
    "period_frames": "none observed",
    "amplitude": 0
   },
   {
    "name": "walk/talk",
    "period_frames": "none",
    "amplitude": 0
   }
  ],
  "acting": {
   "expression_changes": "0 inside a shot; 2 states across the film (manic hook, broken fall)",
   "hold_frames_before_cut": "hook: hero holds pose f16-26 (10 f) before the leap; fall: 6 f whip then 15 f of the empty mansion before cut",
   "overshoot_pct": "tags ~33 % back-swing (est); prop pops ~0 %",
   "squash_stretch": "none (realistic 3D); motion blur instead: sharpness drops 63 % during the leap (Laplacian var 35->13) and 94 % on the whip (70->4)"
  },
  "secondary": [
   "hair follow-through on leap and fall drift",
   "coat tails/fabric (i2v)",
   "autumn leaves at frame top drift slightly (parallax)"
  ],
  "prop_attach": "props are part of the i2v source image (in hand / on head) so the generator carries them; tags and captions are 2D layers locked to the plate (tracked with the camera zoom)",
  "rig_recipe": "1) From the Flow character sheet, render 2 stills of the NEW caricature (big head 30-35 % frame width, medium close-up, centred, period costume) in the hook pose (arms spread, manic) and the fall pose (slumped, holding the wilted object) on the matching diorama plate. 2) Run image-to-video at 16 fps (or generate at 24 and drop to 16 on ones), 2-3 s each, prompt ONE action: hook = 'object bursts out of his hair, he holds, then leaps straight up out of frame with motion blur'; fall = 'he looks down sadly at the object, then swings it toward the lens'. 3) Keep the camera still in the i2v prompt; add the push in the edit (camera_rules). 4) No lip sync, no blinks needed, no dialogue. 5) Cut the hook at the frame the feet leave the top edge; keep the empty plate + object 10 f for the caption. 6) Card props: grayscale cut-out, pop in 2 f (85 %->100 %, -6->0 deg) with a soft drop shadow."
 },
 "camera_rules": {
  "default": "Digital zoom on the plate (similarity fit: no rotation >1 deg, pan <15 px @720, low parallax residual). Every shot zooms; entry is expo ease-out (~47 % of the move done in the first 2 f). Two shapes only: PUSH (ends accelerating into the cut) or BREATHE (zoom to a peak at ~40-50 % of shot, hold, then reverse ease-in, returning 60-80 % before the cut). Anchor = subject of interest (centre or the prop), measured 52-74 % frame height.",
  "by_shot_type": [
   {
    "shot_type": "hook plate with hero",
    "move": "push in",
    "amount": "+23 % f0-24 then +37 % total incl. leap",
    "frames": 46,
    "curve_lut_2f": [
     0,
     0.16,
     0.26,
     0.32,
     0.4,
     0.46,
     0.56,
     0.7,
     0.86,
     0.94,
     0.97,
     0.99,
     1.0
    ],
    "anchor": "hero face, y~52 %",
    "trigger": "VO starts f0; leap on 'flower' area",
    "motion_blur": "from subject only (leap)",
    "depth_layers": "leaves top (blurred FG), hero, town (tilt-shift)"
   },
   {
    "shot_type": "set / value plate (stall)",
    "move": "push in, accelerating into seam",
    "amount": "+39 %",
    "frames": 41,
    "curve_lut_2f": [
     0,
     0.1,
     0.16,
     0.2,
     0.23,
     0.24,
     0.26,
     0.28,
     0.3,
     0.33,
     0.4,
     0.43,
     0.47,
     0.5,
     0.51,
     0.53,
     0.56,
     0.62,
     0.68,
     0.78,
     1.0
    ],
    "anchor": "price tag, y~74 %",
    "trigger": "cut on first word of idea; final 4 f ramp into smoke wipe",
    "motion_blur": "none",
    "depth_layers": "awning FG, stall, gable BG"
   },
   {
    "shot_type": "setting plate (street) / exhibit / proof card",
    "move": "breathe (pull-out or push, hold, return)",
    "amount": "street -8.6 % peak; exhibit -9.2 %; proof card +9.5 %; balloon +11 %",
    "frames": "29-55",
    "curve_lut_2f": [
     0,
     0.48,
     0.72,
     0.83,
     0.9,
     0.95,
     0.98,
     1.0,
     1.0,
     1.0,
     0.98,
     0.95,
     0.87,
     0.73,
     0.42
    ],
    "anchor": "centre",
    "trigger": "peak on caption landing; return into cut",
    "motion_blur": "none",
    "depth_layers": "one-point perspective street; desk FG"
   },
   {
    "shot_type": "evidence desk (dark)",
    "move": "slow push, then pull back",
    "amount": "+31 % peak, ends +17 %",
    "frames": 54,
    "curve_lut_2f": [
     0,
     0.19,
     0.27,
     0.33,
     0.36,
     0.39,
     0.41,
     0.42,
     0.43,
     0.45,
     0.51,
     0.58,
     0.66,
     0.74,
     0.81,
     0.87,
     0.91,
     0.95,
     0.97,
     0.99,
     1.0,
     1.0,
     0.98,
     0.93,
     0.84,
     0.72,
     0.55
    ],
    "anchor": "centre, y~53 %",
    "trigger": "second push on caption stack",
    "motion_blur": "none",
    "depth_layers": "black smoke vignette over"
   },
   {
    "shot_type": "rise / globe (greed peak)",
    "move": "push ease-out then push-through",
    "amount": "+30 % in 26 f, then zoom-through into beam (decode +148 % in 10-12 f)",
    "frames": 38,
    "curve_lut_2f": [
     0,
     0.15,
     0.25,
     0.33,
     0.41,
     0.51,
     0.65,
     0.78,
     0.87,
     0.92,
     0.96,
     0.98,
     1.0
    ],
    "anchor": "beam / object top",
    "trigger": "flash + beam f227, push-through ends on 'Then' card",
    "motion_blur": "radial (est)",
    "depth_layers": "starfield, globe, beam"
   },
   {
    "shot_type": "turn card (flat yellow)",
    "move": "delayed push",
    "amount": "+20.5 %",
    "frames": 30,
    "curve_lut_2f": [
     0,
     0.02,
     0.02,
     0.09,
     0.27,
     0.52,
     0.72,
     0.82,
     0.89,
     0.94,
     0.98,
     0.99,
     0.99,
     1.0,
     1.0
    ],
    "anchor": "text",
    "trigger": "push starts with 'CONFIDENCE' (f257)",
    "motion_blur": "none",
    "depth_layers": "flat"
   },
   {
    "shot_type": "fall plate (callback set)",
    "move": "hold then ease-in push",
    "amount": "+9.5 %",
    "frames": 25,
    "curve_lut_2f": [
     0,
     0,
     0,
     0,
     0.01,
     0.01,
     0.02,
     0.05,
     0.12,
     0.21,
     0.38,
     0.6,
     1.0
    ],
    "anchor": "centre",
    "trigger": "push only in last 8 f into the cut",
    "motion_blur": "none",
    "depth_layers": "awning, captions behind awning"
   },
   {
    "shot_type": "fall hero / mansion",
    "move": "slow push + subject whip",
    "amount": "bg +4 % f306-318, mansion +11.6 % linear-accelerating f328-343",
    "frames": 38,
    "curve_lut_2f": [
     0,
     0.16,
     0.27,
     0.36,
     0.43,
     0.52,
     0.64,
     0.83,
     1.0
    ],
    "anchor": "house door",
    "trigger": "whip on 'losses', SOLD tag",
    "motion_blur": "subject whip only",
    "depth_layers": "hero FG, house BG"
   },
   {
    "shot_type": "triplet / closer card",
    "move": "push ease-out",
    "amount": "+4 % (prop cards, then back) / +10.2 % (final flower)",
    "frames": "15-26",
    "curve_lut_2f": [
     0,
     0.37,
     0.55,
     0.68,
     0.77,
     0.84,
     0.88,
     0.92,
     0.95,
     0.97,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "centre",
    "trigger": "each list word, after 1-f invert flash",
    "motion_blur": "none",
    "depth_layers": "flat card + prop"
   }
  ],
  "transitions_camera": "Speed is carried into seams: PUSH shots ramp (last 4-8 f hold 20-40 % of the move) into hard cut, smoke wipe or push-through; the next shot starts fast (expo-out) so motion feels continuous. No whip pans between shots; the only whip is a subject (prop) whip in-frame. Breathe shots return toward start before a hard cut.",
  "shake": "none (rotation <1 deg, jitter not measurable above fit noise)",
  "forbidden": [
   "pans/tracking moves (>15 px)",
   "camera roll",
   "handheld shake",
   "dolly with parallax beyond i2v",
   "static locked frames",
   "pull-out as an exit (except breathe return)"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "tilt-shift DOF",
    "type": "DOF blur",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "sharp band at 30-70 % height; top 10 % = 20-25 % of band sharpness, bottom 10 % = 30-50 %",
    "animated": "static (baked in plate)",
    "measured": "mean |Laplacian| per 10 % horizontal band on f80/f100/f420"
   },
   {
    "name": "heavy vignette",
    "type": "vignette",
    "order": "over",
    "blend": "multiply",
    "opacity": "corner/centre luma 0.19-0.23 on cards and hook plate, 0.29 yellow card, 0.10 final card, 0.71 stall (lightest)",
    "size_or_scale": "falloff starts at r=0.5 rmax, near-linear to corner",
    "animated": "static, scales with camera",
    "measured": "radial luma deciles f40/f60/f263/f290/f495/f540"
   },
   {
    "name": "black smoke vignette",
    "type": "vignette",
    "order": "over",
    "blend": "multiply",
    "opacity": "corner/centre 0.07-0.09",
    "size_or_scale": "organic ink-smoke edges eating 25-35 % of frame",
    "animated": "slow drift per frame (est)",
    "measured": "radial luma f360; visual"
   },
   {
    "name": "crimson paper card",
    "type": "paper",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "mottle 2-12 px, std 1.0/255; faint embossed silhouette of the topic (house) behind prop",
    "animated": "static (frame-to-frame high-pass corr 0.94-0.97)",
    "measured": "high/low-pass std on flat patch f60, f495"
   },
   {
    "name": "charcoal chalk card",
    "type": "paper",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "low-freq smudge std 4.7/255, dusty chalk-board look",
    "animated": "fine noise per frame (hp corr -0.07, std 1.0/255 - subtle)",
    "measured": "f170 patch"
   },
   {
    "name": "glow/bloom on gold accents",
    "type": "glow",
    "order": "over",
    "blend": "screen/add",
    "opacity": "est 0.6",
    "size_or_scale": "halo ~20-40 px @720 around bars/tulip/beam",
    "animated": "static, beam grows",
    "measured": "visual f180-230"
   },
   {
    "name": "white smoke wipe",
    "type": "light leak",
    "order": "over",
    "blend": "screen",
    "opacity": "peak 23 % of pixels >200 luma at f147",
    "size_or_scale": "full frame",
    "animated": "5 f in-out (f146-151)",
    "measured": "luma per frame"
   },
   {
    "name": "invert flash",
    "type": "grade",
    "order": "over",
    "blend": "difference (partial)",
    "opacity": "partial: crimson -> cyan (rgb ~94,165,166), corr with true invert 0.25-0.39",
    "size_or_scale": "1 frame",
    "animated": "1 f",
    "measured": "f46, f486, f502, f519"
   },
   {
    "name": "glitch scanline",
    "type": "scanlines",
    "order": "over",
    "blend": "add",
    "opacity": "est 0.5",
    "size_or_scale": "one horizontal band ~5 % height",
    "animated": "1-2 f once (f180)",
    "measured": "visual"
   },
   {
    "name": "prop drop shadow",
    "type": "glow",
    "order": "under",
    "blend": "multiply",
    "opacity": "est 0.5",
    "size_or_scale": "soft, offset down ~8 px @720",
    "animated": "static",
    "measured": "visual f487-517"
   }
  ],
  "grade": {
   "black_point": "Y p0.5 = 13 median (4-25 range); deepest on desk",
   "white_point": "Y p99.5 = 199 median; 226-235 on daylight plates, 103-112 on crimson cards (no whites)",
   "saturation": "HSV S median 0.43; plates 0.31-0.46, crimson cards 0.67-0.84, yellow card 0.91, charcoal 0.16",
   "tint": "warm: plates R>G>B (e.g. 106/83/71), shadows umber",
   "contrast_curve": "soft S, lifted-black free; mids low (median Y 24-92) - a dark, moody film"
  },
  "per_section": "Hook/setting/value: tilt-shift + warm vignette 0.2. Proof/name/triplet: crimson paper + vignette 0.19 + prop shadow. Rise: charcoal chalk + gold glow + 1 glitch. Turn: flat yellow + vignette 0.29. Fall: same plates, desaturated, vignette lighter (0.71). Reframe: black smoke vignette 0.08. Seams: white smoke (once), invert flash (hook exit + each triplet item).",
  "forbidden": [
   "film grain overlay (hp noise <=1/255, not measurable)",
   "light leaks in colour",
   "halftone/doodles/tape/stickers",
   "scanlines as a persistent layer",
   "borders/letterbox",
   "clean flat cards without texture/vignette"
  ]
 }
}
```

---

## Satellite Zoom Explainer
One continuous "virtual globe" camera that dives, pulls back and rolls over real satellite imagery while flat colour overlays, glowing labels, arrows and counters land on each narrated fact.
**Best use case:** geography / "did you know" place stories — a surprising distance, border, island, time zone, route or natural phenomenon explained in about a minute, where the map itself is the protagonist.

### Story structure (60 s, 10 decoded sections)
| Beat | Time | Share | Decoded sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.0–5.2 s | 9 % | 1 | "Not many people know that [PLACE A] and [PLACE B] are actually [SURPRISING RELATION] — just [NUMBER + UNIT]." (show the long way round first, then roll the globe to the short way) |
| Setup | 5.3–19.1 s | 23 % | 2, 3, 4 | "And more than that, they [EVEN BIGGER CLAIM]… sometimes. Here's why." → "They are separated by [NAMED FEATURE]. If we look closer, we see [HIDDEN DETAIL], only [NUMBER] apart." |
| Conflict | 19.2–41.1 s | 37 % | 5, 6, 7, 8 | "[SIDE A] belongs to [OWNER A] and is home to [SMALL PLACE] with [COUNT] [THINGS]. [SIDE B] belongs to [OWNER B] and is [CONTRAST FACT] (only [ODD DETAIL]). So [SMALL PLACE] is the [SUPERLATIVE] to [OWNER B], just [NUMBER] away." |
| Turning point | 41.2–49.6 s | 14 % | 9 | "And the point is: in [SEASON / CONDITION], [CHANGE HAPPENS], making it possible to [IMPOSSIBLE ACTION]." |
| Resolution | 49.7–57.5 s | 13 % | 10 (a–c) | "Even stranger, there's a [HIDDEN LINE / RULE] between them. The difference is [NUMBER + UNIT]. If you cross from [SIDE A]…" |
| Ending | 57.5–60.0 s | 4 % | 10 (d) | "…you'll [PAYOFF] — a kind of [MEMORABLE LABEL]." (no CTA, ends on a sticker/label pop) |

### Hook template (first 3 s)
- **Visual:** satellite globe; the subject's region is filled with a waving texture/colour fill; camera pulls back ×0.40 with ~−43° roll in 3.2 s (ease-in-out) to show the "obvious" long distance; a glowing line draws between the two places.
- **Text/voice:** VO starts on frame 0, fast and conversational: "Not many people know that [A] and [B] are [SURPRISING RELATION]…"; burned-in subtitle chunks of 3–5 words, lower third.
- At 3.7–4.4 s the globe rolls to the opposite side so the real, tiny gap appears; a number label ("[N] [unit]") blur-pops over the gap on the number word.

### Narration
- **Mode:** voice-over + burned-in subtitles (sentence case, short chunks).
- **Tone:** curious, friendly "fun fact" explainer, slightly informal ("And here is why", "Interesting that…"), one light joke beat.
- **Pace:** **218 WPM** (202 words ÷ 55.5 s speech × 60); 202 words in 60 s overall. Gaps between sentences 0.2–0.7 s.
- **Sentence length:** 11.9 words on average (17 sentences); subtitle chunks ≈4.4 words, ≈1.3 s each.
- **Register:** plain spoken English, numbers spoken as figures, place names repeated.

### Animation style
- 2.5D map motion graphics: real satellite imagery as a continuous zoomable world (Google-Earth-style), with flat 2D overlays (colour fills, flag/texture fills, dashed borders, arrows, pins, labels, particles).
- Look: photographic satellite base + flat or neon-glow fills; white glow strokes; one short flat pastel "map illustration" interlude.
- Detail level: high in the base imagery, low/flat in the overlays (icons are simple silhouettes).
- Frame rate: 30 fps, animated on ones (30 unique fps).

### Protagonist treatment
The places are the characters: each side gets its own colour/texture identity (side A cool blue/cyan + its flag fill, side B coral/red + its flag fill) that follows it through every scene. People appear only as simple silhouettes (pins, a hiker icon) and one small white-outlined sticker at the end.

### Scene rhythm
- Average scene (camera move) **2.86 s** (21 moves in 60 s); min 0.70 s (whip zoom), max 5.3 s (hold under particles).
- Scenes connect mainly by zoom-through on one continuous camera (14 of 20 seams); the rest are dark-blob wipes (2), a whip zoom (1), cross-dissolves (3).

### Motion principles
- **Easing:** log-scale zoom with ease-in-out, slightly front-loaded (progress 0.01/0.13/0.47/0.81/0.96/1.00 at 0/20/40/60/80/100 %); whip zoom = ease-in (accelerating into the seam); label drop-in = exponential ease-out.
- **Speed:** big dives ×38–×177 in 2.8–8.2 s; pull-outs ×0.03–×0.06 in 1.7–3.2 s; drift/holds ±5–15 % zoom with slow roll.
- **Overshoot:** none measured on camera or labels (0 %); pops (pins, speech box, sticker) scale in over 4–16 f.
- **Camera moves:** constant roll on top of the zoom (+14° to −59° per move); see palette.json for the measured list.

### Character rig
- **Build:** cut-out layers. No acting characters: places are the characters (flag/colour fills clipped to the coastline, multiplied over terrain, with a lower-right dark halo); icons are flat silhouettes. Everything except subtitles and snow is parented to map space, so it rides the camera zoom/roll.
- **Pops:** pins 10 f (overshoot ≤2 % scale, 3 pins staggered ~3 f est), speech box 11 f (0 %), arrow grow 16 f / shrink-out 12 f about centre, counter pill ~8 f then count 32 f, sticker 12 f from a white dot. All land on their VO word.
- **Hiker (only moving figure):** pop-in 10 f, walks 6 px/f @1080 up-left, 27 f stride cycle (scaleX ±25 %, pose swap held 3 f once per cycle), shape changes every frame (on ones), shrink-out 6 f.
- **Flag fill:** fade in ~30 f, waves (displacement folds ~2-4 % of width, ~30 f period, est) while the camera moves; cross-dissolves to bare terrain in 12 f.
- **Recipe for a new icon:** flat silhouette (+2-3 alt poses) → parent to its map spot → pop 8-12 f ease-out on its word → walk: 27 f stride, 3 f swap → exit scale-to-0 in 6 f.

### Camera rules
- **Default:** never static. Drift 0.13-0.6 %/f log-zoom with 0.1-0.12°/f roll; zoom anchored on the centred subject (anchor within 2 % of centre on every straight dive). No shake (jitter <0.35 px).
- **Dives:** ×8-×45 in 60-85 f, peak 7.5-9.3 %/f around 15-45 % of the move (front-loaded ease-in-out). Big locate dive ×177 over 245 f.
- **Pull-outs:** ×0.03-×0.08 in 50-95 f, peak up to 14.8 %/f; may pan ≤18 % to re-centre the new pair; low-res tiles swap visibly at peak speed.
- **Roll:** ±14° to ±52° per move, always riding a zoom. Hook: pull ×0.40 with −43° in 95 f, then roll +35° to the short way.
- **Whip seam:** 21 f ease-in (×4.5, +18°, mostly translation up-left), directional motion blur (sharpness −78 %). The only move with blur.
- **Settles:** before a dive, a small reverse (0.4-0.6 of the move) as anticipation.
- **Across seams:** speed carries through (14/20 seams are the zoom itself); blob wipes keep the framing. Curves (curve_lut_2f) per shot type are in palette.json.
- **Forbidden:** shake, locked frame >5 s, camera overshoot, tilt/3D parallax (top-down only).

### Textures and overlays
- **Base:** satellite imagery, clean digital, **no grain** (flat navy high-pass std 0.08), **no frame vignette** (ice frames: corners within ±5 %).
- **Land halo:** multiply dark halo around filled land (sea luma 30 → 11 near / → 2 far side, 120-300 px feather @1080, offset lower-right).
- **Fills:** flag/colour fills multiply over terrain; neon fills screen-add with ~20-30 px glow (est); split tints plum #4D4656 / cobalt #254D82.
- **Glow:** white glow on places/lines, cyan on numbers, ~10-15 px @1080 (est).
- **Effects by beat:** tile-loading blocks on the fastest pull-out (6 f); snow particles (screen, 2-6 px est) + noise-matte ice reveal (22 f) on the twist; soft black blob wipe (5 f) at the two hard seams; white sticker stroke ~8-10 px at the end.
- **Grade:** crushed blacks (p0.5 luma 28, true 0 in halos), whites 255 on labels/ice, saturation high (S 0.56 mean), cool teal-navy cast.
- **Forbidden:** grain, paper/halftone, frame vignette, light leaks, scanlines, DOF bokeh, subtitle boxes.

### Typography (sizes on a 1080×1920 frame)
| Role | Closest free font | Weight / case | Size | Notes |
|---|---|---|---|---|
| Subtitles | Roboto | Medium 500, sentence case | 52 px (cap 38 px), centred, baseline y≈1565 | near-white #D6E4EC, no box; hard cut out, 2 f gap, 3 f fade in |
| Region labels | Inter | ExtraBold 800, ALL CAPS | ≈118 px (cap 86 px) | white, drop in from top, scale 1.45→1.0, slide ~130 px, ease-out 35 f |
| Place labels | Inter | Bold 700, Title Case | ≈96 px | white with soft white outer glow; typed ≈0.45 char/f or blur-in per word (≈8 f/word); exit = grow + ghost fade |
| Data labels (distance, clock) | Inter | ExtraBold 800 / Bold 700 | 66–80 px | rotated along the arrow/line; numbers can count up |
| Joke speech box | Inter | Black 900, ALL CAPS | ≈60 px | white text on black box, white stroke, pops from a pin |
- **Highlighting:** no per-word highlight in subtitles; the hero word is shown as a map label/graphic instead.

### Color palette (measured hex)
- **Background (primary):** deep navy sea #0E1F2D (also #0F2431 at the end)
- **Secondary:** satellite ocean teal #2C7380 / globe ocean #03344A / date-line map teal #2C6474
- **Accent pair (side A / side B):** cyan #60ECFE vs coral #FB6442 (neon), periwinkle #7693FE vs coral #FD6B6B (flat), cobalt #254D82 vs plum #4D4656 (split tints)
- **Data accent:** counter yellow #EBEE24; pin teal #027E96; red dashed border #D6586E; laser magenta #E250BA
- **Text:** labels #FFFFFF, subtitles #D6E4EC
- **Arc:** natural satellite + flag fills (hook) → bright pastel flat map (tease) → dark satellite with neon sides (locate) → deep navy, natural islands (reveal) → two-tone split tints (divide) → natural/flag fills (sides) → all-white ice #DEECF5 with ink #1B2432 icons (twist) → teal map fading to near-black navy with pure white lines (closer).

### Transitions
| Type | Count |
|---|---|
| Zoom-through on continuous camera | 14 |
| Dark-blob wipe (soft black disc sweeps across, 5 f) + whoosh | 2 |
| Whip zoom with roll + motion blur (21 f) | 1 |
| Cross-dissolve / texture morph (10–22 f) | 3 |
Per minute: 6 hard/soft transitions + 14 zoom-through seams (20 seams/min).

### Sound design
- **Music:** very quiet tonal ambient bed (≈−40 dB in VO gaps, energy 150–500 Hz, ≈25 dB under the VO); no clear beat.
- **BPM range:** 100–120 — estimated from onsets (librosa 112), unreliable because the track is VO-dominated.
- **Build:** flat; energy comes from VO pace and camera moves, not from the music.
- **SFX:** whoosh on the dark-blob wipes (5.2–6.0 s, 9.9–10.4 s, broadband/noisy). Other hits (pin pops, whip, ice, sticker) are not measurable under the VO; add soft pops/whooshes on them.

### Ideal length and aspect ratio
45–75 s (reference 60 s), 9:16, 1080×1920, 30 fps.

### Do's
1. Keep one continuous zoomable world and travel through it; let zoom-throughs be the cuts.
2. Give each side of the story one colour/texture identity and keep it in every scene.
3. Land every graphic (label, arrow, counter, pin) on its VO word, and turn every number into a visual (arrow + count-up).

### Don'ts
1. Don't hold a static frame longer than ~5 s; always drift, roll or zoom.
2. Don't put per-word highlighting or boxes on subtitles — keep them small and calm; the map carries the emphasis.
3. Don't use bouncy overshoot on the camera; moves are smooth ease-in-out on log zoom.


#### palette.json

```json
{
 "id": "satellite_zoom_explainer",
 "name": "Satellite Zoom Explainer",
 "description": "One continuous virtual-globe camera dives, pulls back and rolls over satellite imagery while flat colour overlays, glowing labels, arrows and counters land on each narrated fact.",
 "best_use_case": "Geography / did-you-know place stories (surprising distance, border, island, time zone, route, natural phenomenon) told in about a minute with the map as the protagonist.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 5.23,
   "share_pct": 9,
   "template": "Not many people know that [PLACE A] and [PLACE B] are actually [SURPRISING RELATION], just [NUMBER + UNIT].",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 5.27,
   "end_s": 19.13,
   "share_pct": 23,
   "template": "And more than that, they [BIGGER CLAIM]... sometimes. Here's why. They are separated by [NAMED FEATURE]. If we look closer, we see [HIDDEN DETAIL], only [NUMBER] apart.",
   "decoded_sections": [
    2,
    3,
    4
   ]
  },
  {
   "beat": "conflict",
   "start_s": 19.17,
   "end_s": 41.13,
   "share_pct": 37,
   "template": "[SIDE A] belongs to [OWNER A] and is home to [SMALL PLACE] with [COUNT] [THINGS]. [SIDE B] belongs to [OWNER B] and is [CONTRAST FACT]. So [SMALL PLACE] is the [SUPERLATIVE], just [NUMBER] away.",
   "decoded_sections": [
    5,
    6,
    7,
    8
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 41.17,
   "end_s": 49.63,
   "share_pct": 14,
   "template": "And the point is: in [SEASON / CONDITION], [CHANGE HAPPENS], making it possible to [IMPOSSIBLE ACTION].",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "resolution",
   "start_s": 49.67,
   "end_s": 57.5,
   "share_pct": 13,
   "template": "Even stranger, there is a [HIDDEN LINE / RULE] between them. The difference is [NUMBER + UNIT]. If you cross from [SIDE A]...",
   "decoded_sections": [
    10
   ]
  },
  {
   "beat": "ending",
   "start_s": 57.5,
   "end_s": 60.0,
   "share_pct": 4,
   "template": "...you will [PAYOFF], a kind of [MEMORABLE LABEL].",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Satellite globe, subject region filled with a waving texture/colour; camera pulls back x0.40 with about -43 deg roll over 3.2 s (ease-in-out); glowing line draws the long way between the two places; at 3.7-4.4 s the globe rolls to the short side and a number label blur-pops over the tiny gap.",
  "text_or_voice": "VO from frame 0: 'Not many people know that [A] and [B] are [SURPRISING RELATION]...' with 3-5 word burned-in subtitle chunks in the lower third.",
  "duration_s": 3.0
 },
 "narration": {
  "mode": "voice-over + burned-in subtitles",
  "tone": "curious, friendly fun-fact explainer with one light joke beat",
  "wpm": 218,
  "avg_sentence_words": 11.9,
  "language_register": "plain spoken English, informal connectors ('And here is why', 'Interesting that...'), numbers as figures"
 },
 "animation_style": {
  "dimension": "2.5D (zoomable satellite world + flat 2D overlays)",
  "look": "photographic satellite base with flat / neon-glow fills, white glow strokes, one flat pastel map interlude",
  "detail_level": "high base imagery, low-detail flat overlays and silhouette icons",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 30
  }
 },
 "protagonist": {
  "treatment": "places as characters, each side with a fixed colour/texture identity",
  "notes": "Side A cool blue/cyan + its flag fill, side B coral/red + its flag fill, carried through every scene; people only as silhouette pins, a hiker icon and one small white-outlined sticker."
 },
 "scene_rhythm": {
  "avg_scene_s": 2.86,
  "min_scene_s": 0.7,
  "max_scene_s": 5.3,
  "connection": "zoom-through on one continuous camera (14 of 20 seams), plus 2 dark-blob wipes, 1 whip zoom, 3 cross-dissolves"
 },
 "motion": {
  "easing": [
   "log-zoom ease-in-out, front-loaded (0.01/0.13/0.47/0.81/0.96/1.00 at 0/20/40/60/80/100 %)",
   "whip zoom ease-in (accelerating into seam)",
   "label drop-in exponential ease-out (35 f)"
  ],
  "speed": "dives x38-x177 in 2.8-8.2 s; pull-outs x0.03-x0.06 in 1.7-3.2 s; holds drift +-5-15 % with slow roll",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "pull-back + roll",
    "amount": "x0.40, -43 deg",
    "frames": "f0-95 (95 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "globe roll + push",
    "amount": "x1.21, +36 deg",
    "frames": "f95-154 (59 f)",
    "curve": "ease-in"
   },
   {
    "type": "dive",
    "amount": "x177, +27 deg",
    "frames": "f300-545 (245 f)",
    "curve": "ease-in-out, front-loaded"
   },
   {
    "type": "pull-out",
    "amount": "x0.063, -19 deg",
    "frames": "f545-600 (55 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "push",
    "amount": "x47",
    "frames": "f640-725 (85 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "dive + roll",
    "amount": "x26, -33 deg",
    "frames": "f725-790 (65 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "slow pull-back drift",
    "amount": "x0.63, -20 deg",
    "frames": "f790-915 (125 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "fast pull-out",
    "amount": "x0.028, +17 deg",
    "frames": "f915-965 (50 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "push + roll",
    "amount": "x2.27, +46 deg",
    "frames": "f965-1085 (120 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "whip zoom",
    "amount": "x4.0, +23 deg, motion blur",
    "frames": "f1085-1106 (21 f)",
    "curve": "ease-in"
   },
   {
    "type": "pull-back",
    "amount": "x0.34",
    "frames": "f1160-1235 (75 f)",
    "curve": "ease-out"
   },
   {
    "type": "pull-out + roll",
    "amount": "x0.058, -59 deg",
    "frames": "f1235-1330 (95 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "pull-out",
    "amount": "x0.056",
    "frames": "f1470-1560 (90 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "dive",
    "amount": "x38",
    "frames": "f1595-1680 (85 f)",
    "curve": "ease-in-out"
   },
   {
    "type": "final drift",
    "amount": "x0.55, +14 deg",
    "frames": "f1680-1800 (120 f)",
    "curve": "ease-in-out"
   }
  ],
  "camera_moves_note": "frame numbers are from the 60 s reference; re-time each move to the new VO sentence starts and keep ~20-21 moves/min (avg 2.86 s); zoom factors are relative to the previous move's end"
 },
 "typography": {
  "fonts": [
   {
    "role": "subtitles",
    "family": "Roboto",
    "weight": 500,
    "case": "sentence",
    "size_px": 52
   },
   {
    "role": "region labels",
    "family": "Inter",
    "weight": 800,
    "case": "upper",
    "size_px": 118
   },
   {
    "role": "place labels",
    "family": "Inter",
    "weight": 700,
    "case": "title",
    "size_px": 96
   },
   {
    "role": "data labels (distance, clock)",
    "family": "Inter",
    "weight": 800,
    "case": "mixed",
    "size_px": 72
   },
   {
    "role": "joke speech box",
    "family": "Inter",
    "weight": 900,
    "case": "upper",
    "size_px": 60
   }
  ],
  "in_anim": "subtitles: 3 f fade-in after a 2 f gap; place labels typed ~0.45 char/f or blur-in per word (~8 f); region caps drop from top scale 1.45->1.0 ease-out 35 f; numbers count up",
  "out_anim": "subtitles hard cut; labels grow + ghost fade or ride off with the camera",
  "highlight": "none in subtitles; hero word becomes a map label/graphic",
  "subtitle_layout": {
   "baseline_y_px": 1565,
   "align": "center",
   "chunk_words": [
    3,
    5
   ],
   "chunk_s": 1.3,
   "legibility": "no box; soft shadow only. On light scenes (flat pastel map, white ice) use a dark shadow rgba(14,31,45,0.9) blur 10 px + 3 px ink #1B2432 outline, else #D6E4EC is unreadable"
  },
  "label_glow": "white labels: white outer glow ~24 px; distance/number labels: cyan #60ECFE glow; arrows white glow ~16 px"
 },
 "colors": {
  "primary": "#0E1F2D",
  "secondary": "#2C7380",
  "accent": "#FB6442",
  "background": "#0E1F2D",
  "text": "#FFFFFF",
  "arc": [
   {
    "beat": "hook",
    "shift": "natural satellite (ocean #03344A) + flag fills, magenta line #E250BA"
   },
   {
    "beat": "setup",
    "shift": "flat pastel map (sea #5FD4DB, coral #FD6B6B, periwinkle #7693FE) -> dark satellite with neon coral #FB6442 / cyan #60ECFE -> deep navy #0E1F2D"
   },
   {
    "beat": "conflict",
    "shift": "split tints plum #4D4656 / cobalt #254D82 -> natural imagery with flag fills, teal pins #027E96, yellow counter #EBEE24"
   },
   {
    "beat": "turning_point",
    "shift": "all-white ice #DEECF5, red dashed border #D6586E, ink icons #1B2432"
   },
   {
    "beat": "resolution",
    "shift": "teal map #2C6474 darkening to navy #0F2431 with pure white lines"
   },
   {
    "beat": "ending",
    "shift": "navy + white, one colourful sticker"
   }
  ],
  "accent_2": "#60ECFE",
  "data": "#EBEE24",
  "text_subtitle": "#D6E4EC",
  "side_roles": {
   "side_a": "#60ECFE",
   "side_b": "#FB6442"
  },
  "turn_luma": "brightest, not darkest: the twist goes all-white (ice #DEECF5, ink icons #1B2432); generic 'turn is darkest' checks do not apply"
 },
 "transitions": {
  "types": [
   {
    "type": "zoom-through (continuous camera)",
    "count": 14,
    "frames": "n/a (camera move)"
   },
   {
    "type": "dark-blob wipe + whoosh",
    "count": 2,
    "frames": "5 f, soft black disc sweeps L->R then R->L"
   },
   {
    "type": "whip zoom with roll + motion blur",
    "count": 1,
    "frames": "21 f, ease-in"
   },
   {
    "type": "cross-dissolve / texture morph",
    "count": 3,
    "frames": "10-22 f"
   }
  ],
  "per_minute": 20,
  "luma_cuts_per_min": "~3 (only the 2 blob wipes + whip register as hard luma jumps); zoom-throughs and dissolves do not, so test shot rhythm against declared camera moves, not detected cuts"
 },
 "sound": {
  "music": "very quiet tonal ambient bed (~-40 dB in VO gaps, ~25 dB under VO), no clear beat",
  "bpm_range": [
   100,
   120
  ],
  "build": "flat; energy from VO pace and camera moves",
  "sfx": [
   {
    "sfx": "whoosh",
    "hits_on": "dark-blob wipe 1, 5.2-6.0 s"
   },
   {
    "sfx": "whoosh",
    "hits_on": "dark-blob wipe 2, 9.9-10.4 s"
   },
   {
    "sfx": "pops / whooshes (not measurable under VO)",
    "hits_on": "pins, whip zoom, ice freeze, sticker"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   45,
   75
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Keep one continuous zoomable world and travel through it; let zoom-throughs be the cuts.",
  "Give each side of the story one colour/texture identity and keep it in every scene.",
  "Land every graphic on its VO word and turn every number into a visual (arrow + count-up)."
 ],
 "donts": [
  "Don't hold a static frame longer than ~5 s; always drift, roll or zoom.",
  "Don't add per-word highlighting or boxes to subtitles; the map carries the emphasis.",
  "Don't use bouncy overshoot on the camera; keep smooth ease-in-out on log zoom."
 ],
 "source": {
  "rank": 7,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShxM72YgPB8hdl7qPF0pR0FfdsQETGKqQkBfM2Sj5ZaWK34/",
  "decoded_from": "r07/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/35/03/d1/3503d189023e71dffb8a534bbcd5cb23_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "what_moves": "No acting characters. The 'characters' are places (land masses) plus small flat icons: flag/texture fills on land, pins with soldier silhouettes, a speech box, one ink hiker silhouette, labels/arrows/counters, snow particles and an end sticker. The rig = overlay elements parented to the map (they ride the camera) plus one cut-out puppet (hiker).",
  "build": "cut-out layers (flat vector icons + map-locked overlay layers); hiker = cut-out puppet with per-frame mesh/skew deformation and pose swaps; flag fills = displacement-warped texture clipped to the land mask",
  "parts": [
   {
    "part": "land fill (flag/colour)",
    "pivot": "land polygon (map space)",
    "moves": "texture swap + displacement wave",
    "range": "fill opacity 0->1 in ~30 f (f960-990); flag folds displace ~2-4 % of fill width (est)",
    "notes": "clipped to the coastline, terrain stays visible through it (multiply/overlay-style), white stripe = bare terrain; starts flat/static, waves when the camera moves (f1224-1260); cross-dissolves to bare satellite in 12 f (f733-745)"
   },
   {
    "part": "land drop shadow / halo",
    "pivot": "same land polygon",
    "moves": "parented, opacity",
    "range": "darkens sea luma 30 -> 11 (near side) and 30 -> 2 (far side) over 80-200 px @720 (= 120-300 px @1080), offset lower-right",
    "notes": "measured f1040; appears whenever a land piece is 'lifted' with a fill"
   },
   {
    "part": "pin (teal disc + white ring + soldier silhouette)",
    "pivot": "pin tip (bottom)",
    "moves": "scale pop",
    "range": "0 -> 100 % in 10 f (f1022-1032), overshoot <=2 % scale, 3 pins staggered ~3 f (est)",
    "notes": "lands on its VO word ('military')"
   },
   {
    "part": "speech box (black, white stroke, caps)",
    "pivot": "tail tip on the pin",
    "moves": "scale pop + slight tilt (-8 deg est)",
    "range": "0 -> 100 % in 11 f (f1036-1047), no overshoot",
    "notes": "exits by being carried off-frame by the whip camera, not animated out"
   },
   {
    "part": "hiker silhouette (ink #1B2432)",
    "pivot": "feet",
    "moves": "scale-in, translate, per-frame skew/stretch, pose swap",
    "range": "pop-in 10 f (area 60 % -> 100 %, f1398-1408); travel ~2 px/f @360 = 6 px/f @1080 up-left; width breathes +-25 % (51-95 px @360) on a 27 f stride; pose swaps at f1409, 1436, 1463 (every 27 f) each held 3 f; shrink-out 6 f (f1476-1482)",
    "notes": "moves on ones; shape changes every frame (mask diff 0.05-0.11/f), larger jumps (0.24-0.32) at swaps"
   },
   {
    "part": "labels (place, region caps, data)",
    "pivot": "text centre / anchor point on map",
    "moves": "translate+scale (drop-in), type-on, blur-in, grow+ghost fade out",
    "range": "caps drop 1.45 -> 1.0 + ~130 px @1080 in 35 f ease-out; type 0.45 char/f; blur-in 8 f/word; exit grows ~1.3x (est) while fading ~15-30 f",
    "notes": "rotated to follow the line/coast they describe"
   },
   {
    "part": "double arrow + distance label",
    "pivot": "arrow midpoint",
    "moves": "scale grow from centre, number count",
    "range": "grow 16 f (f480-496); exit shrinks to 0 about centre in ~12 f (f1234-1246); value counts 6 -> 1.9 -> 2.4 mi over 25 f",
    "notes": "label rotated along the arrow"
   },
   {
    "part": "counter pill (dark box, white stroke, yellow icon+digits)",
    "pivot": "pin line end",
    "moves": "scale-in then digit count",
    "range": "appears over ~8 f (f859-867); counts 17 -> 82 in 32 f (f864-896)",
    "notes": "lands on 'people'"
   },
   {
    "part": "snow particles",
    "pivot": "screen space",
    "moves": "translate drift, fade",
    "range": "20-60 small white dots (2-6 px @1080, est), slow drift; density grows f1250-1290",
    "notes": "not parented to map; continue through the zoom"
   },
   {
    "part": "end sticker (white-outlined cut-out)",
    "pivot": "centre",
    "moves": "dot -> scale pop",
    "range": "white dot f1760, sticker 0 -> 100 % in 12 f (f1760-1772), overshoot <1 %, then rides the camera pull-out",
    "notes": "only cartoon characters in the video; simple cut-out, no internal animation"
   }
  ],
  "pose_method": "swaps (hiker: continuous per-frame deformation with 3-f pose swaps); all other elements are pose-to-pose pops with holds",
  "frame_rate": {
   "unique_fps": 30,
   "on": "ones (27 of 1799 frame pairs near-identical; hiker shape changes every frame)"
  },
  "cycles": [
   {
    "name": "hiker walk/hop",
    "period_frames": 27,
    "amplitude": "width +-25 %, swap held 3 f, forward 6 px/f @1080"
   },
   {
    "name": "flag wave",
    "period_frames": "~30 (est, visual)",
    "amplitude": "folds ~2-4 % of fill width (est)"
   },
   {
    "name": "snow drift",
    "period_frames": "none (continuous drift)",
    "amplitude": "est <=2 px/f @1080"
   }
  ],
  "acting": {
   "expression_changes": "none (no faces animate)",
   "hold_frames_before_cut": "overlays hold 10-60 f after landing; labels leave 0-6 f before a seam (f912-918)",
   "overshoot_pct": "0-2 (pins <=2 % scale; labels/arrows/box 0)",
   "squash_stretch": "hiker only: horizontal stretch +-25 % per stride; nothing else"
  },
  "secondary": [
   "flag fill waves while the camera moves",
   "dark drop-shadow halo follows each filled land piece",
   "label glow breathes with scale (est)",
   "snow particles keep drifting over the twist"
  ],
  "prop_attach": "Every overlay is parented to MAP space (rides the camera zoom/roll) except subtitles and snow (screen space). Pins sit on the land; speech box parented to its pin; arrow ends pinned to the two coasts; counter pinned to the town label line.",
  "rig_recipe": "1) From the Flow sheet, cut the icon as one flat silhouette (ink #1B2432 or teal pin #027E96 with white ring); keep 2-3 alternate poses as separate cut-outs. 2) Parent it to the map layer at its geographic spot so it zooms/rolls with the camera. 3) Pop in: scale 0->1 over 8-12 f ease-out, overshoot <=2 %, on its VO word. 4) For a walker: translate 6 px/f @1080 along the route, add a 27 f stride cycle (scaleX +-25 %, small y bob), swap to the alternate pose for 3 f once per cycle, animate on ones. 5) Exit: scale to 0 in ~6 f. 6) Land 'characters': clip a flag/colour texture to the coastline, multiply over terrain, add a lower-right soft dark halo, warp with a ~30 f displacement wave while the camera moves."
 },
 "camera_rules": {
  "default": "Never static: slow drift of 0.13-0.6 %/frame log-zoom (in or out) with 0.1-0.12 deg/frame roll (measured f1330-1470: +0.135 %/f, +0.11 deg/f; f1680-1790: -0.61 %/f, +0.12 deg/f). Zoom anchored on the subject at frame centre (anchor within 2 % of centre on all straight dives).",
  "by_shot_type": [
   {
    "shot_type": "hook pull-back + roll",
    "move": "pull-out with roll",
    "amount": "x0.40, -43 deg",
    "frames": 95,
    "curve_lut_2f": [
     0.0,
     0.04,
     0.08,
     0.12,
     0.17,
     0.22,
     0.26,
     0.31,
     0.35,
     0.39,
     0.43,
     0.47,
     0.5,
     0.53,
     0.55,
     0.57,
     0.59,
     0.6,
     0.61,
     0.61,
     0.62,
     0.64,
     0.66,
     0.68,
     0.71,
     0.74,
     0.78,
     0.81,
     0.84,
     0.87,
     0.89,
     0.91,
     0.92,
     0.94,
     0.95,
     0.96,
     0.97,
     0.98,
     0.98,
     0.99,
     0.99,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "subject region, pan up-left as globe reveals",
    "trigger": "VO frame 0",
    "motion_blur": "none",
    "depth_layers": "globe + fills + laser line"
   },
   {
    "shot_type": "globe roll to the short way",
    "move": "roll + push (ease-in)",
    "amount": "x1.30, +35 deg",
    "frames": 59,
    "curve_lut_2f": [
     0.0,
     -0.0,
     -0.0,
     -0.01,
     -0.01,
     -0.02,
     -0.02,
     -0.02,
     -0.02,
     -0.01,
     0.0,
     0.04,
     0.1,
     0.16,
     0.21,
     0.27,
     0.32,
     0.36,
     0.4,
     0.43,
     0.45,
     0.47,
     0.48,
     0.5,
     0.53,
     0.57,
     0.64,
     0.71,
     0.81,
     0.93,
     1.0
    ],
    "anchor": "gap between the two places",
    "trigger": "before the number word",
    "motion_blur": "none",
    "depth_layers": "globe"
   },
   {
    "shot_type": "big dive (locate -> reveal)",
    "move": "push-in on log zoom, slight roll",
    "amount": "x8.4 in 60 f then x23 in 185 f (x177 total over 245 f), +33 deg",
    "frames": 245,
    "curve_lut_2f": [
     0.0,
     0.01,
     0.03,
     0.04,
     0.07,
     0.09,
     0.12,
     0.16,
     0.21,
     0.26,
     0.32,
     0.39,
     0.45,
     0.52,
     0.58,
     0.64,
     0.7,
     0.74,
     0.78,
     0.81,
     0.85,
     0.87,
     0.9,
     0.92,
     0.94,
     0.95,
     0.96,
     0.98,
     0.99,
     0.99,
     1.0
    ],
    "anchor": "centre (offset <=2 %)",
    "trigger": "'separated by' / 'look closer'",
    "motion_blur": "none added; base goes soft at peak speed (Laplacian sharpness 490 -> 145 at 5-10 %/f)",
    "depth_layers": "satellite base + neon fill + label riding the dive"
   },
   {
    "shot_type": "fast pull-out (to show both sides)",
    "move": "pull-out, ease-in-out",
    "amount": "x0.028-x0.066, -20 to +19 deg",
    "frames": "50-55",
    "curve_lut_2f": [
     0.0,
     0.01,
     0.04,
     0.06,
     0.1,
     0.15,
     0.21,
     0.28,
     0.36,
     0.44,
     0.51,
     0.59,
     0.66,
     0.73,
     0.78,
     0.83,
     0.87,
     0.9,
     0.93,
     0.95,
     0.97,
     0.98,
     0.99,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "centre, or pan 18 % to re-centre the new pair",
    "trigger": "'divide' / 'Big Diomede'",
    "motion_blur": "none; low-res tile blocks swap visibly f925-931",
    "depth_layers": "satellite tiles"
   },
   {
    "shot_type": "push to fact (place)",
    "move": "push-in",
    "amount": "x45",
    "frames": 85,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.04,
     0.06,
     0.09,
     0.12,
     0.17,
     0.2,
     0.23,
     0.26,
     0.3,
     0.33,
     0.37,
     0.41,
     0.45,
     0.49,
     0.53,
     0.57,
     0.61,
     0.65,
     0.69,
     0.72,
     0.75,
     0.77,
     0.8,
     0.82,
     0.83,
     0.85,
     0.86,
     0.88,
     0.89,
     0.9,
     0.9,
     0.91,
     0.92,
     0.92,
     0.93,
     0.93,
     0.94,
     0.95,
     0.96,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "centre",
    "trigger": "'belongs to'",
    "motion_blur": "none",
    "depth_layers": "satellite + flag fill + label"
   },
   {
    "shot_type": "dive + roll into detail",
    "move": "push + roll",
    "amount": "x22, -35 deg",
    "frames": 65,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.05,
     0.08,
     0.11,
     0.15,
     0.19,
     0.24,
     0.29,
     0.34,
     0.4,
     0.46,
     0.51,
     0.57,
     0.62,
     0.67,
     0.71,
     0.75,
     0.78,
     0.81,
     0.84,
     0.86,
     0.88,
     0.9,
     0.92,
     0.93,
     0.94,
     0.96,
     0.97,
     0.98,
     0.98,
     0.99,
     1.0
    ],
    "anchor": "-18 % x (pans while zooming)",
    "trigger": "mid-sentence continuation",
    "motion_blur": "none",
    "depth_layers": "flag cross-dissolving to satellite"
   },
   {
    "shot_type": "slow push with roll (contrast/joke)",
    "move": "push + roll",
    "amount": "x2.5, +50 deg",
    "frames": 120,
    "curve_lut_2f": [
     0.0,
     0.03,
     0.16,
     0.37,
     0.6,
     0.77,
     0.87,
     0.91,
     0.92,
     0.92,
     1.0
    ],
    "anchor": "centre",
    "trigger": "'belongs to Russia'",
    "motion_blur": "none",
    "depth_layers": "fill + halo + pins + speech box"
   },
   {
    "shot_type": "whip zoom (seam)",
    "move": "ease-in zoom + roll + translate",
    "amount": "x4.5, +18 deg, pan ~900 px @720 up-left",
    "frames": 21,
    "curve_lut_2f": [
     0.0,
     0.03,
     0.07,
     0.12,
     0.17,
     0.24,
     0.33,
     0.45,
     0.6,
     0.78,
     0.94,
     1.0
    ],
    "anchor": "far off-centre (62 %, 24 %) = mostly translation",
    "trigger": "'Therefore'",
    "motion_blur": "yes, directional: sharpness 936 -> 209 at peak (14.5 %/f)",
    "depth_layers": "overlays carried off with the move"
   },
   {
    "shot_type": "pull-back reveal",
    "move": "pull-out, fast start then settle and second push-out",
    "amount": "x0.34",
    "frames": 75,
    "curve_lut_2f": [
     0.0,
     0.11,
     0.21,
     0.29,
     0.36,
     0.43,
     0.47,
     0.51,
     0.54,
     0.57,
     0.6,
     0.62,
     0.64,
     0.65,
     0.66,
     0.67,
     0.68,
     0.69,
     0.69,
     0.7,
     0.7,
     0.7,
     0.7,
     0.7,
     0.71,
     0.71,
     0.72,
     0.73,
     0.75,
     0.76,
     0.78,
     0.8,
     0.82,
     0.85,
     0.87,
     0.9,
     0.94,
     0.98,
     1.0
    ],
    "anchor": "centre",
    "trigger": "'separated by two miles'",
    "motion_blur": "none",
    "depth_layers": "arrow + label"
   },
   {
    "shot_type": "pull-out + big roll into twist",
    "move": "pull-out + roll",
    "amount": "x0.084, -52 deg",
    "frames": 95,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.04,
     0.07,
     0.1,
     0.13,
     0.16,
     0.2,
     0.24,
     0.29,
     0.34,
     0.39,
     0.45,
     0.5,
     0.56,
     0.62,
     0.65,
     0.65,
     0.66,
     0.68,
     0.72,
     0.76,
     0.79,
     0.82,
     0.85,
     0.88,
     0.9,
     0.92,
     0.94,
     0.95,
     0.97,
     0.98,
     0.98,
     0.99,
     1.0,
     1.0,
     1.01,
     1.01,
     1.01,
     1.01,
     1.01,
     1.01,
     1.01,
     1.01,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "centre",
    "trigger": "'in the winter'",
    "motion_blur": "none",
    "depth_layers": "snow (screen) + ice matte + flag markers"
   },
   {
    "shot_type": "hold under effect",
    "move": "drift push",
    "amount": "x1.21, +15 deg over 140 f",
    "frames": 140,
    "curve_lut_2f": [
     0.0,
     0.13,
     0.27,
     0.42,
     0.55,
     0.66,
     0.76,
     0.84,
     0.9,
     0.96,
     1.0
    ],
    "anchor": "centre",
    "trigger": "effect plays",
    "motion_blur": "none",
    "depth_layers": "ice + hiker + snow"
   },
   {
    "shot_type": "pull-out after dissolve",
    "move": "pull-out",
    "amount": "x0.053",
    "frames": 90,
    "curve_lut_2f": [
     0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     -0.0,
     0.0,
     0.01,
     0.03,
     0.06,
     0.1,
     0.16,
     0.23,
     0.31,
     0.38,
     0.45,
     0.52,
     0.57,
     0.62,
     0.66,
     0.7,
     0.73,
     0.76,
     0.79,
     0.81,
     0.83,
     0.85,
     0.87,
     0.89,
     0.9,
     0.91,
     0.93,
     0.94,
     0.95,
     0.96,
     0.97,
     0.97,
     0.98,
     0.99,
     0.99,
     1.0,
     1.0
    ],
    "anchor": "centre",
    "trigger": "sentence start",
    "motion_blur": "none",
    "depth_layers": "satellite"
   },
   {
    "shot_type": "settle before dive",
    "move": "small pull-back then push (anticipation)",
    "amount": "-0.6 then +1.0 of x1.08",
    "frames": 35,
    "curve_lut_2f": [
     0.0,
     -0.14,
     -0.26,
     -0.36,
     -0.45,
     -0.51,
     -0.55,
     -0.59,
     -0.59,
     -0.58,
     -0.53,
     -0.45,
     -0.34,
     -0.19,
     -0.0,
     0.23,
     0.5,
     0.82,
     1.0
    ],
    "anchor": "centre",
    "trigger": "before the number",
    "motion_blur": "none",
    "depth_layers": "line + label"
   },
   {
    "shot_type": "closer dive",
    "move": "push-in",
    "amount": "x37",
    "frames": 85,
    "curve_lut_2f": [
     0.0,
     0.01,
     0.02,
     0.03,
     0.04,
     0.05,
     0.07,
     0.08,
     0.1,
     0.12,
     0.14,
     0.17,
     0.2,
     0.23,
     0.26,
     0.3,
     0.34,
     0.38,
     0.43,
     0.47,
     0.52,
     0.57,
     0.62,
     0.67,
     0.71,
     0.75,
     0.78,
     0.82,
     0.84,
     0.87,
     0.91,
     0.94,
     0.96,
     0.97,
     0.98,
     0.99,
     0.99,
     0.99,
     1.0,
     1.0,
     1.0,
     1.0,
     1.0
    ],
    "anchor": "centre",
    "trigger": "'difference is'",
    "motion_blur": "none",
    "depth_layers": "date line + labels scaling past camera"
   },
   {
    "shot_type": "final drift",
    "move": "pull-out + roll",
    "amount": "x0.50, +14 deg",
    "frames": 119,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.08,
     0.19,
     0.37,
     0.54,
     0.68,
     0.8,
     0.89,
     0.95,
     1.0
    ],
    "anchor": "centre",
    "trigger": "'cross the border'",
    "motion_blur": "none",
    "depth_layers": "arrow + sticker"
   }
  ],
  "curve_note": "curve_lut_2f = normalized cumulative log-zoom sampled every 2 frames (moves >100 f: 11 samples at 0..100 %). Measured from per-frame similarity transforms (LK optical flow + RANSAC on 360x640). Peak zoom speed: dives 7.5-9.3 %/f, fastest pull-out 14.8 %/f, whip 14.5 %/f.",
  "transitions_camera": "Speed is carried across seams: 14 of 20 seams are the zoom itself (no cut). Dark-blob wipes (5 f, L->R then R->L) keep the same framing on both sides. The whip accelerates (ease-in) into the seam, moving up-left, and lands into a decelerating push. Pull-outs often settle with a small reverse (anticipation, 0.4-0.6 of the move) before the next dive.",
  "shake": "none (residual jitter 0.06-0.34 px @720 in holds)",
  "forbidden": [
   "handheld shake",
   "static locked frame >5 s",
   "overshoot/bounce on camera",
   "hard cuts mid-sentence (use zoom-through)",
   "dolly/parallax 3D tilt (camera stays top-down; only zoom, roll, pan)"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "satellite base",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "tiled zoom levels; soft/low-res at peak zoom speed",
    "animated": "per frame (camera)",
    "measured": "visual + sharpness drop with zoom rate"
   },
   {
    "name": "tile-loading blocks",
    "type": "scanlines",
    "order": "over base",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "rectangular tiles ~1/4-1/3 frame width, sharper tile swaps in over blurry one",
    "animated": "per frame, 6 f (f925-931) during fastest pull-out",
    "measured": "frames f925-931"
   },
   {
    "name": "land drop-shadow halo",
    "type": "vignette",
    "order": "under fills, over sea",
    "blend": "multiply",
    "opacity": "sea luma 30 -> 11 near side, -> 2 far side",
    "size_or_scale": "120-300 px @1080 feather, offset lower-right",
    "animated": "parented to land",
    "measured": "luma row through island f1040"
   },
   {
    "name": "flag / colour land fill",
    "type": "grade",
    "order": "over base",
    "blend": "multiply/overlay (terrain relief visible through)",
    "opacity": "0.8-1.0 (est)",
    "size_or_scale": "clipped to coastline",
    "animated": "per frame wave when moving",
    "measured": "crops f1188-1260"
   },
   {
    "name": "neon fills",
    "type": "glow",
    "order": "over base",
    "blend": "screen/add",
    "opacity": 1.0,
    "size_or_scale": "outer glow ~20-30 px @1080 (est)",
    "animated": "fade 25 f (f400-425)",
    "measured": "visual sheet_02/03"
   },
   {
    "name": "label/line glow",
    "type": "glow",
    "order": "over",
    "blend": "screen",
    "opacity": "0.5-0.8 (est)",
    "size_or_scale": "10-15 px radius @1080 (est); white on places/lines, cyan on numbers",
    "animated": "static",
    "measured": "luma profile across 'Diomede' f830 (glow falloff over ~6 px @720)"
   },
   {
    "name": "split tints",
    "type": "grade",
    "order": "over base",
    "blend": "multiply/normal at high opacity",
    "opacity": "~0.85 (est)",
    "size_or_scale": "half frames: plum #4D4656 / cobalt #254D82",
    "animated": "snap on 5 f, fade 11 f",
    "measured": "f575-666"
   },
   {
    "name": "ice noise matte",
    "type": "dust",
    "order": "over base",
    "blend": "normal (noise-threshold reveal)",
    "opacity": 1.0,
    "size_or_scale": "blobby noise patches, full frame by 22 f",
    "animated": "per frame (f1278-1300)",
    "measured": "sheet_06"
   },
   {
    "name": "snow particles",
    "type": "dust",
    "order": "over all but subtitles",
    "blend": "screen",
    "opacity": "0.6-1.0 (est)",
    "size_or_scale": "2-6 px @1080 (est)",
    "animated": "per frame drift",
    "measured": "visual f1250-1490"
   },
   {
    "name": "dark-blob wipe",
    "type": "vignette",
    "order": "over",
    "blend": "normal (soft black disc)",
    "opacity": 1.0,
    "size_or_scale": "full frame",
    "animated": "5 f",
    "measured": "cuts.txt peaks f155-159, f295-299"
   },
   {
    "name": "whip motion blur",
    "type": "DOF blur",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "directional along whip, sharpness -78 %",
    "animated": "21 f, peak at 76 %",
    "measured": "Laplacian variance f1085-1106"
   },
   {
    "name": "white sticker border",
    "type": "sticker",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "~8-10 px @1080 white stroke + soft shadow (est)",
    "animated": "pop 12 f",
    "measured": "white area f1760-1772"
   }
  ],
  "grade": {
   "black_point": "crushed: p0.5 luma 28 median, true 0 in navy/halo frames",
   "white_point": "255 on labels/ice; p99.5 median 247",
   "saturation": "high: HSV S mean 0.56 (5-95 %: 0.12 ice - 0.81 neon)",
   "tint": "cool teal-navy (mean BGR 103/94/69); warm only in coral/flag/terrain",
   "contrast_curve": "high-contrast S: dark sea, bright overlays; clean digital (no grain: flat navy high-pass std 0.08, temporal 0.36)"
  },
  "per_section": "hook: natural + flag fills, laser line; tease: flat pastel map (no satellite), rays + flare; locate: neon fills + glow; reveal: natural, white glow outlines; divide: split tints; sides: flag fills + halo + pins; restate: arrow; twist: snow + ice matte + ink icons; closer: navy BG, white glowing lines, sticker",
  "forbidden": [
   "film grain / noise",
   "paper or halftone textures",
   "vignette on the frame (ice frames: corners within +-5 % of centre)",
   "light leaks",
   "scanline/VHS looks",
   "bokeh/DOF on the map",
   "subtitle boxes"
  ]
 }
}
```

---

## Evidence Board Whodunit
A locked-off true-crime "case file": four AI photo-collage evidence boards (portrait cut-outs, newsprint, cork, red string, wax seals) whose pieces burst into the air and snap back into place on each new idea, under a calm VO with word-highlight subtitles.
**Best use case:** history mysteries and "who really did it?" stories — hoaxes, frauds, unsolved cases, disputed inventions, lost treasures — where the story is a suspect, a list of alternatives, a caveat and a modern finding.

Decoded from rank 8 (`r08/director/01_DECODE.md`), 57.87 s, 720×1280, Spanish VO.

### Story structure (6 beats ↔ 10 decoded sections)
| Beat | Time | Share | Decoded § | Fill-in-the-blank |
|---|---|---|---|---|
| Hook | 0.0–4.9 s | 8.5 % | 1 | "When the [CASE NAME] was exposed, one question was unavoidable." |
| Setup | 4.9–15.3 s | 17.9 % | 2–3 | "Who did it? The main suspect was [SUSPECT A]. He was the [ROLE] tied to [FIRST CLUE] and [SECOND CLUE]." |
| Conflict | 15.3–32.9 s | 30.5 % | 4–6 | "But other names surfaced: [B], [C], [D] — even [FAMOUS PERSON], [WHAT THEY'RE KNOWN FOR]. But careful: being pointed at doesn't prove guilt." |
| Turning point | 32.9–39.2 s | 10.8 % | 7 | "In [YEAR], a new [ANALYSIS TYPE] found [PATTERN] in how [THE EVIDENCE] was made." |
| Resolution | 39.2–48.5 s | 16.1 % | 8–9 | "Researchers concluded it pointed to a single [CULPRIT ROLE]. And [SUSPECT A] stayed the central candidate." |
| Ending | 48.5–57.9 s | 16.2 % | 10 | "[TIME] later, we probably know how [IT] was done. What's still fascinating is how it fooled [AUDIENCE] for so long." (no CTA) |

### Hook template (first 3 s)
- **Visual:** frame 0 is already the full evidence board (suspect portrait cut-out top-centre, name label under it, two evidence stickers on a map card, red string triangle). At 0.5 s the evidence stickers lift off and start orbiting the portrait; a red wax seal drops onto the face at ~1.5 s and slides down.
- **Voice/text:** VO starts at frame 0, no title card: "When the [CASE] was exposed, an unavoidable question appeared." Subtitle chunk of 3–4 words, coral box on each word as spoken.

### Narration
- **Mode:** voice-over + burned-in word-highlight subtitles (same words). No music.
- **Tone:** calm documentary narrator, slightly conspiratorial; questions are asked plainly, caveats are given ("but careful…").
- **Pace:** **149 WPM** while speaking (126 words / 50.68 s speech; 131 WPM over the full runtime). Pauses between sentences 0.5–0.7 s.
- **Sentence length:** avg **10.5 words** (range 4–17); short punch lines (4 words) at the question and the twist.
- **Register:** neutral educational Spanish (reusable in any language); dated facts ("En 2016"), named people, one celebrity surprise in the list.

### Animation style
- 2.5D photo-collage: AI-generated still plates of real-looking paper objects (B&W portrait cut-outs with white sticker edge, newsprint, maps, cork, torn tape, wax seals, push-pins, 3-D skull props), animated image-to-video style.
- Textured, high-detail, photographic paper grain; shadows under every lifted piece.
- Motion = **scatter & reassemble**: pieces fly up, rotate, orbit, cross the frame and land back exactly where they were (shots 1 and 3 end on the same still they start on). New props appear only inside a burst.
- Frame rate: 24 fps animation inside a 30 fps file (4 new + 1 repeat), some 12 fps passages; unique frames/s 16–22 because of holds.

### Character / protagonist treatment
- No animated character. The protagonist is a **B&W period portrait cut-out** (head-and-shoulders, white sticker border) pinned to the board with a typed paper name label.
- Alternative suspects = smaller mug-shot photos with typed captions around a central portrait.
- The final culprit is a **black silhouette ("THE FORGER") with a "?"** and all strings converging on its head — the verdict is shown as convergence, not a face.

### Scene rhythm
- **Avg scene (hard-cut plate) 14.5 s** (15.27 / 13.77 / 10.17 / 18.67; min 10.17, max 18.67). Avg decoded section 5.8 s.
- Inside a plate: 17 motion bursts in 58 s (0.3–4.1 s each) separated by holds of 1–3 s; a burst starts on a clause's first stressed word and settles back on its hero word.
- Plates connect by **hard cut under the last word of a sentence** (new board appears under "…sites", "…remains"), or at the peak of a chaos ramp (cut at maximum motion).

### Motion principles
- **Camera:** locked off — measured scale 1.000 ±0.0002, pan ≤0.4 px in every shot. No zoom, no pan, no parallax.
- **Burst envelope (standard):** ease-in ≈1.4 s → plateau ≈1.5 s → settle ≈0.6 s (f16–139); mean frame change peaks ≈10/255.
- **Impulse burst (new plate):** peaks within 7 frames of the cut, exponential decay τ ≈ 1.3 s (34 → 5.6 mean change over 71 f).
- **Chaos ramp into a cut:** mean change rises 9 → 23 over 2.4 s and the cut lands at the peak.
- **Overshoot:** 0 % measurable — pieces settle exactly onto their rest position (start/end still diff 1.8–2.4).
- Pieces travel in arcs with rotation (labels swing up to ~90°, notes flip upside-down and back); small props (pins, seals, balls) roll/slide along the red strings.

### Character rig
- **Build: image-to-video on a still plate.** To rebuild it, use cut-out layers: a static hero plate plus rigid prop sprites on 2-D transforms. There is no acting character.
- **Hero is a fixed anchor:** portrait, mug-shots and silhouette drift 0–2 px at 720 px and keep scale 1.00 in every plate (template match, NCC 0.99). Face, eyes, mouth and head never move; no blink, talk or breath. Props only cover the hero briefly.
- **Moving parts:** name label (rotates up to ~90° and back, lifts over the face), skull/bone stickers (orbit arcs, lift scale ~1.0→1.4 est), wax seal (drops in and slides ~400 px), pins and balls (travel along the strings), grey discs on pins, clippings, notes and "?" marks (fly in from the edges, flip, exit). Strings are redrawn from pin to pin every frame.
- **Pose method:** rest still → in-betweened burst → the identical rest still. Overshoot 0 %, no squash/stretch, 0 expression changes.
- **Timing:** 24 fps on ones inside 30 fps (4 new + 1 repeat, repeat fraction 0.17–0.20). 12 fps passage at f1290–1330. Bursts last 75–142 f; accents last 14–20 f; holds last 16–87 f with <1/255 change.
- **Speed:** p99 piece speed peaks at 26–89 px/frame at 720 px (median ~69). Up to 27–45 % of the frame moves. Moving pieces are slightly soft (0.71–0.88× sharpness) with no directional blur.
- **Burst envelope (11 points):** standard 0.24 .46 .56 .78 .99 .87 .82 .85 .84 .41 .21; new-plate impulse 0.17 .91 .99 .87 .74 .68 .56 .39 .36 .30 .19; chaos ramp into the cut 0.17 … 0.25 then 0.80 at the cut.
- **Holds before cuts:** 37 f, 0 f (cut at the chaos peak), 16 f.
- **Recipe for a new character:** take one B&W head-and-shoulders still from the Flow sheet and add halftone plus a white sticker edge of 8–12 px. Bake it into the plate. Cut each prop to an alpha PNG with a soft shadow. Keyframe x/y/rot/scale/flip arcs around the hero and land each prop exactly back in its slot on the hero word. Render at 24 fps and pulldown to 30 fps.

### Camera rules
- **Locked off, always.** Measured with ORB+RANSAC on 14 frame pairs: scale 1.0000 ±0.0002, rotation ≤0.011°, translation ≤0.5 px. No shake.
- New plates get a prop **impulse** (peak 7–17 f after the cut) instead of a camera move. Turns get a prop **chaos ramp**, with the cut at its peak. The camera stays static in both.
- Cuts are hard. No speed carries over, no whip, no zoom-through.
- **Forbidden:** push-in/zoom, pan/tilt, Ken Burns drift, parallax, handheld shake, whip, rack focus.

### Textures and overlays
- **Baked into the plate (static):** paper, newsprint, cork and wood ground (high-pass std 14–18); fine halftone on the B&W photos (~3–4 px, est); white sticker and torn-tape edges (~8–12 px, est); red string (~2–3 px).
- **Per prop:** a soft contact shadow under each lifted piece (multiply, ~0.3–0.5, est).
- **Vignette comes from the plate's dark surround, not an overlay.** Corner vs centre luma: A 152/123 (none), B 69/132, C 22/119, D 69/156.
- **No animated overlays:** no grain, dust, scratches, leaks, bloom or scanlines. In holds, 91–98 % of pixels are identical and temporal noise is 0.2–1.6, which is codec level.
- **Grade:** black point p0.5 2–15 and white point p99.5 202–236 (never 255). Saturation 17–42 %, with colour only in reds, mustard and cork; people are always B&W. Warm tint (Lab b* +7…+20). Median luma by plate: A 161, B 133, C 105, D 193.
- The top overlay is the subtitle with the coral word box (see Typography).

### Typography
| Role | Closest Google font | Weight / case | Size on 1080×1920 | Notes |
|---|---|---|---|---|
| Subtitles | Nunito (or Fredoka) | Black 900, sentence case | ≈68 px (ascender-to-baseline ≈50 px), line pitch 96 px | white #FFFFFF, soft dark shadow; 1–2 lines, ≈18 chars/line, centred, block centre at y ≈1595 (83 %), max line width ≈830 px |
| Word highlight | — | — | box ≈90 px tall, ≈12 px side padding, ~4 px radius | coral #EC6B49 box behind the current word only |
| Board labels (in plate) | Special Elite | Regular, UPPERCASE | ≈30 px | typed on torn paper strips: names, captions |
| Board headline (in plate) | Permanent Marker | Regular, UPPERCASE | ≈120 px (est. from sheets) | red marker on paper note, tilted ~10° |
| Dossier header (in plate) | Special Elite | Regular, UPPERCASE, in quotes | ≈55 px (est.) | '"A SINGLE [ROLE]"' |
- **In/out:** subtitle chunks swap instantly (hard cut, no fade). 3.6 words per chunk (1–7); single-word chunks on turns ("But," "careful,").
- **Highlight:** box jumps to the next word on its VO onset (±1 frame) with a 1–2 frame size settle.

### Color palette (measured hex)
| Role | Hex | Where |
|---|---|---|
| Primary (aged paper) | #DACFBA / #C8B79D | newsprint, cards (plate A); #D3C3AA (plate C) |
| Secondary (warm brown) | #BA7D48 / #985E34 | cork board (plate B) |
| Accent (evidence red) | #B3393A wax seal · #A63018 "?" marks · #712C25 / #95231E string · #850B11 pins | every plate |
| Accent 2 (mustard) | #C69E48 / #AC7F31 | torn paper, folders |
| Background (dark wood/desk) | #1A150E / #130D08 | plates C and D surround |
| Text | #FFFFFF on #EC6B49 highlight | subtitles |
| Neutral (B&W photos/ink) | #151311 → #8B8374 | portraits, newsprint ink |
- **Arc:** light newsprint + mustard (hook/setup) → warm orange cork (conflict, the suspect wall) → dark wood + mustard folder, low-key (caveat/new evidence) → bright off-white dossier #E6E3DA on near-black desk (verdict and close). Red stays constant as the "accusation" thread.

### Transitions
- **Hard cuts: 3 in 57.9 s = 3.1/min.**
- **Scatter & reassemble bursts (in-plate): 17 = 17.6/min** — the main transition device between ideas.
- Word-highlight jumps: 126 (one per word); subtitle chunk swaps: 35.
- No dissolves, whips, zooms or wipes.

### Sound design
- **Music:** none — VO only; every pause drops to −37…−70 dBFS (overall −17 dBFS). (librosa reads 112–117 "BPM", which is the speech syllable rate, not music.)
- **Build:** carried by the VO and by burst size (biggest burst on the verdict plate, chaos ramp before the caveat cut).
- **SFX:** none detected in the pauses or at the cuts (15.27, 29.03, 39.20 s).

### Ideal length and aspect ratio
50–60 s, 9:16, 1080×1920 (reference 720×1280), 24 fps animation in a 30 fps file.

### Do's
1. Build each plate as one complete, readable evidence board and let it rest; animate only in bursts that return pieces to their exact place.
2. Land each burst's settle on the sentence's hero word and cut to a new board under the last word of a clause.
3. Keep red as the single accusation colour (string, seals, pins, "?") and shift the paper/background tone per act.

### Don'ts
1. Don't move the camera — no zoom, pan or Ken Burns; all motion lives in the paper props.
2. Don't fade or animate subtitle chunks; swap them hard and move only the coral word box.
3. Don't end on a CTA card or a settled frame — close on the open question with the board still moving.


#### palette.json

```json
{
 "id": "evidence-board-whodunit",
 "name": "Evidence Board Whodunit",
 "description": "Locked-off true-crime case file: four AI photo-collage evidence boards (portrait cut-outs, newsprint, cork, red string, wax seals) whose pieces burst up and snap back into place on each new idea, under a calm VO with word-highlight subtitles.",
 "best_use_case": "History mysteries and 'who really did it?' stories: hoaxes, frauds, unsolved cases, disputed inventions — a prime suspect, a list of alternatives, a caveat, a modern finding, an open close.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 4.9,
   "share_pct": 8.5,
   "template": "When the [CASE NAME] was exposed, one question was unavoidable.",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 4.9,
   "end_s": 15.27,
   "share_pct": 17.9,
   "template": "Who did it? The main suspect was [SUSPECT A]. He was the [ROLE] tied to [FIRST CLUE] and [SECOND CLUE].",
   "decoded_sections": [
    2,
    3
   ]
  },
  {
   "beat": "conflict",
   "start_s": 15.27,
   "end_s": 32.93,
   "share_pct": 30.5,
   "template": "But other names surfaced: [B], [C], [D] — even [FAMOUS PERSON], [WHAT THEY'RE KNOWN FOR]. But careful: being pointed at doesn't prove guilt.",
   "decoded_sections": [
    4,
    5,
    6
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 32.93,
   "end_s": 39.2,
   "share_pct": 10.8,
   "template": "In [YEAR], a new [ANALYSIS TYPE] found [PATTERN] in how [THE EVIDENCE] was made.",
   "decoded_sections": [
    7
   ]
  },
  {
   "beat": "resolution",
   "start_s": 39.2,
   "end_s": 48.5,
   "share_pct": 16.1,
   "template": "Researchers concluded it pointed to a single [CULPRIT ROLE]. And [SUSPECT A] stayed the central candidate.",
   "decoded_sections": [
    8,
    9
   ]
  },
  {
   "beat": "ending",
   "start_s": 48.5,
   "end_s": 57.87,
   "share_pct": 16.2,
   "template": "[TIME] later, we probably know how [IT] was done. What's still fascinating is how it fooled [AUDIENCE] for so long. (no CTA)",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Frame 0 = full evidence board already built (suspect portrait cut-out, typed name label, two evidence stickers on a map card, red string triangle); at 0.5 s the stickers lift and orbit the portrait, a red wax seal drops onto the face at ~1.5 s and slides down; board snaps back to the still by 4.6 s.",
  "text_or_voice": "VO from frame 0, no title card: 'When the [CASE] was exposed, an unavoidable question appeared.' 3-4 word subtitle chunks, coral box on each spoken word.",
  "duration_s": 3.0,
  "subject_on_screen_s": 0.0,
  "note": "duration_s 3.0 = the hook template window; the hook burst itself runs 0.5-4.6 s and the hook beat ends at 4.9 s."
 },
 "narration": {
  "mode": "voice-over + burned-in word-highlight subtitles, no music",
  "tone": "calm documentary narrator, slightly conspiratorial, gives caveats",
  "wpm": 149,
  "avg_sentence_words": 10.5,
  "language_register": "neutral educational (reference in Spanish); dated facts, named people, one celebrity surprise",
  "pause_between_sentences_s": [
   0.5,
   0.7
  ],
  "sentence_words_range": [
   4,
   17
  ]
 },
 "animation_style": {
  "dimension": "2.5D photo-collage (AI stills animated image-to-video style)",
  "look": "textured photographic paper: B&W portrait cut-outs with white sticker edge, newsprint, maps, cork, tape, wax seals, push-pins, 3-D skull props; scatter-and-reassemble motion",
  "detail_level": "high",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 24
  },
  "composition": "Every plate is filled edge to edge with overlapping pieces (no empty paper areas); hero portrait big (plate A ~70 % of frame width). Subtitles sit over the board, no safe band."
 },
 "protagonist": {
  "treatment": "B&W period portrait cut-out pinned to the board with a typed name label; alternatives as small mug-shots; final culprit as a black silhouette with '?' and converging strings",
  "notes": "No animated character; identity is carried by photos, labels and red string."
 },
 "scene_rhythm": {
  "avg_scene_s": 14.47,
  "min_scene_s": 10.17,
  "max_scene_s": 18.67,
  "connection": "hard cut under the last word of a clause (or at the peak of a chaos ramp); inside a plate, 17 motion bursts settle back to the same still on hero words",
  "cut_rule": "Hard cut lands on the onset of the LAST word of the closing sentence (ref 15.27 s, 39.20 s; 39.20 = turning_point/resolution boundary) or at the peak of a 2.4 s chaos ramp mid-beat (ref 29.03 s, inside conflict, just before the caveat). Beat boundaries stay on sentence first words.",
  "plates": [
   {
    "id": "A",
    "beats": "hook+setup",
    "start_s": 0.0,
    "end_s": 15.27,
    "ground": "newsprint #C8B79D + mustard #C69E48 torn paper",
    "hero": "suspect A portrait cut-out, ~70 % of frame width, top half, typed name label across the chest",
    "evidence": "2 cut-out evidence props on a map card, red string triangle, red handwritten caption"
   },
   {
    "id": "B",
    "beats": "conflict (list of names)",
    "start_s": 15.27,
    "end_s": 29.03,
    "ground": "cork #BA7D48/#985E34 in dark-wood frame",
    "hero": "suspect A centre, 4-6 alternative mug-shots around with typed captions",
    "evidence": "marker headline note top-left (the case question), big red '?' marks, sketch card, magnifier"
   },
   {
    "id": "C",
    "beats": "caveat + turning point",
    "start_s": 29.03,
    "end_s": 39.2,
    "ground": "dark wood #1A150E around a mustard folder #AC7F31 on newsprint",
    "hero": "the celebrity suspect's portrait, large, top half",
    "evidence": "map + analysis clippings, short typed note 'ONLY A THEORY', red location pins"
   },
   {
    "id": "D",
    "beats": "resolution + ending",
    "start_s": 39.2,
    "end_s": 57.87,
    "ground": "off-white dossier #E6E3DA filling the frame on near-black desk #130D08",
    "hero": "black silhouette with '?' + typed role label, strings converging on it",
    "evidence": "grid of 6-9 evidence cut-outs with handwritten annotations, dossier header in quotes"
   }
  ]
 },
 "motion": {
  "easing": [
   "burst: ease-in ~1.4 s, plateau ~1.5 s, settle ~0.6 s",
   "impulse on new plate: peak within 7 f, exponential decay tau ~1.3 s",
   "chaos ramp into cut: mean change 9 -> 23 over 2.4 s"
  ],
  "speed": "peak mean frame change ~10/255 (standard burst), 34/255 (verdict-plate impulse)",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "locked",
    "amount": "scale 1.000 +/-0.0002, pan <=0.4 px",
    "frames": "all 1736",
    "curve": "none"
   }
  ],
  "burst_only_props": "Each burst brings extra props that exist only while it moves and leave before it settles: red map pins, coral/red wax discs, black balls, magnifier rings, red '?' marks, clipping scraps.",
  "measure_note": "Mean frame change values are 0-255 luma, mean abs diff between consecutive frames downscaled to 54x96 (same as tests/harness/measure.py); its 18 cut threshold also fires during chaos ramps (ref f818-f867), so count hard cuts by plate change, not threshold."
 },
 "typography": {
  "fonts": [
   {
    "role": "subtitle",
    "family": "Nunito (alt. Fredoka)",
    "weight": 900,
    "case": "sentence",
    "size_px": 68
   },
   {
    "role": "board_label (baked in plate)",
    "family": "Special Elite",
    "weight": 400,
    "case": "upper",
    "size_px": 30
   },
   {
    "role": "board_headline (baked in plate)",
    "family": "Permanent Marker",
    "weight": 400,
    "case": "upper",
    "size_px": 120
   },
   {
    "role": "dossier_header (baked in plate)",
    "family": "Special Elite",
    "weight": 400,
    "case": "upper",
    "size_px": 55
   }
  ],
  "in_anim": "subtitle chunk appears instantly (hard swap), 1-2 lines, block centre y ~1595 on 1920",
  "out_anim": "instant swap to next chunk, no fade",
  "highlight": "coral #EC6B49 box (~90 px tall, ~4 px radius) behind the current word, jumps on the VO onset +/-1 frame with a 1-2 f size settle; text white #FFFFFF with soft dark shadow",
  "subtitle_layout": {
   "chunk_words_avg": 3.6,
   "chunk_words_range": [
    1,
    7
   ],
   "single_word_chunks_on": [
    "But",
    "careful"
   ],
   "max_lines": 2,
   "chars_per_line": 18,
   "max_line_width_px": 830,
   "line_pitch_px": 96,
   "block_center_y": 1595,
   "box": {
    "color": "#EC6B49",
    "height_px": 90,
    "pad_x_px": 12,
    "radius_px": 4
   }
  }
 },
 "colors": {
  "primary": "#DACFBA",
  "secondary": "#BA7D48",
  "accent": "#B3393A",
  "background": "#1A150E",
  "text": "#FFFFFF",
  "arc": [
   {
    "beat": "hook/setup",
    "shift": "light newsprint #C8B79D + mustard #C69E48, red string #712C25"
   },
   {
    "beat": "conflict (lineup)",
    "shift": "warm orange cork #BA7D48/#985E34 in dark-wood frame, red '?' #A63018"
   },
   {
    "beat": "caveat/turning point",
    "shift": "low-key dark wood #1A150E + mustard folder #AC7F31, red string #95231E"
   },
   {
    "beat": "resolution/ending",
    "shift": "bright off-white dossier #E6E3DA on near-black desk #130D08, dark-red pins #850B11, black balls"
   }
  ]
 },
 "transitions": {
  "types": [
   {
    "type": "hard_cut",
    "count": 3
   },
   {
    "type": "scatter_reassemble_burst (in-plate)",
    "count": 17
   },
   {
    "type": "word_highlight_jump",
    "count": 126
   },
   {
    "type": "subtitle_chunk_swap",
    "count": 35
   }
  ],
  "per_minute": 3.1,
  "per_minute_incl_bursts": 20.7
 },
 "sound": {
  "music": "none (VO only)",
  "bpm_range": [
   null,
   null
  ],
  "build": "carried by VO and burst size: chaos ramp before the caveat cut, biggest burst on the verdict plate",
  "sfx": [],
  "bpm_note": "no music in the reference; bpm_range null means no music bed by default"
 },
 "format": {
  "ideal_length_s": [
   50,
   60
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Build each plate as one complete, readable evidence board and let it rest; animate only in bursts that return pieces to their exact place.",
  "Land each burst's settle on the sentence's hero word and cut to a new board under the last word of a clause.",
  "Keep red as the single accusation colour (string, seals, pins, '?') and shift the paper/background tone per act."
 ],
 "donts": [
  "Don't move the camera: no zoom, pan or Ken Burns; all motion lives in the paper props.",
  "Don't fade or animate subtitle chunks; swap them hard and move only the coral word box.",
  "Don't end on a CTA card or a settled frame; close on the open question with the board still moving."
 ],
 "source": {
  "rank": 8,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShy55KbvKLza1V-oT5D-DqPBmZOdBowj2HOdtyiHoN46eSV_/",
  "decoded_from": "r08/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/90/9b/96/909b96a9952beed8123b33734fcb71b5_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "applies_note": "No acting character. The hero portrait / mug-shots / silhouette are FIXED anchors (template-match drift 0-2 px @720 over every plate, 0 px scale change, no face, eye, mouth or head motion). What moves are rigid paper props flying over them.",
  "build": "image-to-video (AI-animated still plate); rebuild as cut-out layers: static hero plate + rigid sprite props on 2-D transforms",
  "parts": [
   {
    "part": "hero portrait / mug-shots / silhouette",
    "pivot": "none (locked to plate)",
    "moves": "none",
    "range": "0-2 px, scale 1.00 (measured, template match NCC 0.99)",
    "notes": "only gets occluded by flying props (e.g. map card slides over the face f925-1000); never blinks, talks or turns"
   },
   {
    "part": "typed name label",
    "pivot": "label centre",
    "moves": "rotate/translate",
    "range": "rotate up to ~90 deg and back, lifts ~150-300 px up over the face (est from sheets f84-108)",
    "notes": "returns to exact rest under the portrait on the hero word"
   },
   {
    "part": "skull / jaw / bone stickers (white sticker edge)",
    "pivot": "sticker centre",
    "moves": "translate/rotate/scale",
    "range": "orbit arcs around the hero, scale ~1.0-1.4 when lifted (est), rotation ~15-30 deg/f at peak (flow-curl est)",
    "notes": "lift = grows a little (fake Z), lands back at 1.0"
   },
   {
    "part": "wax seal / red discs",
    "pivot": "centre",
    "moves": "translate (drop-in + slide)",
    "range": "drops in from top edge, slides down torso ~400 px over ~1 s",
    "notes": "accusation object; burst-only"
   },
   {
    "part": "push-pins, red location pins, black balls",
    "pivot": "pin head",
    "moves": "translate along red strings",
    "range": "slide/roll string length to the hero head",
    "notes": "string endpoints follow the pin (strings re-drawn as straight lines pin-to-pin each frame)"
   },
   {
    "part": "grey paper discs on pins (plate D)",
    "pivot": "brass pin",
    "moves": "translate/scale",
    "range": "explode out from centre, 8 discs gather into a cluster at end",
    "notes": "discs ~120-260 px dia @720 (est)"
   },
   {
    "part": "clippings, sticky notes, sketch cards, marker note, '?' marks, magnifier rings, film discs",
    "pivot": "centre",
    "moves": "translate/rotate/flip(scaleY -1..1)",
    "range": "fly in from frame edges, cross, exit; marker note flips upside-down and back",
    "notes": "burst-only props, gone before settle"
   }
  ],
  "pose_method": "pose-to-pose holds: plate rest still -> burst (in-betweened, 24 fps) -> back to the identical rest still",
  "frame_rate": {
   "unique_fps": 24,
   "on": "ones at 24 fps inside 30 fps (4 new + 1 repeat; measured repeat fraction 0.17-0.20 in 11 of 14 bursts); 12 fps (on twos) passage f1290-1330 and short bursts 20-22 fps",
   "measured": "repeat = consecutive mean abs diff < 0.3 (54x96-equivalent luma)"
  },
  "cycles": [
   {
    "name": "scatter & reassemble burst",
    "period_frames": "75-142 (2.5-4.7 s), 14 measured bursts",
    "amplitude": "p99 piece speed 26-89 px/f @720 (median of burst maxima ~69), up to 27-45 % of frame area moving"
   },
   {
    "name": "short accent burst",
    "period_frames": "14-20 (0.5-0.7 s)",
    "amplitude": "p99 28-72 px/f, 12-35 % area"
   },
   {
    "name": "hold (rest still)",
    "period_frames": "16-87 (1.2 s after shot 1, 2.9 s f722-808, 1.3 s f1605-1643)",
    "amplitude": "residual change <1/255, >90 % pixels identical (no idle breathing)"
   },
   {
    "name": "blink/breath/talk/walk",
    "period_frames": null,
    "amplitude": "none (not used)"
   }
  ],
  "acting": {
   "expression_changes": 0,
   "hold_frames_before_cut": "37 f before cut 1 (f421-457); 0 before cut 2 (cut at chaos peak f871); 16 f before cut 3 (loop closes f1160, cut f1176)",
   "overshoot_pct": 0,
   "squash_stretch": "none (rigid paper); only uniform scale ~1.0-1.4 on lift (est) and flips",
   "burst_envelope_lut_11pt": {
    "standard_f13_152": [
     0.24,
     0.46,
     0.56,
     0.78,
     0.99,
     0.87,
     0.82,
     0.85,
     0.84,
     0.41,
     0.21
    ],
    "impulse_new_plate_f1184_1266": [
     0.17,
     0.91,
     0.99,
     0.87,
     0.74,
     0.68,
     0.56,
     0.39,
     0.36,
     0.3,
     0.19
    ],
    "chaos_ramp_into_cut_f794_870": [
     0.17,
     0.14,
     0.29,
     0.24,
     0.53,
     0.27,
     0.26,
     0.27,
     0.26,
     0.25,
     0.8
    ],
    "closer_f1497_1608": [
     0.19,
     0.6,
     0.57,
     0.65,
     0.96,
     0.83,
     0.78,
     0.86,
     0.99,
     0.62,
     0.16
    ],
    "unit": "normalised 5-f smoothed mean frame change across the burst"
   }
  },
  "secondary": [
   "red strings stay attached and re-stretch as pins/props move",
   "balls roll down strings (gravity read)",
   "soft contact shadow under lifted pieces (est)",
   "moving pieces slightly softer: Laplacian sharpness 0.71-0.88x of static areas (no directional motion blur)"
  ],
  "prop_attach": "Props are parented to the plate, not to the hero; strings are pin-to-pin lines whose ends follow the pin sprites; pins/balls travel along string paths; every prop has a rest slot on the still and must land back in it (start/end diff <2.5).",
  "rig_recipe": "1) From the Flow character sheet take ONE front B&W head-and-shoulders still; add halftone print + 8-12 px white sticker edge (est); place it as part of the plate (no rig, no face animation). 2) Generate the full-bleed plate with the portrait baked in, then cut each prop (name label, evidence stickers, seal, pins, cards) to its own PNG with alpha + soft shadow and inpaint the plate under them only for props that leave. 3) Rest pose = the plate still. 4) Each burst: keyframe props on 2-D transforms (x, y, rot, uniform scale 1.0-1.4 for lift, scaleY flip) along arcs around the hero, add burst-only props from frame edges, ease out of rest and back into the exact rest slot (0 % overshoot) on the hero word. 5) Draw strings as lines between pin anchors each frame. 6) Render at 24 fps, place in 30 fps as 4 new + 1 repeat. Alternative: image-to-video on the plate with prompt 'pieces lift, orbit and return, camera locked', then check return-to-rest."
 },
 "camera_rules": {
  "default": "locked off: no move at all. ORB+RANSAC partial-affine vs shot start: scale 1.0000 +/-0.0002, rotation <=0.011 deg, translation <=0.5 px @720 over 14 frame pairs in all 4 plates",
  "by_shot_type": [
   {
    "shot_type": "evidence plate (all 4 plates, every beat)",
    "move": "none",
    "amount": "0 (scale 1.000, pan <=0.5 px)",
    "frames": "full plate 305-560 f",
    "curve_lut_2f": null,
    "anchor": "hero portrait/silhouette fixed in frame",
    "trigger": "n/a; energy comes from prop bursts on the clause's first stressed word",
    "motion_blur": "none from camera",
    "depth_layers": "1 flat plate + prop sprites with contact shadow (no parallax)"
   },
   {
    "shot_type": "new plate after hard cut",
    "move": "none (impulse burst of props instead of a camera push)",
    "amount": "props peak within 7-17 f after cut (mean change 30/255 at f1193)",
    "frames": "impulse decays over ~80 f",
    "curve_lut_2f": null,
    "anchor": "plate centre",
    "trigger": "cut on last word of the clause",
    "motion_blur": "none",
    "depth_layers": "same"
   },
   {
    "shot_type": "chaos ramp into cut",
    "move": "none (props swirl, camera static)",
    "amount": "mean change 9 -> 23-28/255",
    "frames": "75 (f794-868)",
    "curve_lut_2f": null,
    "anchor": "plate",
    "trigger": "turn word ('Pero cuidado')",
    "motion_blur": "none",
    "depth_layers": "same"
   }
  ],
  "transitions_camera": "hard cut only, camera static on both sides; no speed carried, no whip, no zoom-through; motion energy carried by props (chaos peak cut, or impulse after cut)",
  "shake": "none (measured <=0.5 px drift, 0 deg)",
  "forbidden": [
   "push-in/zoom",
   "pan/tilt",
   "Ken Burns drift on the plate",
   "parallax/2.5D camera",
   "handheld shake",
   "whip pan",
   "rack focus"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "paper/newsprint/cork/wood ground",
    "type": "paper",
    "order": "under",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "full bleed, baked into the AI still",
    "animated": "static",
    "measured": "high-pass std 14-18 over the frame; holds keep >90 % pixels identical"
   },
   {
    "name": "halftone print screen on B&W photos",
    "type": "halftone",
    "order": "under (inside portrait cut-outs)",
    "blend": "normal (baked)",
    "opacity": 1.0,
    "size_or_scale": "fine dot ~3-4 px @720 (est from full-res crop f64)",
    "animated": "static",
    "measured": "visual on full-res crops"
   },
   {
    "name": "white sticker edge + torn/tape edges",
    "type": "border",
    "order": "over plate, per cut-out",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "~8-12 px @720 (est)",
    "animated": "moves with the prop",
    "measured": "visual on full-res crops f64, f1240"
   },
   {
    "name": "contact shadow under lifted pieces",
    "type": "vignette",
    "order": "under each prop",
    "blend": "multiply",
    "opacity": "0.3-0.5 (est)",
    "size_or_scale": "soft, offset few px down-right (est)",
    "animated": "follows prop",
    "measured": "visual only"
   },
   {
    "name": "dark surround (wood frame/desk edges)",
    "type": "vignette",
    "order": "under (baked into plate)",
    "blend": "normal",
    "opacity": "plate A none (corners 152 vs centre 123); B corners 69 vs centre 132; C 22 vs 119; D 69 vs 156",
    "size_or_scale": "outer ring r>1.15 of half-diagonal",
    "animated": "static",
    "measured": "radial luma of per-plate median frame (every 6th frame)"
   },
   {
    "name": "red string web",
    "type": "doodle",
    "order": "over plate",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "~2-3 px lines @720 (est)",
    "animated": "re-drawn pin-to-pin when pins move",
    "measured": "visual"
   },
   {
    "name": "subtitle + coral word box",
    "type": "sticker",
    "order": "over (top)",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "see typography.subtitle_layout",
    "animated": "word box jumps per word",
    "measured": "in typography block"
   }
  ],
  "no_overlay_findings": "No animated grain, dust, scratches, light leak, glow/bloom or scanlines: temporal high-pass noise in holds 0.2-1.6 (codec level), 91-98 % of pixels identical frame-to-frame in holds; flattest-area spatial noise 0.4-0.9 std (clean digital still).",
  "grade": {
   "black_point": "luma p0.5 2-15 (plate A 15, B 5, C 9, D 2)",
   "white_point": "luma p99.5 202-236, never clipped to 255 (A 216, B 220, C 202, D 236)",
   "saturation": "HSV S mean 17-42 % (A 23, B 42, C 37, D 17); colour only in red/mustard/cork, photos B&W",
   "tint": "warm: Lab b* +7 to +20, a* +0.3 to +7.8 (cork plate warmest)",
   "contrast_curve": "medium; median luma A 161, B 133, C 105, D 193; deep blacks in photos, creamy capped whites"
  },
  "per_section": "Plate A newsprint light, no vignette; plate B warm cork with dark frame vignette (lineup); plate C darkest, heavy dark-wood surround (caveat/turn); plate D bright dossier on black desk (verdict). Layers otherwise identical across beats; burst-only props add red/black accents only during bursts.",
  "forbidden": [
   "film grain/dust/scratch overlays",
   "light leaks, bloom, glow",
   "colour photos for people (always B&W)",
   "saturated non-red accent colours",
   "clean flat vector shapes",
   "added digital vignette over plate A"
  ]
 }
}
```

---

## Papercraft Pantomime
A wordless 3D papercraft / stop-motion-look micro-story: one handmade character, one small emotional problem, solved by a tiny visitor from the outside world — told only with poses, light and music.
**Best use case:** short emotional "creative block → spark" stories, mood pieces, brand-free storytelling about feelings (procrastination, loneliness, burnout, small joys) where silence and acting carry the story; 15–25 s vertical reels.

### Story structure (21.5 s reference; maps to the 10 decoded sections)
| Beat | Time | Share | Sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.0–1.4 s | 7 % | 1 | Wide: [HERO] sits at [WORKPLACE] facing an empty [TASK OBJECT]; a clock/[TIME CUE] on the wall; the light drops warm → cool. |
| Setup | 1.4–6.5 s | 23 % | 2, 3 | Closer: [HERO] side-eyes, sighs, eyes close; insert: [TOOL] hovers over [TASK OBJECT] but never touches. |
| Conflict | 6.5–14.3 s | 37 % | 4, 5, 6 | Frontal stare + slow blink → low tilted angle, eyes searching up → insert: one tiny mark, then [TOOL] is laid down (gives up). |
| Turning point | 14.3–18.2 s | 18 % | 7, 8 | Empty sunlit [OTHER PLACE] (ellipsis); [HERO] walks in with [COMFORT OBJECT] and looks out. |
| Resolution | 18.2–19.7 s | 7 % | 9 | Reverse angle from outside: a small, brightly coloured [VISITOR] arrives and settles near [HERO]. |
| Ending | 19.7–21.5 s | 8 % | 10 | [HERO] turns to the [VISITOR], eyes widen — hold on the spark. No text, no CTA (open ending). |

### Hook template (first 3 s)
Visual: locked-off wide of the character stuck at a desk with a blank sheet, slow linear push (+7 % over 1.4 s), light visibly dims warm → cool in 6 frames at ~1 s; hard cut on the music's entry (1.4 s) to a closer shot of the same pose, eyes darting sideways. Text/voice: none — two or three soft "tick" clicks before the music starts.

### Narration
Mode: none (music-only pantomime). WPM: 0 (no speech; transcript is noise). Avg sentence length: n/a. Tone is carried by acting: holds of 2–4 s, slow blinks, side-eyes, slumps.

### Animation style
3D render with a handmade **papercraft / cardboard stop-motion look**: paper-curl hair, folded-paper hands with visible facets, rolled-paper arms, corrugated-cardboard walls and facade, paper grain, soft cast shadows, shallow depth of field on inserts. Textured, mid-high detail on character, simple sets. Characters animated on twos (with some threes for stop-motion stagger, ≈13–15 poses/s); camera and fast actions (bird flight) on ones (30 fps).

### Character / protagonist treatment
One caricatured adult (long nose, big moustache, oversized hair) with large expressive eyes; no mouth acting needed. Emotion through eyes (side-eye, roll-up, blink, widen), head weight (cheek on fist, sink into palm) and posture. The "answer" is a second, tiny, highly saturated character (blue bird) — the only saturated hue besides one red prop.

### Scene rhythm
Average shot 2.69 s (8 shots in 21.5 s; min 1.17 s, max 3.87 s). Alternation long character shot ↔ short insert of the hands/tool (≈1.2 s). Scenes connect by hard cuts on the beat, match-on-action (pencil hand), and one in-frame entrance during a continuous push.

### Motion principles (measured)
- Camera: linear slow push-ins on almost every shot: +7.1 % / 42 f (shot 1), +12.8 % / 115 f with an orbit arc and +3.3° roll mid-shot (shot 2), +6.6 % / 93 f ease-out (shot 4), ≈+15 % (shot 5, low-angle Dutch ≈20°), +12.3 % / 114 f perfectly linear (window shot). Final shot locked (+0.5 %). Inserts: gentle handheld roll.
- Character: on twos; heavy, slow moves (head lift ≈15 f); follow-through on hair curls; no squash/stretch; overshoot not measured (small, organic settles).
- Lighting is animated as a story device: warm→cool dip over 6 f (stuck), cool→warm in two steps over 7 f (spark of hope).

### Character rig (measured)
- Build: **3D rig** on a faceted paper mesh, posed pose-to-pose like stop-motion. Rigid parts only: head block, rolled-paper arm tubes, 3-segment folded-paper fingers, vest shell. No mouth rig (moustache covers it); emotion = pupils, lid shells, brow strips, head weight.
- Timing: character time stepped **on twos 73 % / threes 27 %** (111 intervals; ≈13.2 unique poses/s); the walk-in is strictly on twos. Camera, lights and the bird stay on ones.
- Head lift: 13.7° roll over 18 f, ~2 % overshoot. Hair curls follow through: they lag 2–4 f, wobble ±1.2° and settle about 6 f after the head stops. Slow blink: 18 f (close 11, hold 3, open 5). Eyes lead the head by 2–4 f.
- Holds are dead still (no idle breathing). Median hold before a cut is 3 f; "thinking" shots hold 14–34 f. No squash or stretch.
- Props are parented to the palm and un-parented when laid down (pencil flop: about 70° in 8 f).
- Recipe: faceted head and decals → tube limbs → 8–12 hair strips with 2 bones each and spring lag → eyeballs, lids and brows → key poses → bake and step on twos (every 3rd–4th step held 3 f) → camera and creature on ones.

### Camera rules (measured, masked feature tracking)
- Default: **linear push-in on ones**, 0.11–0.17 %/f (+7 % to +13 % per shot) with a slight upward drift and **roll under 1°**. There is no shake on character shots (0.2–0.5 px jitter).
- Shot types: wide hook +7.5 %/42 f · MCU +13.3 %/115 f · frontal CU +6.4 %/93 f (linear; the decode read ease-out) · low dutch (~20° static) +19.4 %/103 f with +3° roll drift · interior wide +13.2 %/114 f (0.116 %/f, sd 0.021), carried through the entrance · **payoff exterior locked** (+0.5 %).
- Inserts are handheld: +9 %, a −8° roll drift over 35 f, 6–9 px rms jitter, very shallow DOF.
- Across cuts: hard cuts only, and each shot starts its own push from rest. Not used: whips, pull-backs, orbits, rack focus, moves faster than 0.25 %/f, or a camera on twos.

### Textures and overlays (measured)
- The texture lives **in the materials** (corrugated cardboard ridges, paper fibre, crease lines on facets, soft pink blush decals), lit in 3D. Flat-wall high-pass std is 0.3–0.7.
- **DOF** is the main "overlay". Inserts and window exteriors are fully soft (Laplacian var 0–4 vs 110 in focus). Character shots keep the wall soft. The payoff exterior is deep focus.
- Grade is warm kraft (Lab a* +10, b* +15). Blacks: p1 1–8 (13–30 on the bright inserts). Whites: p99 186–235 with no clipping, a soft roll-off. Saturation (S) runs 46 on the cool give-up insert to 159 on the warm conflict shots. Light level is animated per beat.
- Not used: film grain (locked-shot temporal noise is under 1 luma, codec only), vignette overlay (corner/centre ratio of 0.56–1.93 comes from the set light), bloom, light leaks, dust, scanlines, halftone, tape/doodles, glossy shading, flat 2D layers.

### Typography
None — the reference shows no on-screen text at all. Keep it wordless; if a platform requires a title, add it outside the story (not part of this palette).

### Color palette (hex measured on pixels)
- Primary: warm kraft/cardboard tan #967554 (wall), desk #AA8360
- Secondary: olive vest #4A3413, skin/paper-flesh #D59E76, hair brown #5E3726
- Accent: saturated blue #2270BF (the visitor) + red prop #833129 — saved for the payoff
- Background: cool grey-taupe #635850 (stuck), deep brown #492D19 (low point), shadow #170902 with sunlight patch #C08D67 (window)
- Text: n/a (no text); paper white #CDBBB3 / cool #D4D5E3 for the blank page
- Arc: warm tan → cool grey (hook) → brief re-warm → dark brown (conflict) → cool blue-white insert (give up) → chiaroscuro sunlight (turn) → open warm exterior with a blue + red pop (resolution).

### Transitions
7 hard cuts in 21.5 s = **19.5 per minute**; plus 2 in-shot lighting shifts and 2 in-frame entrances/landings. No dissolves, wipes or whips.

### Sound design
Music: soft, warm, low-centroid (≈400–1300 Hz) instrumental, tonal centre around C/G minor (estimated from chroma); pulse ≈152 BPM (half-time 76) — BPM range 74–152 from librosa beat tracking. Build: 0–1.2 s near-silence with sparse tick-like clicks (0.07, 0.49, 0.88 s), music enters ≈1.2 s, steady pulse to ≈16.3 s, then opens up brighter and loudest on the exterior cut (18.2 s, −16 dB, centroid ≈3 kHz — likely birdsong/flutter, estimated). SFX: ticks 0.07–0.9 s; bright flutter/chirp band 18.2–21.0 s (bird).

### Ideal length and aspect ratio
15–25 s, 9:16 (1080×1920), 30 fps container with characters on twos.

### Do's
1. Tell it without words: one clear emotion per shot, held 2–4 s.
2. Use light as the plot — dim it when the hero is stuck, warm it on the spark.
3. Keep the world desaturated kraft/cardboard and save one saturated colour for the thing that changes the story.

### Don'ts
1. Don't add VO, captions or a CTA — they break the pantomime.
2. Don't cut fast: no shot under ~1.1 s, no flashy transitions; cut on the music pulse.
3. Don't animate on ones for characters or use glossy/plastic shading — the handmade stagger and paper texture are the style.


#### palette.json

```json
{
 "id": "papercraft_pantomime",
 "name": "Papercraft Pantomime",
 "description": "A wordless 3D papercraft / stop-motion-look micro-story: one handmade character, one small emotional problem, solved by a tiny visitor from the outside world, told only with poses, light and music.",
 "best_use_case": "Short emotional 'creative block -> spark' or mood stories without words (procrastination, loneliness, burnout, small joys); 15-25 s vertical reels.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 1.4,
   "share_pct": 7,
   "template": "Wide: [HERO] at [WORKPLACE] facing an empty [TASK OBJECT]; [TIME CUE] on the wall; light drops warm to cool.",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 1.4,
   "end_s": 6.5,
   "share_pct": 23,
   "template": "Closer: [HERO] side-eyes, sighs, eyes close; insert: [TOOL] hovers over [TASK OBJECT] but never touches.",
   "decoded_sections": [
    2,
    3
   ]
  },
  {
   "beat": "conflict",
   "start_s": 6.5,
   "end_s": 14.3,
   "share_pct": 37,
   "template": "Frontal stare + slow blink; low tilted angle, eyes searching up; insert: one tiny mark, then [TOOL] is laid down.",
   "decoded_sections": [
    4,
    5,
    6
   ]
  },
  {
   "beat": "turning_point",
   "start_s": 14.3,
   "end_s": 18.2,
   "share_pct": 18,
   "template": "Empty sunlit [OTHER PLACE] (ellipsis); [HERO] walks in with [COMFORT OBJECT] and looks out.",
   "decoded_sections": [
    7,
    8
   ]
  },
  {
   "beat": "resolution",
   "start_s": 18.2,
   "end_s": 19.7,
   "share_pct": 7,
   "template": "Reverse angle from outside: a small, brightly coloured [VISITOR] arrives and settles near [HERO].",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "ending",
   "start_s": 19.7,
   "end_s": 21.5,
   "share_pct": 8,
   "template": "[HERO] turns to the [VISITOR], eyes widen; hold on the spark. No text, no CTA.",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Wide of the stuck character at a desk with a blank sheet, slow linear push +7% over 1.4 s, light dims warm to cool in 6 frames at ~1 s, hard cut on the music entry to a closer shot of the same pose with eyes darting sideways.",
  "text_or_voice": "none; 2-3 soft tick clicks before the music starts",
  "duration_s": 3.0
 },
 "narration": {
  "mode": "none (music-only pantomime)",
  "tone": "quiet, wistful, gently comic; carried by acting holds, blinks, side-eyes",
  "wpm": 0,
  "avg_sentence_words": 0,
  "language_register": "n/a (wordless)"
 },
 "animation_style": {
  "dimension": "3D",
  "look": "papercraft / cardboard stop-motion look: paper-curl hair, folded-paper hands, rolled-paper limbs, corrugated cardboard sets, paper grain, soft shadows, shallow DOF on inserts",
  "detail_level": "mid-high on character, simple sets",
  "frame_rate": {
   "fps": 30,
   "unique_fps": 15,
   "characters_on": "twos, occasional threes",
   "camera_on": "ones",
   "fast_actions_on": "ones (visitor flight)",
   "render_note": "do not render with a global --step 2; quantise character time only"
  }
 },
 "protagonist": {
  "treatment": "single caricatured handmade adult (long nose, big moustache, oversized hair, big eyes); acting through eyes, head weight and posture, no lip sync",
  "notes": "The answer arrives as a second tiny, highly saturated character (a bird); it and one red prop are the only saturated hues.",
  "adaptation": "Hero may be any age (child, adult); keep caricature: oversized paper-curl hair, big eyes, prominent nose; mouth only for the final smile if the story needs it."
 },
 "scene_rhythm": {
  "avg_scene_s": 2.69,
  "min_scene_s": 1.17,
  "max_scene_s": 3.87,
  "connection": "hard cuts on the music pulse, match-on-action via the hand/tool, one in-frame entrance during a continuous push; long character shot alternates with ~1.2 s hand inserts",
  "shot_list": [
   {
    "shot": 1,
    "beat": "hook",
    "start_s": 0.0,
    "size": "wide",
    "angle": "eye-level frontal",
    "camera_move": 0
   },
   {
    "shot": 2,
    "beat": "setup",
    "start_s": 1.4,
    "size": "medium close",
    "angle": "3/4, slight orbit",
    "camera_move": 1
   },
   {
    "shot": 3,
    "beat": "setup",
    "start_s": 5.3,
    "size": "insert hand+tool",
    "angle": "high 3/4, shallow DOF",
    "camera_move": 6
   },
   {
    "shot": 4,
    "beat": "conflict",
    "start_s": 6.5,
    "size": "close-up",
    "angle": "frontal",
    "camera_move": 2
   },
   {
    "shot": 5,
    "beat": "conflict",
    "start_s": 9.6,
    "size": "close-up",
    "angle": "low dutch ~20 deg",
    "camera_move": 3
   },
   {
    "shot": 6,
    "beat": "conflict",
    "start_s": 13.1,
    "size": "insert hand+tool",
    "angle": "top-down, cool light",
    "camera_move": 6
   },
   {
    "shot": 7,
    "beat": "turning_point",
    "start_s": 14.3,
    "size": "medium",
    "angle": "side-on to window, hero enters in profile, raking sunlight shaft on wall",
    "camera_move": 4
   },
   {
    "shot": 8,
    "beat": "resolution+ending",
    "start_s": 18.2,
    "size": "wide exterior",
    "angle": "reverse from outside: stone-cardboard facade, balcony railing, plants; visitor ~20% frame width flutters in front of window",
    "camera_move": 5
   }
  ],
  "shot_list_note": "Approximate (from beat table + camera_moves order); camera_move = index into motion.camera_moves."
 },
 "motion": {
  "easing": [
   "linear (camera pushes)",
   "ease-out (frontal push, 94% of move in first half)",
   "on-twos character holds with follow-through on hair"
  ],
  "speed": "slow: camera 0.1-0.17 % zoom per frame; character head lift ~15 f",
  "overshoot_pct": 0,
  "camera_moves": [
   {
    "type": "push_in + tilt-up drift",
    "amount": "+7.1% zoom, pan -39/-68 px (1080 frame)",
    "frames": 42,
    "curve": "linear"
   },
   {
    "type": "push_in + orbit arc with roll",
    "amount": "+12.8% zoom, roll +3.3 deg mid-shot back to 0",
    "frames": 115,
    "curve": "ease-in-out"
   },
   {
    "type": "push_in",
    "amount": "+6.6% zoom",
    "frames": 93,
    "curve": "ease-out"
   },
   {
    "type": "low-angle dutch push_in",
    "amount": "~+15% zoom, ~20 deg tilt (low confidence)",
    "frames": 103,
    "curve": "linear"
   },
   {
    "type": "push_in (continuous across hero entrance)",
    "amount": "+12.3% zoom, pan -117/-119 px (1080 frame)",
    "frames": 114,
    "curve": "linear"
   },
   {
    "type": "locked",
    "amount": "+0.5%",
    "frames": 100,
    "curve": "none"
   },
   {
    "type": "handheld roll on inserts",
    "amount": "-4 to -11 deg drift",
    "frames": 35,
    "curve": "organic"
   }
  ]
 },
 "typography": {
  "fonts": [],
  "in_anim": "none (no on-screen text in reference)",
  "out_anim": "none",
  "highlight": "none"
 },
 "colors": {
  "primary": "#967554",
  "secondary": "#4A3413",
  "accent": "#2270BF",
  "background": "#635850",
  "text": "#CDBBB3",
  "arc": [
   {
    "beat": "hook",
    "shift": "warm tan #967554 dims to cool grey #635850 over 6 f"
   },
   {
    "beat": "setup",
    "shift": "cool grey, re-warms to #A47D5A in two steps (spark of hope), bright paper insert #CDBBB3"
   },
   {
    "beat": "conflict",
    "shift": "dark brown low angle #492D19, then cool blue-white insert #D4D5E3"
   },
   {
    "beat": "turning_point",
    "shift": "chiaroscuro: shadow #170902 with sunlight patch #C08D67, pastel sky #89B6D6 outside"
   },
   {
    "beat": "resolution",
    "shift": "open warm exterior facade #A68A75/#4B4449 with saturated blue bird #2270BF and red prop #833129"
   },
   {
    "beat": "ending",
    "shift": "hold the same warm exterior with blue + red pops"
   }
  ],
  "text_note": "no on-screen text in the reference; #CDBBB3 is the blank-page white to use if text is added",
  "named": {
   "wall_kraft": "#967554",
   "desk": "#AA8360",
   "vest": "#4A3413",
   "skin": "#D59E76",
   "hair": "#5E3726",
   "stuck_grey": "#635850",
   "rewarm": "#A47D5A",
   "low_brown": "#492D19",
   "shadow": "#170902",
   "sun_patch": "#C08D67",
   "sky": "#89B6D6",
   "paper_white": "#CDBBB3",
   "cool_insert": "#D4D5E3",
   "facade_warm": "#A68A75",
   "facade_dark": "#4B4449",
   "visitor_blue": "#2270BF",
   "red_prop": "#833129"
  },
  "accent_rule": "The visitor's hue may change to suit the story (e.g. firefly glow) but it must be the ONLY saturated hue; the red prop (#833129) is the hero's comfort object (a red mug in the reference) and appears only from the turning point on.",
  "night_variant": "Arc assumes daylight. For night stories keep the same hexes: sun_patch becomes a street-lamp patch, sky stays pastel #89B6D6 (moonlit), exterior stays warm."
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut on beat",
    "count": 7
   },
   {
    "type": "in-shot lighting shift",
    "count": 2
   },
   {
    "type": "in-frame entrance/landing",
    "count": 2
   }
  ],
  "per_minute": 19.5
 },
 "sound": {
  "music": "soft warm low-centroid instrumental, tonal centre around C/G minor (estimated from chroma), steady pulse",
  "bpm_range": [
   72,
   80
  ],
  "build": "0-1.2 s near-silence with tick clicks; music enters ~1.2 s; steady pulse to ~16.3 s; opens brighter and loudest on the exterior cut at 18.2 s",
  "sfx": [
   {
    "sfx": "tick-like clicks",
    "hits_on": "0.07, 0.49, 0.88 s"
   },
   {
    "sfx": "bright flutter / chirp band (bird, estimated from spectrum)",
    "hits_on": "18.2-21.0 s"
   }
  ],
  "bpm_note": "beat tracker gave 152 (double time) and 76 (half time); felt pulse ~76",
  "music_entry_s": 1.4,
  "cut_grid": "Music enters on the first cut (1.4 s; decode measured ~1.2 s). Snap every hard cut to the 152 BPM eighth grid counted from the music entry (felt pulse 76)."
 },
 "format": {
  "ideal_length_s": [
   15,
   25
  ],
  "aspect_ratio": "9:16",
  "resolution": [
   1080,
   1920
  ]
 },
 "dos": [
  "Tell it without words: one clear emotion per shot, held 2-4 s.",
  "Use light as the plot: dim it when the hero is stuck, warm it on the spark.",
  "Keep the world desaturated kraft/cardboard and save one saturated colour for the thing that changes the story."
 ],
 "donts": [
  "Don't add VO, captions or a CTA; they break the pantomime.",
  "Don't cut fast: no shot under ~1.1 s, no flashy transitions; cut on the music pulse.",
  "Don't animate characters on ones or use glossy plastic shading; the handmade stagger and paper texture are the style."
 ],
 "source": {
  "rank": 9,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShzVs51cRqyhrMPuSjY3M4KcItna-jRsjbfbMm3IgLnHOymD/",
  "decoded_from": "r09/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/iht/expMp4/ab/23/7c/ab237ca7ea519cdbeff1da84350d9bfa_720w.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "build": "3D rig (papercraft-shaded 3D model posed like stop-motion: bone rig on a faceted paper mesh, posed pose-to-pose and rendered with stepped character time)",
  "parts": [
   {
    "part": "head",
    "pivot": "base of neck (head+face move as one rigid faceted block)",
    "moves": "rotate + translate",
    "range": "roll up to 14 deg (head lift f197-215: -13.7 deg over 18 f), tilt into palm ~25 deg est",
    "notes": "rigid; no squash. Face planes are flat folded facets with visible crease lines"
   },
   {
    "part": "neck",
    "pivot": "top of torso",
    "moves": "rotate",
    "range": "follows head, ~1/3 of head angle est",
    "notes": "hidden mostly by collar/moustache"
   },
   {
    "part": "torso",
    "pivot": "hips (seated) / feet (standing)",
    "moves": "rotate + translate",
    "range": "lean 5-10 deg est (window lean shot 7)",
    "notes": "vest is a separate stiff paper shell; moves little"
   },
   {
    "part": "upper/lower arm",
    "pivot": "shoulder / elbow",
    "moves": "rotate",
    "range": "elbow 0-110 deg (cheek-on-fist to flat)",
    "notes": "rolled-paper tubes, rigid between joints, no bending along length"
   },
   {
    "part": "hand",
    "pivot": "wrist; each finger 3 hinge segments",
    "moves": "rotate",
    "range": "wrist flop ~70 deg in 8 f (f422-429, pencil laid down)",
    "notes": "folded-paper fingers with visible facets; pencil grip pose held"
   },
   {
    "part": "legs",
    "pivot": "hip/knee",
    "moves": "rotate",
    "range": "barely seen (seated / cropped)",
    "notes": "walk-in shot shows upper body only; legs never framed"
   },
   {
    "part": "eyes (pupils)",
    "pivot": "eyeball centre",
    "moves": "translate (pupil slide)",
    "range": "full side-eye / roll-up to lid edge",
    "notes": "glossy 3D eyeballs; darts happen in 2 f, then hold 10-30 f"
   },
   {
    "part": "lids",
    "pivot": "eyeball centre",
    "moves": "rotate (lid shell over eyeball)",
    "range": "open -> half (droop) -> closed",
    "notes": "slow blink f240-258: close 11 f, closed 3 f, open 5 f (eye-white fraction 0.031 -> 0.004 -> 0.033)"
   },
   {
    "part": "brows",
    "pivot": "inner end",
    "moves": "rotate + translate",
    "range": "~10-15 deg est",
    "notes": "separate dark paper strips laid on the face; carry the frown"
   },
   {
    "part": "mouth",
    "pivot": "-",
    "moves": "none",
    "range": "0",
    "notes": "no mouth acting: big moustache strip covers it; moustache tilts with head only"
   },
   {
    "part": "hair",
    "pivot": "each curl rooted at scalp",
    "moves": "rotate (secondary, lagging)",
    "range": "head 13.7 deg -> curls ~6 deg net with +/-1.2 deg wobble",
    "notes": "paper-strip spiral curls; follow-through settles ~6 f after the head"
   },
   {
    "part": "cheek blush",
    "pivot": "-",
    "moves": "none (texture decal)",
    "range": "0",
    "notes": "soft pink circles painted on the paper face"
   },
   {
    "part": "props (pencil, mug)",
    "pivot": "palm",
    "moves": "parented",
    "range": "-",
    "notes": "rigid, no flex"
   }
  ],
  "pose_method": "pose-to-pose holds with sparse in-betweens, stepped on twos/threes (stop-motion stagger)",
  "frame_rate": {
   "unique_fps": 13.2,
   "on": "mixed: twos 73 %, threes 27 % (111 measured pose-change intervals in shots 1,2,4,5,7: 81x2 f, 30x3 f, 0x1 f); walk-in/lean shot 7 strictly on twos (34/34); camera and bird flight on ones"
  },
  "cycles": [
   {
    "name": "blink (slow, emotional)",
    "period_frames": "one-off, 18 f (close 11 / hold 3 / open 5)",
    "amplitude": "full close"
   },
   {
    "name": "lid droop (boredom)",
    "period_frames": "close over ~4 f (f112-116) then held 28 f",
    "amplitude": "open -> half/closed"
   },
   {
    "name": "breath / idle",
    "period_frames": "none measured",
    "amplitude": "0 - holds are dead still between pose changes (residual < 0.5 % pixels)"
   },
   {
    "name": "head-turn to camera (ending)",
    "period_frames": "24 f (f605-629)",
    "amplitude": "profile -> front, ~2.8 deg roll"
   },
   {
    "name": "visitor wing flutter",
    "period_frames": "on ones, ~4-6 f per beat est",
    "amplitude": "wings full up/down; loop then land ~f590"
   }
  ],
  "acting": {
   "expression_changes": "1-2 per shot (side-eye -> lids droop; lift -> stare -> blink -> frown); about 1 per 2.5 s",
   "hold_frames_before_cut": "median 3 f (measured 1,3,2,14,34,2,1,4 per shot); long-thought shots hold 14-34 f",
   "overshoot_pct": "~2 % (head lift -14.0 deg peak vs -13.7 settle, f219)",
   "squash_stretch": "none (rigid paper parts)"
  },
  "secondary": [
   "hair curls follow-through: lag 2-4 f, +/-1.2 deg wobble, settle ~6 f after head stops",
   "moustache rides on head (no own motion)",
   "eyes lead the head: pupils move 2-4 f before head turns",
   "visitor (bird) animated on ones against hero on twos - contrast of life"
  ],
  "prop_attach": "props parented to the palm bone (pencil in grip, mug in fist); on release (pencil laid down f422-429) the prop is un-parented and stays on the table",
  "rig_recipe": "1) From the Flow character sheet (front, 3/4, profile) model a low-poly faceted head block with flat folded planes; add crease lines and soft pink blush decals. 2) Build limbs as rigid rolled-paper tubes (shoulder, elbow, wrist joints only), hands as 3-segment folded-paper fingers. 3) Hair = 8-12 separate paper-strip spiral curls, each with 2 bones and a spring/jiggle (lag 2-4 f, damping so it settles in ~6 f). 4) Eyes = glossy spheres + separate lid shells + brow strips; no mouth rig (cover with moustache/feature). 5) Animate pose-to-pose: key poses, ease in/out, 2 % overshoot on big head moves, then bake and step character time on twos with every 3rd-4th step held for 3 f (13-15 unique poses/s). 6) Keep camera, lights and any small fast creature on ones. 7) Hold dead-still between expressions (no idle breath), 2-4 s per emotion."
 },
 "camera_rules": {
  "default": "slow linear push-in on ones, ~0.11-0.17 % scale per frame (+7 % to +13 % per shot), with a small drift up (subject slowly rises in frame); zero roll on character shots",
  "by_shot_type": [
   {
    "shot_type": "wide establishing (hook)",
    "move": "push-in + tilt-up drift",
    "amount": "+7.5 % scale, drift -45/-70 px (1080 frame), roll < 0.3 deg",
    "frames": 42,
    "curve_lut_2f": [
     0.0,
     0.05,
     0.09,
     0.14,
     0.19,
     0.23,
     0.28,
     0.33,
     0.38,
     0.43,
     0.48,
     0.54,
     0.6,
     0.66,
     0.7,
     0.75,
     0.79,
     0.83,
     0.87,
     0.91,
     0.96,
     1.0
    ],
    "anchor": "hero head",
    "trigger": "from frame 0; ends on music entry cut",
    "motion_blur": "none",
    "depth_layers": "desk fg / hero / wall+clock bg (soft)"
   },
   {
    "shot_type": "MCU 3/4 character",
    "move": "push-in + up/left drift",
    "amount": "+13.3 % scale, drift -101/-236 px, roll within +/-0.35 deg",
    "frames": 115,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.04,
     0.05,
     0.07,
     0.09,
     0.11,
     0.13,
     0.15,
     0.16,
     0.18,
     0.2,
     0.22,
     0.23,
     0.25,
     0.27,
     0.28,
     0.3,
     0.32,
     0.34,
     0.35,
     0.37,
     0.39,
     0.4,
     0.42,
     0.44,
     0.45,
     0.47,
     0.49,
     0.51,
     0.52,
     0.54,
     0.56,
     0.57,
     0.59,
     0.61,
     0.63,
     0.64,
     0.66,
     0.68,
     0.7,
     0.71,
     0.73,
     0.75,
     0.76,
     0.78,
     0.79,
     0.8,
     0.82,
     0.83,
     0.84,
     0.85,
     0.86,
     0.89,
     0.94,
     0.95,
     0.97,
     0.99
    ],
    "anchor": "eyes",
    "trigger": "hard cut on beat",
    "motion_blur": "none",
    "depth_layers": "hero sharp, wall soft"
   },
   {
    "shot_type": "insert hand+tool (handheld)",
    "move": "push-in + handheld roll drift",
    "amount": "+9.3 % scale, roll 0 -> -8.2 deg, jitter 6-9 px rms",
    "frames": 35,
    "curve_lut_2f": [
     0.0,
     -0.04,
     0.04,
     0.2,
     0.31,
     0.34,
     0.55,
     0.62,
     0.67,
     0.63,
     0.66,
     0.71,
     0.76,
     0.81,
     0.85,
     0.91,
     0.97,
     1.0
    ],
    "anchor": "pencil tip",
    "trigger": "cut on beat / match on action",
    "motion_blur": "none",
    "depth_layers": "very shallow DOF: hand sharp, sheet edges and bg blur out (Laplacian var 0-4 at bottom vs 110 at focus)"
   },
   {
    "shot_type": "frontal CU (symmetric)",
    "move": "push-in",
    "amount": "+6.4 % scale, roll < 1 deg",
    "frames": 93,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.04,
     0.07,
     0.09,
     0.11,
     0.13,
     0.15,
     0.17,
     0.2,
     0.22,
     0.24,
     0.26,
     0.28,
     0.3,
     0.33,
     0.35,
     0.37,
     0.39,
     0.41,
     0.43,
     0.46,
     0.48,
     0.5,
     0.52,
     0.54,
     0.57,
     0.59,
     0.61,
     0.63,
     0.65,
     0.67,
     0.7,
     0.72,
     0.74,
     0.76,
     0.78,
     0.8,
     0.83,
     0.85,
     0.87,
     0.89,
     0.91,
     0.93,
     0.96,
     0.98,
     1.0
    ],
    "anchor": "face centre",
    "trigger": "hard cut on beat",
    "motion_blur": "none",
    "depth_layers": "face sharp, wall soft; decode tracker read ease-out, masked tracker reads linear - use linear (est)"
   },
   {
    "shot_type": "low-angle dutch CU",
    "move": "push-in + up drift + slow roll",
    "amount": "+19.4 % scale, drift -233 px up, roll 0 -> +3.1 deg on top of a ~20 deg static dutch",
    "frames": 103,
    "curve_lut_2f": [
     0.0,
     0.0,
     0.03,
     0.03,
     0.09,
     0.1,
     0.14,
     0.15,
     0.17,
     0.19,
     0.22,
     0.23,
     0.25,
     0.27,
     0.29,
     0.31,
     0.33,
     0.35,
     0.37,
     0.39,
     0.41,
     0.43,
     0.44,
     0.46,
     0.48,
     0.5,
     0.52,
     0.54,
     0.56,
     0.58,
     0.6,
     0.62,
     0.64,
     0.65,
     0.66,
     0.68,
     0.7,
     0.72,
     0.74,
     0.76,
     0.78,
     0.8,
     0.82,
     0.84,
     0.86,
     0.87,
     0.89,
     0.91,
     0.93,
     0.95,
     0.97,
     0.99
    ],
    "anchor": "eyes",
    "trigger": "hard cut on beat",
    "motion_blur": "none",
    "depth_layers": "head sharp, dark bg"
   },
   {
    "shot_type": "insert give-up (top-down)",
    "move": "locked/hand-held hold",
    "amount": "scale -0.0 % until f421, roll < 2.5 deg, jitter ~2 px",
    "frames": 38,
    "curve_lut_2f": "none (static; last 8 f contaminated by hand flop)",
    "anchor": "pencil dot",
    "trigger": "cut on onset",
    "motion_blur": "none",
    "depth_layers": "shallow DOF, bottom of frame fully blurred"
   },
   {
    "shot_type": "wide interior with entrance",
    "move": "push-in, perfectly linear, carries through the entrance",
    "amount": "+13.2 % scale (0.116 %/f, sd 0.021), drift -124/-130 px, roll < 0.1 deg, jitter 0.3 px",
    "frames": 114,
    "curve_lut_2f": [
     0.0,
     0.02,
     0.04,
     0.05,
     0.07,
     0.09,
     0.11,
     0.13,
     0.15,
     0.16,
     0.18,
     0.2,
     0.22,
     0.24,
     0.26,
     0.28,
     0.29,
     0.31,
     0.33,
     0.35,
     0.37,
     0.38,
     0.4,
     0.42,
     0.43,
     0.45,
     0.47,
     0.48,
     0.5,
     0.52,
     0.54,
     0.56,
     0.58,
     0.59,
     0.61,
     0.62,
     0.63,
     0.64,
     0.66,
     0.67,
     0.68,
     0.7,
     0.72,
     0.74,
     0.75,
     0.77,
     0.78,
     0.8,
     0.82,
     0.84,
     0.86,
     0.88,
     0.89,
     0.91,
     0.94,
     0.96,
     0.98,
     1.0
    ],
    "anchor": "window frame (right third)",
    "trigger": "cut on action; push starts at cut, hero enters f+34",
    "motion_blur": "none",
    "depth_layers": "wall/hero mid-soft, window frame sharp, exterior town heavily blurred"
   },
   {
    "shot_type": "exterior reverse wide (payoff)",
    "move": "locked",
    "amount": "+0.5 % scale total, roll < 0.05 deg, jitter 0.2 px",
    "frames": 100,
    "curve_lut_2f": "locked (scale 1.000 -> 1.005 linear)",
    "anchor": "balcony railing / visitor",
    "trigger": "hard cut on strongest onset",
    "motion_blur": "camera none; bird wings slight smear est",
    "depth_layers": "deep focus: facade, railing, plants, hero behind glass all sharp"
   }
  ],
  "transitions_camera": "hard cuts only; every new shot starts its own push from rest (no speed carried, no whip); push speed per shot 0.07-0.19 %/f; the last (payoff) shot is locked",
  "shake": "none on character shots (0.2-0.5 px rms jitter = tracker noise); inserts get handheld: 6-9 px rms (1080 frame) plus slow roll drift up to -8 deg over 35 f",
  "forbidden": [
   "whip pans",
   "zoom-outs / pull-backs",
   "orbit or rotating moves on character shots (roll stays < 1 deg)",
   "fast moves (> 0.25 %/f)",
   "camera shake on character shots",
   "rack focus pulls (none seen)",
   "camera on twos"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "paper/cardboard material textures",
    "type": "paper",
    "order": "under",
    "blend": "normal (in-material, lit in 3D)",
    "opacity": 1.0,
    "size_or_scale": "corrugation ridges ~6-10 px (1080), paper fibre fine, crease lines on facets",
    "animated": "static (moves with objects)",
    "measured": "visual crops f175/250/520/560; high-pass std of flat walls only 0.3-0.7 -> texture is in the materials, not a screen overlay"
   },
   {
    "name": "DOF blur",
    "type": "DOF blur",
    "order": "over",
    "blend": "normal (lens)",
    "opacity": 1.0,
    "size_or_scale": "inserts: background/foreground fully soft (Laplacian var 0-4 vs 110 in focus); character shots: wall soft (5-25 vs 60-100 on face); window exterior heavily blurred; payoff exterior deep focus (190-940 everywhere)",
    "animated": "static per shot (no rack focus)",
    "measured": "Laplacian variance in a 3x4 grid on each shot's middle frame"
   },
   {
    "name": "soft cast shadows / raking light",
    "type": "glow",
    "order": "under",
    "blend": "lit in render",
    "opacity": "shadow wall p1 luma 1-8 / sun patch 140",
    "size_or_scale": "large soft-edged shadows; one hard sunlight shaft in shot 7",
    "animated": "light level animated as story beats (warm->cool 6 f, cool->warm 2 steps 7 f)",
    "measured": "luma percentiles per shot"
   },
   {
    "name": "blush decals",
    "type": "sticker",
    "order": "over",
    "blend": "multiply est",
    "opacity": "~0.4 est",
    "size_or_scale": "~12 % of face width each",
    "animated": "static",
    "measured": "visual crop f250"
   },
   {
    "name": "vignette",
    "type": "vignette",
    "order": "over",
    "blend": "lighting-driven, not an overlay",
    "opacity": "corner/centre luma 0.56-1.93 by shot (no constant pattern)",
    "size_or_scale": "-",
    "animated": "static",
    "measured": "corner vs centre mean luma per shot; inconsistent -> comes from set lighting, so do NOT add a screen vignette"
   },
   {
    "name": "grade",
    "type": "grade",
    "order": "over",
    "blend": "normal",
    "opacity": 1.0,
    "size_or_scale": "warm: Lab a* +6..+15, b* +2..+22",
    "animated": "per shot (beat-driven)",
    "measured": "Lab mean per shot"
   }
  ],
  "grade": {
   "black_point": "luma p1 1-8 on character shots (deep, not crushed to 0 noise), 13-30 on bright inserts",
   "white_point": "p99 186-235, max 209-244; no clipping (<0.01 % >= 250) - soft highlight roll-off",
   "saturation": "HSV S mean 46-159 (cool give-up insert 46, warm frontal/dutch/window 150-159, exterior 93); only blue visitor + red mug fully saturated",
   "tint": "warm amber/kraft: Lab a* +10, b* +15 typical; cool shot 6 b* +1.8; exterior b* +7",
   "contrast_curve": "soft filmic, luma std 40-62 (highest in raking-light window shot 62)"
  },
  "per_section": "hook warm (b* +17) dips cool over 6 f; setup cooler (b* +9) re-warms in 2 steps; conflict warmest+most saturated (b* +22, S 150-157); give-up insert cool blue-white, low sat (S 46, b* +2), raised blacks; turn: chiaroscuro sunlight shaft (contrast std 62); payoff exterior neutral-warm deep focus (S 93) with blue+red pops",
  "forbidden": [
   "film grain / noise overlay (temporal noise in locked shot < 1 luma = codec only)",
   "scanlines, halftone, light leaks, dust, scratches",
   "screen vignette overlay",
   "bloom/glow halos, clipped whites",
   "borders, tape, doodles, stickers on screen",
   "glossy/plastic shading",
   "flat 2D cut-out layers (must be lit 3D)"
  ]
 }
}
```

---

## Typed Flat Fable

**One line:** a music-only, flat-2D picture-book fable told entirely in typewritten on-screen text, contrasting two characters who face the same choice and get opposite endings, closed by a "Moral of the Story" card.

**Best use case:** parables and life lessons with a two-path contrast (the one who acts vs the one who waits; the one who saves vs the one who spends), kids' and self-improvement stories, any topic where a reader can read along without a voice-over.

> Format note: the reference is **16:9 landscape (1280×720)**. All timings below are measured on it; a **9:16 adaptation** (1080×1920) is given in Typography, Colour and "Ideal length and aspect ratio".

### Story structure
Measured on the 94.96 s story (end card excluded). Two parallel paths, then the moral.

| Beat | Time (s) | Share | Decoded sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.0–5.0 | 5 % | 1 | Title of 2–3 words naming the pair: "Two ___" over both characters side by side. |
| Setup | 5.1–11.9 | 7 % | 2 | "Two ___ lay/lived side by side in the ___." (one sentence, ~10 words) |
| Rising action (path A wants) | 11.9–32.9 | 22 % | 3, 4 | "The first ___ said, 'I want to ___! I want to ___ …'" then two lyrical wishes: "'I want to ___ like ___ to announce ___…'" / "'I want to feel the ___ on my ___!'" |
| Turning point (path A pays off) | 33.0–37.9 | 5 % | 5 | "And so she/he ___ed…" (3–4 words) + the transformed hero (seed → tree). |
| Conflict (path B fears) | 38.0–63.9 | 27 % | 6, 7, 8 | "On the other hand… The second ___ said, 'Hmmm… If I ___, I don't know what ___.'" → "'If I ___, I may ___… what if ___?'" → "'And if I ___, ___ may ___. No, it is much better for me to ___ until ___.'" (three fears, one decision) |
| Resolution (path B's fate) | 64.0–76.9 | 14 % | 9 | "So she/he ___ed…" (3 words, alone on screen) → "Then, one day… ___ found the ___ and ___." |
| Ending (moral; no CTA) | 76.9–94.9 | 19 % | 10 | Card: "The Moral of the Story" → "Those of us who ___ will ___…" (over path A's world) → "Those of us who refuse to ___ will ___…" (over path B's fate). |

### Hook template (first 3 s)
- **Visual:** the full story world as one static flat plate (horizontal strata: sky / grass / ground) with both characters already in place, idling (slow body sway + pupil darts; no lid blinks). No camera move.
- **Text:** a 2-word rounded heavy title in warm yellow flips up from flat (scaleY ~0.2 → 1 in 7 frames, stepped), breathes once (±5 % width), and sits for ~4 s before sliding up out of frame. Music fades in at ~1.5 s.
- Template: "Two ___" (the pair that the story will compare).

### Narration
- **Mode:** text-only, no voice. Words are typed on screen letter by letter with a "|" cursor; soft instrumental music underneath.
- **Tone:** gentle storybook, first-person inner monologue for the characters ("I want to…", "Hmmm… if I…"), plain third-person narrator for bridges ("And so she grew…", "So she waited…", "Then, one day…").
- **Pace:** 229 words over 94.96 s = **145 WPM effective reading pace** (no speech exists; computed as on-screen words ÷ story seconds × 60). While typing, the reveal runs at 256 WPM (229 words ÷ 53.6 s of typing).
- **Typing speed:** narrator lines 10–17 chars/s; character dialogue 21–34 chars/s (~1 char per frame at 30 fps). Hold 1.2–4.9 s (avg ≈ 2.7 s) after the last character before cutting.
- **Sentence length:** avg ≈ 16 words per sentence (229 words / 14 sentences split on . ! ? and "…"); narrator bridges are 3–4 words, character lines 15–30 words.
- **Register:** simple, slightly poetic, child-friendly; ellipses for suspense ("…"), one exclamation per wish.

### Animation style
- **Dimension:** 2D flat vector, side-on stage view.
- **Look:** flat fills, no gradients except a soft vertical sky gradient in the warm scenes; thin dark outlines on characters only; backgrounds are layered silhouettes (hills, clouds, trees) with no outlines. Stock-asset storybook look.
- **Detail level:** low–medium: one plate per scene, 1–5 props, small idle loops (body sway + pupil darts, drifting leaves, flyer hover).
- **Frame rate:** file 29.97 fps; element animation stepped on twos/threes (12–15 unique poses/s); typing advances per frame. Static plates change on only 4–9 % of frames.

### Character / protagonist treatment
- Two near-identical simple mascots (a bean shape with big googly eyes and a small mouth), distinguished only by position (left = path A, right = path B) and later by what happens to them.
- Characters never speak with mouths; their "voice" is the typed text block next to them. Path A's hero **transforms** on its turning point (fade out 12 f → new form pops in); path B's hero stays the same and is shown **alone** before its fate.
- Supporting cast are generic stock-style illustrations of threats and the antagonist (storm, insects, a child, an animal), each living in its own plate.

### Scene rhythm
- 12 story shots in 94.96 s: **avg 7.91 s**, min 5.00 s, max 13.98 s; many shots are exactly 5.0 s or 8.0 s (timed to the text card, not to the music).
- One text card per shot (14 cards; avg 6.8 s per card). A shot = type → hold ~2.7 s → cut.
- Scenes connect by **plate callbacks**: the opening strata plate returns at the "other hand" switch and for "So she waited…"; path A's warm plate returns for the good moral; the antagonist's plate returns for the bad moral.

### Motion principles
- **Camera:** static throughout. The only framing change is one **punch-in cut +30 %** on the chosen hero (character 184 → 240 px tall at 720p) when the story narrows from two heroes to one; the other hero slides off screen (14 f).
- **Text in (titles/headers):** flip-up from flat — scaleY ≈ 0.2 → 1.0 in 7 f (title, 0.23 s) / 0.08 → 1.14 → 1.0 in 10 f with **+14 % overshoot**, settling by +19 f (moral card); stepped 2–3 f holds. Curve: ease-out-back.
- **Text out:** title slides up out of frame, 387 px in 10 f, accelerating (ease-in); body text just disappears on the cut or clears in 1 frame before the next card.
- **Transformations:** fade out 12 f (character → empty), new form pops in 1 frame (sprout, full tree) — no tween; growth shown by a slow stepped scale of the sprout.
- **Layer drop:** the ground layer slides down out of frame in ~4 f to reveal another plate (one in-shot scene change).
- **Mood hits:** whole-frame darken in 1 f (−27 % luma) for danger; lightning flash +40 % luma over 2 f.
- **Idle loops:** hero body sway about its centroid + pupil darts (no lid blinks measured), leaves drifting left → right across frame, flyer hover; most supporting cast are static.
- **Overshoot:** 14 % on the card flip-in, ~5 % width "breath" on the title; nothing else bounces.

### Character rig
Measured on source.mp4 using colour-mask moments, sclera and pupil centroids, and per-region frame diffs.
- **Build:** cut-out layers. Each hero is one flat bean body (dark outline and lighter inner rim), two googly eyes (black ring, cream sclera, a big separate pupil) and a static yellow mouth. Heroes have no limbs and no hair.
- **Idle sway:** the body rotates about its **centroid**, not its base. The centroid drifts only 1-2 px while the body rotates 6-20°.
  - Hero A: 0 → +6° → −6.5° over 58 f.
  - Hero B: 19° out and back over 73 f, starting 30 f after A.
  - After one gesture per text card, the hero **holds** the new pose for 2.5-5 s until the cut.
  - Pupils shift 4-8 px @720p (10-20 % of the eye) with the sway.
- **No lid blinks** (sclera area never drops below 91 %). There is no talk, no squash and no overshoot, and the body stays 184-186 px tall throughout.
- **Cadence:** tweens run at about 24 unique/s (4 new frames in every 5). The seed sway runs at about 18/s (3 in 5). Text flip-ins hold each pose 2-3 f.
- **Transformation:** fade out 12 f, then the new form pops in 1 f. Growth is a linear rise of 2.0 px/f @720p (sprout leaf tip y 270 → 0 over 136 f, leaf area +49 %).
- **Supporting cast:** static stock cut-outs (changed on 0-4 % of frames). Only the flyers loop, with a hover of about 25-30 f (est). The storm actor loops through the whole storm shot.
- **9:16:** hero 300 px, pupil travel 7-13 px, rise 0.28 %H/f (5.3 px/f), leaves 17 px/f.

### Camera rules
- **Default: locked off.** Consecutive-frame phase shift is < 0.5 px in every shot. There is no pan, zoom, parallax, shake or Ken Burns.
- **Punch-in = layer, not camera.** At the cut (f358) only the hero layer is swapped to **1.32×** (184 → 243 px, moved −34 px x, +30 px y). The plate is untouched (diff 0.03). The other hero slides off right from f361 to ~f372 at about 20 px/f, near-linear (LUT 2f 0, .15, .22, .39, .56, .78, 1).
- **Layer drop:** the ground band falls out of frame in 3-4 f (LUT 0, .16, .54, 1, ease-in) while the frame stays locked.
- **Title slide-out:** 507 px up in 12 f (LUT 2f 0, .13, .26, .47, .68, .77, 1).
- **Across cuts:** only hard cuts or 1-frame clears, with no carried speed and no whips.
- **9:16:** do the punch-in on the hero layer only (300 → 396 px) and keep the plate at 1.0. This replaces the plate-scale guess in `format.layout_9x16.punch_in`.

### Textures and overlays
- **Clean flat vector:** a flat patch has std 0.0 and frame-to-frame diff 0. There is **no grain, paper, vignette, bloom, DOF or light leak.** White card corners and centre are both 255.
- **Baked plate texture only:**
  - Soil mottling: darker blotches of ~50-150 px, est 10-20 % darker, low-frequency luma std 16.
  - Thin tapered cracks in #755337.
  - A vertical sky gradient on the warm plates.
- **Storm only:**
  - Darken: a black layer at **29 %** (×0.71 on R, G and B equally) steps on in 1 f and holds for the rest of the shot.
  - Lightning: the darken is removed for 5-6 f.
  - Rain: thin cyan/white "/" streaks at ~35-40°, est 40-60 % opacity, redrawn each frame.
- **Leaves:** flat leaf cut-outs drift left to right at 20 px/f (p90 30) on the warm plates.
- **Grade:** linear. p1 luma 49-104, p99 229-255. Saturation (HSV S) is 106-113 on strata/forest plates, 140-146 on warm plates and 9 on the white card. There is no global tint.
- **Never copy** the reference's creator watermark (bottom-right).

### Typography
| Role | Closest free Google font | Weight / case | Size at 1280×720 (measured glyph extent) | Size on 1080×1920 (9:16) |
|---|---|---|---|---|
| Title / moral card | Fredoka (or Baloo 2) | Bold 700, Title Case | ~130 px (glyph extent 95–99 px) | 150 px, max 2 lines, centred |
| Narrator line | Open Sans | SemiBold 600, sentence case | ~74 px (extent 73 px, line pitch 107 px) | 96 px, line height 1.4 |
| Scene header ("The first ___ said,") | Open Sans | Bold 700, sentence case | ~48 px (extent 46 px, pitch 84 px) | 72 px |
| Character dialogue | Open Sans | Bold 700, sentence case, in quotes | ~43–48 px (extent 41–46 px, pitch 60–70 px) | 64 px, line height 1.4 |

- Centred multi-line blocks, ragged, 15–25 characters per line; block sits in the empty sky or ground area opposite the character.
- **In:** typewriter, one character at a time with a thin "|" cursor; headers and title cards flip in instead. **Out:** cut.
- **Highlighting:** none per word; meaning is carried by colour per role (narrator white, dialogue cream/terracotta, header navy, title yellow/red).

### Color palette (hex measured on pixels)
| Role | Hex | Where |
|---|---|---|
| Primary (ground) | #946D4D soil, #755337 cracks | opening / waiting / fear plates |
| Secondary (warm world) | #FFC73F → #FFD267 sky gradient, #999F5B ground, #89843D hills | the "growth" world |
| Accent | #CD6652 terracotta (dialogue on light), #FFE586 title yellow, #ECB869 character body | text and heroes |
| Background (neutral) | #AEE1F5 sky band, #7FC589 / #497966 grass; #FFFFFF moral card; #F4F5F2 + #6FB824 light scene | |
| Text | #FFFCFA white (narrator), #FFE191 cream (dialogue on dark), #3C3C4C navy (header on warm), #D16457 red (moral card) | |
| Danger / doom | darken −27 %, rain/lightning #2A82A0, forest #393C27 / #C1CDB1 / #A3A354, antagonist red #B84037 | |

**Colour arc:** cool earthy strata (sky blue + brown) for the setup → warm saturated yellow-orange for the hero who acts (wishes, growth) → same warm world **darkened** with blue storm accents for the first fear → back to brown for the next fear, then bright white for the last fear and the decision → muted grey-green forest for the fate → pure white silence card with a red title → warm yellow again for the good moral, grey-green forest for the bad moral.

### Transitions
- 11 hard cuts (1 of them a jump cut on the same plate with a 1-frame pop of the transformed hero) + 1 layer-drop slide = **12 in 94.96 s → 7.6 per minute**.
- Text-level transitions: 14 typewriter reveals, 4 flip-ins (opening title, first character header, "On the other hand" header, moral card).
- No dissolves between shots, no whips, no camera moves.

### Sound design
- **Music:** one continuous soft instrumental bed, strongly harmonic and barely percussive (harmonic/percussive energy ≈ 106:1, spectral centroid ≈ 710 Hz, 1.3 onsets/s); tonal centre around G/D. Starts after 1.5 s of silence.
- **BPM:** librosa beat tracker reports **117–129 BPM** per 20 s window, but the pulse is weak (felt as a slow ~60 BPM half-time) — estimated from onsets, not by ear.
- **Build:** no climax; phrase swells (RMS 0.10–0.17 vs 0.02–0.05 between) about every 5.5–9 s at 2.0, 8.5, 14.5, 19.5, 25.0, 35.0, 43.5, 53.0, 61.5, 70.5, 79.5, 87.5 s; some cuts (19.0, 69.0, 77.0 s) sit just before a swell.
- **SFX:** none detected — no thunder peak at the lightning flash (41.3 s), no typing clicks in the envelope. Optional for ours: soft typewriter ticks under the typing, one low thunder under the darken hit.

### Ideal length and aspect ratio
- **Length:** 60–95 s story (+ optional 3–5 s end card). For Shorts/Reels, trim holds to ~1.8 s and cap dialogue at 20 words per card → 55–70 s.
- **Aspect ratio:** reference is **16:9 (1280×720)**. **9:16 adaptation (1080×1920):** stack the strata vertically — top 35 % (y 250–870) = sky/plain area holding the text block, middle 35 % = stage with the character(s) centred, bottom 30 % = ground/soil band. Put the two heroes side by side centred at y ≈ 1150; on the punch-in, scale the chosen hero +30 % and slide the other off the side. Keep text inside x 80–1000 and out of the top 250 px and bottom 420 px (UI safe zones). Landscape plates are widened by extending the flat bands (sky/ground) rather than cropping props; drifting leaves and rain run diagonally across the full height.

### Do's
1. Do give both characters the **same** look and the **same** opening plate, so the only difference the viewer sees is the choice each one makes.
2. Do type every line with a cursor and hold ~2–3 s after the last character; one text card per shot, cut right after the hold.
3. Do return to earlier plates (start plate for the "other hand", the warm world for the good moral, the antagonist's world for the bad moral) so the moral is told with images already seen.

### Don'ts
1. Don't move the camera — stillness plus typing is the style; one punch-in cut is the maximum.
2. Don't add a voice-over or per-word highlights; colour by role (narrator vs dialogue vs header) is the only emphasis.
3. Don't put more than ~30 words in one card or type dialogue slower than ~20 chars/s — the reader will skip ahead.


#### palette.json

```json
{
 "id": "typed_flat_fable",
 "name": "Typed Flat Fable",
 "description": "Music-only flat-2D picture-book fable told in typewritten on-screen text, contrasting two characters who face the same choice and get opposite endings, closed by a 'Moral of the Story' card.",
 "best_use_case": "Parables and life lessons with a two-path contrast (one acts, one waits); kids' and self-improvement stories readable without voice-over.",
 "story_structure": [
  {
   "beat": "hook",
   "start_s": 0.0,
   "end_s": 5.04,
   "share_pct": 5.3,
   "template": "Title 'Two ___' over both characters side by side.",
   "decoded_sections": [
    1
   ]
  },
  {
   "beat": "setup",
   "start_s": 5.07,
   "end_s": 11.91,
   "share_pct": 7.2,
   "template": "'Two ___ lay/lived side by side in the ___.'",
   "decoded_sections": [
    2
   ]
  },
  {
   "beat": "rising_action_path_A",
   "start_s": 11.95,
   "end_s": 32.93,
   "share_pct": 22.1,
   "template": "'The first ___ said, \"I want to ___! I want to ___...\"' + two lyrical wishes: '\"I want to ___ like ___...\"' / '\"I want to feel the ___ on my ___!\"'",
   "decoded_sections": [
    3,
    4
   ]
  },
  {
   "beat": "turning_point_path_A_payoff",
   "start_s": 32.97,
   "end_s": 37.94,
   "share_pct": 5.2,
   "template": "'And so she/he ___ed...' + transformed hero pops in.",
   "decoded_sections": [
    5
   ]
  },
  {
   "beat": "conflict_path_B_fears",
   "start_s": 37.97,
   "end_s": 63.93,
   "share_pct": 27.3,
   "template": "'On the other hand... The second ___ said, \"Hmmm... If I ___, I don't know ___.\"' -> '\"If I ___, I may ___... what if ___?\"' -> '\"And if I ___, ___ may ___. No, it is much better for me to ___ until ___.\"'",
   "decoded_sections": [
    6,
    7,
    8
   ]
  },
  {
   "beat": "resolution_path_B_fate",
   "start_s": 63.96,
   "end_s": 76.88,
   "share_pct": 13.6,
   "template": "'So she/he ___ed...' (alone) -> 'Then, one day... ___ found the ___ and ___.'",
   "decoded_sections": [
    9
   ]
  },
  {
   "beat": "ending_moral",
   "start_s": 76.91,
   "end_s": 94.93,
   "share_pct": 19.0,
   "template": "Card 'The Moral of the Story' -> 'Those of us who ___ will ___...' (path A world) -> 'Those of us who refuse to ___ will ___...' (path B fate). No CTA.",
   "decoded_sections": [
    10
   ]
  }
 ],
 "hook_template": {
  "visual": "Static flat strata plate (sky/grass/ground) with both identical characters idling side by side; no camera move.",
  "text_or_voice": "2-word rounded heavy yellow title 'Two ___' flips up from flat in 7 f, breathes +-5 %, holds ~4 s, slides up out; music fades in at 1.5 s; no voice.",
  "duration_s": 5.0
 },
 "narration": {
  "mode": "text-only typewriter (no VO), music bed",
  "tone": "gentle storybook; first-person inner monologue for characters, plain narrator bridges",
  "wpm": 145,
  "avg_sentence_words": 16.4,
  "language_register": "simple, slightly poetic, child-friendly; ellipses for suspense"
 },
 "animation_style": {
  "dimension": "2D",
  "look": "flat vector fills, soft sky gradient in warm scenes, outlines on characters only, silhouette background layers",
  "detail_level": "low-medium: one plate per scene, 1-5 props, small idle loops",
  "frame_rate": {
   "fps": 29.97,
   "unique_fps": "12-15 for element animation (on twos/threes); typing advances per frame"
  }
 },
 "protagonist": {
  "treatment": "two identical simple bean mascots with googly eyes, separated only by position and outcome",
  "notes": "no lip sync; text block is the voice; hero A transforms (12 f fade, 1 f pop of new form); hero B shown alone before its fate; supporting threats are stock-style illustrations in their own plates; 9:16 hero height ~300 px (184 px@720p would be ~490 px if scaled by height, too big for two side by side)"
 },
 "scene_rhythm": {
  "avg_scene_s": 7.91,
  "min_scene_s": 5.0,
  "max_scene_s": 13.98,
  "connection": "hard cuts timed to the text card (type -> ~2.7 s hold -> cut); plate callbacks (start plate, warm world, antagonist world) tie the moral to earlier images"
 },
 "motion": {
  "easing": [
   "ease-out-back flip-in (stepped 2-3 f holds)",
   "ease-in slide-out",
   "1-frame pop",
   "linear fade 12 f"
  ],
  "speed": "slow; everything static except typing and idle loops",
  "overshoot_pct": 14,
  "camera_moves": [
   {
    "type": "punch-in cut on hero",
    "amount": "+30 % scale (184->240 px at 720p), other hero slides off right",
    "frames": "cut at f358, slide-off 14 f",
    "curve": "instant cut; slide ease-out"
   },
   {
    "type": "static",
    "amount": "0",
    "frames": "all other shots",
    "curve": "none"
   },
   {
    "type": "ground layer drop (in-shot scene change)",
    "amount": "full ground band off bottom",
    "frames": "~4 f",
    "curve": "ease-in"
   },
   {
    "type": "grade darken / lightning flash",
    "amount": "-27 % luma in 1 f; +40 % luma flash over 2 f",
    "frames": "f1228; f1238-1242",
    "curve": "step"
   }
  ]
 },
 "typography": {
  "fonts": [
   {
    "role": "title / moral card",
    "family": "Fredoka (alt: Baloo 2)",
    "weight": 700,
    "case": "Title Case",
    "size_px": 150
   },
   {
    "role": "narrator line",
    "family": "Open Sans",
    "weight": 600,
    "case": "sentence",
    "size_px": 96
   },
   {
    "role": "scene header",
    "family": "Open Sans",
    "weight": 700,
    "case": "sentence",
    "size_px": 72
   },
   {
    "role": "character dialogue",
    "family": "Open Sans",
    "weight": 700,
    "case": "sentence, in quotes",
    "size_px": 64
   }
  ],
  "in_anim": "typewriter 1 char at a time with '|' cursor (narrator 10-17 c/s, dialogue 21-34 c/s); titles/headers flip up from flat (7-10 f, +14 % overshoot)",
  "out_anim": "cut with the shot (or 1-frame clear); opening title slides up out 387 px in 10 f",
  "highlight": "none per word; colour by role (narrator white, dialogue cream/terracotta, header navy, title yellow/red)"
 },
 "colors": {
  "primary": "#946D4D",
  "secondary": "#FFC73F",
  "accent": "#CD6652",
  "background": "#AEE1F5",
  "text": "#FFFCFA",
  "extra": {
   "soil_crack": "#755337",
   "grass": "#7FC589",
   "grass_dark": "#497966",
   "sky_horizon_warm": "#FFD267",
   "ground_warm": "#999F5B",
   "hills": "#89843D",
   "title_yellow": "#FFE586",
   "character_body": "#ECB869",
   "character_outline": "#53502C",
   "dialogue_cream": "#FFE191",
   "header_navy": "#3C3C4C",
   "moral_red": "#D16457",
   "light_scene_bg": "#F4F5F2",
   "light_scene_grass": "#6FB824",
   "storm_blue": "#2A82A0",
   "forest_dark": "#393C27",
   "forest_sky": "#C1CDB1",
   "forest_ground": "#A3A354",
   "card_white": "#FFFFFF",
   "tree_green": "#8A9C3F",
   "antagonist_red": "#B84037"
  },
  "arc": [
   {
    "beat": "hook/setup",
    "shift": "cool earthy strata: sky blue #AEE1F5 + soil #946D4D"
   },
   {
    "beat": "rising_action_path_A",
    "shift": "warm saturated yellow-orange world #FFC73F->#FFD267"
   },
   {
    "beat": "turning_point_path_A_payoff",
    "shift": "same warm world, green tree #8A9C3F added"
   },
   {
    "beat": "conflict_path_B_fears",
    "shift": "warm world darkened -27 % with blue storm #2A82A0 -> back to brown soil -> bright white #F4F5F2"
   },
   {
    "beat": "resolution_path_B_fate",
    "shift": "lone character on brown -> muted grey-green forest #C1CDB1/#393C27"
   },
   {
    "beat": "ending_moral",
    "shift": "pure white card with red #D16457 -> warm yellow (good path) -> grey-green forest (bad path)"
   }
  ]
 },
 "transitions": {
  "types": [
   {
    "type": "hard cut",
    "count": 10
   },
   {
    "type": "jump cut on same plate + 1-frame pop",
    "count": 1
   },
   {
    "type": "ground layer drop slide",
    "count": 1
   },
   {
    "type": "text flip-in (title/header/card)",
    "count": 4
   },
   {
    "type": "typewriter reveal",
    "count": 14
   }
  ],
  "per_minute": 7.6
 },
 "sound": {
  "music": "single soft instrumental bed, strongly harmonic, almost no percussion (H/P energy ~106:1, centroid ~710 Hz), tonal centre G/D, starts at 1.5 s",
  "bpm_range": [
   117,
   129
  ],
  "bpm_note": "librosa beat tracker per 20 s window; weak pulse, felt as ~60 BPM half-time; estimated from onsets, not by ear",
  "build": "no climax; phrase swells every 5.5-9 s (2.0, 8.5, 14.5, 19.5, 25.0, 35.0, 43.5, 53.0, 61.5, 70.5, 79.5, 87.5 s)",
  "sfx": [
   {
    "sfx": "none detected in reference",
    "hits_on": "n/a"
   },
   {
    "sfx": "optional: soft typewriter ticks",
    "hits_on": "each typed character"
   },
   {
    "sfx": "optional: low thunder",
    "hits_on": "danger darken hit"
   }
  ]
 },
 "format": {
  "ideal_length_s": [
   60,
   95
  ],
  "aspect_ratio": "9:16 (adapted; reference is 16:9 1280x720)",
  "resolution": [
   1080,
   1920
  ],
  "adaptation_9x16": "stack strata vertically: top 35 % (y 250-870) text zone on sky/plain area, middle 35 % stage with characters centred at y~1150, bottom 30 % ground band; extend flat bands instead of cropping props; text inside x 80-1000, clear of top 250 px and bottom 420 px; Shorts cut: holds ~1.8 s, <=20 words per dialogue card -> 55-70 s",
  "text_contrast_9x16": "Reference keeps light text (title #FFE586, narrator #FFFCFA, dialogue cream #FFE191) over the dark soil/forest band; in the 9:16 stack the text zone (y 250-870) falls on light sky/plain (#AEE1F5, #FFD267, #C1CDB1, #F4F5F2) where those colours measure 1.1-1.6:1. Rule: light-text roles only over dark plates; on light plates put a flat full-width band of header navy #3C3C4C at 65 % opacity behind the block (white on band >=4.5:1) or switch dialogue to terracotta #CD6652 / headers to navy. Tested in tests/r10.",
  "shorts_cut_9x16": {
   "length_s": [
    55,
    70
   ],
   "hold_after_typing_s": 1.8,
   "narrator_cps": 15,
   "dialogue_cps": 28,
   "max_words_per_dialogue_card": 20,
   "cards": 17,
   "shots": 12,
   "expected_avg_shot_s": 5.7,
   "expected_transitions_per_min": 10.5,
   "avg_sentence_words": "8-10 (ellipses split long lines)",
   "note": "scene_rhythm.avg_scene_s 7.91 and transitions.per_minute 7.6 describe the 95 s 16:9 reference; trimming holds keeps the shot count, so a Shorts cut lands near 5.7 s/shot and ~10.5 transitions/min. Two cards may share one shot (title+setup on the opening plate; two wishes on the warm plate with a 1-frame clear) to stay near 12 shots."
  },
  "layout_9x16": {
   "hero_height_px": 300,
   "heroes_x": [
    360,
    720
   ],
   "hero_centre_y": 1150,
   "punch_in": "scale the whole plate +30 % about hero A, anchored so the plate still fills the left edge (A ends near x 470); hero B slides off right in 14 f ease-out",
   "title_centre_y": 560,
   "title_slide_out_px": 1030,
   "header_top_y": 330,
   "dialogue_top_y_under_header": 480,
   "narrator_top_y_alone": 400,
   "moral_title_centre_y": 860,
   "text_max_width_px": 920
  }
 },
 "dos": [
  "Give both characters the same look and the same opening plate so only their choice differs.",
  "Type every line with a cursor and hold ~2-3 s after the last character; one text card per shot.",
  "Reuse earlier plates for the 'other hand' switch and for each half of the moral."
 ],
 "donts": [
  "Don't move the camera; one punch-in cut is the maximum.",
  "Don't add voice-over or per-word highlights; colour by role is the only emphasis.",
  "Don't exceed ~30 words per card or type dialogue slower than ~20 chars/s."
 ],
 "source": {
  "rank": 10,
  "pin_url": "https://www.pinterest.com/pin/e1_AfqPShxD95FajgmYj6CwO4_EbpYERx-SUfJEy16QhJ113VSTvEOw/",
  "decoded_from": "r10/director/01_DECODE.md",
  "video_file": "https://v1.pinimg.com/videos/720p/cb/9b/00/cb9b00f80d66e83a187c7a848da2ab2a.mp4",
  "post_date": "not shown",
  "views": "not shown",
  "reactions": "not shown",
  "saves": "not shown",
  "comments": "not shown"
 },
 "character_rig": {
  "applies": true,
  "build": "cut-out layers (flat vector symbols, Flash/Animate-style rotation tweens) + swaps; supporting cast are mostly static stock cut-outs",
  "measured_on": "source.mp4 1280x720 29.97 fps; colour-mask moments for body angle/centroid, sclera/pupil centroids, per-region frame diffs (threshold 20/255) on 320x180 copies",
  "parts": [
   {
    "part": "body (bean, one piece incl. outline + inner rim highlight)",
    "pivot": "body centroid (centroid drifts only 1-2 px while rotating 6-20 deg, so not a base pivot)",
    "moves": "rotate",
    "range": "hero A: +6 / -6.5 deg about rest (87.9 -> 93.9 -> 81.4 deg major-axis); hero B: 19-20 deg swing (101.8 -> 83.0 -> 102.7)",
    "notes": "no translate, no scale, no squash; height constant 184-186 px @720p (=25.6 % frame height)"
   },
   {
    "part": "eyes (2 googly eyes: black ring, cream sclera ~#FFFFAA, big black pupil ~60 % of eye)",
    "pivot": "eye centre, parented to body",
    "moves": "translate (pupil only)",
    "range": "pupil offset inside eye shifts 4-8 px @720p (eye diameter ~40 px, so +-10-20 % of eye), moves with the sway",
    "notes": "NO lid blink measured: sclera area never drops below 91 % of median in f0-357 or f1917-2066; the 'blink' read in earlier notes is pupil darts + sway"
   },
   {
    "part": "mouth (small yellow ellipse #FFE85A-ish with black outline)",
    "pivot": "none",
    "moves": "none",
    "range": "0",
    "notes": "never animates; no lip sync, the typed text is the voice"
   },
   {
    "part": "limbs",
    "pivot": "-",
    "moves": "none",
    "range": "-",
    "notes": "heroes have no arms/legs/hair"
   },
   {
    "part": "hero form swap (bean -> real seed with sprout -> tree)",
    "pivot": "same screen spot",
    "moves": "swap",
    "range": "fade-out 12 f (f388-400, sclera area -> 0) then new form pops in 1 f (f408); tree pops in 1 f at f999",
    "notes": "transformation = swap, never a morph"
   },
   {
    "part": "sprout (seed + stem + 2 leaves + roots)",
    "pivot": "whole group",
    "moves": "translate up + leaf area grow",
    "range": "leaf tip y 270 -> 0 over f416-552 = 2.0 px/f linear; seed centroid rises 184 px (1.35 px/f); leaf area +49 %",
    "notes": "linear tween, no ease, runs under the typing; in shot 7 sprout pops in 1 f (~f1458)"
   },
   {
    "part": "supporting cast (worm, spider, caterpillar, hen, child)",
    "pivot": "-",
    "moves": "mostly none",
    "range": "worm/spider/caterpillar/hen changed on 0-1 % of frames; child 4 %; hen-with-seed 4 % (few small peck pose swaps)",
    "notes": "static stock cut-outs placed on the plate; only flyers loop"
   },
   {
    "part": "flyers (mosquito, fly)",
    "pivot": "body",
    "moves": "translate + wing swap",
    "range": "mosquito changes on 59 % of frames, fly 24 %; small hover drift ~1-3 px/f",
    "notes": "hover loop ~25-30 f (est, weak autocorrelation)"
   },
   {
    "part": "storm actor (woodcutter with saw, tornado, cloud, lightning)",
    "pivot": "arms at shoulder (est)",
    "moves": "rotate/swap",
    "range": "small saw stroke, flow ~2 px/f median",
    "notes": "continuous loop on 62 % of frames for the whole storm shot"
   }
  ],
  "pose_method": "in-betweened rotation tweens for idle sway; swaps for transformations; pose-to-pose with long holds (sway runs ~30-73 f then holds the new pose 2.5-5 s until the next text card)",
  "frame_rate": {
   "unique_fps": "~24 for tweens (4 new frames in every 5 = 24p cadence inside 29.97) and ~18 for the seed sway (3 of every 5 frames new); title/moral flip-ins hold 2-3 f (~12/s)",
   "on": "mixed"
  },
  "cycles": [
   {
    "name": "idle sway hero A",
    "period_frames": "58 f gesture (f14-72: lean +6 deg by f42, swing to -6.5 deg by f72), then hold ~77 f; second gesture 32 f (f160-192)",
    "amplitude": "12.5 deg peak-to-peak about centroid"
   },
   {
    "name": "idle sway hero B",
    "period_frames": "73 f out-and-back (f44-117), later 30 f (f177-207); B starts 30 f after A (offset so the pair never moves in sync)",
    "amplitude": "19-20 deg peak-to-peak"
   },
   {
    "name": "pupil dart",
    "period_frames": "rides the sway gestures",
    "amplitude": "4-8 px @720p"
   },
   {
    "name": "blink",
    "period_frames": "none",
    "amplitude": "0 (not used)"
   },
   {
    "name": "talk",
    "period_frames": "none",
    "amplitude": "0 (typed text instead)"
   },
   {
    "name": "leaf drift (prop loop)",
    "period_frames": "~64 f to cross 1280 px",
    "amplitude": "20 px/f median L->R @720p, p90 30 px/f, vertical ~0"
   },
   {
    "name": "sprout rise",
    "period_frames": "136 f one-shot",
    "amplitude": "2.0 px/f linear"
   }
  ],
  "acting": {
   "expression_changes": 0,
   "hold_frames_before_cut": "characters hold a still pose for the whole text hold: 36-147 f (1.2-4.9 s, avg ~81 f) before each cut",
   "overshoot_pct": 0,
   "squash_stretch": "none on characters (height constant 184-186 px); only text cards overshoot (+14 % moral card, ~+3 % title)"
  },
  "secondary": [
   "pupils lag/lead the body sway",
   "falling leaves cross the warm plate continuously",
   "rain streaks + lightning over the storm",
   "flyer wing flutter"
  ],
  "prop_attach": "no hand-held props on heroes; props are separate cut-outs placed on the plate (hen's seed is a swapped pose of the hen, not a parented object)",
  "rig_recipe": "1) From the Flow character sheet cut ONE body layer (shape + 3-4 px dark outline + lighter inner rim) and two eye layers (ring+cream sclera, separate black pupil) and a static mouth; no limbs. 2) Set the body pivot at its centroid; parent eyes+mouth to the body. 3) Idle = one sway gesture per text card: rotate 0 -> +6 deg -> -6.5 deg over ~58 f (sidekick/second hero 19 deg over ~73 f, started 30 f later), linear-ish ease-in-out, then HOLD until the cut; pupils slide 4-8 px (10-20 % of eye) the opposite way of the lean. 4) Render tweens at 24 unique/s (drop every 5th frame at 30 fps) and the sway at 18/s (3 of every 5 frames). 5) No blink, no talk, no squash. 6) Transformations: fade 12 f -> empty 8 f -> new form pops in 1 f, then a linear 2 px/f (@720p) rise for growth. 7) Supporting cast: static cut-outs; only flyers get a 25-30 f hover loop. 8) 9:16: hero 300 px tall (layout_9x16), pupil travel 7-13 px, sprout rise 0.28 %H/f = 5.3 px/f at 1920 tall, leaves 1.56 %W/f = 17 px/f at 1080 wide."
 },
 "camera_rules": {
  "default": "locked off: 0 px pan, 0 % zoom, 0 rotation in every shot (phase correlation of consecutive frames <0.5 px except where an element, not the frame, moves)",
  "by_shot_type": [
   {
    "shot_type": "two-hero establishing / any plate",
    "move": "none",
    "amount": "0",
    "frames": "whole shot",
    "curve_lut_2f": [
     0,
     0
    ],
    "anchor": "-",
    "trigger": "-",
    "motion_blur": "none",
    "depth_layers": "flat plate (sky/grass/soil strata or silhouette hills); no parallax"
   },
   {
    "shot_type": "focus narrows to one hero (punch-in)",
    "move": "hard-cut LAYER punch-in: hero layer swapped to 1.32x scale (184 -> 243 px, area x1.73), centroid moves -34 px x, +30 px y; background plate NOT scaled (sky/grass diff 0.03, phase shift 0.000 px between f357/f358)",
    "amount": "+32 % on hero only",
    "frames": "cut at f358; other hero slides off right from f361, out of frame ~f372 (~20 px/f, near linear)",
    "curve_lut_2f": [
     0,
     0.15,
     0.22,
     0.39,
     0.56,
     0.78,
     1
    ],
    "anchor": "hero centre",
    "trigger": "text beat: first line of the chosen hero's speech ('The First seed said,')",
    "motion_blur": "none",
    "depth_layers": "hero layer only"
   },
   {
    "shot_type": "in-shot scene change (layer drop)",
    "move": "foreground ground layer translates straight down out of frame; camera stays locked",
    "amount": "~720 px (full ground band off the bottom)",
    "frames": "3-4 f (f1147-1150): top edge y 248 -> 364 -> 640 -> off",
    "curve_lut_2f": [
     0,
     0.16,
     0.54,
     1
    ],
    "anchor": "-",
    "trigger": "header 'On the other hand...' fully flipped in",
    "motion_blur": "none",
    "depth_layers": "2: ground layer over the next plate"
   },
   {
    "shot_type": "title out",
    "move": "title text slides up out of frame (element, not camera)",
    "amount": "~507 px (y 408 -> -99)",
    "frames": "f129-141 (12 f)",
    "curve_lut_2f": [
     0,
     0.13,
     0.26,
     0.47,
     0.68,
     0.77,
     1
    ],
    "anchor": "-",
    "trigger": "end of title hold (~4.3 s)",
    "motion_blur": "none",
    "depth_layers": "-"
   },
   {
    "shot_type": "danger hit",
    "move": "no camera move; grade hit instead (see textures_overlays)",
    "amount": "-",
    "frames": "-",
    "curve_lut_2f": [
     0,
     1
    ],
    "anchor": "-",
    "trigger": "storm beat",
    "motion_blur": "none",
    "depth_layers": "-"
   }
  ],
  "transitions_camera": "all transitions are hard cuts or 1-frame clears on a locked frame; no speed carried, no whips, no push across cuts",
  "shake": "none (lightning is a grade flash, not a shake)",
  "frame_9x16": "keep the camera locked; do the punch-in on the hero layer only (hero 300 -> 396 px), keep the plate at 1.0 so no black edges appear; this supersedes format.layout_9x16.punch_in (plate scale) which was a test guess",
  "forbidden": [
   "pan",
   "tilt",
   "zoom/push or pull",
   "dolly/parallax",
   "Ken Burns drift on plates",
   "whip pan",
   "camera shake",
   "rack focus",
   "rotation/dutch tilt",
   "handheld wobble"
  ]
 },
 "textures_overlays": {
  "layers": [
   {
    "name": "flat vector plate",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": "100 %",
    "size_or_scale": "full frame",
    "animated": "static",
    "measured": "flat sky patch std 0.0 per channel, frame-to-frame diff 0 -> no grain, no noise"
   },
   {
    "name": "soil mottling",
    "type": "paper",
    "order": "under",
    "blend": "normal (darker brown shapes baked into the plate)",
    "opacity": "est 10-20 % darker than base",
    "size_or_scale": "blotches ~50-150 px @720p; low-freq luma std 16 (sigma-25 blur) on soil #946D4D",
    "animated": "static",
    "measured": "soil crop f60 y300-720: mean RGB 154/118/80, hi-freq abs 1.5 (no grain)"
   },
   {
    "name": "soil cracks",
    "type": "doodle",
    "order": "under",
    "blend": "normal",
    "opacity": "100 %",
    "size_or_scale": "thin tapered dark lines #755337, 2-6 px",
    "animated": "static",
    "measured": "pixel sampling"
   },
   {
    "name": "warm sky gradient",
    "type": "grade",
    "order": "under",
    "blend": "normal",
    "opacity": "100 %",
    "size_or_scale": "vertical, warm plates only (#FFC73F -> #FFD267)",
    "animated": "static",
    "measured": "pixel sampling"
   },
   {
    "name": "danger darken",
    "type": "grade",
    "order": "over",
    "blend": "normal black layer (multiply-equivalent x0.71 on every channel)",
    "opacity": "29 %",
    "size_or_scale": "full frame",
    "animated": "steps on in 1 f (f1228, mean luma 148.5 -> 107.9) and stays to the end of the shot",
    "measured": "sky 245/204/99 -> 173/144/71 = x0.71 on R,G,B equally"
   },
   {
    "name": "lightning flash",
    "type": "glow",
    "order": "over",
    "blend": "remove the dark layer",
    "opacity": "0 % dark (luma back to 153)",
    "size_or_scale": "full frame",
    "animated": "f1238 half, f1239-1242 full, f1243 half -> 5-6 f",
    "measured": "frame mean luma"
   },
   {
    "name": "rain streaks",
    "type": "scratches",
    "order": "over",
    "blend": "normal",
    "opacity": "est 40-60 %",
    "size_or_scale": "thin 1-2 px cyan/white lines, ~100-200 px long, ~35-40 deg from horizontal ('/'), sparse (5-10 on screen)",
    "animated": "per frame (24/s cadence)",
    "measured": "est from zoom crops; too faint for a reliable Hough fit"
   },
   {
    "name": "falling leaves",
    "type": "sticker",
    "order": "over",
    "blend": "normal",
    "opacity": "100 %",
    "size_or_scale": "small flat leaves ~15-30 px @720p",
    "animated": "per frame, 20 px/f L->R",
    "measured": "Farneback flow on 320x180"
   }
  ],
  "grade": {
   "black_point": "p1 luma 49-104 per shot (true black only in outlines/pupils)",
   "white_point": "p99 229-255; card is pure #FFFFFF",
   "saturation": "HSV S mean 106-113 strata/forest, 140-146 warm plates, 62 white plate, 9 card",
   "tint": "none global; colour comes from the plates",
   "contrast_curve": "linear (no crush, no lift); only the storm hit multiplies x0.71"
  },
  "per_section": "all plates clean and static; only the conflict storm shot gets darken + flash + rain; white moral card has no texture at all",
  "frame_9x16": "same layers, scaled by width (leaves 17 px/f at 1080 wide); darken layer and flash full-frame; keep the 65 % navy text band from format.text_contrast_9x16 as the only extra overlay",
  "forbidden": [
   "film grain",
   "paper texture",
   "halftone",
   "vignette (white card corners = centre = 255)",
   "light leaks",
   "dust/scratches",
   "bloom",
   "DOF blur",
   "scanlines",
   "borders/frames",
   "tape/sticker overlays",
   "chromatic aberration",
   "LUT colour casts",
   "creator watermark/logo (the reference carries one bottom-right: never copy)"
  ]
 }
}
```
