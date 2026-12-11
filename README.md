# editOS: the editing engine

Every editing skill, style and palette from the "editing director" project in one engine. Private.

Three modes, one router (`skills/editos/SKILL.md`):

| Mode | When | What runs |
|---|---|---|
| **Pipeline** | raw footage to cut | `bin/edos`: brand rulebook from 3 references → rough cut + audio leveling (Whisper, loudnorm) → Preview Studio notes loop → motion graphics + SFX on command → final render on "render" |
| **Style** | an idea or script, no reference | a finished style/palette from `styles/`, slots filled with our words, assets and brand |
| **Recreate** | a reference reel | `skills/breakdown` + `director/`: 10 sections, measured camera LUTs, Flow cut-outs, same rigging, camera and textures, side-by-side gate |

## Install (Mac)

```sh
cd ~/editing
git clone https://github.com/mirzapixie/editOS.git   # or: cd editOS && git pull, if the folder is already a clone
cd editOS && ./install.sh
```

Needs Python 3.10+, ffmpeg (`brew install ffmpeg`), and Node 18+ for the style renders. Then open Claude Code in
the folder (it reads `CLAUDE.md`), or install it as a plugin so the skills load anywhere:

```
/plugin marketplace add mirzapixie/editOS
/plugin install editos@editos
```

## What's inside

| Path | What it is |
|---|---|
| `CLAUDE.md` | Engine rules for Claude sessions. |
| `skills/editos/` | Router: mode → style → standing rules. **Start here.** |
| `skills/editos-pipeline/` | The 5-step raw-footage pipeline (`bin/edos`, Preview Studio). |
| `skills/breakdown/` | Reference → 10 sections → measured rebuild → gate, with scripts (sheets, camera LUTs, elements, colours, textures, SFX, compare, Flow cut-outs, matte). |
| `skills/editing-director/` → `director/` | Decode method, six-structure templates, `blueprint.schema.json`, master prompt, product checklist. |
| `skills/camera-motion`, `motion-principles`, `retro-camera-motion`, `glow-text` | Motion and effect skills used inside any style. |
| `styles/talking-head/` | Talking head kit, palettes 1-8. |
| `styles/saas/` | SaaS motion palettes + founder intro. |
| `styles/cutout-motion/` | Cut-out motion graphics (16-beat library, seeded composer, rigs). |
| `styles/split-canvas/` | Split-canvas explainer reel. |
| `styles/soft-ui-captions/` | Soft UI captions talking head. |
| `styles/retro-collage/`, `styles/canvas-oneshot/` | Retro collage and canvas one-shot engines. |
| `styles/story-palettes/` | Story palettes A, B, C (reference recreates). |
| `styles/documentary/` | Documentary, 10 presets + Flow prompts. |
| `references/` | Finished decodes and builds kept as worked examples (editOS canvas, reel 2 talking head, retro finance, storytelling cut-out, top 10 story palettes). |
| `brand/` | editOS CTA layers (never hand-draw the logo), themes, `rulebook.default.json`. |
| `tools/` | `edos.py` (pipeline), `wip.sh` (jobs on GitHub), decode/camera/brand Python tools. |
| `studio/` | Preview Studio (local browser review with notes). |
| `bin/edos` | Pipeline command line. |

## Jobs

Every edit is saved to GitHub while it is made: `tools/wip.sh start <job> "<request>" "<style>"`, then `save` after
each step, `resume <job>` from any account. Job media lives on the `edit/<job>` branch and is squash-merged; `main`
holds only the engine.

## Not in this repo

Rendered videos (finals, previews, side-by-sides) stay in `mirzapixie/editing-director` and the reels showcase;
`.mp4`/`.mov` are git-ignored on `main`. Installs (`.venv`, `.models`, ffmpeg) are made by `install.sh`.
The paid licence client (editOS plugin v0.1 thin client) is kept separate.
