# 06 · RECREATE PLAN: editOS sections 5–10

Engine: `build/stage_full.html` (back up before each section). One `shotN(t)` per reference shot; frame = pure function of t.
Check: `build/section_check.py sNN pairs.json` → `qa/sections/sNN/sheet.jpg`. Send: `build/section_video.py` →
`exports/editos-editors__canvas-oneshot__v4_sectionNN_side-by-side.mp4`. **One section at a time; the user approves
each side-by-side before the next starts.**

New curves to add to the engine (from 02): `C_CARDPUSH, C_SETTLE, C_PULLOUT, C_CRASH, C_RELAX, C_COLLAGE, C_CARDIN,
C_DRIFTOUT, C_VERB, C_BOUNCE, C_REVEAL` (values in `blueprint.json → curves`).

| Sec | State | Engine | Our t | Build steps | Check pairs (our_t → ref f) |
|---|---|---|---|---|---|
| 4 | v4c SENT, awaiting OK | `shot4()` | 7.22–10.55 | — | (done) |
| 5 | v3 draft | `shot4()` tail + `shot5()` | 10.55–15.62 | photo → card (B5-1…3) on 10.60; FEELING chip cut 12.74; stroke growth; whip 13.28; line + TIMELINE + `selectBox()` 14.38; "but even" | 10.70→270, 11.00→282, 11.30→292, 12.80→308, 13.10→320, 13.40→336, 14.40→358, 15.40→380 |
| 6 | v3 draft | `shot6()` | 15.62–18.22 | hero pill Great Editors · streak · "drown" · `C_PULLOUT` −45 % with `PILLS` depth blur · "in the Busywork" · whip | 15.70→398, 16.55→416, 16.95→436, 17.25→442, 17.60→450 |
| 7 | v3 draft | `shot7()` | 18.22–21.55 | "The Answer?" + `block()` · crash `C_CRASH` · isn't/more · Hours button · `adsCursor()` collapse → fly → Tools click · `C_RELAX` | 18.40→462, 18.55→470, 18.85→480, 19.30→490, 19.50→498, 20.30→510, 20.70→526, 20.95→534, 21.40→546 |
| 8 | v3 draft | `shot8()` + `shot9()` | 21.55–25.75 | collage (B8-1…5) `C_COLLAGE` · FASTER/CUTS vertical · whip · Edits stack + card (B8-6…8) · STAY `C_RISE` | 21.60→554, 21.70→562, 22.05→570, 22.80→590, 23.50→614, 24.25→638, 25.00→648, 25.40→656 |
| 9 | v3 draft | `shot10()` + `shot11()` | 25.75–31.75 | `searchBar()` slide · crash · caret track · wrap at "that" · pull out · hard cut · Not one that / just AUTOMATES | 25.85→672, 26.30→690, 27.75→716, 28.90→752, 29.40→768, 29.55→774, 30.30→784, 30.70→800, 31.40→818 |
| 10 | v3 draft | `shot12()`–`shot14()` | 31.75–38.27 | whip zoom · `verbCard()` ×3 with `C_VERB` (B10-1…3, T1) · `logoWall()` (generic marks) + Edit + OS scribble · black + embossed editOS logo, spotlight, heat, bloom, tagline | 32.10→834, 32.85→862, 33.85→884, 34.70→904, 35.05→928, 35.40→956, 35.80→972, 36.10→990, 37.30→1014 |

When all are approved: full render → mux `audio/vo_v4_norm.wav` (`-t 38.2667`) → `exports/editos-editors__canvas-oneshot__v4_preview.mp4` + full side-by-side. SFX only if asked.
