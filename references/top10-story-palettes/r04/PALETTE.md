# Sunset Poster History
Flat geometric vector explainer in a three-colour dusk palette (crimson / orange / plum + cream), told as a fast "rise and fall" mini-history with VO and one keyword per scene.
**Best use case:** "What happened to ___?" stories — a job, object, trade or tradition that boomed, was made obsolete by a chain of causes, and survives in a changed form today (lighthouse keepers, milkmen, typewriters, switchboard operators, ice delivery).

## Story structure (51.7 s reference; decoded sections in brackets)
| Beat | Time | Share | Fill-in-the-blank template | Sections |
|---|---|---|---|---|
| Hook | 0.0–4.3 s | 8 % | "What happened to [SUBJECT]? Once a symbol of [PLACE/ERA], where did they go?" — symbol shot at dusk, then the symbol prop alone with the question | 1 |
| Setup | 4.3–17.2 s | 25 % | "In the [ERA], [ACTIVITY] was booming. [CUSTOMERS] needed to [TASK] from [A] to [B]. And [SUBJECT] were the ones who did it. Spending [LONG TIME] [HARD WORK]." — big year stamp → route on a map → time rolling | 2, 3, 4 |
| Conflict | 17.2–33.7 s | 32 % | "But by the [NEW ERA], things changed. [CAUSE 1] … Not to mention [CAUSE 2] made [OLD WAY] a thing of the past. And [CAUSE 3] meant [RESULT]. No [SUBJECT] needed." — new year stamp, then one shot per cause, ending on a verdict | 5, 6, 7, 8 |
| Turning point | 33.7–36.6 s | 6 % | "So, did [SUBJECT] disappear? Well, not exactly." — lonely symbol prop in an empty, desaturated scene | 9a |
| Resolution | 36.6–44.0 s | 14 % | "Today, [MODERN PEOPLE] still [SAME VERBS], but with [TOOL 1], [TOOL 2] and [TOOL 3] instead of [OLD TOOLS]." — bright modern scene, tools drive in, stacked list | 9b |
| Ending | 44.0–51.7 s | 15 % | "[THE OLD ERA] may be history, but [SUBJECT] are still here, just not the way [POP CULTURE] remembers them." — a history book closes, the symbol's shadow stays; 2.6 s music hold | 10 |

## Hook template (first 3 s)
- **Visual:** wide dusk poster — crimson sky, big orange sun disc on the horizon, plum hill with a tiny silhouette of the subject on the crest; at 1.2–1.5 s push into the crest and hard cut to the subject's symbol prop (e.g. a hanging sign with an icon) swinging into frame on a damped pendulum.
- **Text/voice:** VO asks "What happened to [SUBJECT]?" on frame 0; small plum kicker "What happened to" builds word-by-word, then the subject as huge cream serif caps on the VO word (0.67 s). Second line "Once a symbol of [X], where did they go?" with "Where did they go?" as a small caption under the prop.

## Narration
- **Mode:** VO (single male narrator, ~112 Hz) + keyword on-screen text (not subtitles).
- **Tone:** curious, friendly documentary; rhetorical questions at the open and at the twist; ends warm/wry.
- **Pace:** **202 WPM** (159 words ÷ 47.1 s of speech × 60) — fast, almost no gaps (longest pause 0.9 s).
- **Sentence length:** avg **10.6 words** (15 sentences; range 3–23). Short punches ("No [SUBJECT] needed." 3, "Well, not exactly." 3) after long causal sentences.
- **Register:** plain spoken English, connective words drive the arc ("But by…", "Not to mention…", "And…", "So, …", "Well, …", "Today, …").

## Animation style
- 2D flat vector with a 2.5D feel (cards and props tilt in perspective, long hard drop shadows, layered parallax planes).
- Flat fills, no outlines (except thin crimson grid lines and hairline page lines), fine film grain + soft colour gradient toward one edge.
- Medium-low detail: geometric silhouettes, poster composition, one strong prop per scene. Animated on ones at 24 fps (delivered in a 30 fps file).

## Character / protagonist treatment
- The protagonist is a **type, never a person**: faceless plum silhouettes (rider, profile with hat brim), or cream flat horse + tiny plum rider. No facial features except a single eye on animals.
- The protagonist is carried by a **recurring symbol** (hat): on the sign, tumbling in the desert, as a shadow over the closing book. Re-use one symbol across hook, twist and ending.

