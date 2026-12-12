# Edit job: showcase-proofboard-invideo

Status: in progress
Branch: edit/showcase-proofboard-invideo (draft PR https://github.com/mirzapixie/editOS/pull/2)
Started: 2026-12-12T12:52Z

## The request (person's own words)
invideo use ചെയ്ത് എൻ്റെ footage include ചെയ്ത് ഒരു best showcase reel; കണ്ട ആൾക്കാർ skill-ന് വേണ്ടി comment ചെയ്യുന്ന പോലെ (eightsenses style). "invideo use", "have the invideo Editor plugin".

## Style / palette
eightsenses "proof board" (BREAKDOWN at Mac /Users/mirzathaj/editing/eightsenses_refs/BREAKDOWN.md), reel 3 layout: comment objection, Claude chat panel, BEFORE (raw, b&w, -5 deg) + AFTER (th9 v4) cards, editOS skill pill, BUILD checklist, mini timeline with live playhead, CTA pill pop. Locked frame, 14 s loop.

## Inputs
- AFTER: th9-talking-head_v4.mp4 (editOS branch edit/th9-talking-head) 0-14 s -> media/after_th9v4.mp4 (voice + SFX kept)
- BEFORE: /mnt/project-files/VID_20261211_071445_136_bsl.mp4 0-14 s, bars cropped, 9:16 centre crop -> media/before_raw.mp4 (muted)
- Board graphics: gfx/board.html -> gfx/*.png via gfx/shot.js (Playwright)

## invideo
- Project: https://invideo.io/@kansei-763123/editos-skill-showcase-reel  (account first name Kansei, free plan)
- Edit/timeline: https://invideo.io/@kansei-763123/editos-skill-showcase-reel/tree/main/seq-1.1 (T1, 1080x1920 30 fps, 14 s)
- Tracks bottom->top: BG curtain, LIGHT band (screen, x -1150 -> 1050 sine), BEFORE (w340, x-304 y18, rot -5, sat 0, rounded mask), AFTER (w580, x202 y55.5, rounded mask), CARDS, UI, PLAYHEAD (x 140 -> 1024 linear), CTA (11.6 s popIn, anchor 0,581)
- Agent name in invideo: sarath-claude

## Section plan (inside AFTER, from th9 plan.json beats)
S1 0-3.5 hook "Editing with Claude? every edit burns tokens" | S2 3.5-5.86 focus "one text change" | S3 5.86-9.2 white page "That's why I built this editor skill" | S4 9.2-11.32 "One prompt" | S5 11.32-14 phone object + reference cards burst; CTA pill pops 11.6 s.

## Decisions
- No Anthropic logo; orange dot instead. editOS shown as the word only (no logo).
- Caption (for the post): Comment EDIT formula, see below.

## Done
- v1 board built in invideo, frames checked (0.2, 4, 7, 11.7, 13.8 s); export v1 done: editos-proofboard_v1.mp4 (14 s, 1080x1920, -14.1 LUFS). Copy in project files showcase-proofboard/.

## Next step
- Sarath reviews editos-proofboard_v1.mp4.
- 12:59Z v1 proof board built in invideo, export started
- 13:00Z v1 exported from invideo (14 s, -14 LUFS)
