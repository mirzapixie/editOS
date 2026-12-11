# Section 4 · Suit man entry: reference breakdown (measured frame by frame from the pin)

Reference times are shifted −0.23 s so the reference "cut" hit lines up with our VO word CUT (2.40 s).

| Our time | Ref time | What happens |
|---|---|---|
| 2.30 | 2.53 | Shoe peeks in at the right edge |
| 2.40 | 2.63 | "cut" text slams; the man starts the slide from off-screen right |
| 2.47–2.54 | 2.70–2.77 | Very fast, heavy horizontal motion blur |
| 2.60 | 2.83 | Passing pose: feet together, slight lean back |
| 2.64–2.84 | 2.87–3.07 | Stride opens into the photo stride; ground shadow fades in |
| 2.64–3.24 | 2.87–3.47 | Camera pull-back: whole frame scales 1.00 → 0.77, ease in-out |
| 2.90 | 3.13 | Landed (x settled), sharp, upright |
| 2.90–4.38 | 3.13–4.30 | Hold, almost still |
| 4.38–4.45 | 4.33–4.40 | 2-frame zoom-blur exit, hard cut to the next section at Every FRAME 4.45 |

Measurements:
- Body x (fraction of frame width): x(t) = 0.51 + 0.59·e^(−(t − 2.40)/0.145). 90% of the distance is covered by +0.33 s and 99% by +0.67 s. No overshoot.
- Stride width (feet span / frame width): 0.24 at the passing pose (+0.17), 0.45 at full stride (+0.44).
- Camera: ball radius 0.209 → 0.161 of frame height, from +0.24 to +0.84 s.
- The whole video is animated on twos (every second frame is an exact repeat), so it plays as 15 poses a second inside 30 fps.
- Lean: slightly back while sliding, upright at landing (estimated by eye, not measured).

Ours v2: a ~1.1 s walk cycle (about 3 steps), enters the frame at about 1.3 s and lands ON CUT 2.40. It has no camera move, light motion blur and smooth 30 fps.
