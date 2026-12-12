# Edit job: watch-collector-dgxm

Status: in progress
Branch: edit/watch-collector-dgxm (draft PR on GitHub)
Started: 2026-12-12T19:18Z by mirzapixie

## The request (person's own words)
ഞാൻ ഇനി ഒരു footage അയച്ചുതരാം, അതിൽ ചെയ്യണം (edit this footage in the DgxmPL6obFi reel style)

## Style / palette
Reference recreate: reel DgxmPL6obFi (podcast red/white/black cards, invert flashes)

## Inputs (all inside this folder unless a link is given)
- footage/footage.mp4: Sarath's clip from Google Drive (35.3 s, 1920x1080 60 fps, 3 camera angles: front A, side B, front C; cuts at 2.35 / 12.78 / 22.15 / 26.45 s)
- footage/words.txt: Whisper word times (fixes: "high max" = Timex, "at my moment" = at the moment)
- ref/BREAKDOWN.md: the reference reel DgxmPL6obFi, 10 sections (also in project files breakdowns/DgxmPL6obFi/)

## Decisions so far
- Output 1920x1080 30 fps, letterboxed 2.2:1 like the reference (footage and reference are both landscape), drawn on twos.
- 10 sections on his words: S1 hook 0-68 · S2 white quote card 70-196 · S3 side angle + INFATUATED box 197-269, black hold 270-283 · S4 word cards (EIGHT echo, YEARS OLD / MY FIRST / TIMEX, GBP15 pull-back) 284-421 · S5 rounded card + AGE 8 / SAVED UP labels 422-550 · S6 JOURNEY bar, invert into TV scene "18" + Rolex 551-663 · S7 scramble 50+ WATCHES, wide punch, invert, B&W 664-793 · S8 glow MY FAVOURITE PIECE EVER 794-864 · S9 NAUTILUS cursor, 5711R 865-980 · S10 black end card ONE WATCH / IT WOULD BE THIS 981-1058.
- Camera: measured quarter profiles from the reference shots (cam_track) applied per analogous shot.
- Built as one HTML canvas stage (build/stage.html, frame = f(t)), rendered with headless Chromium (build/render.cjs). TV is a drawn stand-in (no Gemini key / Flow here). Effects Craft not reachable from the cloud: echo, TV scene and card morph should get an Effects Craft pass on the Mac if Sarath wants.
- Footage grade: ffmpeg pre-pass (contrast, warm, bloom, vignette, grain 9) + canvas soft-light red grade.
- No end-card editOS word: the reference ends on its own words, not a CTA.

## Done
- v1 render: renders/watch-collector_v1.mp4 (35.3 s) + renders/watch-collector_vs_reference_sheet_v1.jpg

## Next step
- Sarath reviews watch-collector_v1.mp4; patch the sections he flags in build/stage.html (re-render only those frames with render.cjs <out> a-b), then re-encode v2.

## How to continue
`tools/wip.sh resume watch-collector-dgxm`, read this file, carry on from "Next step". Commands that were used are in "Log".

## Log
- 19:18Z started
- 19:26Z v1 built and rendered: 10 sections on Sarath's watch footage in the DgxmPL6obFi style
