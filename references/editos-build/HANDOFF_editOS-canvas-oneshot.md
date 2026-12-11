# HANDOFF: editOS canvas one-shot (v4, section by section)

**Name of this job:** editOS canvas one-shot
**Saved:** 2026-12-04
**Continue from:** `video-director/projects/agency-promo__canvas-oneshot/`

## What it is
A 9:16, 38.27 s motion video for **editOS** (an editing tool for video editors), with every frame drawn in code (HTML canvas).

- **Reference:** Instagram reel DZxV_EEqKAj, a Hyper Visuals agency promo, saved at `references/canvas-oneshot/r01/source.mp4`.
- **Goal:** rebuild the reference 1:1 (its layouts, camera, curves and animations). Only the words and assets change, and the end logo reads "editOS" where the reference has "Hyper Visuals".
- **Voiceover:** `audio/vo_v4.mp3` (ElevenLabs, Tara), normalised to `audio/vo_v4_norm.wav`. The script is in `VO_SCRIPT.md`, and word times are in `audio/vo_transcript.json`.

## User rules for this job (most important)
1. Copy the reference exactly: its camera motion, animation graphs, ease curves and layouts. Never invent layouts or "simple animations".
2. Work in **10 sections**. Match each one to the reference, **send its side-by-side and get approval before starting the next**.
3. Assets come from Pinterest (`pinterest-dl`). If Pinterest has nothing that matches, generate a look-alike with Google Flow. Every asset used is listed in `pinterest/USED.txt`.
4. No white borders or frames on photos or cuts. Photos are borderless.
5. Words enter with the reference's vertical motion-blur streak; the `word()` function in the engine already does this.

## Status
| # | Section | Ours (s) | Ref frames | State |
|---|---|---|---|---|
| 1 | Film reel + phone pop (NOISE) | 0–1.97 | f0–f54 | **APPROVED** |
| 2 | Card wall (slide, WIN, pull-back, FASTEST) | 1.97–5.07 | f56–f128 | **APPROVED** |
| 3 | Photo trio + "Feel the cut" | 5.07–7.22 | f130–f177 | **APPROVED** |
| 4 | Dark world (title, staircase, "Shape the rhythm") | 7.22–10.55 | f178–f266 | **APPROVED** (v4c) |
| 5 | "Every beat" card + mind-map FEELING→TIMELINE | 10.55–15.62 | f266–f394 | **APPROVED** (v4) |
| 6 | Pills "Great Editors … in the Busywork" | 15.62–18.22 | f394–f458 | **APPROVED** (v4) |
| 7 | "The Answer? isn't more Hours … sharper Tools" + cursor | 18.22–21.55 | f458–f550 | **APPROVED** (v4) |
| 8 | Collage FASTER CUTS + Edits / STAY | 21.55–25.75 | f552–f666 | **APPROVED** (v4) |
| 9 | Search bar + "Not one that just AUTOMATES" | 25.75–31.75 | f666–f822 | **APPROVED** (v4) |
| 10 | THINKS / BUILDS / DELIVERS cut-outs + logo wall + EditOS CTA | 31.75–38.27 | f824–f1063 | **APPROVED** (v6: cards v5 + logo reveal copied from the ref) |

## Section 4: the user's note (do this first)
The animation is driven by **a ball**:
- A ball comes and **falls onto each tile/bar**. As it lands, the bar reveals its word chip: Find, then the, then Story (the reference shows Reach, Views, Followers).
- Then the ball **travels to where "Spark" is** (ours: "Shape"), and the next element comes as it arrives.
- Every reveal is caused by the ball's movement.

Before coding:
1. Track the small orange ball in the reference frame by frame (f190–f246): its path, its bounce on each tile, and the frame where each chip reveals.
2. Rebuild phase B and C of `shot4()` on that path.

The measured camera keys and staircase world positions are already in `shot4()` and are correct.

