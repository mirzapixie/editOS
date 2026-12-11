# Soft UI Captions: the rules of the style

Measured from a reference reel (36.6 s, seated wide shot on a plain wall), then adapted to a standing medium shot. Numbers are the ones in `template/stage/su.js`.

## 1. Camera

One continuous shot. No cut zooms. Every move is eased and timed to a graphic; between moves the camera creeps slowly.

| Move | Scale | Length | When |
|---|---|---|---|
| Opening push-in, ease-out | 1.00 -> 1.10 | 0.8 s | as the first title lands |
| Pan (subject shifts ~90 px) | hold | 0.9 s | to make room for a graphic on one side |
| Push-in on a build | +0.05 to +0.08 | 1 s | while cards stack up |
| Jump cut reset | back to ~1.1 | 0 | at a section change |
| Slow pull-out | -0.05 over 5 s | long | through a calm section |
| Slow push | +0.07 over 8 s | long | through an argument |
| Fast push-in | +0.10 | 1 s | on the key idea |
| Fast pull-out | -0.11 | 0.8 s | when a wide graphic row arrives |
| Final push | up to 1.21 | to the end | call to action, then fade to black |

Stay between 1.00 and about 1.25. The zoom is anchored above the head, so the presenter grows downward and the text area above stays open.

## 2. Zones (1080x1920)

- **A, beside the head** at chin/shoulder height: caption blocks while zone B holds cards. x 30-350, y 636+.
- **B, above the head**, centred: caption blocks, or the UI cards. y 190-560.
- **Upper left**: photo frames. **Right edge**: the year dial.
- **Across the lower torso**: the glass input pill (y ~1540).
- Nothing covers the face. Text is flat: no layering behind the head.

## 3. Caption blocks

- Three parts: a small italic line, one big bold word, a small italic line. Any part may be missing.
- Small lines: Inter italic 500, 48 px, words fade in one at a time (0.09 s apart), grey to black.
- Key word: Inter 800, tight tracking, 150 px above the head / 120 px beside it, auto-shrunk to the zone width. Letters rise 18 px out of a 6 px blur, 0.022 s apart; colour goes grey to black in 0.22 s (0.45 s for a slow reveal).
- One block at a time per zone. The old block fades out in the 0.1 s before the next arrives.
- A soft white halo sits behind each block so black type reads on a busy room.
- Special entrances: pixel-mosaic dissolve (first title), strike-through (line draws in 0.25 s, word greys and slides up, the replacement fades in below).

## 4. Graphics vocabulary

| Graphic | Motion |
|---|---|
| Photo frames (3) | fly in from below with a tilt and blur, spring settle, then float; the picture pushes in inside the frame; a light sweep crosses it; scatter out with blur |
| Year dial | arc draws, dot pops, years rotate one step at a time, active year is larger and black |
| Notification cards | drop in from blur one by one; earlier cards bounce; counter badge x1 -> x3 pops |
| Checklist card | card grows as each ticked row slides in; counter 1 -> 3 |
| Chart card | line draws, shakes on the word, morphs into a steady rise, end dot pulses |
| Glass orbs | centre orb pops, stretches, splits into two; dotted links draw; badges pop |
| Widgets | ring gauge counts 0 -> 51 -> 86 %; bars spring up; card content swaps to list rows |
| Dip card | curve draws, a dot rolls into the dip, pulse ring, "buy zone" tag pops |
| Input pill | a glass dot grows into a bar; text types with a cursor; send button presses |

Cards are near-white with a soft warm shadow and a 30 px radius; icons are white on a near-black circle. Enter time for a card is about 0.28 s (blur 12 -> 0, scale 0.93 -> 1, rise 24 px).

## 5. Sound (SFX only)

Quiet and clean: one cue per visible event, nothing on plain small words.

| Event | Sound | Gain (dB, peak-normalised) |
|---|---|---|
| Key word lands | Whoosh Little | -27 |
| Camera fast move | Whoosh Slow / Medium | -25 to -27 |
| Photo frame | Whoosh Little + Pop Soft / Bright | -24 / -20 |
| Dial step | Clock Tick Mid / High | -18 to -21 |
| Notification | Notification Bell + Blip | -18 to -20 / -26 |
| Checklist tick | Success Pluck | -20 to -22 |
| Strike-through | Whoosh Fast | -23 |
| Orb pop / split | Pop Bright, Whip Pan Swish | -19 / -24 |
| Gauge count | Counter Ticks | -23 |
| Typing | Key Tick 1-4, then Tap + Chirp Bright Up on send | -19 / -17 / -22 |
| Jump cut | Thock | -22 |

Bus gain 4.2 with a limiter gives a peak near -3 dB.

## 6. Checks before sending

- No caption or card touches the hair or face at any camera scale (check the end of each push).
- Two blocks never overlap in the same zone.
- No black edge from the camera shift.
- Every graphic has a sound, and each sound sits on its frame.
