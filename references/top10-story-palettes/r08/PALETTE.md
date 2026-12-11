# Evidence Board Whodunit
A locked-off true-crime "case file": four AI photo-collage evidence boards (portrait cut-outs, newsprint, cork, red string, wax seals) whose pieces burst into the air and snap back into place on each new idea, under a calm VO with word-highlight subtitles.
**Best use case:** history mysteries and "who really did it?" stories — hoaxes, frauds, unsolved cases, disputed inventions, lost treasures — where the story is a suspect, a list of alternatives, a caveat and a modern finding.

Decoded from rank 8 (`r08/director/01_DECODE.md`), 57.87 s, 720×1280, Spanish VO.

## Story structure (6 beats ↔ 10 decoded sections)
| Beat | Time | Share | Decoded § | Fill-in-the-blank |
|---|---|---|---|---|
| Hook | 0.0–4.9 s | 8.5 % | 1 | "When the [CASE NAME] was exposed, one question was unavoidable." |
| Setup | 4.9–15.3 s | 17.9 % | 2–3 | "Who did it? The main suspect was [SUSPECT A]. He was the [ROLE] tied to [FIRST CLUE] and [SECOND CLUE]." |
| Conflict | 15.3–32.9 s | 30.5 % | 4–6 | "But other names surfaced: [B], [C], [D] — even [FAMOUS PERSON], [WHAT THEY'RE KNOWN FOR]. But careful: being pointed at doesn't prove guilt." |
| Turning point | 32.9–39.2 s | 10.8 % | 7 | "In [YEAR], a new [ANALYSIS TYPE] found [PATTERN] in how [THE EVIDENCE] was made." |
| Resolution | 39.2–48.5 s | 16.1 % | 8–9 | "Researchers concluded it pointed to a single [CULPRIT ROLE]. And [SUSPECT A] stayed the central candidate." |
| Ending | 48.5–57.9 s | 16.2 % | 10 | "[TIME] later, we probably know how [IT] was done. What's still fascinating is how it fooled [AUDIENCE] for so long." (no CTA) |

## Hook template (first 3 s)
- **Visual:** frame 0 is already the full evidence board (suspect portrait cut-out top-centre, name label under it, two evidence stickers on a map card, red string triangle). At 0.5 s the evidence stickers lift off and start orbiting the portrait; a red wax seal drops onto the face at ~1.5 s and slides down.
- **Voice/text:** VO starts at frame 0, no title card: "When the [CASE] was exposed, an unavoidable question appeared." Subtitle chunk of 3–4 words, coral box on each word as spoken.

## Narration
- **Mode:** voice-over + burned-in word-highlight subtitles (same words). No music.
- **Tone:** calm documentary narrator, slightly conspiratorial; questions are asked plainly, caveats are given ("but careful…").
- **Pace:** **149 WPM** while speaking (126 words / 50.68 s speech; 131 WPM over the full runtime). Pauses between sentences 0.5–0.7 s.
- **Sentence length:** avg **10.5 words** (range 4–17); short punch lines (4 words) at the question and the twist.
- **Register:** neutral educational Spanish (reusable in any language); dated facts ("En 2016"), named people, one celebrity surprise in the list.

## Animation style
- 2.5D photo-collage: AI-generated still plates of real-looking paper objects (B&W portrait cut-outs with white sticker edge, newsprint, maps, cork, torn tape, wax seals, push-pins, 3-D skull props), animated image-to-video style.
- Textured, high-detail, photographic paper grain; shadows under every lifted piece.
- Motion = **scatter & reassemble**: pieces fly up, rotate, orbit, cross the frame and land back exactly where they were (shots 1 and 3 end on the same still they start on). New props appear only inside a burst.
- Frame rate: 24 fps animation inside a 30 fps file (4 new + 1 repeat), some 12 fps passages; unique frames/s 16–22 because of holds.

## Character / protagonist treatment
- No animated character. The protagonist is a **B&W period portrait cut-out** (head-and-shoulders, white sticker border) pinned to the board with a typed paper name label.
- Alternative suspects = smaller mug-shot photos with typed captions around a central portrait.
- The final culprit is a **black silhouette ("THE FORGER") with a "?"** and all strings converging on its head — the verdict is shown as convergence, not a face.