## How to work (tools)
All paths are relative to `projects/agency-promo__canvas-oneshot/`.
- **Engine:** `build/stage_full.html`. Snapshot of the current state: `build/stage_v4_handoff.html`. One `shotN(t)` function per reference shot; the frame is a pure function of t.
- **Check a section:** first write the pairs JSON `[[our_t, ref_frame], …]`, then run
  `tools/.venv/bin/python -I build/section_check.py sNN pairs.json`
  (from `build/`, with `../../../tools/.venv/bin/python`). It writes `qa/sections/sNN/sheet.jpg` (ours next to the ref) and `metrics.txt` (colour boxes).
- **Render a section for approval:** `build/section_video.py sNN <t0> <t1> '<[[our_t, ref_t],…]>'` writes `qa/sections/sNN/sNN_side-by-side.mp4`. Copy it to `exports/editos-editors__canvas-oneshot__v4_sectionNN_side-by-side.mp4` and send it to the user.
- **Renderer:** `build/render.mjs`, using STAGE=stage_full.html.
  - `--frames t1,t2` writes stills.
  - `--nomb` turns motion blur off.
  - `--range t0,t1` renders one section.
  - With no flags it renders the full video, about 9 minutes.
- **The reference has only 15 unique fps** (every second frame repeats), so measure on even frames.
- **Measured curves** (lookup tables in the engine): C_GLOBE, C_PUSH, C_EXITL, C_PULL, C_RISE, C_WHIP, C_OPEN, C_SLIDE, C_DROP, C_WORD. Notes are in `MOTION_CHART_s1-3.md`.
- **Reference frame sheets:**
  - `references/canvas-oneshot/analysis/r01/shots123/`
  - `references/canvas-oneshot/analysis/r01/shots4_14/`: unique-frame sheets u_*.jpg and pair_*.jpg
  - `references/canvas-oneshot/analysis/r01/fullfps/`

## Exports so far
- `exports/editos-editors__canvas-oneshot__v4_section01…04_side-by-side.mp4`
- Full v3: `exports/editos-editors__canvas-oneshot__v3_preview.mp4` and `v3_side-by-side.mp4`. This is older; sections 1–3 have since been improved.

## When all 10 sections are approved
1. Render the full video: `STAGE=stage_full.html node render.mjs ../out_v4`.
2. Mux `audio/vo_v4_norm.wav` with it, using `-t 38.2667`.
3. Export it as `exports/editos-editors__canvas-oneshot__v4_preview.mp4`, plus a full side-by-side.
4. Sound design (SFX like the reference) only if the user asks.

## Section 4 ball rebuild (2026-12-04, v4b)
- Ball tracked in the ref (f188–f266): it falls in from the top, lands on bar 1 at f193 (Reach), bar 2 at f210 (Views), bar 3 at f226 (Followers), carries across the hard cut at f231, and pops the emojis in order happy f236 → sad f244 → wow f250 → neutral f256.
- In `shot4()`: `orb()` + `hop()` path keys. Phase B contacts are on the VO words (find 8.14, the 8.64, story 8.86), and each chip reveals ON contact. Phase C contacts are 9.48 / 9.80 / 9.98 / 10.18, and each emoji SNAP-grows from the ball. Emoji order and kinds now follow the ref.
- The pre-ball engine is backed up as `build/stage_full_pre_ball.html`.

## Section 4 colour match (v4c, user note 2026-12-04: animation, black and colouring must be perfect; the orange has a glow)
The values were measured on the reference pixels, and ours were re-measured to match:
- **Background:** warm black, median (17,16,16), set as `#121010`. The grid is 96 px with lines about +7 levels. The grey scratch texture is down to .06.
- **Bars:** flat mustard `#BE6E0E` (ref core 190,110,14), with grain and only a 7 px edge halo. The reference bars do not glow.
- **Emoji:** hot-orange face `#EE820F`, inside a deep crimson halo. The reference halo measures (161,47,22) at the edge, (84,14,24) at +20 px and (53,28,32) at +60 px. Ours is a gradient out to 2.1×r.
- **Ball:** core `#E96E0C`, with a red-orange glow.
- **Rings and chip outlines:** burnt orange `#C8761A`.
- The pre-colour engine is backed up as `build/stage_full_pre_colour.html`.

