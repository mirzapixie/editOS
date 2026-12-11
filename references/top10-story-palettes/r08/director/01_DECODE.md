# 01 · DECODE · Rank 8 → "Evidence Board Whodunit"
Source: https://www.pinterest.com/pin/e1_AfqPShy55KbvKLza1V-oT5D-DqPBmZOdBowj2HOdtyiHoN46eSV_/ (logged-out encrypted link; pin date/numbers not shown), 720×1280, **30 fps container** (1736 frames, 57.87 s), H.264 + AAC 44.1 kHz stereo, **VO only (Spanish), no music bed** (VO pauses fall to −37…−70 dBFS vs −17 dBFS overall).
Frame cadence: during motion the pattern is `xxxx.` (4 new + 1 repeated frame) = **24 fps source rendered into 30 fps**, not on twos; some late bursts drop to `x.x..` (12 fps, f1290–1330). Holds between bursts are true holds (only the subtitle changes). Unique frames/s per shot: 22.5 / 19.6 / 17.6 / 16.4.
Camera: **locked off**. ORB+RANSAC registration of each shot's start frame against frames inside the shot: scale 1.000 ±0.0002, pan ≤0.4 px (f0→f450, f460→f870, f880→f1170, f1180→f1735). All motion is objects moving on a static plate.
Cuts (luma diff > 60): **f458 (15.27 s), f871 (29.03 s), f1176 (39.20 s)** → 4 plates/shots: 15.27 / 13.77 / 10.17 / 18.67 s.
Look: AI-generated photo-collage plates (B&W period portrait cut-outs with white sticker edge, newsprint, maps, cork, red string, wax seals, push-pins), animated with image-to-video "scatter & reassemble" bursts. Shots 1 and 3 end on the same still they start on (start-vs-end luma diff 2.4 and 1.8); shots 2 and 4 end mid-swirl (17.3 / 20.4).

## Transcript (Whisper es p=0.98; names corrected from the burned-in subtitles) · frames at 30 fps
| Frames | Time | Spanish (ref) | English gloss |
|---|---|---|---|
| f0–129 | 0.00–4.30 | Cuando el fraude de Piltdown fue descubierto, apareció una pregunta inevitable. | When the Piltdown fraud was uncovered, an unavoidable question appeared. |
| f148–176 | 4.94–5.88 | ¿Quién lo había hecho? | Who had done it? |
| f196–292 | 6.52–9.72 | El principal sospechoso terminó siendo Charles Dawson. | The main suspect turned out to be Charles Dawson. |
| f306–473 | 10.20–15.78 | Era el arqueólogo aficionado, relacionado con el descubrimiento original y con los dos supuestos yacimientos. | He was the amateur archaeologist linked to the original find and to both supposed sites. |
| f493–539 | 16.42–17.96 | Pero surgieron otros nombres. | But other names came up. |
| f561–653 | 18.70–21.78 | Arthur Smith Woodward, Pierre Teilhard de Chardin, | Arthur Smith Woodward, Pierre Teilhard de Chardin, |
| f670–815 | 22.34–27.18 | Martin Hinton, incluso Arthur Conan Doyle, creador de Sherlock Holmes. | Martin Hinton, even Arthur Conan Doyle, creator of Sherlock Holmes. |
| f830–971 | 27.68–32.38 | Pero cuidado, que alguien haya sido señalado no demuestra su participación. | But careful: being pointed at doesn't prove someone took part. |
| f989–1189 | 32.98–39.64 | En 2016, un nuevo análisis encontró una notable consistencia en las técnicas utilizadas para manipular los restos. | In 2016 a new analysis found a striking consistency in the techniques used to doctor the remains. |
| f1207–1346 | 40.22–44.86 | Los investigadores consideraron que la evidencia apuntaba hacia un único falsificador. | The researchers concluded the evidence pointed to a single forger. |
| f1360–1438 | 45.32–47.92 | Y Dawson continuó siendo el candidato central. | And Dawson remained the central candidate. |
| f1457–1579 | 48.56–52.64 | Más de un siglo después, probablemente sabemos cómo fabricaron el fósil. | More than a century later, we probably know how the fossil was made. |
| f1579–1719 | 52.64–57.30 | Lo que sigue siendo fascinante es cómo consiguió convencer durante tanto tiempo. | What is still fascinating is how it managed to convince for so long. |

126 words / 50.68 s of speech = **149 WPM** (131 WPM over the full 57.87 s). 12 sentences, avg 10.5 words.