## Scene rhythm
- **Avg scene (hard-cut plate) 14.5 s** (15.27 / 13.77 / 10.17 / 18.67; min 10.17, max 18.67). Avg decoded section 5.8 s.
- Inside a plate: 17 motion bursts in 58 s (0.3–4.1 s each) separated by holds of 1–3 s; a burst starts on a clause's first stressed word and settles back on its hero word.
- Plates connect by **hard cut under the last word of a sentence** (new board appears under "…sites", "…remains"), or at the peak of a chaos ramp (cut at maximum motion).

## Motion principles
- **Camera:** locked off — measured scale 1.000 ±0.0002, pan ≤0.4 px in every shot. No zoom, no pan, no parallax.
- **Burst envelope (standard):** ease-in ≈1.4 s → plateau ≈1.5 s → settle ≈0.6 s (f16–139); mean frame change peaks ≈10/255.
- **Impulse burst (new plate):** peaks within 7 frames of the cut, exponential decay τ ≈ 1.3 s (34 → 5.6 mean change over 71 f).
- **Chaos ramp into a cut:** mean change rises 9 → 23 over 2.4 s and the cut lands at the peak.
- **Overshoot:** 0 % measurable — pieces settle exactly onto their rest position (start/end still diff 1.8–2.4).
- Pieces travel in arcs with rotation (labels swing up to ~90°, notes flip upside-down and back); small props (pins, seals, balls) roll/slide along the red strings.

## Character rig
- **Build: image-to-video on a still plate.** To rebuild it, use cut-out layers: a static hero plate plus rigid prop sprites on 2-D transforms. There is no acting character.
- **Hero is a fixed anchor:** portrait, mug-shots and silhouette drift 0–2 px at 720 px and keep scale 1.00 in every plate (template match, NCC 0.99). Face, eyes, mouth and head never move; no blink, talk or breath. Props only cover the hero briefly.
- **Moving parts:** name label (rotates up to ~90° and back, lifts over the face), skull/bone stickers (orbit arcs, lift scale ~1.0→1.4 est), wax seal (drops in and slides ~400 px), pins and balls (travel along the strings), grey discs on pins, clippings, notes and "?" marks (fly in from the edges, flip, exit). Strings are redrawn from pin to pin every frame.
- **Pose method:** rest still → in-betweened burst → the identical rest still. Overshoot 0 %, no squash/stretch, 0 expression changes.
- **Timing:** 24 fps on ones inside 30 fps (4 new + 1 repeat, repeat fraction 0.17–0.20). 12 fps passage at f1290–1330. Bursts last 75–142 f; accents last 14–20 f; holds last 16–87 f with <1/255 change.
- **Speed:** p99 piece speed peaks at 26–89 px/frame at 720 px (median ~69). Up to 27–45 % of the frame moves. Moving pieces are slightly soft (0.71–0.88× sharpness) with no directional blur.
- **Burst envelope (11 points):** standard 0.24 .46 .56 .78 .99 .87 .82 .85 .84 .41 .21; new-plate impulse 0.17 .91 .99 .87 .74 .68 .56 .39 .36 .30 .19; chaos ramp into the cut 0.17 … 0.25 then 0.80 at the cut.
- **Holds before cuts:** 37 f, 0 f (cut at the chaos peak), 16 f.
- **Recipe for a new character:** take one B&W head-and-shoulders still from the Flow sheet and add halftone plus a white sticker edge of 8–12 px. Bake it into the plate. Cut each prop to an alpha PNG with a soft shadow. Keyframe x/y/rot/scale/flip arcs around the hero and land each prop exactly back in its slot on the hero word. Render at 24 fps and pulldown to 30 fps.

## Camera rules
- **Locked off, always.** Measured with ORB+RANSAC on 14 frame pairs: scale 1.0000 ±0.0002, rotation ≤0.011°, translation ≤0.5 px. No shake.
- New plates get a prop **impulse** (peak 7–17 f after the cut) instead of a camera move. Turns get a prop **chaos ramp**, with the cut at its peak. The camera stays static in both.
- Cuts are hard. No speed carries over, no whip, no zoom-through.
- **Forbidden:** push-in/zoom, pan/tilt, Ken Burns drift, parallax, handheld shake, whip, rack focus.