## Section 5 rebuild (2026-12-04, v4, Editing Director)
- Decode, animation map, recipes and script map for sections 5–10: `director/` (01–06 + blueprint.json). Kit: `kits/editing-director/`.
- `shot4()` now ends at 10.55; the new `shot5()` owns 10.55–15.62.
- 5a: card box measured every 2 f (f276–f292 shrink LUTs `C_SHR_W/H`, push `PUSH_W/H` f292–f304). Photos gig0 → gig1 (11.09) → gig2 ("beat" 11.36) → band2 grey ("and" 11.70); cut at 12.66.
- 5b/5c: camera = measured keys `K5` [ref frame, scale, Cx, Cy] from the chip box per frame; our time → ref frame in `f5()` (chip 12.66=f306, whip 13.33=f326, select box 14.40=f358, exit pan 15.22=f380). Curves traced on f306 (`MAP5`), orange dashes leave the chip at `SNAKE0`, line draws down f334–f350, dashed select box draws on f356–f366, "but"/"even" on the VO words.
- Pre-section-5 engine: `build/stage_full_pre_s5.html`.

## Section 6 rebuild (2026-12-04, v4)
- Hero pill tracked every 2 f: slides in from the right (`S6_SLIDE`, f394–f410), pull-back to x0.40 (`S6_S`, `S6_CX`, f412–f448), whip up (`S6_WHIP`, f448–f460). Time map `f6()`: slide 15.62, pull-back on "drown" 16.39, whip 17.89 → 18.22.
- Depth pills `S6P` [dx, dy, size, depth w, blur]: each layer scales by s^w, focus pulls deeper f436–f446, nearer layers rise faster in the whip.
- "drown" under the hero (ref "unheard"), "in the" / "Busywork" on the VO words on a near plane (enter big and soft, settle).

## Section 7 rebuild (2026-12-04, v4)
- World = ref f504 screen. Camera `K7` [ref f, scale, x, y] measured every 2 f (f460–f550): drift up, crash zoom x2 f474–f480 ("isn't"), whip right f482–f490 ("more"), pull-out f492–f504, slow push-in to x1.35 f520–f548, exit f550.
- Time map `f7()`: 18.25 = f460, moves keep their frame counts, hold f504 from 19.72 to 20.15, then 1:1 to f550 at 21.55.
- "Answer?" = Playfair italic 900 (ref "Solution?" 615 px wide), orange block wipe f470–f478. "Hours" button f494–f506, collapses to a square, square turns into an arrow cursor at f521 (`CUR7` screen path), clicks "Tools" (Playfair Roman 900, new file `build/fonts/PlayfairDisplay-Roman.ttf`, OFL) + dashed select box at f530.
- VO has no "a" between "it's" and "sharper", so that slot stays empty.

## Section 8 rebuild (2026-12-04, v4)
- `shot8()` now covers the whole section (21.55–25.75); `shot9()` is empty. Time map `f8()`: 21.55 = f552, 1:1 to f574, hold to 22.40, 1:1 to f598 at 23.20, slightly slow (46 f in 1.8 s) to f644 at 25.00 (STAY on VO "stay"), 1:1 to the whip out.
- 8a collage (world = ref f574): big tile 734×912 at (22,32) r40, 2×2 tiles 344×427 r30, all measured. Pan `PAN8` (x +213 → 0, f552–f574). FASTER / CUTS (ref BOLDER / CONTENT) are rotated Anton fitted to the ref columns (`vword`/`fitCond`), slide right out from behind the tiles (`W8_A`, `W8_B`, with the ref's small overshoot). Tile pictures change on f554, f566, f568, f576 like the ref's clips. Exit up `EXIT8A` f574–f582.
- 8b (world = ref f640): card 1024×608 at (27,656) r32 rises in (`CARD8`), "Edits" (ref "Storytelling", cap 164–335) rises in (`HEAD8`), words on the VO at the ref's justified positions, card cuts on f598 / f614 / f632 / f652, STAY fitted to the ref box (45–1032, cap 1300–1749) rises in (`STAY8`), whip up `EXIT8B` f656–f666.
- "Edits" is a short word: it keeps the ref's height and sits left (the ref's "Storytelling" fills the width).
- New images loaded: p19, f31, p26, p27.

