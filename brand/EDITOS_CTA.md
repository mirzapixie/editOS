> **RETIRED (Sarath, 2026-12-11): never use this logo again.** End cards show the word "editOS" written in the
> edit's own style (its font, colour, texture, motion). Kept only as a record of earlier films.

# EditOS brand CTA (house style from 2026-12-04, reveal updated 2026-12-05)

Every video from this kit ends on this CTA unless the client brief says otherwise.
Master: `brand/editos_cta/editos_cta_src.jpg` (Sarath's brand image, black background).

## Look (end state)
- Black background.
- **Edit** in white hand-written brush script, **OS** in orange brush script, slanted up to the right.
- A long orange light line under the word, rising left → right; a vertical light slash crossing it just after "OS"; a three-bar **E mark** to the right of the slash.
- Orange glowing corner swooshes, top-left and bottom-right.
- Tagline under the mark: first word white, second word orange, Inter 600 62 px (e.g. "BIG **IDEAS.**" / "BUILT **FASTER.**") at y 1372 / 1450.
- Format: 9:16 (1080×1920). The mark sits at x 540, y 840, scale 1.05 of the master; the swooshes are pinned to the frame corners at ×1.5.

## Rule from Sarath (2026-12-05)
**Never hand-write the logo.** The logo is revealed the way the reference reveals its own logo. For the r01 reference ("Hyper Visuals") that is the reveal below. When a new reference has a different logo reveal, copy that reveal's motion and lighting and only swap in the EditOS layers.

## Animation, r01 reveal (ref frames f898-f1062; ref frame numbers so it maps to any VO)
**On the light logo wall (before the cut):** the wordmark (dark **Edit**, orange **OS**, ink layers) **pops in whole** on the VO word "Edit".
| ref f | scale of final | | ref f | scale of final |
|---|---|---|---|---|
| 924 | 0.435 (first frame) | | 936 | 0.954 |
| 926 | 0.62 | | 940 | 0.981 |
| 928 | 0.74 | | 944 | 0.995 |
| 930 | 0.84 | | 948 | 1.0 |
| 932 | 0.896 | | | |
The pop scales about a fixed point 33 % across and 43 % down the logo box. Final: centred at x 540, y 880, about 720 px wide.

**Cut to black (ref f952), the CTA:**
| ref f | What happens |
|---|---|
| 952-962 | giant **matte** logo (sage grey rgb 64,74,60 with a halftone screen) fills the frame and zooms out fast; small white **glints with short tails run along the letter edges** |
| 963-970 | the light comes on: a grey spotlight behind the logo, a **white rim** traces every letter edge, the letters brighten; hot white flash at the logo centre at f970 |
| 970-985 | letters go **white-hot** with a **pink neon glow**; spotlight dies down |
| 985-994 | **rays burst** from behind the cross; the light line and the slash **fire outward from the cross point** (f987-992); pink → orange; warm red ambient |
| 986-1006 | the white letters cross-fade into the brand colours (white Edit, orange OS, E mark, glow) |
| 994-1014 | corner swooshes sweep in (top-left, then bottom-right 4 frames later) |
| 988 / 1012 | tagline lines **fade up from dark** (6 ref frames each, no slide) |
Logo scale (× final) by ref frame: 952 8.4 · 954 7.2 · 956 5.73 · 958 4.90 · 960 4.32 · 962 3.58 · 964 3.26 · 966 2.79 · 968 2.54 · 970 2.24 · 973 2.04 · 976 1.74 · 979 1.58 · 982 1.44 · 985 1.35 · 988 1.31 · 994 1.23 · 1000 1.16 · 1012 1.09 · 1020 1.05 · 1040 1.0.
Centre y offset from final (px): 952 +100 → 960 +44 → 970 +2 → 979 −8 → 1040 0.

## Files
- `editos_cta/cta_*.png`: additive layers (draw with `lighter` on black; together they rebuild the master exactly). Offsets in `cta_meta.json`.
- `editos_cta/cta_mask.png`, `cta_rim.png`: white letter mask (Edit + OS + E mark) and its inner rim, master coordinates, for the matte / white-hot stages.
- `editos_cta/cta_contours.json`: letter outline points (every 4 px) for the edge glints.
- `editos_cta/ink_Edit.png`, `ink_OS.png`: RGBA versions for light backgrounds.
- `editos_cta/cta_anim.js`: the canvas code (`shot13` wall pop, `shot14` reveal, tables `POP10`, `LS10`, `LY10`, `ENV10`) used in the editOS one-shot.
- `tools/brand_layers.py`: rebuilds the layers from the master. `tools/brand_reveal_assets.py`: rebuilds mask, rim and contours.
