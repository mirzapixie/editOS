# Palette A · "Cut-out documentary" (from reel 1) · product spec

**Look:** collage/cut-out documentary. Archive B&W photos, sepia plates, paper textures (plain, grid, notebook),
torn white labels, hand-drawn scribble circles (tan / yellow / black marker), typed subtitles, comic bubble,
bold mono word-stack, red "history" box. Grain + vignette on every shot. Animated on twos (15 poses/s in 30 fps).

**Best for topics shaped like:** *"How one <event> created <famous result>"* — a person, a rival/obstacle, a turning point, a result.

## Inputs the product asks for
1. **Topic** → the script writer fills the 10 beats below (keep word counts ±2 and the hero word per beat).
2. **Assets** (gathered per topic; any missing slot renders a placeholder):

| Slot | Section | What to find | Shape / treatment |
|---|---|---|---|
| s1_bg | 1 | place where the story starts (building, street) | full-bleed, sepia |
| s1_hero | 1 | hero, full body | cut-out PNG |
| s1_prop_a / s1_prop_b | 1 | two objects of the story | cut-out PNG |
| s2_object | 2 | the famous result as an object (side view) | cut-out PNG |
| s2_sky | 2 | landscape / sky | full-bleed strip |
| s3_portrait | 3 | hero portrait | full-bleed, B&W |
| s4_prop, s4_emblem | 4 | what the hero owned / its emblem (no real logos: generic or own) | cut-outs |
| s4_hand_open, s4_hand_fist | 4 | suited arm, open palm / fist | cut-outs |
| s5_photo | 5 | close-up of the problem | 4:3 photo |
| s6_street, s6_walker | 6 | street plate (wide), hero walking | plate 1.6× wide + cut-out |
| s7_plate | 7 | rival in his office | full-bleed |
| s8_photo_a, s8_photo_b | 8 | two archive photos of the hero | B&W cards |
| s9_door, s9_reveal | 9 | closed door/garage, hero with what he built | full-bleed |
| s10_plate | 10 | hero and rival face to face | full-bleed hero image |

No real faces of real people (Flow twins), no real brand logos (house rule 8).

## Beat → text fields (content.json)
| # | Role | Fields | Ref example |
|---|---|---|---|
| 1 | HOOK | `label` (2 words), `ghost`, `ghostSmall` | One Insult / You Dumb / you can |
| 2 | ESTABLISH | `line1` [2 words] + `line1Times`, `big`, `title`, `titleSmall`, `tag` | Greatest supercar / Brands / History / in / Lamborghini |
| 3 | NAME | `name` | Ferruccio Lamborghini |
| 4 | SETUP | `caption`, `banner` | Owned a / Fararri |
| 5 | PROBLEM | `tag`, `overlay` [3], `notes` [≤5] | Clutch |
| 6 | ACTION | – (visual only) | |
| 7 | RESPONSE | `bubble` [3 lines] | STICK TO / MAKING / TRACTORS. |
| 8 | REVERSAL | `lines` [2], `swapAt` | Lamborghini did / exactly the opposite. |
| 9 | PAYOFF | `lines` [2], `hero` (yellow), `line2At` | He built a car / to beat / Ferrari. |
| 10 | CLOSER | `stack` [4 words], `stackAt`, `cutAt`, `box` [2], `boxAt` | that's How one insult / Automotive history |

Each section also has `t0`/`t1` (our VO times). Moves run at reference speed; holds stretch to fit our VO.

## Files
- `build/engine.js` — the palette (10 section functions, measured curves, theme, placeholders).
- `build/index.html` — loads `?content=<file>.json`, live preview in a browser; `render=1` for the renderer.
- `build/render.mjs` — Playwright renderer → PNG frames (15/s) → ffmpeg to 30 fps.
- `build/content.sample.json` — reference script (for 1:1 checking). `build/content.example_bakery.json` — demo new topic.
- `director/` — decode doc, sheets, transcript, camera track. `blueprint.json` — machine file.