## Scene rhythm
- Average shot **3.2 s** (16 shots / 51.7 s), min 1.2 s, max 7.4 s. One sentence ≈ one shot.
- Hard cuts land 0–0.15 s before the first word of the next sentence; inside sections, scenes connect with designed moves (vertical push, panel wipe, crane reveal, light flood, page flip) and colour/shape rhymes (sun disc → fridge light → train sun; box → boxcar; hat → hat shadow).

## Motion principles
- **Easing:** ease-out for entrances (sun slide-in 16 f; field rise ≈26 f; book pull-back expo-out: 50 % of move in 5 f, 90 % in 24 f), ease-in-out for pushes (+9 % in 8 f), linear for walks and train travel.
- **Speed:** fast in, long hold. Most element entrances take 4–16 frames (0.13–0.5 s) and then hold under VO.
- **Overshoot:** none on text and camera; physical props only — hanging sign enters at −21° and swings +5.4° / −7.7° before settling at −2° (≈25 % overshoot, period ≈1.5 s); "Not Exactly." drops in with a small bounce.
- **Camera moves (measured, 720-px tracking, % of frame):** push +9 % over 8 f (era stamp), push +10 % over 6 f (fridge reveal), crane-up + push +8 % over ~10 f (train reveal), dolly-left ≈90 % of frame width over 108 f ease-out (calendar), pull-back −45 % expo-out over ~30 f (book page), slow settle drifts of 2–5 % on holds.
- Secondary motion everywhere: spur rowel spins, dashed route draws on, sparkles twinkle, steam puffs, dust rings expand.

## Character rig
- **Build: cut-out layers** (flat vector parts on pivots, no mesh, no redraw), tweened **on ones at 24 fps** (no twos, even on cycles). Props are single-pivot cut-outs driven by physics.
- **Parts (horse + rider):** barrel (bob + pitch ~±5° est), neck/head on withers (nose swings 72 px@720 → ~±10°), 4 two-segment legs (upper ±35°, lower fold to 90°, est), tail triangle flicking once per cycle, rider = rigid torso/head/hat parented to the saddle (<±4°), arm on shoulder.
- **Walk/canter cycle: 17 f @30 ≈ 0.57 s (~14 f @24)**, body bob 35 px@1280 (2.7 % of frame height) once per cycle; character stays in place, the world barely moves (~0.3 px/f).
- **Props:** hanging sign = damped pendulum (−21° → +5.4° / −7.7° → rest −2°, period 1.5 s, τ 0.8 s); spur rowel spins ~2.5°/frame (≈60°/s CCW); hat tumbles −36° → +8° over 25 f on an ease-out arc, no bounce, contact shadow grows; horse rears ~45° on hind hooves over 12 f as an exit gesture.
- **Acting:** faceless people, zero expression changes; at most one animal eye-lid half-blink (30 f). No squash/stretch, no overshoot on characters (props only). Cycles run right up to the cut.
- **Recipe for a new character:** side-profile flat silhouette from the Flow sheet → cut body, neck/head, 4×(upper+lower leg), tail, rider group → pivots at hips/shoulders/knees/withers/rump/saddle with overlapping rounded joints → 4-pose cycle over 14 f @24 → tween on ones → keep in place, let the camera travel.

## Camera rules
- **Default:** never dead still — hold drift +0.5 % per ~40 f or a ~0.2 px/f vertical slide. **Every move is ease-out** (fast start, long settle; measured with ECC tracking). No shake, no whips, no roll.
- **Era stamp:** push +12.3 % over 20 f @30 (LUT 0, .18, .43, .53, .69, .80, .85, .92, .95, .98, 1). **Prop reveal:** push +9.8 % in 6 f.
- **Time passing:** 3D dolly-left −570 px@720 (≈79 % width) + −17 % scale over 104 f, 50 % in ~20 f, 3 parallax planes, motion blur on the fast first 10 f.
- **Cause reveal:** crane-up multiplane — ground drops out, arches ~+30 %, rider ~+45 %, sky fixed, ~16 f ease-out (est; layers break tracking).
- **Pull-backs:** conflict −38.6 %/34 f, twist −23 %/26 f, book −46 %/26 f expo-out (34 % of the move in 2 f), music tail −13.4 %/60 f then still.
- **Across cuts:** energy is carried by layers (vertical push, panel wipe, light flood, page flip); a new shot starts its ease-out move within 0–4 f of the cut.
- **Forbidden:** handheld shake, whip pans, dutch roll, ease-in starts, dead holds > ~1 s, orbits.

