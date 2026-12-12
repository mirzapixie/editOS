# Edit job: th9-talking-head

Status: in progress
Branch: edit/th9-talking-head (draft PR https://github.com/mirzapixie/editOS/pull/1)
Started: 2026-12-12T08:13Z

## The request (person's own words)
ഈ സ്റ്റൈൽ (reel DNBVlSssJ5n) വെച്ചിട്ട് എൻ്റെ ടോക്കിംഗ് ഹെഡ് എഡിറ്റ് ചെയ്യാൻ; വലിയ കട്ടിങ് വേണ്ട; നല്ല color theory വെച്ച് കളറിങ് കറക്റ്റാക്കണം, color grading യൂസ് ചെയ്ത് character coloring boost ചെയ്യണം.

## Style / palette
talking head palette 9 (Skill Pivot, reel DNBVlSssJ5n) + skin-first color grade

## Inputs
- Footage: /mnt/project-files/VID_20261211_071445_136_bsl.mp4 (60 s, 2160x3840 HEVC 60 fps, letterboxed to 2160x3264, mirrored, Malayalam VO).
- Breakdown reused: editing-director branch `edit/reel-dnbvlsssj5n`, `kit/styles/talking-head/palettes/talking-head-edit-9/BREAKDOWN.md` (10 sections) and the palette 9 product engine + tools (`kit/styles/talking-head/tools/th9`, `skills/skill-pivot/SKILL.md`). Palette 9 is not in editOS yet: run the engine from that editing-director branch.

## Decisions
- Grade (tools/balance.py + tools/skin_grade.py -> grade.cube): crop the bars, hflip (logo read backwards), per-frame WB from the wall + exposure from the face (smoothed 3 s), then LUT: skin lift +20 %, skin sat +17 %, hue held ~21 deg, red jersey sat -12 %, teal hint in neutral shadows, S-curve with roll-off. Graded mezzanine: footage/sarath_graded_v1.mp4.
- Transcript: Whisper small/large-v3 can't write his Malayalam reliably; meaning from large-v3 translate (transcript/ml_phrases.json). Captions are hand-written English (plan.json "captions") until Sarath gives Manglish lines.
- No Flow/Gemini key in the cloud session: cards are editOS UI cards made in HTML (cards/cards.html -> c1-c6.jpg); objects reuse earlier Flow assets (hand_pawn, retro-finance hand_grabL as "reference" polaroid).
- 17 beats, 3 acts, ends on stack + cta with the word "editOS" in the style (no logo).

## Done
- grade, prep (footage.webm, heads.json, voice.wav), plan.json, slots.json, audio.m4a, storyboard.jpg, render v1.

## v2 (Sarath 14:19 IST, 12 Dec)
- Footage in the recorded (mirrored) orientation, regraded from 4K at 1694x2560 (sharper), zoomed out: FOOT A 1.52 / E 1.58, coverCam keeps the frame covered.
- 12 s object: cards/hand_phone.png (pawn hand from palette 9, pawn replaced by a phone with an edit timeline).
- Palette B-roll used once (act 1). After that every B-roll is new, drawn by overlay.js (job folder) in the stage copy engine/stage.html
  (= kit/styles/talking-head/palettes/talking-head-edit-9-th9job in editing-director, branch edit/reel-dnbvlsssj5n):
  S1 3 reference cards burst from the chest, S2 Claude chat (cursor drag, rule book, Approved, raw footage), S3 Preview Studio pop,
  S4 circle + note locked to the tracked fingertip (tools/handtrack.py -> hand.json), S5 tokens vs preview studio (iris in/out).
- 48.8-55 s talking head + kinetic captions only. SFX: tools/sfx_ovl.py -> audio_v2.m4a.

## Next step
- Sarath reviews th9-talking-head_v2.mp4.

## How to continue
`tools/wip.sh resume th9-talking-head`; engine: `cd editing-director (branch edit/reel-dnbvlsssj5n)/kit/styles/talking-head && node engine/render.mjs talking-head-edit-9 --slots <job>/slots.json --job <job> --workers 4 --out <job>/th9-talking-head_vN.mp4`.
- 08:42Z render v1 (59.9 s, voice + SFX); cutcheck: 8 flagged frames = reference punch-in reframes + fast hand moves
- 09:12Z v2: mirrored 4K regrade, zoom out, phone PNG at 12 s, SaaS overlay (ref cards, Claude chat, preview studio, tracked circle+note, tokens), kinetic end, new SFX
- 09:31Z v3: steady head camera (pan smoothing), fingertip-exact circle + note, chat/tokens camera glides with zoom, punchier SFX
- 09:46Z v4: v2 SFX back, caret-follow camera on every typed line, VO +7%
