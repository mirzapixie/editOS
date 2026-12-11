# Editing Director: product checklist (4 categories, one perfect each)

**Updated by Sarath, 2026-12-06:** one perfect video per category, then all of them combined into one repo.
Sarath sends each one as it is finished. When all 4 are ticked, tell Sarath the checklist is full.

**Perfect means (Sarath, 2026-12-06):** a production-ready kit that, given a fresh idea, recreates the same wow moments. Only Sarath ticks a row, after testing the kit. Earlier approvals only confirmed the reference recreate, not production readiness.

| # | Category | Current work | Perfect ✅ |
|---|---|---|---|
| 2 | Kallaway | — | ☐ |
| 3 | Cut-out motion graphics | retro editOS v3 + storytelling film v1 merged into one style (Sarath 2026-12-05): 16-beat library, seeded shuffle composer, test films "Sound is half the picture" + "The first three seconds" in `styles/cutout-motion/` | ✅ production-ready (Sarath 2026-12-06) |
| 4 | SaaS | editOS palette kit v0.1 (Sarath 2026-12-06) in `styles/saas/`: 4 palettes from accepted edits (Mono Punch waitlist, Glow 3D launch, Glass AI promo, Line art explainer), slots + picker + one renderer. Added as-is. | ✅ production-ready (Sarath 2026-12-06: already proven in Sarath's own SaaS editing product) |
| 5 | Talking head | `founder-intro-talking-head` v1.1 (reel 2 recreate on the Sarath avatar, reference SFX) in `styles/saas/palettes/`, for review. Other talking-head palettes are on their own threads. | ☐ |
| 5 | Talking head | talking head kit v1.0 (Sarath 2026-12-06) in `styles/talking-head/`: 2 palettes from accepted edits (`talking-head-edit-1` violet studio 59 s, `talking-head-edit-2` room mode 19 s), slots + picker + one renderer, finished films in `final_renders/`. Palette 7 "Glow Glass" (`talking-head-edit-7`, inspired by the editOS palette kit) added 2026-12-06 after Sarath accepted it. **Production-ready (Sarath 2026-12-06):** both palettes added to the product. Check results in `styles/talking-head/CHECKLIST.md` | ✅ |
| 6 | ~~Storytelling~~ | merged into row 3 (Cut-out motion graphics) | — |

---
# Earlier plan (10 references, superseded)

Goal (Sarath, 2026-12-04): decode 10 references with the Editing Director method, turn each into a recreate file
(6 structures + `blueprint.json`) that anyone can use to make a new video, then package everything as one product.

**Standing rule (Sarath, 2026-12-04):** every reference is split into **10 sections**. Each section is perfected
and approved one by one (like editOS), and each section must flow seamlessly into the next: the seam clip
(end of N−1 + start of N) is checked against the reference before the section counts as approved.

**Done means, per reference:** `01_DECODE` · `02_ANIMATION_MAP` · `03_MOTION_GRAPHICS` · `04_BROLL` · `05_SCRIPT_MAP`
· `06_RECREATE` · `blueprint.json` · one test recreate with our own script, approved by Sarath side by side.

Proposed references come from the library already in `video-director/references/`. Sarath can swap any of them.

| # | Category | Proposed reference | Decode | Blueprint | Test recreate | Approved |
|---|---|---|---|---|---|---|
| 1 | Talking head | `ui-motion-talk` (Mallu Motion / modern UI talking head) | ☐ | ☐ | ☐ | ☐ |
| 2 | Talking head | `purple-glass-talk` or `red-paper-talk` | ☐ | ☐ | ☐ | ☐ |
| 3 | SaaS animation | `saas-launch-motion` r07 (the og saas) | ☐ | ☐ | ☐ | ☐ |
| 4 | SaaS animation | `yt-Qw28UCAXuPE` (SaaS Latest) | ☐ | ☐ | ☐ | ☐ |
| 5 | Cut-out Vox | `vox-explainer` | ☐ | ☐ | ☐ | ☐ |
| 6 | Cut-out Vox | `cutout-collage-motion` | ☐ | ☐ | ☐ | ☐ |
| 7 | 2D animation | `esabry-2d-motion` | ☐ | ☐ | ☐ | ☐ |
| 8 | 2D animation | `8bit-sciences` | ☐ | ☐ | ☐ | ☐ |
| 9 | Motion graphics | `canvas-oneshot` r01 → editOS canvas one-shot | sections 5–10 ✅ (1–4 in HANDOFF) | ✅ | ✅ all 10 sections + full preview; also rendered in black-gold and gold + white themes | ✅ 2026-12-05 |
| 10 | Motion graphics | `minimal-motion-graphics` | ☐ | ☐ | ☐ | ☐ |

## Queue (next up)
1. **Sarath's new reference** (2026-12-05): Pinterest pin https://pin.it/2yFps4NEj. Waiting for the video file (Pinterest can't be reached from the build machine). Category decided after the decode; it either fills an open slot above or replaces one, Sarath's call.
2. `minimal-motion-graphics` (row 10), source already staged.

## Product package (when all 10 are done)
- `kits/editing-director/` skill + tools + templates
- `kits/editing-director/brand/` the EditOS CTA (layers, ink versions, animation code, `EDITOS_CTA.md`)
- `kits/editing-director/brand/THEMES.md` the two approved colour themes (black-gold, gold + white) as presets
- `library/<category>/<reference>/` the 6 structures + `blueprint.json` + sheets for each of the 10
- a buyer's guide: how to drop in a new reference or a new script and get a new video
- one demo video per category (the approved test recreate)
- zip in `exports/editing-director-product_<date>.zip`

## Production-ready rules (Sarath, 2026-12-06), apply to every style
1. One continuous canvas: every scene hands its camera move into the next, as in the reference. No visible cuts, lags or static frames between sections.
2. Shuffled beats still connect: whatever order the shuffler picks, the camera handoffs must flow like the reference's.
3. One theme and one colour for the whole video; never rotate themes inside a video.
4. Beats are picked to fit the new topic's storyboard, and keep the same wonder movement as the reference.
