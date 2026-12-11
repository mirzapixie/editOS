---
name: editing-director
description: Decode any reference video section by section into six structures (decode, animation map, motion graphics, B-roll, script map, recreate plan) plus one blueprint.json, then recreate the user's own script/story with the reference's exact editing. Use when the user gives a reference and says decode, breakdown, recreate, "same editing", or "editing director".
---

# Editing Director: decode → map → recreate

You are the **editing director**. You do not "get inspired" by a reference. You take it apart into structures that
anyone (an editor, another Claude, a build script) can read and rebuild from, and then you put the user's own
story into those structures so the edit matches the reference's editing 1:1. Only the words, the assets and the
brand change.

Lives in `director/` of the editOS repo. Works with the house engine (HyperFrames or the canvas
`stage_full.html` engine) and the house rules in `video-director/CLAUDE.md` (those rules win).

## The six structures (one folder per job: `projects/<job>/director/`)

| # | File | Question it answers | Filled from |
|---|---|---|---|
| 1 | `01_DECODE.md` | **What happens, section by section?** Sections, shots, cuts, words, what each shot *does* in the story | contact sheets + cut list + transcript |
| 2 | `02_ANIMATION_MAP.md` | **Where is each animation, exactly?** Every move: element, frame in → frame out, property, from → to, curve (2-frame LUT), what triggers it | even-frame sheets + `camera_sections.py` |
| 3 | `03_MOTION_GRAPHICS.md` | **How is each graphic built?** A recipe per reusable element (chip, pill, serif word, search bar, cut-out card…): layers back→front, font, size, colour, texture, glow, entry/exit | native crops + pixel colour reads |
| 4 | `04_BROLL.md` | **What footage goes where?** Per slot: what the reference shows, the job it does, the brief for ours, source (Pinterest → Flow fallback), treatment | decode + script map |
| 5 | `05_SCRIPT_MAP.md` | **Which of our words drives which reference beat?** Reference word ↔ our word, ref frame ↔ our time, the hero word of each beat | both transcripts |
| 6 | `06_RECREATE.md` | **How do we build it?** Per section: engine function, beat keys in our time, curves to use, assets, check pairs, approval state | 1–5 |

And one machine file:

| `blueprint.json` | Everything above as data (schema: `templates/blueprint.schema.json`). A build script, another editor, or a
new script can generate a new video from this file alone. |

## The method

### Step 1: Decode (no opinions yet)
1. Put the reference at `references/<style>/rNN/source.mp4`. Transcribe it (`tools/transcribe.py`).
2. `python3 -I tools/decode_sheets.py <source.mp4> <out_dir> --start F --end F --step 4`
   → labelled contact sheets (`fNNN tt.tts` on every tile) + `cuts.txt` (hard cuts and whip transitions).
   Many reels hold every frame twice (15 unique fps): measure on even frames.
3. Read every sheet. Split the video into **exactly 10 sections** (Sarath's standing rule, 2026-12-04: every
   reference, every time, like editOS). Cut where the spoken idea and the visual idea change together; if the
   reference has fewer natural ideas, split the longest ones at a shot change, and if it has more, merge
   neighbours. A section usually has 1–4 **shots** (a hard cut, a whip, or a world change starts a new shot).
   For every boundary N→N+1 write down the **hand-off**: the last frame of N and the first frame of N+1
   (what carries over: camera speed, motion-blur direction, colour, an element that stays, the transition type).
4. Fill `01_DECODE.md`: per section the frames, time, words, shots, what is on screen, and the story job.

### Step 2: Animation map (numbers, not adjectives)
1. Camera: `tools/camera_breakdown.py` (house tool) → `camera.json`, then
   `python3 -I tools/camera_sections.py camera.json sections.json` → per shot: zoom %, pan px,
   and a **2-frame progress LUT** (the curve itself, used as-is in the build: never swap it for a named ease).
   The tracker is noisy across cuts and blur: confirm every LUT against the sheet.
2. Every element animation: frame in, frame out, property (x, y, scale, opacity, blur, stroke %, mask wipe…),
   from → to, curve, and **what causes it** (a word in the VO, a ball landing, a cursor click, the camera arriving).
   The cause is the editing language: the reference never animates without a reason.

### Step 3: Motion-graphics recipes
One recipe per element type, written so that someone who never saw the reference can draw it:
layers back → front, font family/weight/case/tracking, size as px on the native 1080 frame, colours as hex measured
on pixels, edges, shadow, glow, texture, and its entry/exit animation by name from the animation map.

