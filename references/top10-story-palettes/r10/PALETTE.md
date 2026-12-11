# Typed Flat Fable

**One line:** a music-only, flat-2D picture-book fable told entirely in typewritten on-screen text, contrasting two characters who face the same choice and get opposite endings, closed by a "Moral of the Story" card.

**Best use case:** parables and life lessons with a two-path contrast (the one who acts vs the one who waits; the one who saves vs the one who spends), kids' and self-improvement stories, any topic where a reader can read along without a voice-over.

> Format note: the reference is **16:9 landscape (1280×720)**. All timings below are measured on it; a **9:16 adaptation** (1080×1920) is given in Typography, Colour and "Ideal length and aspect ratio".

## Story structure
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

## Hook template (first 3 s)
- **Visual:** the full story world as one static flat plate (horizontal strata: sky / grass / ground) with both characters already in place, idling (slow body sway + pupil darts; no lid blinks). No camera move.
- **Text:** a 2-word rounded heavy title in warm yellow flips up from flat (scaleY ~0.2 → 1 in 7 frames, stepped), breathes once (±5 % width), and sits for ~4 s before sliding up out of frame. Music fades in at ~1.5 s.
- Template: "Two ___" (the pair that the story will compare).

## Narration
- **Mode:** text-only, no voice. Words are typed on screen letter by letter with a "|" cursor; soft instrumental music underneath.
- **Tone:** gentle storybook, first-person inner monologue for the characters ("I want to…", "Hmmm… if I…"), plain third-person narrator for bridges ("And so she grew…", "So she waited…", "Then, one day…").
- **Pace:** 229 words over 94.96 s = **145 WPM effective reading pace** (no speech exists; computed as on-screen words ÷ story seconds × 60). While typing, the reveal runs at 256 WPM (229 words ÷ 53.6 s of typing).
- **Typing speed:** narrator lines 10–17 chars/s; character dialogue 21–34 chars/s (~1 char per frame at 30 fps). Hold 1.2–4.9 s (avg ≈ 2.7 s) after the last character before cutting.
- **Sentence length:** avg ≈ 16 words per sentence (229 words / 14 sentences split on . ! ? and "…"); narrator bridges are 3–4 words, character lines 15–30 words.
- **Register:** simple, slightly poetic, child-friendly; ellipses for suspense ("…"), one exclamation per wish.

## Animation style
- **Dimension:** 2D flat vector, side-on stage view.
- **Look:** flat fills, no gradients except a soft vertical sky gradient in the warm scenes; thin dark outlines on characters only; backgrounds are layered silhouettes (hills, clouds, trees) with no outlines. Stock-asset storybook look.
- **Detail level:** low–medium: one plate per scene, 1–5 props, small idle loops (body sway + pupil darts, drifting leaves, flyer hover).
- **Frame rate:** file 29.97 fps; element animation stepped on twos/threes (12–15 unique poses/s); typing advances per frame. Static plates change on only 4–9 % of frames.

## Character / protagonist treatment
- Two near-identical simple mascots (a bean shape with big googly eyes and a small mouth), distinguished only by position (left = path A, right = path B) and later by what happens to them.
- Characters never speak with mouths; their "voice" is the typed text block next to them. Path A's hero **transforms** on its turning point (fade out 12 f → new form pops in); path B's hero stays the same and is shown **alone** before its fate.
- Supporting cast are generic stock-style illustrations of threats and the antagonist (storm, insects, a child, an animal), each living in its own plate.

## Scene rhythm
- 12 story shots in 94.96 s: **avg 7.91 s**, min 5.00 s, max 13.98 s; many shots are exactly 5.0 s or 8.0 s (timed to the text card, not to the music).
- One text card per shot (14 cards; avg 6.8 s per card). A shot = type → hold ~2.7 s → cut.
- Scenes connect by **plate callbacks**: the opening strata plate returns at the "other hand" switch and for "So she waited…"; path A's warm plate returns for the good moral; the antagonist's plate returns for the bad moral.

