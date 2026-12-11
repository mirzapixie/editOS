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
- **Hybrid render** (Sarath, 2026-12-11): complex animation, keyframing and motion graphics go through Effects Craft
  (his Effects Craft CLI); only simple work (captions, cards, simple overlays) uses HyperFrames or Remotion. See
  `skills/editos/SKILL.md` section 2b.
- **Never use the editOS logo** (Sarath, 2026-12-11): end cards show the word "editOS" written in the edit's own
  style. `brand/editos_cta/` is retired; this rule wins over any older doc that says to use it.
- A new style or palette goes in `styles/<style>/` with its start file, and gets a row in
  `skills/editos/SKILL.md` and `director/PRODUCT_CHECKLIST.md`.

## Every edit is live on GitHub (Sarath, 2026-12-11)

Every edit is connected to this repo in real time, so a paused edit can be continued from any other Claude account.

1. **Session start**: the SessionStart hook prints the pending board (`PENDING.md`). If Sarath says "continue",
   "resume" or names a job: `tools/wip.sh resume <job>`, read `jobs/<job>/STATE.md`, carry on from "Next step".
   Never start a second job for an edit that is already on the board.
2. **New edit**: before any work, `tools/wip.sh start <job> "<request in his words>" "<style / palette>"`. This makes
   branch `edit/<job>`, `jobs/<job>/STATE.md`, a draft PR, and a row in `PENDING.md`. Every file the edit uses
   (footage, audio, references, Flow assets, builds, renders) goes in `jobs/<job>/`. The edos pipeline already
   works in `jobs/<job>/` (`bin/edos new <job>` after `start`).
3. **Saving is automatic**: the Stop hook runs `tools/wip.sh autosave` after every Claude turn, and every `edos` step
   saves itself. Still run `tools/wip.sh save "<what happened>"` after each real step and keep `STATE.md` current
   (request, inputs, decisions, done, one clear **Next step**) so someone with no chat history can continue.
4. **Pause**: when Sarath stops, leaves, or the session is ending with the edit unfinished:
   `tools/wip.sh pause "<where it stopped>"`. The job shows as **paused** at the top of `PENDING.md`.
5. **Accepted work is never deleted**: on "perfect / accepted / ok, push it": `tools/wip.sh accept <file>`.
   Versions are `<name>_v<N>.<ext>`; each save keeps only the newest unless accepted.
6. **Done**: `tools/wip.sh finish` (leaves the board), squash-merge the PR, delete the branch.
   **Failed job**: ask first, then `tools/wip.sh drop <job>` (refused if it has accepted files).

Job media lives only on `edit/<job>` branches; `main` holds the engine and `PENDING.md`. Files over 95 MB are split
and rejoined on `resume`. `.venv`, `.models` and `bin/ffmpeg` stay local. The continuing account needs GitHub access
to `mirzapixie/editOS` in its Claude settings, and the repo added to its project.
