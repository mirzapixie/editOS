# editOS: the editing engine

One engine for every editing skill built in the "editing director" project. When Sarath asks for any edit, reel,
palette or recreate here, or says "editOS", read `skills/editos/SKILL.md` first and follow it: it picks the mode
(raw footage pipeline, style from an idea, reference recreate) and the style.

- Talk in Malayalam with English technical terms, short, result first.
- Pipeline commands: `bin/edos -h` (run `./install.sh` once per machine). Start with `bin/edos doctor`, then check
  `brand/rulebook.json` (missing or `approved: false` = start at step 1).
- Keep tokens low: read `edos notes` / `edos status`, patch one segment, never re-render the whole edit to review.
- Recreating a reference: generate all cut-outs/characters yourself via Flow; match the reference exactly in
  character rigging, camera motion (moves, speeds, easing) and textures/overlays. Mandatory every time.
- A new style or palette goes in `styles/<style>/` with its start file, and gets a row in
  `skills/editos/SKILL.md` and `director/PRODUCT_CHECKLIST.md`.

## Jobs live on GitHub

Edits made with this engine are saved as they go with `tools/wip.sh` (`start`, `save` after every step, `resume`
from another account, `accept`, `finish`, `drop` only after asking). Job media goes in `jobs/<job>/` on the job's
`edit/<job>` branch and its draft PR, never on `main`: `main` holds only the engine. Accepted work is never deleted.
`projects/` (edos pipeline workspace), `.venv`, `.models` and `bin/ffmpeg` stay local and are git-ignored.
