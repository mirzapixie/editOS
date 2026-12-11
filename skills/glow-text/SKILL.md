---
name: glow-text
description: Glowing write-on text, rebuilt from the refinedmotion_ After Effects "Glow Effect in 60s" tutorial with his exact settings. Use when a title or word should write on with a blue-to-cyan light edge and settle white with a soft bloom, on black or over any footage.
---

# Glow text (accepted by Sarath, 2026-12-06)

A text effect only, not a full edit: one word or short phrase writes on left to right behind a glowing blue edge,
the letters stay white with a soft bloom, a blue glint lingers on the last letter. Preview: `preview.mp4`
("Glow" on black, 1920x1080). Every After Effects step and value it is built from: `RECIPE.md`.

## Render it
Needs Python 3 with numpy, opencv-python, Pillow, and ffmpeg. Font: Inter Display Bold (`FONT` at the top of the script).

```
python3 glow_text.py demo out.mp4                       # the word on black, 1920x1080, 4.5 s
ffmpeg -i clip.mp4 -vf fps=30,scale=1080:1920 -start_number 0 plate/f%04d.jpg
python3 glow_text.py plate plate out.mp4 WORD --audio clip.mp4 --y 380 --size 230 [--shade 0.6]
```
`--start` (s before the sweep), `--len` (s rendered), `--y` (centre of the word, px), `--size` (font px),
`--shade` 0..1 dark halo under the word for bright backgrounds (0 on dark ones). `BLUE` in the script sets how strong
the colour is (1 = the tutorial's Colorama at Blend With Original 0%).

## The look, in his numbers
| Part | Value |
|---|---|
| Sweep mask | 45 deg parallelogram, Add, feather 189 px at a 4K comp (0.30 of the word width), cubic-bezier(0.30, 0, 0, 1) |
| Timing | sweep 2.6 s; the first letter lights at once, word white by ~0.8 s, glint lingers on the last letter |
| Colour | Colorama, phase from his greyscale 4-point map (white (1503,390) and (2500,1257), black (1263,741) and (2340,885) on 3840x2160), colours indigo (72,24,200) > blue (72,120,200) > azure (33,154,251) > teal (112,192,200), Blend With Original 0% |
| Key | Linear Color Key on the indigo, Tolerance 0%, Softness 10% |
| Blur | Compound Blur, Maximum Blur 20 at 4K (0.06 of the letter height), driven by the same map |
| Bloom | Deep Glow; his values are not shown in the tutorial, so the 5-radius bloom is matched by eye to the reel |

## Rules
- Keep the numbers; change only the word, size, position and `--shade`.
- Over bright footage use `--shade` (about 0.6): the tutorial builds the glow on black.
- Bright blue is clipped by its brightest channel, so it stays blue instead of going white.