## Motion principles
- **Camera:** static throughout. The only framing change is one **punch-in cut +30 %** on the chosen hero (character 184 → 240 px tall at 720p) when the story narrows from two heroes to one; the other hero slides off screen (14 f).
- **Text in (titles/headers):** flip-up from flat — scaleY ≈ 0.2 → 1.0 in 7 f (title, 0.23 s) / 0.08 → 1.14 → 1.0 in 10 f with **+14 % overshoot**, settling by +19 f (moral card); stepped 2–3 f holds. Curve: ease-out-back.
- **Text out:** title slides up out of frame, 387 px in 10 f, accelerating (ease-in); body text just disappears on the cut or clears in 1 frame before the next card.
- **Transformations:** fade out 12 f (character → empty), new form pops in 1 frame (sprout, full tree) — no tween; growth shown by a slow stepped scale of the sprout.
- **Layer drop:** the ground layer slides down out of frame in ~4 f to reveal another plate (one in-shot scene change).
- **Mood hits:** whole-frame darken in 1 f (−27 % luma) for danger; lightning flash +40 % luma over 2 f.
- **Idle loops:** hero body sway about its centroid + pupil darts (no lid blinks measured), leaves drifting left → right across frame, flyer hover; most supporting cast are static.
- **Overshoot:** 14 % on the card flip-in, ~5 % width "breath" on the title; nothing else bounces.

## Character rig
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

## Camera rules
- **Default: locked off.** Consecutive-frame phase shift is < 0.5 px in every shot. There is no pan, zoom, parallax, shake or Ken Burns.
- **Punch-in = layer, not camera.** At the cut (f358) only the hero layer is swapped to **1.32×** (184 → 243 px, moved −34 px x, +30 px y). The plate is untouched (diff 0.03). The other hero slides off right from f361 to ~f372 at about 20 px/f, near-linear (LUT 2f 0, .15, .22, .39, .56, .78, 1).
- **Layer drop:** the ground band falls out of frame in 3-4 f (LUT 0, .16, .54, 1, ease-in) while the frame stays locked.
- **Title slide-out:** 507 px up in 12 f (LUT 2f 0, .13, .26, .47, .68, .77, 1).
- **Across cuts:** only hard cuts or 1-frame clears, with no carried speed and no whips.
- **9:16:** do the punch-in on the hero layer only (300 → 396 px) and keep the plate at 1.0. This replaces the plate-scale guess in `format.layout_9x16.punch_in`.

## Textures and overlays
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

## Typography
| Role | Closest free Google font | Weight / case | Size at 1280×720 (measured glyph extent) | Size on 1080×1920 (9:16) |
|---|---|---|---|---|
| Title / moral card | Fredoka (or Baloo 2) | Bold 700, Title Case | ~130 px (glyph extent 95–99 px) | 150 px, max 2 lines, centred |
| Narrator line | Open Sans | SemiBold 600, sentence case | ~74 px (extent 73 px, line pitch 107 px) | 96 px, line height 1.4 |
| Scene header ("The first ___ said,") | Open Sans | Bold 700, sentence case | ~48 px (extent 46 px, pitch 84 px) | 72 px |
| Character dialogue | Open Sans | Bold 700, sentence case, in quotes | ~43–48 px (extent 41–46 px, pitch 60–70 px) | 64 px, line height 1.4 |

- Centred multi-line blocks, ragged, 15–25 characters per line; block sits in the empty sky or ground area opposite the character.
- **In:** typewriter, one character at a time with a thin "|" cursor; headers and title cards flip in instead. **Out:** cut.
- **Highlighting:** none per word; meaning is carried by colour per role (narrator white, dialogue cream/terracotta, header navy, title yellow/red).

