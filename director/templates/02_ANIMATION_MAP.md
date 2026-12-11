# 02 · ANIMATION MAP: <job>

Units: px on the native frame, frames at the reference fps. Curves are 2-frame progress LUTs (0 → 1), used as-is.

## Camera (per shot)
| Shot | Frames | Zoom % | Pan x / y px | LUT (every 2 f) | Shape | Notes |
|---|---|---|---|---|---|---|
| Na | fA–fB | -45 | +24 / -202 | 0 .02 .09 .19 .41 .64 … 1 | ease-in-out | tracker lost N f, confirmed on sheet |

## Elements
| Shot | Element | f in → f out | Property | From → To | Curve | Cause |
|---|---|---|---|---|---|---|
| Na | chip "WORD" | f… → f… | scale, blur | 0.6, 12px → 1, 0 | C_WORD | VO "word" |

## Transitions
| Seam | Frames | Type | What carries it | Blur / overlap |
|---|---|---|---|---|
| Na → Nb | f… | whip down | the orange line | 8 f, vertical blur |
