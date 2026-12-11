# Glow text: what the tutorial teaches (refinedmotion_, reel DemcxWnscYF, 67.7 s)

Read frame by frame from the reel (After Effects screen recording, word captions). Reel layout: talking-head intro
0-3.1 s with the title "Glow" above the head, the tutorial 3.1-56 s, talking-head outro 57-67.7 s.

| Reel time | Step |
|---|---|
| 3-4 s | New black solid (comp background) |
| 5 s | Text layer "Glow" (heavy grotesk, white) |
| 6-11 s | Duplicate it: `Glow_Base` and `Glow_Colored` (renamed) |
| 12-22 s | On the text: a parallelogram **mask** with 45 deg sides, Add, **feather 189 px**; mask path keyframed so it sweeps left to right across the word (keys at 0 s and about 3.7 s) |
| 6-22 s | Ease from the Flow panel: **cubic-bezier(0.30, 0.00, 0.00, 1.00)** (also a 0.12, 0.33, 0, 1 preset shown): very fast start, long tail; speed graph is a spike |
| 24-28 s | New solid with **4-Color Gradient**: white, blue, violet, near black; used on the coloured copy, so the moving edge is coloured |
| 29-35 s | A grey blob map (dark wells on a grey ramp); new **adjustment layer** with **Compound Blur** reading that map: blur that varies across the frame |
| 39-47 s | **Colorama** on the map (blue / violet output cycle), values tuned, then **pre-compose** |
| 49-52 s | Text layer + **Linear Color Key** to remove the black background |
| 53-55 s | Finish with **Deep Glow** (Deep Glow 2 plugin): soft multi-size bloom |

Result in the reel's intro (0.1-1.0 s): a blue-violet glowing edge writes the word on from left to right, the white
letters are left behind it, a blue glint stays on the last letter while the tail of the ease runs out, the word keeps a
soft white bloom. Captions: one or two words at a time, white, medium weight, on the chest, cut on each word.

## Exact settings read off the tutorial (Sarath asked: strength and colouring)

| Effect | Setting | Value |
|---|---|---|
| Comp | size / fps | 3840x2160, 30 fps |
| Mask on Glow_Colored | mode / feather / expansion / opacity | Add, 189 px, 0 px, 100% |
| Ease (Flow) | curve | 0.30, 0.00, 0.00, 1.00 |
| 4-Color Gradient (Black Solid 3) | colours | **greyscale**: white, black, white, black (it is the blur / colour map, not the colouring) |
| | points | (1503, 390) white, (1263, 741) black, (2500, 1257) white, (2340, 885) black |
| | blend / jitter / opacity | 100, 0%, 100% |
| Compound Blur (Adjustment Layer 2) | blur layer / maximum blur | Black Solid 3 (Source), **20** (Stretch Map to Fit on, Invert off) |
| Colorama (Adjustment Layer 3) | phase | Get Phase From Intensity, Add Phase None, Phase Shift 0 deg |
| | output cycle | custom: black > indigo > blue > azure > teal > pale; Cycle Repetitions 1.00, Interpolate Palette on |
| | strength | **Blend With Original 0%** (full colour), Composite Over Layer on |
| Pre-comp 1 | contents | everything except Glow_Base |
| Linear Color Key (Pre-comp 1) | key / tolerance / softness | dark indigo, **0%**, **10%**, Key Colors, Using RGB |
| Deep Glow 2 | values | not shown in the reel (applied, then straight to the result) |

Colours measured from the frames: Colorama result indigo (72,24,200), blue (72,120,200), teal (104-120,184-200,200),
black (8,8,8); most saturated blue in the reel's intro (33,154,251), mean (78,129,200).