## Color palette (hex measured on pixels)
| Role | Hex | Where |
|---|---|---|
| Primary (ground) | #946D4D soil, #755337 cracks | opening / waiting / fear plates |
| Secondary (warm world) | #FFC73F → #FFD267 sky gradient, #999F5B ground, #89843D hills | the "growth" world |
| Accent | #CD6652 terracotta (dialogue on light), #FFE586 title yellow, #ECB869 character body | text and heroes |
| Background (neutral) | #AEE1F5 sky band, #7FC589 / #497966 grass; #FFFFFF moral card; #F4F5F2 + #6FB824 light scene | |
| Text | #FFFCFA white (narrator), #FFE191 cream (dialogue on dark), #3C3C4C navy (header on warm), #D16457 red (moral card) | |
| Danger / doom | darken −27 %, rain/lightning #2A82A0, forest #393C27 / #C1CDB1 / #A3A354, antagonist red #B84037 | |

**Colour arc:** cool earthy strata (sky blue + brown) for the setup → warm saturated yellow-orange for the hero who acts (wishes, growth) → same warm world **darkened** with blue storm accents for the first fear → back to brown for the next fear, then bright white for the last fear and the decision → muted grey-green forest for the fate → pure white silence card with a red title → warm yellow again for the good moral, grey-green forest for the bad moral.

## Transitions
- 11 hard cuts (1 of them a jump cut on the same plate with a 1-frame pop of the transformed hero) + 1 layer-drop slide = **12 in 94.96 s → 7.6 per minute**.
- Text-level transitions: 14 typewriter reveals, 4 flip-ins (opening title, first character header, "On the other hand" header, moral card).
- No dissolves between shots, no whips, no camera moves.

## Sound design
- **Music:** one continuous soft instrumental bed, strongly harmonic and barely percussive (harmonic/percussive energy ≈ 106:1, spectral centroid ≈ 710 Hz, 1.3 onsets/s); tonal centre around G/D. Starts after 1.5 s of silence.
- **BPM:** librosa beat tracker reports **117–129 BPM** per 20 s window, but the pulse is weak (felt as a slow ~60 BPM half-time) — estimated from onsets, not by ear.
- **Build:** no climax; phrase swells (RMS 0.10–0.17 vs 0.02–0.05 between) about every 5.5–9 s at 2.0, 8.5, 14.5, 19.5, 25.0, 35.0, 43.5, 53.0, 61.5, 70.5, 79.5, 87.5 s; some cuts (19.0, 69.0, 77.0 s) sit just before a swell.
- **SFX:** none detected — no thunder peak at the lightning flash (41.3 s), no typing clicks in the envelope. Optional for ours: soft typewriter ticks under the typing, one low thunder under the darken hit.

## Ideal length and aspect ratio
- **Length:** 60–95 s story (+ optional 3–5 s end card). For Shorts/Reels, trim holds to ~1.8 s and cap dialogue at 20 words per card → 55–70 s.
- **Aspect ratio:** reference is **16:9 (1280×720)**. **9:16 adaptation (1080×1920):** stack the strata vertically — top 35 % (y 250–870) = sky/plain area holding the text block, middle 35 % = stage with the character(s) centred, bottom 30 % = ground/soil band. Put the two heroes side by side centred at y ≈ 1150; on the punch-in, scale the chosen hero +30 % and slide the other off the side. Keep text inside x 80–1000 and out of the top 250 px and bottom 420 px (UI safe zones). Landscape plates are widened by extending the flat bands (sky/ground) rather than cropping props; drifting leaves and rain run diagonally across the full height.

## Do's
1. Do give both characters the **same** look and the **same** opening plate, so the only difference the viewer sees is the choice each one makes.
2. Do type every line with a cursor and hold ~2–3 s after the last character; one text card per shot, cut right after the hold.
3. Do return to earlier plates (start plate for the "other hand", the warm world for the good moral, the antagonist's world for the bad moral) so the moral is told with images already seen.

## Don'ts
1. Don't move the camera — stillness plus typing is the style; one punch-in cut is the maximum.
2. Don't add a voice-over or per-word highlights; colour by role (narrator vs dialogue vs header) is the only emphasis.
3. Don't put more than ~30 words in one card or type dialogue slower than ~20 chars/s — the reader will skip ahead.