## Textures and overlays
- **Flat fills first:** 4–5 palette colours, constant to ±1 level; no vignette (corners = centre), no outlines.
- **Edge gradient:** bottom ~25 % fades orange #EC9A46 → crimson #E03C42 on light shots; pale sand top→mid gradient in the twist.
- **Shadows:** hard plum extrusions/long drop shadows (2–4 % offset) under type, book, props; soft large-radius plum/navy shading (est 40–60 %, multiply) around props in the dark turn shot.
- **Grain:** very faint (high-pass sd 0.2–0.6 levels, at the compression floor), 1–2 px, per frame (est).
- **Dust specks:** 2–3 px orange-brown dots, ~280/frame, re-randomised every frame — only in the twist/sand shot; sparse elsewhere.
- **Light:** one solid light cone (fridge) that floods to 90 % as a transition; motion blur only on moves > 20 px/f (edge sharpness −17…−27 %).
- **Grade:** black = navy #020427 (luma 6), white = cream #FCD3A9 (luma 218), no pure black/white; mean saturation 0.71 (twist 0.43); warm tint; posterised 5-colour contrast, no curve.
- **Forbidden:** vignette, outlines, paper/halftone, scanlines, flares/bloom, bokeh, blurred text shadows.

## Typography (sizes on a 1080×1920 frame)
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

## Color palette (hex measured on pixels)
- **Primary:** crimson #E12D45 (skies, fields, props)
- **Secondary:** orange #EC9747 (sun, alternate backgrounds, light)
- **Accent:** cream #FCD3A9 (hero text, animals, light on floors) + deep navy #020427 for the darkest shadows
- **Background:** alternates crimson #E12D45 / orange #EC9747 / plum #4B173D scene by scene; muted crimson #D53742 for "the past" scenes; pale sand #F9D1A4 → #E7A054 for the empty twist scene
- **Text:** cream #FCD3A9 on dark/crimson, plum #4B173D on orange/sand
- **Arc:** hook crimson dusk → setup alternates crimson/plum/orange (warm, busy) → turn drops to navy + crimson → causes alternate orange, muted crimson, plum night → twist goes pale sand (the only desaturated, emptiest frame) → resolution back to full crimson/orange saturation → ending muted crimson "book" table.

## Transitions
- 9 hard cuts + 5 designed transitions (vertical push, split-panel wipe, crane-up reveal, light-flood match, page flip) = 14 → **≈16 per minute**.
- Hard cuts at sentence starts; designed transitions inside a beat to keep one idea flowing.

## Sound design
- **Music:** light, steady instrumental bed (western-tinged documentary feel by ear not verified), ≈7 dB under the VO; **112–118 BPM** (librosa beat/tempo estimate, onsets); no drops or builds measured — level stays flat, fades to −33 dB in the 2.6 s outro hold.
- **Build:** the story builds through VO pace and colour, not music.
- **SFX (inferred from high-frequency peaks near transitions, not confirmed by listening):** soft whoosh on the crest push-in/sign entry (~1.5–1.9 s), whoosh on the barbed-wire sun slide (~22.7 s), light-flood whoosh (~30.3 s), hat tumble (~33.9 s), book pull-back / page riffle (~44.2 s and ~45.0 s).

## Ideal length and aspect ratio
45–60 s, 9:16 vertical, 1080×1920 (reference delivered at 720×1280), 24 fps animation.

## Do's
1. Give every sentence its own poster-like shot with one keyword in big type and cut right before the next sentence starts.
2. Keep the 3-colour dusk palette strict (crimson / orange / plum + cream) and flip the background colour each shot so cuts read instantly.
3. Carry one symbol prop (hat-like icon) through hook, twist and ending, and rhyme shapes across shots (sun → light → wheel).

## Don'ts
1. Don't put full subtitles on screen — 1–3 words per scene only.
2. Don't draw faces, outlines or gradients-heavy rendering; no realistic textures beyond fine grain.
3. Don't let the camera sit dead still or overshoot — pushes and pull-backs are ease-out and end in a hold; bounce only on hanging/dropping props.
