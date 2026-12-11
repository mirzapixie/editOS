# Crimson Collage Essay
Kinetic serif typography over a dark-crimson, halftone/engraved photo-collage world: a fast voice-over essay that reframes a familiar belief in ~22 s.
**Best use case:** "the real problem isn't X, it's Y" idea-history / critique stories (how an industry, habit or myth shaped what people believe), told as a 7-sentence argument with one bold visual metaphor per sentence.

## Story structure (content 0–21.75 s + CTA slot; decoded sections in brackets)
| Beat | Time | Share | Fill-in-the-blank template | Sections |
|---|---|---|---|---|
| Hook | 0.00–3.96 s | 14.6 % | "What if [common fear/thing] was never the problem, but [hidden cause] was?" | 1, 2 |
| Setup | 3.96–7.08 s | 11.5 % | "For [time span], [industry/group] turned [neutral fact] into [flaw]…" | 3, 4 |
| Conflict | 7.08–10.79 s | 13.7 % | "…and [thing] into something to fight. And once you feared [thing]…" | 5, 6 |
| Turning point (escalation) | 10.79–14.92 s | 15.2 % | "…there was always something to sell you. [Product 1], [product 2], [product 3]." | 7, 8 |
| Resolution | 14.92–17.83 s | 10.7 % | "[Solution] can [small benefit], but it can't [impossible thing]." | 9 |
| Ending (verdict) | 17.83–21.75 s | 14.5 % | "[Group] didn't invent [thing]. It just learned how to profit from your [hidden cause]." | 10 |
| CTA slot | 21.75–27.1 s | 19.8 % | your own end card (reference's CTA not copied) | — |

## Hook template (first 3 s)
Visual: open mid-move on a centred halftone portrait in a crimson vignette, push-in +44 % over 1.2 s (accelerating); the hook's first 3 words already on screen as a giant cream serif block bottom-left, the remaining words scattered small around the subject, "?" marks spiralling; at ~1.2 s a dark-red ribbon sweeps L→R and carries a second, engraved version of the subject that splits into "half face / half skull" (or half [before]/[after]) on the turn word.
Text/voice: VO question "What if [X] was never the problem, but [Y] was?" — turn word ("BUT") in the red accent, the rest stacked one word per VO word.

## Narration
- Mode: voice-over + kinetic captions (every key word is on screen).
- Tone: calm, low, conspiratorial documentary; rhetorical question → declarative verdicts.
- Pace: **224 WPM** while speaking (71 words ÷ 19.02 s of speech × 60); 196 WPM over the whole 21.75 s.
- Sentence length: **10.1 words avg** (7 sentences, 71 words); one 3-word list sentence for rhythm.
- Register: plain conversational English, second person ("you", "your fear").

## Animation style
2.5D kinetic typography + photo/engraving collage. Look: textured — hex/dot halftone on photos, engraved B&W cut-outs (stipple/line), paper deckle edges, chalk scratches, film grain, heavy vignette, soft bloom on text. Detail level: high in the centre object, sparse elsewhere. 18 unique fps inside a 24 fps file (every 4th frame repeated).

## Protagonist treatment
No character: the protagonist is a **recurring human face** standing for "everyone" — one centred portrait (photo with halftone) that reappears (match-back in section 3), alternates with engraved heads/skulls (rapid swaps every 4 frames) and finally ages on screen (morph from dark hair to grey). Faces always centred, eye line ~⅓ from top. Use invented/generated faces only.

## Scene rhythm
- Average shot **1.98 s** (11 shots in 21.75 s); min 0.79 s, max 3.17 s.
- One hard cut per sentence, landing on its first word (±2 frames); inside a shot each VO word gets its own caption pop.
- Scenes connect by a centred object handing over to the next centred object, by in-frame wipes (ribbon, torn strip, sliding collage) and by flashes.

## Motion principles
- Easing: push-ins accelerate (ease-in: +10 % then +15 % per 12 f); arrivals decelerate (heart push ×2.19 in 16 f, ease-out); crash-zooms are one step (×2.27 between two unique frames).
- Speed: fast — something moves in every frame; type pops in 1 unique frame, counters tick ≈ +25 units/frame, typing ≈ 0.7 char/frame.
- Overshoot: none measured (pops are cut-in, not bounced).
- Camera: push-in +44 % over 28 f (hook); pull-back ×0.75 over 12 f then push ×1.11 over 24 f (head swaps); crash-in ×2.27 in 1 step before a cut; pull-out ×0.73 (12 f) + ×0.84 (8 f) into an iris close; final push ×2.19 over 16 f; diagonal push/pan down-left on the last metaphor object (not measured precisely).

## Character rig
- **Build:** cut-out layers. Every face, head and object is a still that moves only as a whole layer (scale/translate), plus image swaps. Image-to-video is used for one face shot (aging plus expression) and for the liquids. There are no bones, no mesh, no blinks and no lip-sync. Measured as optical-flow residual after fitting a similarity transform: 0.1–0.4 px on the faces in S1, S2 and S6, against a noise floor of 0.3–1.6 px.
- **Swaps:** 4 engraved heads, including a skull, are aligned on the eyes and cycle every 3–4 f (14 swaps, f171–227). For half face / half skull, two aligned engravings meet at a vertical seam through the nose, and the right half swaps on the turn word (f56–60).
- **Part animation (only one):** in S9 the face ages from dark to grey hair f388–404 (residual 1.5–4.6 px). The brow then furrows and the mouth opens f404–418 (residual 8–10 px). The heart, piggy bank and portraits are still images.
- **Props:** separate cut-outs on their own paths. Coins burst out on a ring (f276–284), the banknote fan rotates in, microscope parts slide in from the frame edge, and the collage slides in and out from the left at 17–57 px/f. The cream extrudes and the drop falls as i2v clips under a halftone.
- **Timing:** 18 unique fps (every 4th frame repeats), poses are swaps, overshoot 0, no squash and stretch. Holds before a cut are 0–2 f. The longest hold is 20 f (S3 photo), and the S9 face holds 12 f at peak scale.
- **Recipe:** front neutral portrait still, eye line at ⅓ → engraved version + aligned skull → cut out with alpha → 3 more invented heads for the swap cycle → at most 1 i2v clip for an age or emotion change → move only the layer, on the curves below.

## Camera rules
- **Default:** never fully static. The camera is a 2D layer transform that drifts or pushes 0.1–0.5 %/f; for example, S2 pushes ×1.05 and rolls +4.1° over 30 f. The only near-static hold is the history photo (≤0.6 px/f), and its props move instead. No shake.
- **Measured moves (720 px):** hook face push ×1.33 over f4–30, ease-in (the whole frame moves ×1.46, so type and particles move faster than the face) · cut-out on ribbon ×1.29 + drift (−174, −79) px over 16 f, accelerating into the split · pull-back ×0.50 over 16 f into the match-back · head swaps: pull ×0.75, then push ×1.11, then heads slide up 4–25 px/f · emotion head rises 322 px + ×1.20 over 24 f, ease-in-out · burst pull ×0.74 over 16 f (ease-out), then push ×1.20 over 7 f, then a 1-step crash ×2.0–2.27, hold 2 f, cut · product push ×1.28 + 1.9° roll · S9 face push ×1.55 over 24 f, hold 12 f, pull ×0.62 over 24 f into the iris (centre drops 276 px) · microscope diagonal ×2.16 + (−660, −162) px over 48 f · heart arrival ×2.14 over 16 f, ease-out (LUT 0, .39, .65, .71, .86, .90, .96, .98, 1).
- **Across cuts:** speed carries into the next shot; 1-frame invert flashes at f230 and f502; iris-out rides a pull-out.
- **Never:** handheld shake, whip pans, 3D orbits, rack focus, motion-blur trails, slow crossfades.

## Textures and overlays
- **Under:** crimson radial field (#752021 centre → #430506 → #200000 edge) + low-frequency paper mottle (50–150 px blotches, est. 10–15 %).
- **Vignette (multiply):** mean luma 128 at the centre → 92 at r 0.5 → 49 at r 0.9 → 27.5 in the corners (corner/centre 0.21).
- **On heroes:** hex halftone, 11.7 px pitch on portraits; 6–8 px line or dot screen on objects; engravings in #111 ink on #dfdbd3 paper.
- **Over:** text bloom (halo ≈20–40 px, est.), chalk scratches, tally marks, red crosses, an ECG line, a chalk ellipse with an arrow, glowing dotted surgical lines (#d74f5e), sparks and dust specks, deckle paper edges and torn strips, the furry iris (10 f) and the warm light cone (#c19060, add).
- **Glitch:** RGB split appears only on the echo text copies (est. 6–10 px). The frame's own channels stay aligned (0.0–0.3 px). Invert flashes are 1 frame, mean #95bcb9.
- **Grade:** black point 9 (soft toe) and white point 219 (whites never clip); median luma 48. Saturation by section: S2 49 → S3/S4 73–80 → S5 164 → S7 144 → S9 108 → heart 205. Shadows are tinted red.
- **Never:** visible fine film grain (the reference is smooth; codec high-pass ≤0.6), clipped white, global chromatic aberration, flat vector fills, full-frame light-leak washes.

## Typography
- Font: high-contrast condensed display serif with wedge serifs, all caps → **DM Serif Display** (alt. Gloock). Same face for all sizes.
- Sizes on 1080×1920 (cap height): hero word 150 px; giant cropped kicker word 240 px; secondary stack 57–60 px; tiny labels / orbiting words ~30 px; wide-tracked sub-labels ~20 px.
- In: word pops on its VO word (1 frame), typewriter for nouns (≈0.7 char/frame), RGB-split glitch for emotion words, letters spraying out for the list's last item, echo copies (same word repeated 3–4× smaller, one mirrored).
- Out: carried out by the transition (wipe/cut), not faded.
- Highlight: turn word in desaturated red #9d5d60; hand-drawn chalk ellipse + arrow around the key phrase; soft bloom on all text.

## Color palette (measured on pixels, 720 frame)
- Primary (crimson field): #430506 mid-field, lit centre up to #752021
- Secondary (halftone greys): #808080–#bcbab8 photo mid-tones, engravings black #111 on #dfdbd3
- Accent: surgical red #d74f5e (dotted lines), turn-word red #9d5d60, warm lamp #c19060, pink heart #ae7671
- Background: vignette edge #200000 / #160809
- Text: warm off-white #dcd5d5
- Arc: hook in muted, half-desaturated crimson + grey photo → setup almost greyscale (photo + red marks only) → conflict cut to fully saturated crimson → escalation adds glitch/cyan invert flashes (#93bec1) → resolution goes to colour skin tones then iris to black → verdict ends warm (amber lamp, pink glowing heart).

## Transitions
10 shot seams in 21.75 s = **27.6 per minute**: hard cut 3, hard cut + 1-frame invert flash 2, paper/ribbon in-frame wipe 2, crash-zoom-into-cut 1, 2-frame liquid-macro interstitial cut 1, iris-out to black + build-on 1. In-shot replacements: 14 head swaps (every 4 f), 2 morphs (face→skull, young→old), 2 collage slide-in/out.

## Sound design
- Music: dark cinematic ambient pulse under VO; **BPM ≈ 90–100** (librosa beat_track on the mix: 95.7; VO-dominated, low confidence).
- Build: low end rises from ~21 dB (1–6 s) to ~27 dB from 17 s on (verdict); hook opens with a low boom (0.0 s).
- SFX (inferred from onset/spectral peaks, not identified by ear): boom 0.0 s; hit 2.3 s (half-skull reveal); ticks 5.3–6.2 s (counter/red lines); whoosh 9.2 s into the flash cut (9.5 s); coin burst 11.9 s; liquid/bubble highs 13–14 s; mechanical clicks/light-on 18.9–20.0 s (microscope); flash hit 20.9 s.

## Ideal length and aspect ratio
20–30 s (22 s content + ~5 s end card), 9:16, 1080×1920.

## Do's
1. Cut on the first word of every sentence and pop each key word on its VO word.
2. Keep one centred hero object per shot (face, bank, tube, lamp, heart) in halftone/engraving on crimson with a heavy vignette.
3. Escalate colour: grey/desaturated during setup, full crimson for conflict, warm light for the verdict.

## Don'ts
1. Don't use clean flat vector art or sans-serif captions — the look depends on grain, halftone and a condensed display serif.
2. Don't hold any shot longer than ~3.2 s or let text fade out slowly.
3. Don't use real people's faces, brand logos or the reference creator's end card / script.
