# Founder Intro Talking Head (palette 5 of the SaaS kit, 9:16)

Recreate of Instagram reel DgMuLglTJuL (reel 2) on Sarath's avatar, cut out on a white studio.
10.23 s, 307 frames, 1080x1920, 30 fps. Decode: `reel2-talking-head/01_DECODE.md`, `02_ANIMATION_MAP.md`.
Same camera (measured every frame, `camera.json`), same timing, same transitions as the reference. Words, colours,
card images and the avatar are slots.

## Run
1. Avatar frames (not in git): `tools/prep_avatar.sh <cutout.webm> [start_s]` writes `avatar/f_00000.webp...`
   (30 fps RGBA). Default clip: `video-director/raw/sarath-claude-edit/cutout.webm` from 0 s.
2. From `styles/saas/`: `node engine/render.mjs founder-intro-talking-head --out my_film.mp4`
   (`--slots my.slots.json` for new words / colours / images). A full-length render gets `audio.m4a` muxed in.

## Sound (repo rule: SFX are the reference SFX, same timing)
`audio.m4a` is the reference reel's own track with the voice taken out: SFX (whooshes, pops, hits on every
transition and card) plus its light music bed. Made with `tools/sfx_from_reference.py` (UVR MDX-NET Inst HQ 3
stem). Check: final render audio vs the stem, correlation 0.999 at 0 ms.
To add speech: mix the avatar clip's voice on top (voice about -15 LUFS, SFX about 9 dB under).

## Files
`stage.html` the film · `camera.json` measured camera · `palette.json` slots, look, known gaps · `assets/` placeholder
cards · `audio.m4a` reference SFX · `preview.mp4`, `poster.jpg` · `final_renders/founder-intro-talking-head_sarath.mp4`