## Textures and overlays
- **Baked into the plate (static):** paper, newsprint, cork and wood ground (high-pass std 14–18); fine halftone on the B&W photos (~3–4 px, est); white sticker and torn-tape edges (~8–12 px, est); red string (~2–3 px).
- **Per prop:** a soft contact shadow under each lifted piece (multiply, ~0.3–0.5, est).
- **Vignette comes from the plate's dark surround, not an overlay.** Corner vs centre luma: A 152/123 (none), B 69/132, C 22/119, D 69/156.
- **No animated overlays:** no grain, dust, scratches, leaks, bloom or scanlines. In holds, 91–98 % of pixels are identical and temporal noise is 0.2–1.6, which is codec level.
- **Grade:** black point p0.5 2–15 and white point p99.5 202–236 (never 255). Saturation 17–42 %, with colour only in reds, mustard and cork; people are always B&W. Warm tint (Lab b* +7…+20). Median luma by plate: A 161, B 133, C 105, D 193.
- The top overlay is the subtitle with the coral word box (see Typography).

## Typography
| Role | Closest Google font | Weight / case | Size on 1080×1920 | Notes |
|---|---|---|---|---|
| Subtitles | Nunito (or Fredoka) | Black 900, sentence case | ≈68 px (ascender-to-baseline ≈50 px), line pitch 96 px | white #FFFFFF, soft dark shadow; 1–2 lines, ≈18 chars/line, centred, block centre at y ≈1595 (83 %), max line width ≈830 px |
| Word highlight | — | — | box ≈90 px tall, ≈12 px side padding, ~4 px radius | coral #EC6B49 box behind the current word only |
| Board labels (in plate) | Special Elite | Regular, UPPERCASE | ≈30 px | typed on torn paper strips: names, captions |
| Board headline (in plate) | Permanent Marker | Regular, UPPERCASE | ≈120 px (est. from sheets) | red marker on paper note, tilted ~10° |
| Dossier header (in plate) | Special Elite | Regular, UPPERCASE, in quotes | ≈55 px (est.) | '"A SINGLE [ROLE]"' |
- **In/out:** subtitle chunks swap instantly (hard cut, no fade). 3.6 words per chunk (1–7); single-word chunks on turns ("But," "careful,").
- **Highlight:** box jumps to the next word on its VO onset (±1 frame) with a 1–2 frame size settle.

## Color palette (measured hex)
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

## Transitions
- **Hard cuts: 3 in 57.9 s = 3.1/min.**
- **Scatter & reassemble bursts (in-plate): 17 = 17.6/min** — the main transition device between ideas.
- Word-highlight jumps: 126 (one per word); subtitle chunk swaps: 35.
- No dissolves, whips, zooms or wipes.

## Sound design
- **Music:** none — VO only; every pause drops to −37…−70 dBFS (overall −17 dBFS). (librosa reads 112–117 "BPM", which is the speech syllable rate, not music.)
- **Build:** carried by the VO and by burst size (biggest burst on the verdict plate, chaos ramp before the caveat cut).
- **SFX:** none detected in the pauses or at the cuts (15.27, 29.03, 39.20 s).

## Ideal length and aspect ratio
50–60 s, 9:16, 1080×1920 (reference 720×1280), 24 fps animation in a 30 fps file.

## Do's
1. Build each plate as one complete, readable evidence board and let it rest; animate only in bursts that return pieces to their exact place.
2. Land each burst's settle on the sentence's hero word and cut to a new board under the last word of a clause.
3. Keep red as the single accusation colour (string, seals, pins, "?") and shift the paper/background tone per act.

## Don'ts
1. Don't move the camera — no zoom, pan or Ken Burns; all motion lives in the paper props.
2. Don't fade or animate subtitle chunks; swap them hard and move only the coral word box.
3. Don't end on a CTA card or a settled frame — close on the open question with the board still moving.
