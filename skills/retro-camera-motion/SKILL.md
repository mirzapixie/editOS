---
name: retro-camera-motion
description: Camera moves, camera glides and character/prop motions from the editOS retro-collage film (v3), as exact recipes. Use when building or fixing camera, glide, rig, walk, hand or kinetic-type motion in a Canvas/HTML video.
---

# Retro camera & motion library (from "The patient editor" v3)

These are the moves that make the retro-collage edit feel alive. They are measured from the reference (16 fps,
720×1280) and rebuilt at 1080×1920, **30 fps continuous**. Code lives in
`editing-director/styles/retro-collage/engine/` (`lib.js` helpers, `sections.js` per beat). Use the numbers
as-is: never swap a measured key list for a named ease, never "simplify" a move.

## Ground rules
- 1 house frame = 1/16 s (`fr(n) = n/16`). A move keeps its frame count; only holds stretch.
- Every move has a cause: a VO word, a cut, an impact, the camera arriving. Key the move to that word's onset.
- Render continuous 30 fps; fast moves get **7-sample motion blur** with shutter 0.3 (`renderMB(draw, t, 7, .3)`).
- Ease kit: `eOut` (cubic out) for arrivals, `eIn` (cubic in) for exits, `eBack(u, 1.7)` for pop-ins,
  `spring(t, w, z)` (damped, overshoot) for things that land, `lin(keys, f)` for measured camera paths.
- Transform order for a zoom about a point: `translate(p) → scale(s) → translate(-p)` (`zoomAbout(s, px, py)`).

## Camera
| Move | Recipe | Where |
|---|---|---|
| **Slow push-in (constant glide)** | world scale 1 → 1.02–1.05 over 1–3 s, linear, about the subject; never stops while a world is on screen | every world (S3 table 1→1.045/2 s, S6 mat 1.02→1.045/3 s, S7 damask 1→1.05/1.2 s, S9 1→1.05/1.3 s, S10 sky 1→1.03/5 s) |
| **Measured push** | `lin([[0,1],[2,1.06],[4,1.17],[6,1.21],[8,1.27],[12,1.29],[16,1.36],[22,1.38]], frame)` about (536, 990) | S1 opener |
| **Zoom kick on the cut** | `[[18,1],[19,1.22],[20,1.30],[22,1.22],[24,1.16],[28,1.08],[33,1.05],[40,1.02],[63,1.07]]` (house frames) about (540, 860): +30 % in 2 frames, decays over 20 | S2 shock number |
| **Zoom-out after a cut** | scale 1.24 → 1 in 5 frames eOut, then keep drifting −1.2 %/s | S5 stage |
| **Ring/vignette zoom-out reveal** | plate 1.55 → 1 in 6 frames eOut; ellipse mask rx 700→440, ry 1100→600; inner world 1 → .86 | S8 open |
| **Lens wipe (magnifier)** | black ring sweeps in from the right in 3–4 frames (cx 1250→540, cy 520→960, eOut), outside blurred 16 px + 50 % dark, inside zoomed 1.45–1.9× | S5, S6 |
| **Lens push** | radius 840 → 1010 and inner zoom 1.2 → 1.9 in 3 frames, then drift −3 % over 1.4 s | S6 "because" |
| **Clipboard settle** | 1.75 → 1.45 in 6 frames eOut about (540, 730) | S9 question |
| **Graph glide-away** | group scale 1 → .86, move (540,1000)→(450,650) in 6 frames, then drift −70 px over 0.95 s | S8 percent |
| **Parallax push** | background zoom +2 %, person +6.5 % over 1.3 s (different speeds = depth) | S4 portrait |
| **Handheld feel** | light breathing ±2.5 % (sin 7.3t·sin 2.1t), grain/dust on real time | finish layer |

## Character rig
- Cut the still into **body** and **head** (head cut at the chin); the head rotates about a **neck pivot**.
- Body breathes from the feet: scaleY `1 + .008·sin(2π·.32t)`, scaleX 40 % of that.
- Head: idle `1.8°·sin(2π·.42t) + .8°·sin(2π·1.07t)`; on every stressed VO word a damped nod
  `k = e^(−5.5u)·sin(15u)` for 1 s → +4.2°·k rotation and +7 px·k drop (`headMotion(t, BEATS)`).
- Photo characters (S4): plate / body / head on three layers + parallax push; head nod at 0.8 amplitude.
- **Walk (S5):** phase `ph = t·2π·.95`; bob `−12·|sin ph|` px, hip sway `1.3°·sin ph` about the feet, x wobble
  `10·sin ph`, forward scale +7 % over the walk, head counter-rotates against the sway.
- Head sticker (S8): head alone, rotation `headMotion × 1.6`, rides on the stamp's slide.

## Hands & props
- Hands enter from off-frame in 7 frames eOut (with 14–18° extra rotation that unwinds), idle drift
  `5·sin(3.1t), 4·sin(2.3t+1)` px, exit in 5 frames eIn; a resting hand lands then presses (2.5 % spring, 18 rad/s).
- Fan swing: −75° → 0° about the left-middle in 3 frames eOut, then 4° drift; slide-off down-right 4 frames eIn.
- Card slide-in: x −520 → 520 in 6 frames eOut, rotation settles 14° → −4.5° on `spring(t, 20, .55)`.
- Chalkboard on a pin: drop 3 frames eOut, then `16°·e^(−3.4τ)·cos(2π·1.25τ + .2)` pendulum.
- Digit boxes: fall −170 px on `spring(k, 24, .5)`, 2 frames apart; flip digit bounces 60 px half-sine over 3 frames.
- Phone fly-in: (1500,1700)→(600,1000) in 6 frames eOut, rotation 42° → 9° on `spring(t, 14, .5)`, scale 1.25 → 1, then float ±10 px.
- Falling discs: fall over 0.42 s (quadratic), bounce `40·|sin 9τ|·e^(−5τ)`, spin 4 rad/s, wobble tilt.
- Stamp slide-up: y 2350 → 1360 in 6 frames eOut, −40 px drift.

## Kinetic type
- One word per spoken word; each word lands in 2–3 frames: scale 1.15–1.25 → 1 (eOut) + alpha .35 → 1 (`wordLine`).
- Poster type (`yellow`): gradient #ffd43c→#e8a000, dark stroke 7 %, drop shadow 22/6.
- Type-on: one letter per house frame. Write-on: left→right clip over 12 frames. Word wipe: clip grows over 4 frames, grey→white.
- Glitch: red/cyan offsets ±14 px for the first 2 frames. Chromatic text in lenses: ±4 px red/cyan copies.
- Card slam: scale 1.35 → 1 in 2 frames + shake `8·sin(3k)` for 3 frames.
- Grunge: speckle punch-out at 55–90 % on white type.

## Finish (every frame, in this order)
paper fibre (overlay 22 %) → vignette → light breathing → grain (overlay 12 %, 16 fps) → dust & hairs (80 %, every 2 frames).
