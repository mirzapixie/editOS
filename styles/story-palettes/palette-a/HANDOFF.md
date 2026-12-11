# HANDOFF · Palette A · reel 1 ([reference]
## v1 (2026-12-05)
- Reference downloaded (720×1280, 15 fps, 27.07 s) → `ref/source.mp4`. Decoded into 10 sections (`director/01_DECODE.md`), transcript, camera track.
- Engine `build/engine.js`: all 10 sections built with measured layouts, timing, typing speeds, camera LUTs, colours; on twos.
- Content-driven: topic words + asset slots in `content.*.json`; missing assets → procedural placeholders.
- Renders: `exports/paletteA_v1_preview_silent.mp4`, `exports/paletteA_v1_vs_reference.mp4` (side-by-side, ref audio for timing check only — do not publish), demo topic sheet.
## Render
```
mkdir run && ln -s /opt/node22/lib/node_modules run/node_modules && cp build/render.mjs run/
ROOT=$PWD/build node run/render.mjs out [--content content.x.json] [--range a,b] [--frames t1,t2]
ffmpeg -framerate 15 -i out/f%04d.png -vf fps=30,format=yuv420p -c:v libx264 -crf 20 out.mp4
```
## Known gaps (next)
- All imagery is placeholder: needs Flow twins / gathered assets per slot (PALETTE_A_SPEC.md).
- No motion blur yet on fast moves (road rise, card swap, crash-in).
- Hero walk (S6) and hand (S4) need real cut-out rigs; S1 collage needs real cut-outs with tan sticker edge.
- No VO for new topics yet (ElevenLabs step) and no automatic time map from VO word times → section t0/t1.
- Seam clips and per-section charts not yet produced.
## v2 (2026-12-05) · Flow assets
- 94 Flow images made in the Claude app browser on the Mac (A 40, B 22, C 32); A raw in `assets/flow_raw/`, B in `palette_B/assets/flow/`, C in `reel3_paletteC/assets/flow/`.
- A: picked opt1 everywhere (opt1 images were the face references), Flow sparkle inpainted (`tools/prep_assets.py` + `star_mask.png`), 9 cut-outs via rembg isnet, 11 plates → `build/assets/`. Content: `build/content.flow_v2.json`.
- Engine: S1 sticker edge + sepia on cut-outs, S2 sky plate aligned to road horizon (`skyHorizon`), S5 photo clipped, S6 placeholder lamps off with real plate, S9 door rect matched to plate (`door`) + real shutter roll-up, S9 text halo. Backup of v1 engine: `build/engine_v1_backup.js`.
- Exports: `exports/paletteA_v2_preview_silent.mp4`, `exports/paletteA_v2_vs_reference.mp4`.
- Known: s2_object silhouette resembles a production supercar; S9 reveal plate is busy behind the text; small inpaint smear on s9_door floor (out of frame after push); walker is one pose (bob only).

## v3 (2026-12-05)
- Halftone (rule 15): reference FFT shows a dot screen on grid axes 35°/125°, period 3.05 ref px (4.6 canvas px; 3.9 px = 5.85 canvas in S1 zoom). Engine draws cos(u)+cos(v) screen in overlay, per-section strength `grade[id].ht` (may exceed 1 = repeated passes), fitted with tools/fit_halftone2.py (peak-over-median at the screen frequency / luma) — all 11 sections within 1% of ref.
- Rig (rule 13): `rigs.s6_walker` in content — one Flow cut-out split into far arm / far leg (thigh+shin) / near leg / torso / near arm by polygons, pivots at shoulders, hips, knees; 15-ref-frame walk cycle (measured f158→173), lower foot planted (bob from leg geometry). Ref swing is larger (silly walk ±50° arms); larger swings need a Flow rig-parts sheet (queued for the Tesla walker).
- S7 talk: jaw cut-out drops by the mouth openness measured per ref frame f218–240 (`talk` LUT), bubble/anger mark placed relative to the face like the ref. Foreground lamp now uses Flow cut-out `s7_fg_lamp` (placeholder blob removed when a plate exists).
- Exports: exports/paletteA_v3_preview_silent.mp4, paletteA_v3_vs_reference.mp4, paletteA_v3_sections_ref_vs_ours.jpg.
- Open: s7_plate composition (face too large/low vs ref) → swap in s7_plate_wide from Flow; s7_fg_lamp from Flow.
