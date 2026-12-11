# SaaS (editOS palette kit v0.1): pick a palette, fill the slots, render

16:9, 1920x1080 SaaS / product films. Four accepted edits turned into **palettes**: timing, camera, motion and look stay
as approved, and the words, colours, images and logo are **slots**. Added by Sarath on 2026-12-06 as the SaaS category
(row 4 of `director/PRODUCT_CHECKLIST.md`). **Production-ready (Sarath 2026-12-06):** already proven as a SaaS video-editing product elsewhere, added to the product as-is.

| Palette | From | Length | Use |
|---|---|---|---|
| `mono-punch-waitlist` | Waitlist v2 "Mono Punch" (3D phone) | 14.8 s, 30 fps, music + SFX | waitlist / sign-up teaser |
| `glow-3d-launch` | Pin 3 v0.5 "3D orange" | 41.2 s, 30 fps, silent | launch film, problem → product |
| `glass-ai-promo` | Pin 5 AI promo v2 "camera motion" | 26.0 s, 60 fps, silent | AI promo, prompt → result |
| `line-art-explainer` | Pin 6 "Beehive" v1 | 101.0 s, 25 fps, silent | voice-over explainer |
| `founder-intro-talking-head` | Instagram reel DgMuLglTJuL (reel 2), Sarath avatar cut-out on a white studio | 10.2 s, 30 fps, **9:16**, reference SFX | founder / about-me talking-head intro. Run notes: `palettes/founder-intro-talking-head/README.md` |

Demos: each `palettes/<id>/preview.mp4` (approved render, 720p). Changed-slot tests ("Lumen", a made-up brand):
`test_renders/lumen_mono-punch-waitlist.mp4`, `test_renders/lumen_glow-3d-launch.mp4`, and contact sheets for the other two.

## Make a new video
Needs Node 18+, Playwright (`npm i playwright && npx playwright install chromium`), ffmpeg.
1. `node engine/serve.mjs`, open http://127.0.0.1:8080/ (the picker). Pick a palette, switch to "Live with your edits",
   change the slots, "Download slots.json".
2. `node engine/render.mjs <palette> --slots my.slots.json --out my_film.mp4` (`--draft` for a fast check,
   `--frames 300:612 --stills checks/` for stills).
3. Slots file holds only what you change: `copy`, `text` (glow-3d-launch), `colors` (one `accent`, or `problem` +
   `product`), `assets` (PNG logos). Examples in `examples/`.

Full details of the kit as delivered: `PALETTE_KIT_README.md`. Per-palette sections, slots and gaps: `palettes/<id>/palette.json`.
The 58 named pieces of the 3D launch edit (looks, layouts, camera moves, transitions, text): `palettes/glow-3d-launch/pieces.json`.

## Before publishing anything
All default copy is placeholder. `assets/samples/` are Pinterest screen captures used as stand-ins: replace them.
