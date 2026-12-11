# editOS: the editing engine

Every editing skill, style and palette from the "editing director" project in one engine. Private.

**Pending edits: [PENDING.md](PENDING.md)** (every unfinished edit, live, with the command to continue it).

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
| `PENDING.md` | Live board of unfinished edits. |
| `.claude/settings.json` | Hooks: pending list at session start, auto-save after every turn and at session end. |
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
| `brand/` | Themes, `rulebook.default.json`. The old editOS CTA logo layers are retired: end cards write "editOS" in the edit's style. |
| `tools/` | `edos.py` (pipeline), `wip.sh` (jobs live on GitHub), decode/camera/brand Python tools. |
| `studio/` | Preview Studio (local browser review with notes). |
| `bin/edos` | Pipeline command line. |

## Jobs: live on GitHub, continue from any account

| Step | Command | What happens |
|---|---|---|
| Start | `tools/wip.sh start <job> "<request>" "<style>"` | branch `edit/<job>`, `jobs/<job>/STATE.md`, draft PR, row in `PENDING.md` |
| Work | (automatic) | Claude's Stop hook auto-saves after every turn; every `edos` step saves itself; `tools/wip.sh save "<step>"` for named checkpoints |
| Pause | `tools/wip.sh pause "<where it stopped>"` | status **paused** at the top of `PENDING.md` |
| Continue | `tools/wip.sh resume <job>` | from any account with access to this repo: checks out the branch, rejoins big files, prints `STATE.md` |
| Accept | `tools/wip.sh accept <file>` | that file is never deleted |
| Finish | `tools/wip.sh finish` | leaves the board; squash-merge the PR |

To continue on another Claude account: connect GitHub (https://claude.ai/connect-github) with access to
`mirzapixie/editOS`, add the repo to a project, open a thread and say "continue <job>". The pending list is
printed when the session starts.

## Not in this repo

Rendered videos (finals, previews, side-by-sides) stay in `mirzapixie/editing-director` and the reels showcase;
`.mp4`/`.mov` are git-ignored on `main`. Installs (`.venv`, `.models`, ffmpeg) are made by `install.sh`.
The paid licence client (editOS plugin v0.1 thin client) is kept separate.
