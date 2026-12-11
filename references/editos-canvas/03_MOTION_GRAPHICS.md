# 03 · MOTION GRAPHICS: element recipes, editOS sections 5–10

Colours measured on reference pixels (median of the element mask, native frames f400–f1040). Engine function names
refer to `build/stage_full.html`; new ones are marked NEW.

## World (sections 5–10)
- **Paper:** `#F4F4F4` near-white, grain, faint warm grid (the existing `paper()`; grid lines warm pink-orange, ~10 % alpha).
- **Orange (chips, pills, block, cursor):** `#DE8814` core (measured 219,133,22 → 225,139,20); slightly hotter `#E37818` on the condensed BOLDER word.
- **Teal:** `#26A5C0` (STAY); select boxes are a thin dashed teal-grey line `#58A2AB`, dash 8 / gap 6, 2 px.
- **Ink:** near-black `#111` for serif and bold sans; body words `#222`; typed search text `#3A3A3A`.
- **End logo world:** black `#050505`; logo gradient orange `#F07532` → red-orange `#EE6C2F`, hot white core during the light sweep.
- **Fonts:** Inter (regular 400 for body words and pills, bold 700/800 for "in the Noise"), a black heavy serif italic for "Solution?" / "Experiences" (engine `serif()`, family `Play` italic 900), a black heavy serif upright for "Strategy", Anton-type heavy condensed for BOLDER / CONTENT / Storytelling / STAY / THINKS / BUILDS / DELIVERS.

## Element recipes
| Element | Layers (back → front) | Size @ scale 1 | Font / colour | Glow / texture | Entry → exit | Engine |
|---|---|---|---|---|---|---|
| **Photo → card** (5a) | soft shadow (blur 30, y 14, 22 %) · B&W photo, crushed blacks · white serif text on top (screen space) | full-bleed → ~820×1000, r 40 | "Experiences" Play italic 900, ~130 px, white | grain, slight vignette inside the card | `C_OPEN` shrink → push + blur | `photo()` + NEW `photoCard()` |
| **Mind-map curves** (5b/5c) | 5 cubic béziers, black 3 px · orange overlay stroke 9 px, round caps, drawn as 2–3 dashes per curve | curves cross at the chip | — | none | stroke-on | `CURVES` + `bzPt()` (exists) |
| **Chip** (COMMUNITIES / CAMPAIGNS) | shadow · orange rounded rect r 14 · black caps bold text | text ~58 px, pad 28 × 18 | Inter 800 caps, `#111` on `#DE8814` | soft drop shadow, no glow | snap on | `chip()` (exists) |
| **Select box** | dashed rect 2 px `#58A2AB`, 16 px outside the target | target + 32 | — | none | snaps on (1 frame) | NEW `selectBox()` |
| **Pill** (Best Brands) | shadow · orange full-round pill · black regular text | hero: text ~110 px; field: 30–90 px | Inter 400, `#111` on `#DE8814` | depth blur = |z − focus| × 14 px | camera pull reveals | `pill()` + `PILLS` (exists) |
| **Highlighter block** (Solution?) | orange flat rect behind the word, 10 px wider each side, top at x-height | word box | — | none | scaleX from the left | NEW `block()` |
| **Serif question** | "The" small Inter 400 (~60 px) above · "Solution?" black heavy serif italic (~150 px) | — | `#111` | none | blur-in | `serif()` |
| **Button → cursor** (Ads) | orange rounded rect r 16, white Inter 500 text → 40×40 square → orange arrow cursor (triangle, 70 px) | 300×70 → 40 → 70 | white on `#DE8814` | soft shadow | rise · collapse · fly | NEW `adsCursor()` |
| **Collage tiles** (8a) | 1 large rounded video (r 36) on top, 2×2 small rounded videos (r 24) below, gaps 20 px, no borders | top ~560×740; small ~270×360 | — | grain | pan in | `photo()` with video frames |
| **Vertical words** (BOLDER / CONTENT) | heavy condensed caps rotated 90° clockwise, flush to the right edge | cap height ~190 px | orange `#E37818` / black `#111` | none | slide from the right | `giant()` rotated |
| **Storytelling stack** (8b) | "Storytelling" heavy condensed orange with a soft orange drop shadow · justified small words in 2 rows (Inter 400, ~56 px) · landscape video card r 30 · STAY teal heavy condensed full width | STAY cap ~260 px | `#DE8814` / `#111` / `#26A5C0` | STAY: bottom fade + vertical blur on entry | drop · words · rise | `giant()`, `word()` |
| **Search bar** (9a) | long soft shadow (blur 40, y 24, 25 %) · white pill r = h/2 with a faint top gradient · typed text 2 lines · mic + lens icons (multicolour) on the right | ~1000×150 at full view | Inter 400, `#3A3A3A`, ~44 px at full view | none | slide · crash zoom · caret track · pull out | NEW `searchBar()` + `typed()` (exists) |
| **Contrast line** (9b) | "A Partner that doesn't / just" Inter 400 `#111` ~64 px · **EXECUTE** Inter 800 caps orange | — | — | none | per-word blur-in | `word()` |
| **Collage portrait** (10a–c) | white paper · 2 torn paper shapes (red with grid print, blue halftone, yellow dots, dark with drawing) · B&W cut-out person with a white sticker edge (~10 px) and drop shadow · icon circle (yellow bulb) · verb in heavy condensed black caps with a brush underline (red / yellow) · 3 black spark strokes | person ~70 % of height | `#111` verb; brush `#D8352A` red / `#F2C230` yellow | paper texture on the torn shapes | whip zoom in, `C_VERB` pull | `torn()`, `tornShape()` (exist) + NEW `verbCard()` |
| **Logo wall** (10d) | paper · grid of generic logos at ~15 % alpha · black bold word centred · orange hand-drawn scribble | word ~90 px | Inter 800 `#111`; scribble `#F29927` | none | push + overshoot; scribble write-on | NEW `logoWall()` |
| **Dark logo reveal** (10e) | black · embossed grey logo (bevel, top light) · moving radial spotlight · orange gradient fill + bloom + 4-point flare behind · wordmark · tagline 2 lines (Inter 600 caps, first word white, second orange) | logo ~700 px wide at rest | gradient `#F07532` → `#EE6C2F` | bloom radius ~120 px, flare | `C_REVEAL` pull, sweep, heat, fades | `shot14()` (exists, extend) |

## Our words in these recipes
| Ref element | Ours |
|---|---|
| Experiences | *Every beat* |
| COMMUNITIES → CAMPAIGNS | **FEELING** → **TIMELINE** |
| Best Brands / unheard / in the Noise | *Great Editors* / drown / in the **Busywork** |
| The Solution? / isn't / more / Ads / Strategy | The **Answer?** / isn't / more / **Hours** / **Tools** |
| BOLDER / CONTENT | **FASTER** / **CUTS** |
| Storytelling / that makes people stop and STAY | **Edits** / that make people stop and **STAY** |
| search: Every brand needs … heard | Every editor needs a creative partner that knows exactly how they work |
| A Partner that doesn't just EXECUTE | Not one that just **AUTOMATES** |
| THINKS / BUILDS / DELIVERS | same three verbs |
| Creative + Hyper scribble | **Edit** + orange **OS** scribble |
| HYPER VISUALS / BIG IDEAS. BIGGER EXECUTION. | **editOS** / BIG **IDEAS.** BUILT **FASTER.** |
