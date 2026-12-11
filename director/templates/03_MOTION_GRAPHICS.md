# 03 · MOTION GRAPHICS: element recipes for <style>

## World (shared by every element)
- Background: colour hex, grid (step px, line alpha), paper/grain texture, vignette.
- Palette: hex list with role (accent, text, secondary accent).
- Fonts: role → family / weight / case / tracking.

## Element: <name>  (used in sections …)
| Part | Spec |
|---|---|
| Layers (back → front) | shadow · body · stroke · text · gloss |
| Size | w × h px at scale 1, radius |
| Font | family, weight, size px, tracking, case |
| Colour | measured hex per layer |
| Texture / glow | grain, halo radius and colour |
| Entry | animation name from 02 (frames, curve) |
| Exit | … |
| Engine | function name, e.g. `chip(txt,x,y,size,o)` |
