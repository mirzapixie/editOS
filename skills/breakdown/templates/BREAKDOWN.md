# <Palette name>: breakdown of the reference

Reference: <source, e.g. Instagram reel ID>. <dur> s, <frames> frames, <w>x<h>, <fps> fps<, on twos>. <Voice / no voice: SFX only>.
Recreated frame for frame (same frame counts, our time = reference time). Measurements: `<scripts and commands used>`.

## The 10 sections

| # | Frames | Time | Words | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-0 | 0.00-0.00 | | <every move with its frames, from → to, curve, and its cause> | Stop the scroll |

## Seams (hand-offs)

| Seam | Hand-off |
|---|---|
| 1 to 2 | <what carries over: camera speed, blur direction, an element, colour; transition type and frame> |

## Measured

- Camera: <tracker, anchors per shot, frames filled by hand> → `CAM_A`, `CAM_B`...
- Positions / sizes: <element: x, y, w x h at camera 1.0, per key frame>
- Colours (pixels): <role #hex ...>
- Type: <family by shape, weight, px size per role, letter/word timing>
- Textures / overlays: <grain, vignette, halftone, light leak, paper; texture.py numbers per section>
- Rig: <who moves, body-part split, keys, on twos?>
- SFX: <voice or SFX only; copied / rebuilt; correlation vs the reference: 0.999 at 0 ms>

## Presenter

<clip(s) and in/out times, mode (room / studio), scale and offset, what sits behind him and in front of him>

## Flow assets

- `<file>`: <what, prompt in FLOW_PROMPTS.md, fallback while missing>