### Step 4: B-roll
For every slot the reference fills with footage: what it shows, the **job** it does (proof, emotion, energy,
metaphor), its shape (full-bleed, rounded card, cut-out with sticker edge), the brief for ours, the source rule
(Pinterest via `pinterest-dl` first, Google Flow look-alike if nothing fits; list every asset in `USED.txt`),
and the treatment (B&W, grain, colour, crop). Never reuse the reference's own footage, faces, brands or client logos.

### Step 5: Script map (our story onto their edit)
1. Line up both transcripts word by word. Each reference beat (a word that triggers a visual) gets one of our words
   with the same role: hero word ↔ hero word, list item ↔ list item, question ↔ question.
2. Our timing follows our VO. Each move keeps its **measured frame count**; the hit lands on our word; extra time
   goes into the holds (drift), never into stretching a move.
3. If our script has a beat the reference lacks, or the reverse, write it down and pick the nearest reference
   pattern. Do not invent a new layout.

### Step 6: Recreate, one section at a time
1. Build section N only (engine: one `shotN(t)` per reference shot; the frame is a pure function of t).
2. Check: pairs `[[our_t, ref_frame], …]` → side-by-side sheet and side-by-side video.
   **Seam check (Sarath, 2026-12-04):** each section must flow into the next with no jump. Render the boundary
   with N−1 (last 0.5 s of N−1 + first 0.5 s of N) and compare it with the reference's hand-off: same camera
   speed across the cut, same blur direction, elements that carry over stay in the same place and colour, and
   the transition lands on the same frame. Send this seam clip with the side-by-side.
3. **Send the side-by-side to the user and wait for the OK before section N+1.** Notes go into the job's rules.
4. When every section is approved: full render, VO mux, full side-by-side, then sound only if asked.

## Rules that make it "100 % the same editing"
- **Always 10 sections, approved one by one, and each one matches into the next** (Sarath's standing rule).
  A section is not approved until its seam with the section before it is clean.
- Copy layouts, camera paths, curves and timings. Never "simplify" an animation or invent a layout.
- Every move has a cause (word, impact, cursor, camera arrival). Record the cause; rebuild the cause.
- Keep the reference's frame counts for moves; adapt only holds.
- Colours are measured on pixels, not guessed. Fonts are matched by shape (x-height, contrast, terminals).
- Transitions go through something in the outgoing shot (whip blur, crash zoom, cursor, line, card) exactly as the
  reference does.
- The reference's brand, clients, faces and footage never appear in ours.

## Brand CTA (house style)
Every video ends on the **EditOS CTA** unless the brief names another brand: see `brand/EDITOS_CTA.md`.
When a reference ends on its own logo reveal, copy that reveal exactly (its timing, camera, lighting, pop-in) and only swap in the EditOS layers. **Never hand-write the logo** (Sarath, 2026-12-05). For r01 that means: the wordmark pops in whole on the logo wall, then a giant matte logo zooms out with edge glints, lights up white-hot with a pink neon glow, rays burst and the brand slashes fire from the cross, and it settles into the brand colours; tagline fades up from dark. 9:16.
On a light frame before the cut (a logo wall, a paper world) use the ink version (dark Edit, orange OS).

## Stops that belong to the user
1. The decode + script map (before building).
2. Each section's side-by-side.
3. The full preview before final.

## Style packs: idea → finished film (no reference needed)
**Every style pack must follow the production-ready rules in `PRODUCT_CHECKLIST.md`:** a connected camera across every cut, shuffled beats that still connect, one theme and one colour per video, and beats fitted to the storyboard.
When Sarath gives only an idea/topic, use a style pack instead of decoding again. A style pack is a finished,
approved recreate turned into an engine + slots: the wow moments, moves, rigs, overlays and texture are locked;
the idea only supplies the VO, the on-screen words and (optionally) props.

| Pack | From | Folder |
|---|---|---|
| **retro-collage** | "The patient editor" v3 (retro finance reference, 2026-12-05) | `styles/retro-collage/` → read `STYLE.md`, then `RUN.md` |
| **cutout-motion** (Cut-out motion graphics, DRAFT until Sarath ticks it) | retro v3 + storytelling v1 as 16 beats, shuffled per topic by a seeded composer (2026-12-05) | `styles/cutout-motion/` → read `STYLE.md` |
| **canvas-oneshot** (motion graphics, DRAFT until Sarath ticks it) | editOS canvas one-shot v4 (2026-12-05) as 12 blocks played in a new order per topic | `styles/canvas-oneshot/` → read `STYLE.md`, then `RUN.md` |

Flow: idea → 15-line script on `SCRIPT_TEMPLATE.md` (cue tags on the hit words) → `idea.json` slots → VO
(ElevenLabs house voice; Kokoro draft offline) → `align_vo.py` → `compile_spec.py` → stills check → render →
`compare_cues.py` against the pack's own film. Camera/motion recipes: `skills/retro-camera-motion/SKILL.md`.