## Section 9 rebuild (2026-12-04, v4)
- 9a `shot10()` (25.75–29.45): world = search bar, line-1 baseline Y=0, text start X=0; scale 1 = text cap 53 px. `K9` [ref f, scale, line-1 top] measured every 2 f: bar rises in (f666–f676), crash zoom x0.53→1 (f676–f688), camera lifts 105 px when line 2 starts (f708–f724), pull out to x0.87 (f760–f770).
- Horizontal camera follows the caret like the ref: line 1 keeps the caret near x 760, at the wrap the camera swings back so line 2 starts near x 228, then keeps the caret near x 600; in the pull out it frames the icons (`ICON9`). Smoothed by averaging the target over the last 0.18 s (0.30 s at the wrap), so it stays a pure function of t.
- Time map `f9a()`: 25.75 = f666, crash 1:1, slow hold to the wrap (f714 = "that" 27.72), 1:1 through the wrap, pull out ends f770 at 29.45.
- Bar: white → grey pill, long soft shadow; text Inter 500 #111 with tight tracking (no caret, the ref has none). Icons are our own (orange mic, teal lens), not the ref's multicolour brand icons.
- 9b `shot11()` (29.45–31.75): world = ref f804 screen. `K9B` [ref f, scale, tx, ty] from the "A" glyph: drift out f772–f784, push in f786–f804 landing on the orange word, drift out and blur f816–f822. Words at the ref positions on our VO ("Not one that / just AUTOMATES").

## Section 10 rebuild (2026-12-04, v4)
- 10a–c `shot12()`: three collage cards laid out from ref f834 / f860 / f882 (`verbCard`): B&W cut-out with a white sticker edge (baked once per image, `cutBake`), torn papers with print (grid / halftone / dots / sketch, `tornP`), verb in Anton with a brush underline (`verbWord`), bulb + sparks on THINKS. Camera `V10`: crash in from x2.4 with blur on the verb, accelerating pull back (`C_VERB`, -18 % / -21 % / -36 %), whip out (x1.9 + blur) into the next card.
- 10d `shot13()` (34.62–35.32): glyph wall with the ref's push and overshoot (`C_PUSH10`), the new brand written on in ink: dark "Edit" letter by letter, then orange "OS" (34.66 / 34.98).
- 10e `shot14()` (35.32–38.27): **Sarath's new EditOS CTA replaces the old logo reveal** (their brand from now on). Layers cut from `img/brand/editos_cta_src.jpg` (`img/brand/cta_*.png`, additive on black). "Edit" hand-written first, then "OS", light line, slash, E mark, flare at the crossing, glow, corner swooshes; tagline "BIG IDEAS." 36.30 / "BUILT FASTER." 37.20. Spec: kit `brand/EDITOS_CTA.md`.

## Section 10 cards, v5 (2026-12-04, after Sarath's note: "each one comes, animates and goes back")
- Decoded with template tracking every 2 f (word group and person group tracked separately): each card **crashes in from in front of the camera** (scale ~3.6 → 1 with a tilt that straightens, out of focus while close), **settles**, then **goes back into depth** (scale 1 → ~0.6, accelerating) while the next card crashes in over it. Cards that went back stay far behind, small and soft.
- The word group and the person group shrink about different centres (`CARD10` Aw/Am arrival, Cw/Cm recede), so they drift apart a little: the ref's parallax.
- Cut-out life: person jiggles on a new tiny pose every 2 frames (`jig`), THINKS sparks boil, bulb wobbles, BUILDS yellow dot bobs, DELIVERS man bobs with the box. BUILDS / DELIVERS words sit on cream torn label strips like the ref.
- Torn papers are now polygon pieces with a ragged edge and a cream under-layer (`tornPath`), not star bursts.
- Time map `f10()`: THINKS rest f840 = 32.35, BUILDS arrives on "builds" 32.80, DELIVERS on "delivers" 33.78, cut to the wall 34.62.