**Story shape (beat grammar):** HOOK (case + the question) → QUESTION + NAME the prime suspect → CASE AGAINST him (motive/opportunity) → TWIST ("but other names…") → LINEUP (rapid name list, ends on the celebrity surprise) → CAVEAT (being accused ≠ guilt) → NEW EVIDENCE (dated modern study) → VERDICT (one culprit) → CONFIRM (suspect stays central) → CLOSER (open, reflective "how did it fool everyone so long", no CTA).

| # | Ref frames | Time | Words (ref) | Shots | On screen | Story job |
|---|---|---|---|---|---|---|
| 1 | f0–147 | 0.00–4.90 | Cuando el fraude de Piltdown fue descubierto, apareció una pregunta inevitable. | 1 (plate A, locked) | Plate A: newsprint wall (#C8B79D), B&W suspect portrait cut-out w/ white sticker edge, typed paper label "CHARLES DAWSON", skull + jaw stickers on a map card, mustard torn paper (#C69E48), red string triangle (#712C25), small red script note. Burst f16–139 (peak f64): skull & jaw lift off and orbit the portrait, red wax seal (#B3393A) drops in f44 and slides down the torso, name label flips/rises over the face f84–108, everything returns to the exact start still by f140 | HOOK: the case + the question |
| 2 | f148–305 | 4.93–10.17 | ¿Quién lo había hecho? El principal sospechoso terminó siendo Charles Dawson. | 1 | Same plate A. Burst f161–262: skull swings up-left over the portrait shoulder, red seal/flag pins arrive and travel along strings to the face, name label swings 90° and back; settles to the start still on "Dawson" (f280) and holds to f305 | QUESTION + NAME the prime suspect |
| 3 | f306–457 | 10.20–15.23 | Era el arqueólogo aficionado, relacionado con el descubrimiento original y con los dos supuestos yacimientos. | 1 | Plate A. Burst f319–420 (peak f386): newspaper clippings, stamp-photos, red petals/seals, black film-reel discs and a red arrow pin fly in from edges, cross the portrait, exit; settle f420; **hold f421–457 (1.2 s)** | CASE against the suspect |
| 4 | f458–560 | 15.27–18.67 | Pero surgieron otros nombres. | 1 (hard cut f458 → plate B) | Plate B: cork board (#BA7D48/#985E34) in dark-wood frame (#181009), red marker note "¿QUIÉN LO HIZO?", big red "?" (#A63018), central suspect portrait + 4 side mug-shots w/ typed captions, yellow tag labels, red string web. Bursts f475–551: skull sketch cards fan out and rotate, the marker note flips upside-down and back | TWIST: other suspects |
| 5 | f561–829 | 18.70–27.63 | Arthur Smith Woodward, Pierre Teilhard de Chardin, Martin Hinton, incluso Arthur Conan Doyle, creador de Sherlock Holmes. | 1 | Plate B. One small burst per name: f574–593 sketch card + red seal; f617–691 orange sticker discs + magnifier lenses; f700–721 typed sheet + black discs; **hold f722–808 (2.9 s)** while "Conan Doyle… Sherlock Holmes" is said; wax seal (#B3393A) slides in f784 | LINEUP: name list, celebrity last |
| 6 | f830–988 | 27.67–32.93 | Pero cuidado, que alguien haya sido señalado no demuestra su participación. | 2 (hard cut f871 → plate C) | (a) Plate B erupts: torn sheets, wax seals, push-pins, lenses swirl, mean change ramps 9→23/frame f796–867 (peak f869) straight into the cut. (b) Plate C: dark wood (#1A150E), mustard folder (#AC7F31), newsprint, B&W portrait of the "celebrity" suspect, red "?" + typed "SOLO UNA TEORÍA" tag, map card with red string to an X. Map card slides up over the face f925–965 and back down f975–1000 | CAVEAT: accused ≠ guilty |
| 7 | f989–1175 | 32.97–39.17 | En 2016, un nuevo análisis encontró una notable consistencia en las técnicas utilizadas para manipular los restos. | 1 | Plate C. Burst f1030–1148: clipping cards, red location-pin markers, then 2→6 red "?" marks pop and dance, red string loops; all return to the start still f1160 (loop closes) | NEW EVIDENCE: dated modern study |
| 8 | f1176–1342 | 39.20–44.73 | Los investigadores consideraron que la evidencia apuntaba hacia un único falsificador. | 1 (hard cut f1176 → plate D) | Plate D: off-white dossier (#E6E3DA) on dark desk (#130D08), typed header "UN SOLO FALSIFICADOR", skull/jaw/teeth photos with annotation arrows, black silhouette "THE FORGER" + "?" with 8 strings converging on its head. **Biggest burst** f1186–1262 (peak 34 at f1193, decays to 5.6 by f1264): grey paper discs on pins + 3-D skulls explode out, red pins (#850B11) slide down strings to the head; settle f1300 | VERDICT: one forger |
| 9 | f1343–1455 | 44.77–48.50 | Y Dawson continuó siendo el candidato central. | 1 | Plate D. Black balls roll/drop down the strings and across the silhouette (f1336–1447, 12 fps), dark-red pins ring the dossier edges and track to the head | CONFIRM: suspect remains central |
| 10 | f1456–1735 | 48.53–57.87 | Más de un siglo después, probablemente sabemos cómo fabricaron el fósil. Lo que sigue siendo fascinante es cómo consiguió convencer durante tanto tiempo. | 1 | Plate D. Burst f1499–1605 (peak f1585 on "fósil"): sticky notes, torn clippings, red & black balls explode; settle f1605 on "Lo que sigue"; hold f1605–1643; final build f1644–1735: 8 grey discs gather into a cluster over the top half, red pins drop on the strings; **ends mid-move, no settle, no CTA card** | CLOSER: reflective open question |

## Hand-offs (seams)
| Seam | Type | What carries over |
|---|---|---|
| 1→2 | in-frame: burst settles to the identical start still (f140), next burst starts f161 | same plate, same composition; the red seal/pins return as the "accusation" objects |
| 2→3 | in-frame: hold on the still at "Dawson" f280–318 | name label back in place under the portrait = the name now "sticks" |
| 3→4 | hard cut f457/458 on the last word "yacimientos" after a 1.2 s hold | portrait + red string + paper world → wider suspect wall; light newsprint → warm cork |
| 4→5 | in-frame, VO pause 17.96–18.70 | same board; marker note "¿QUIÉN LO HIZO?" returns upright |
| 5→6 | in-frame: 2.9 s hold, then wax seal slide starts the escalation on "Pero cuidado" | same board; chaos builds |
| 6a→6b | hard cut f870/871 at the peak of a 2.5 s ramp (mean change 23/frame), mid-sentence before "que alguien" | motion energy → calm single-suspect plate; red "?" + red string carry |
| 6→7 | in-frame: map card back in place f1000 on "2016" | same plate C |
| 7→8 | hard cut f1175/1176 on the last word "restos", after loop closes f1160 | red string → string web converging on a silhouette; dark → light dossier |
| 8→9 | in-frame: settle ≈ f1300, black balls start f1336 | same plate D; strings to the head carry |
| 9→10 | in-frame: red pins at edges, burst f1499 on "probablemente" | same plate D; final cluster forms over the evidence |

## Rhythm
- **4 plates in 58 s (avg 14.5 s/shot)**; all pacing comes from in-plate motion bursts (17 detected, 0.3–4.1 s long), not from cuts. Bursts start on the first stressed word of a clause and settle back to the still on the sentence's hero word ("Dawson" f280, "yacimientos" hold, "2016" f1000).
- Cuts land on the **last word of a clause** (f458 under "yacimientos", f1176 under "restos"), or at the peak of a chaos ramp (f871) — the new plate appears under the tail of the old sentence, the next sentence opens on it.
- Holds: 1.2 s (f421–457), 2.9 s (f722–808), ~1.3 s (f1605–1643); camera never moves.
- Burst envelope: ease-in ≈1.4 s → plateau ≈1.5 s → settle ≈0.6 s (shot 1, f16–139); the shot-4 opener is an impulse (peak in 7 f, exponential decay τ ≈ 39 f ≈ 1.3 s).
- Subtitles: 35 chunks for 126 words (3.6 words/chunk, 1–7), max 2 lines, ≈18 chars/line, centered at 83 % frame height. Current word gets a coral box (#EC6B49) that **jumps word to word on the VO word (±1 f)** with a 1–2 f size settle; chunks swap hard (no fade). Single-word chunks ("Pero," "cuidado," "probablemente") slow the read on turns.
- Cadence: 24 fps animation inside 30 fps (`xxxx.`), occasional 12 fps passages; no SFX or music hits — the VO carries all timing.
