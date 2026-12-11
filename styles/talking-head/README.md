# Talking head (talking head kit v1.0): pick a palette, fill the slots, render

9:16, 1080x1920, 30 fps talking-head reels on real presenter footage. Accepted edits turned into **palettes**: the cut,
camera, type animation and look stay as approved, and the words, colours and presenter footage are **slots**.
Added by Sarath on 2026-12-06 as the Talking head category (palette 7 "Glow Glass" accepted by Sarath the same day) (row 5 of `director/PRODUCT_CHECKLIST.md`). **Production-ready (Sarath 2026-12-06):** both palettes added to the product as-is.

| Palette | From | Length | Use |
|---|---|---|---|
| `talking-head-edit-1` | v0.2, Sarath avatar, blue-room clip (violet studio) | 59.1 s, 17 shots, voice + SFX | speaker cut out, giant word behind, word-timed captions, counter card, numbered cards, strike list, 3D object cutaway |
| `talking-head-edit-2` | v3, Sarath avatar, blue-room clip, room mode | 19.2 s, 12 beats, voice + SFX | hyper-edited reel in the presenter's own room: depth layers, neon word, comment bubbles, keyword CTA |
| `talking-head-edit-8` | v1, Sarath avatar, blue-room clip, room mode | 54.3 s, 10 sections, SFX only (no VO) | lime glow tutorial: silhouette strobe hook, wavy B-roll panel behind him, letter-pop condensed words, typed lime boxes, DAY 14 behind him, phone cards, glowing split-screen tutorial, COMMENT keyword CTA. Recreated from reel Df9STeNBxUT |
| `talking-head-edit-3` | v1 (for review), Instagram reel DfWvqYMM7uA, Sarath avatar in his own room (room mode) | 6.77 s, 10 sections, reference SFX | pixel-bitmap words in a black portal, white pixel jump, typed line on black, starburst, white brand card, "Handle the rest." with brackets. Breakdown: `palettes/talking-head-edit-3/BREAKDOWN.md` |
| `talking-head-edit-6` | v1 (for review), Instagram reel De9DKKssi7a, Sarath avatar in his own room (room mode, big in frame) | 8.1 s, 10 sections, reference SFX | glass phone panel behind him, light streak orbit, whip into a glass arrow card, red drop, moss sphere zoom-through into a green world with pixel blocks and task cards, big end word with a thought bubble. Breakdown: `palettes/talking-head-edit-6/BREAKDOWN.md` |
| `talking-head-edit-5` | v1 (for review), Instagram reel DfZivEts0Fz, Sarath avatar in his own room (room mode) | 8.87 s, 10 sections, reference SFX | lime "Congrats!" tag, scrambling pixel word that resolves, light streak into yours-vs-theirs bars, rolodex question list, lime pixel burst, word that drops in letter by letter, brand card. Breakdown: `palettes/talking-head-edit-5/BREAKDOWN.md` |
| `talking-head-edit-4` | v1 (for review), Instagram reel DgVOTNLs27H, Sarath avatar in his own room (room mode) | 9.0 s, 6 sections, reference SFX | violet card behind the presenter with a white-silhouette strobe, counting capsule, typed lines, photo cards that spring and spin, "Sounds unrealistic?" bubble, one word at a time over radar rings. Breakdown: `palettes/talking-head-edit-4/BREAKDOWN.md` |
| `talking-head-edit-7` | "Glow Glass" (new, inspired by the editOS palette kit v0.1), Sarath avatar, blue-room clip, room mode | 21.7 s, 7 beats, voice + SFX | giant glowing words behind the head, frosted glass UI, neon counter ring, timeline ruler, glass 3D tiles, waitlist bar, comment-keyword CTA, one orange accent |

Palettes 1 and 2 use the glow text write-on (`engine/glow.js`, Sarath 2026-12-06; slot `glow: false` turns it off).

Demos: each `palettes/<id>/preview.mp4` (accepted render), finished films in `final_renders/`. Changed-slot test
sheets in `test_renders/`. Check results: `CHECKLIST.md`.

## Make a new video
Needs Node 18+, Playwright, ffmpeg.
1. `node engine/serve.mjs`, open http://127.0.0.1:8080/ (the picker). Pick a palette, "Live with your edits", change slots, "Download slots.json".
2. `node engine/render.mjs <palette> --slots my.slots.json --out my_film.mp4` (`--draft` for a fast check, `--frames 300:612 --stills checks/` for stills).
3. A new presenter clip needs a matte (`tools/matte.py`) and a new cut: see "Using another talking-head clip" in `TALKING_HEAD_KIT_README.md`.

Full details of the kit as delivered: `TALKING_HEAD_KIT_README.md`. Per-palette sections, slots and gaps: `palettes/<id>/palette.json`.
