---
name: editos
description: The editOS editing engine router. Use for any video edit, reel, palette, style, reference recreate or "editOS" request: it picks the right mode (raw footage pipeline, style/palette from an idea, or reference breakdown) and the right style folder.
---

# editOS engine: pick the mode, then the style

Paths are relative to the editOS repo root (as a plugin: `${CLAUDE_PLUGIN_ROOT}`).
Talk to Sarath in Malayalam with English technical words, short, result first.

## 0. Pending edits first

Read the pending board (`tools/wip.sh pending`, or `PENDING.md`). If the ask continues one of those edits, run
`tools/wip.sh resume <job>` and carry on from `STATE.md` "Next step". For a new edit, `tools/wip.sh start` before any
work, and `tools/wip.sh pause "<where>"` when stopping unfinished. Full rules: `CLAUDE.md` "Every edit is live on GitHub".

## 1. Pick the mode

| The ask | Mode | Start with |
|---|---|---|
| Raw footage to cut ("edit this clip", talking footage, podcast cut) | **Pipeline** | `skills/editos-pipeline/SKILL.md` (`bin/edos`, Preview Studio) |
| An idea/topic/script, no reference ("make a SaaS reel about X") | **Style** | the style table below, then its start file |
| A reference reel or link ("same editing", breakdown, recreate, new palette) | **Recreate** | `skills/breakdown/SKILL.md` + `director/SKILL.md` + `director/MASTER_PROMPT.md` |

The modes combine: a raw clip can be cut with the pipeline and then dressed with a style's graphics as overlays.

## 2. Styles (`styles/`)

| Style | Folder | Start file | State |
|---|---|---|---|
| Talking head, palettes 1-8 | `styles/talking-head/` | `TALKING_HEAD_KIT_README.md`, `palettes.json` | production-ready |
| SaaS motion (4 palettes + founder intro) | `styles/saas/` | `PALETTE_KIT_README.md`, `palettes.json` | production-ready |
| Cut-out motion graphics (16 beats) | `styles/cutout-motion/` | `STYLE.md`, `README.md` | production-ready |
| Split-canvas explainer | `styles/split-canvas/` | `SKILL.md` (intake questions first) | |
| Soft UI captions | `styles/soft-ui-captions/` | `README.md`, `STYLE.md` | |
| Retro collage | `styles/retro-collage/` | `STYLE.md`, `RUN.md` | |
| Canvas one-shot | `styles/canvas-oneshot/` | `STYLE.md`, `RUN.md` | |
| Story palettes A / B / C | `styles/story-palettes/palette-a`, `-b`, `-c` | `PALETTE_A_SPEC.md` / `HANDOFF.md` | |
| Documentary (10 presets) | `styles/documentary/` | `PALETTES_ALL.md`, `RULES_BRIEF.md` | |

Production state lives in `director/PRODUCT_CHECKLIST.md`; only Sarath ticks a row.

## 2b. Render engine: hybrid (Sarath, 2026-12-11)

| The work | Engine |
|---|---|
| **Complex**: keyframed animation, character rigs, camera moves through layered scenes, 3D/particle/glow motion graphics, anything where timing and easing perfection is the point | **Effects Craft** (Sarath's Effects Craft CLI). Find it on the machine and read its own help before the first use; if it is not installed or reachable, ask Sarath, do not fall back silently. |
| **Simple**: captions, text cards, lower thirds, simple overlays and cuts | **HyperFrames** or **Remotion** (or the style's own HTML engine) |

Decide per element, not per video: one edit can render its complex shots in Effects Craft and the simple layers in
HyperFrames/Remotion, then put them together in the timeline (`overlays[]` clips or the style's compositor). When
unsure whether something is complex, treat it as complex.

## 3. Effect and motion skills (use inside any style)

`skills/camera-motion`, `skills/motion-principles`, `skills/retro-camera-motion`, `skills/glow-text`.

## 4. Standing rules (every mode)

1. **Script first.** Words per beat (keep the palette's beat lengths), send, wait for OK. VO script approval before any TTS.
2. **Assets are ours to make.** Generate every cut-out, character and plate yourself with Google Flow
   (`skills/breakdown/scripts/flowgen.py`, `FLOW_PROMPTS.md` templates). Never ask Sarath to make them.
3. **Recreates match the reference exactly** in character rigging (same limb/face/body motion), camera motion
   (same moves, speeds, easing: measured 2-frame LUTs, never a named ease) and textures/overlays (grain, paper,
   light leaks…). Mandatory in every recreation and every palette.
4. **10 sections** per reference, each approved, each seam checked against the reference.
5. **Never use the editOS logo** (Sarath, 2026-12-11). The end card shows the word "editOS" typed in the edit's own
   style (that style's font, colour, texture and motion; e.g. red pixel style in a red pixel edit). The old CTA
   layers in `brand/editos_cta/` are retired.
6. Preview before QA, check clips for single sections; render the whole edit only when Sarath says "render".
   Export 1080×1920 30 fps H.264 unless 4K is asked. No banned BGM ("Late Night Build") or SFX fs830856.
7. Every job is live on GitHub: `tools/wip.sh` start / save / pause / resume, shown in `PENDING.md` (see `CLAUDE.md`).
