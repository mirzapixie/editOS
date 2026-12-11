# Silent Twist Short

**One line:** a wordless 2D cartoon micro-story in about 30 s. A character sets out to do something bad, finds three things that make them change their mind, and does the opposite. It is told only through expressions, held poses and inserts of objects, with music and SFX.
**Best use case:** heartwarming or ironic "turn-around" stories with one character and one location: a thief, bully, inspector or rival who sees the other side and changes, and the twist is an act of kindness. It works in any language because it has no words.

## Story structure (measured on the reference, 31.3 s)
| Beat | Time (s) | Share | Decoded § | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.00–3.77 | 12 % | 1 | A [villain-type character] sneaks up to [the door / gate of a target] at [night], with [a sign of their intent]. |
| Setup | 3.77–11.27 | 24 % | 2, 3 | They get in, freeze in a shock pose, and we see through their eyes that [the target place] is [poor / sad / bare]: [3 details of lack]. |
| Conflict | 11.27–21.27 | 32 % | 4, 5, 6, 7 | They go for [object 1] → it is [broken / worthless] → [panic close-up]. They try [object 2] → [nothing worth taking] → [comic detail cut-in: e.g. a spider, dust, a fly]. |
| Turning point | 21.27–26.20 | 16 % | 8 | [Object 3] is the last straw (e.g. [a single worn everyday item]) → "???" spiral → the first tear. |
| Resolution | 26.20–28.57 | 8 % | 9 | Crying, they take [their own valuable] out and leave it [next to the sleeping owner's everyday item]. |
| Ending | 28.57–31.30 | 9 % | 10 | A held wide shot: [the character] alone [on a roof / bench], looking over [the town at night]. Hard cut to black. No CTA. |

## Hook template (first 3 s)
Visual: a locked-off wide night shot of [target building/door]. The character enters from the frame edge in a crouched tiptoe walk (≈13 fps), and there is one comic sky detail (e.g. [a sleeping moon], [a cat], [a sign]). Warm window light on blue night.
Text/voice: none. Sneaky staccato music starts on frame 0, with a hit roughly every 0.55 s.

## Narration
- Mode: **no VO, no captions.** The only "dialogue" is non-verbal character sounds: a scream, a mumble, "Huh!", "Hah?". These come in at 3 points: §5, §6–7 and §8.
- Tone: comic-pathetic, turning bittersweet.
- Pace: **0 WPM** (no speech). Whisper returned 13 "words", but they are hallucinations over music and grunts and do not count. Average sentence length: n/a (0).
- Register: wordless and universal. Symbols (z z z, sweat drops, "?", tears) do the work that words would do.

## Animation style
- 2D cartoon with thick dark outlines. Characters are flat cel colours. Backgrounds are softly painted and lit (night exteriors and warm interiors), and some close-ups sit on flat grey or white cards.
- Detail level: rich backgrounds in the wides; plain flat backgrounds in the emotional close-ups (§5 #d9d7d6, §9 #373132).
- Frame rate: 30 fps container, **≈12.8 unique fps** on average. It is held-pose animation, not on twos: shots range from 1.5 to 30 unique fps.

## Character / protagonist treatment
A single silent protagonist with an iconic, high-contrast silhouette: a mostly black body against a white face, which reads at thumbnail size. They have oversized round eyes with dot pupils, and all acting goes through the eyes, brows and mouth. Emotions are shown with cartoon symbols: sweat beads, tear streams, a "?" spiral, "z z z". The victim is never shown up close (a sleeping shape in the background, a hand at most). The audience stays with the protagonist's point of view. Design your own character; do not reuse the reference's.

## Scene rhythm
- **Average shot length 2.41 s** (13 shots in 31.3 s). Min 0.63 s (object insert), max 5.27 s (entry).
- Shape: long establishing shots (3.8 s, 5.3 s), then a fast middle that cuts every 0.6–2.0 s around the objects, then a slow held coda (2.7 s).
- Shots connect by eyeline (look → POV/OTS), object match (socket → phone), cause → reaction (screen → face), axial cut-in on the same set (×1.97), and a shared element (cobweb, tears).

## Motion principles
- **Camera locked off** in 12 of 13 shots (measured scale 0.994–1.001, drift ≤ 5 px).
- One **linear POV pan**: content slides 37.5 % of the frame width over 66 f (4.1 px/f at 720 w = 6.1 px/f at 1080 w). No ease-in or ease-out, and a slight scale of 0.991.
- One **axial cut-in ×1.97** in place of a zoom.
- **Pose pops**: hold the drawing, then snap to an extreme expression with no in-betweens (3 pops: 8.80 s, 15.77 s, 23.70 s). No overshoot was measured (0 %).
- Secondary loops keep holds alive: sweat trembling at ~23 unique fps, a spider bob, cigarette smoke, tears falling. Object moves (a door swing of ~30 f, a drawer slide of ~32 f) are simple ease-out.

## Character rig
- **Build: image-to-video, not a rig.** Painted key stills are animated as AI clips at 24 fps, then padded to 30 fps by duplicating a frame about every 5th frame (measured dup spacing 4/5/6 f). Holds are freeze frames (10–21 f), and inserts are single stills (phone: 1 frame for 19 f). Per-frame change stays local (0.4–1.9 % of pixels) while the background does not move.
- **Pose pops are still swaps on the same plate**: f711 swaps the whole figure in 1 frame (12 % of pixels, background scale 1.000, 0 change 3 f either side). f264 snaps over 3 frames (8.6/11.3/6.6 %). No in-betweens, 0 % overshoot, no squash/stretch. Hold ≥ 6 f after a pop.
- **Acting parts**: the eyes swap from a mask slit to huge round discs; brows and mouth are swaps; sweat drops multiply after each pop; a tear forms at f752 and runs f756–785. Props are painted into the hand and move with it.
- **Walk**: crouched tiptoe, +1.8 px/f @720 (2.7 @1080), bob 13.5 px @720, about one step per music beat (~16.5 f, est). Close-up tremble at 24 fps; sobbing ~10–11 f period (est). No blinks.
- **Recipe**: character sheet → one key still per pose on the final plate → i2v at 24 fps with small motion only and a static camera → duplicate frames to 30 fps → hard swap for pops → freeze between actions. Fallback: cut-out swaps with the same timing.

## Camera rules
- **Default: locked off.** On 10 shots, first→last affine gives scale 0.994–1.0007 and |t| ≤ 2.4 px @720. Mean frame-to-frame shift ≤ 0.53 px. No shake.
- **One POV/OTS pan** (f271–337, 66 f): content slides −243 to −266 px @720 (34–37 % of width), scale 0.991. Curve LUT (10 % steps) 0, .09, .17, .28, .39, .51, .62, .73, .81, .89, 1: near-linear. The foreground head silhouette is anchored bottom-left. Ends on the object the next insert opens on.
- **Scale changes are made by cutting**: reverse angle, OTS, axial cut-in ×1.97. Hard cuts carry no speed.
- **Forbidden**: zooms/push-ins, whips, handheld, parallax dolly, dutch tilt, speed ramps, more than one move per video.

## Textures and overlays
- **All texture is baked into painted plates**. Flat-area high-pass std is 0.3–0.95 luma. Lamp/window glow #d09b5d and the light falloff are painted in (edge/centre luma 0.34–0.47 on night/dim shots).
- **Flat cards have no texture**: panic card #d9d7d6 (corners 216–218, std 0.03); sorrow card luma 50–54, flat. Neither has a vignette.
- **Over layers**: blue-teal phone-screen glow on the face (f364–376); white doodle "?" glyphs (~33 px @1080); outlines ~12 px @1080 in close-ups, ~6 px in mediums, 1–5 px @720 in painted wides.
- **Grade**: blacks p1 0–4, whites p99 94–250 by shot. Saturation goes 174 (night) → 119 (interior) → 18–27 (cards/wardrobe) → 112 (cash insert) → 90 (coda). Tint R−B goes −23 → +14 → 0 → −8.
- **Forbidden**: animated grain (a held 19-f insert has 0 change), overlay vignettes, light leaks, dust, scanlines, halftone, bloom, DOF blur, borders, stickers.

## Typography
- None in the reference. The only marks are **hand-drawn "?" glyphs**, white, rounded marker strokes, ≈33 px tall on a 1080×1920 frame (22 px at 720 w). They appear one every 2–3 frames along a curling path toward the head (12 glyphs in 24 f). There is no out animation; they disappear on the next pose.
- Closest free font for such symbols: **Patrick Hand** (or Gochi Hand), 400, about 33–48 px. Keep any on-screen words at 0; if a platform forces a title, put it outside the story frames.
- Highlighting: none.

## Color palette (hex measured from frames)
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

## Transitions
- **Hard cuts only**: 12 in 31.3 s = **23 per minute**, plus one 1-frame cut to black at the very end. There are no dissolves, whips or wipes. Variety comes from cut *type* (reverse angle, POV, insert, axial cut-in), not from effects.

## Sound design
- Music: a sneaky, staccato "tiptoe" comedy cue. **≈100–115 BPM** (librosa beat track 107.7 BPM, beat ≈0.55 s). It is busiest in the sneak section (strong onsets 0.2–8.5 s), then becomes a softer bed under the sad part. The emotional peak comes from the picture, not from a music swell.
- SFX / vocal hits (times from onsets and Whisper; identified from those, not by listening): footsteps on the beat 1.3, 1.86, 2.39 s · door/entry hits around 3.8–4.0 s · shock sting 8.5 s (pop at 8.80) · screen-reveal hit 13.65 s · scream 15.28–16.62 s · mumble 17.3–20.6 s (wardrobe) · "Huh!" 21.1 s (drawer cut) · "Hah?" 25.0 s (end of ??? spiral).

## Ideal length and aspect ratio
25–35 s, 9:16, 1080×1920 (the reference is 720×1280 at 30 fps).

## Do's
1. Hold the drawings and let **pose pops** and small secondary loops (sweat, tears, a bug, smoke) carry the acting.
2. Use **three escalating objects** (rule of three), each with its own insert or cut-in, before the turn.
3. Bookend the colours: start and end in the same night palette, and drain the middle to greys as the sympathy grows.

## Don'ts
1. Don't add narration or captions. The joke and the heart must read without words.
2. Don't move the camera for decoration. Keep it locked, with one motivated POV pan at most.
3. Don't end on a punchline card or CTA. End on a quiet held wide shot and cut to black.