## Section 10 logo reveal, v6 (2026-12-05, after Sarath's note: "don't write Edit first; animate it exactly like the Hyper Visuals reveal")
- **No hand-writing anywhere.** Old `ctaLogo` / ink wipes removed (`stage_full_pre_s10v6.html` keeps them).
- Wall (`shot13`): the ink wordmark (dark Edit, orange OS) **pops in whole** at 34.74 (VO "Edit" 34.78), scale table `POP10` from the ref Hyper pop (f924 0.435 → f948 1.0, 1:1 frame speed), fixed point `POP10_A`. Final centre (540,880), ~720 px wide.
- CTA (`shot14`), time map `FR10E`: 35.32 = f952, 36.25 = f988, 37.20 = f1012, 38.27 = f1044.
  - `LS10` logo scale and `LY10` centre offset measured by template matching on the ref (f952 ×8.4 → f1040 ×1.0).
  - `ENV10` light curves by ref frame: matte sage + halftone → rim light + grey spotlight (f963) → hot flash (f970) → white-hot + pink neon (f970-988) → rays burst, light line and slash fire outward from the cross (f987-992) → brand colours (f986-1006) → swooshes (f994-1014).
  - Edge glints run along `CONT10` (letter outlines from `img/brand/cta_contours.json`). Mask/rim from `img/brand/cta_mask.png`, `cta_rim.png` (made by kit `tools/brand_reveal_assets.py`).
  - Tagline fades up from dark (6 ref frames) at f988 / f1012, no slide.

## Full preview (2026-12-05, all 10 sections approved)
- `exports/editos-editors__canvas-oneshot__v4_preview.mp4`: 1080×1920, 30 fps, 1148 frames, 38.27 s, VO muxed (`-t 38.2667`), audio mean −16.2 dB / peak −1.5 dB.
- `exports/editos-editors__canvas-oneshot__v4_full_side-by-side.mp4`: ours vs r01, time-mapped by section starts plus the section 10 anchors.
- Rendered in 4 parallel chunks (0–11, 11–21, 21–30, 30–38.27 s) with `render_local.mjs --range`, joined with ffmpeg concat (copy). Section 10 is the slow part (~8 s a frame with motion blur).
- Next stop for Sarath: review the full preview before the final.

## Gold palette version, v5 (2026-12-05, Sarath: "run the same edit in my CTA's gold palette")
- Switch: `const GOLD=true` (line 16). `false` gives the original paper look; nothing else changes.
- Palette `GD` (sampled from the brand CTA): gold #EFA01E (surfaces: cards, pills, bars, snakes), bright gold #FCB318, amber #F17C04, deep #CA5900, white #FFFFFF (old teal accents: NOISE, WIN, FASTEST, STAY, teal cards), cream #EFE7D8 (old blue torn papers), text #F1ECE2, dark text on gold/white surfaces #141414.
- Background `paperGold()`: grid option A soft (approved): black #0B0A08 with a warm centre, white fine grid 95 px at 3.5 %, gold main grid 190 px at 15 % with a soft glow, small white dots at the main crossings. Section 4 dark world uses the same black with a faint gold 96 px grid.
- Text that sits half on the background and half on a gold block ("Feel", "Answer?") is drawn twice: white, then dark clipped to the block.
- Logo wall: white Edit (tinted ink) + gold OS. The CTA is unchanged.
- Engine backup before gold: `build/stage_full_pre_gold.html`. Output: `exports/editos-editors__canvas-oneshot__v5_gold_preview.mp4`.

## Gold + white theme (2026-12-05, palette approved by Sarath)
- Switch is now `const THEME` (line 16): `'paper'` original, `'gold'` black world, `'goldwhite'` white world. `stage_full_gold_black.html` is the same engine fixed to the black-gold theme.
- Gold + white palette: white #FFFFFF, ivory #FBF7EE, champagne #F6E7C1, gold #FCB318 (surfaces), amber gold #E8960C (big display words: Edits, FASTER, STAY, WIN, NOISE), deep gold #8A5A00 (gold text on white, e.g. AUTOMATES; also the old blue torn papers), warm ink #1C1408 (all text, text on gold).
- `paperGW()`: white with a champagne edge, fine grid 95 px champagne 8 %, gold main grid 190 px at 18 %, amber dots at the crossings, faint paper fibre.
- Section 4 (dark world) stays black with gold in every gold theme, as the contrast section. The CTA is unchanged.
- Output: `exports/editos-editors__canvas-oneshot__v5_goldwhite_preview.mp4`.
