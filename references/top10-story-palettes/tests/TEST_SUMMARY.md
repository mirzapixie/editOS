# Palette tests: all 10 palettes (5 Dec 2026)

**Result: 10 of 10 PASS WITH FIXES.** Each palette.json was enough, on its own, to build a new video on a new topic with the palette's timing, pace, beat structure, colour arc, type and motion. None can reach the reference's finish yet, because every picture is a vector placeholder until the Flow art is generated.

How: each palette got a new topic, a story written from its beat templates, a stand-in voiceover (piper TTS, not ElevenLabs) for the 6 voiced palettes, a canvas render built only from palette.json/PALETTE.md, and a measurement of the result against the palette's numbers. Watch all 10: ALL_10_PALETTE_TESTS.mp4 (6 min 52 s). Per palette: tests/rNN/test_rNN.mp4, sheet.jpg, TEST_REPORT.md.

| # | Palette | Test topic | Length | Pace (test vs palette) | Avg shot (test vs palette) | Turning point (test vs palette) |
|---|---|---|---|---|---|---|
| 1 | Archive Collage Origin Story | the supermarket shopping cart | 40.5 s | 171 vs 162 WPM | 2.89 vs 2.91 s | 40.9 vs 39.4 % |
| 2 | Crimson Collage Essay | laziness vs burnout | 27.1 s | 212 vs 224 WPM | 1.81 vs 1.98 s | 38.7 vs 39.8 % |
| 3 | Silent Sacrifice Toon | night-shift nurse mother (wordless) | 23.8 s | no VO | 1.83 vs 1.83 s | 43.5 vs 43.5 % |
| 4 | Sunset Poster History | what happened to milkmen | 49.8 s | 205 vs 202 WPM | 3.56 vs 3.23 s | 64.8 vs 65.2 % |
| 5 | Silent Twist Short | ticket inspector and a poor kid (wordless) | 31.3 s | no VO | 2.24 vs 2.41 s | 68.0 vs 68.0 % |
| 6 | Caricature Diorama Chronicle | 1840s Railway Mania | 35.2 s | 175 vs 171 WPM | 2.20 vs 2.13 s | 48 vs 46 % |
| 7 | Satellite Zoom Explainer | Point Roberts, WA | 55.0 s | 216 vs 218 WPM | 2.75 vs 2.86 s | 65.1 vs 68.6 % |
| 8 | Evidence Board Whodunit | who invented the telephone | 59.0 s | 155 vs 149 WPM | 14.75 vs 14.47 s boards | 58.8 vs 56.9 % |
| 9 | Papercraft Pantomime | child who can't sleep + firefly (wordless) | 21.5 s | no VO | 2.69 vs 2.69 s | 67.1 vs 66.5 % |
| 10 | Typed Flat Fable (9:16) | Two Birds | 68.5 s | 140 vs 145 reading WPM | 5.7 vs 7.9 s (Shorts cut) | 34.9 vs 34.7 % |

## What broke or was missing (and what was fixed)
1. **No shot list.** Every palette described beats but not shots (which shot type, camera move and transition goes where). Workers had to infer them. Added a shot list to r03, r05, r08 (board specs), r09; r01, r02, r04, r06, r07, r10 still need one. **Product fix:** add `shot_list[]` to the palette schema.
2. **"Turning point is darkest" is not universal.** True for r01, r08, r09; r02 is darkest at the resolution; r03 and r05 end darkest (night bookend); r04, r06, r07 make the turn the brightest beat. Each palette now carries its own arc rule/luma targets. **Product fix:** check the colour arc per palette, not with one rule.
3. **Values only in prose.** Hexes, pauses, transition lengths, luma per beat and type positions were in PALETTE.md but not in the JSON. Added to the JSON in all 10.
4. **Readability at 9:16.** r10's white and yellow text was about 1.1-1.6:1 contrast on light sky; r07's subtitles were unreadable on ice and pastel maps. Contrast rules added. **Product fix:** auto contrast check on every caption.
5. **Font facts.** Archivo Black exists only at weight 400 (r01, r03 said 900). Fixed.
6. **Beat templates tied to the reference story** (r01: "N years", "another maker"). Generic roles added beside the templates.
7. **Hook can run long with a real VO.** r01's year takes longer to say, so the first cut came at 3.7 s vs 2.5 s; r06's hook line is longer than its 2.9 s hook beat. **Product fix:** the story builder must keep hook lines short enough to cut by about 2.5 s.
8. **Look gap.** The structure matches, but the finish doesn't: r05 and r09 need painted/3D lit art and 3/4 acting angles; r08's boards look sparse; r07 needs real satellite imagery. Only generated art can test this.

## Harness issues
- measure.py crashed writing JSON (numpy bools). **Fixed** in tests/harness/measure.py.
- Its cut detector counts fades, flashes and text bands as cuts and misses cuts between same-colour cards. Treat measured cut counts as a cross-check; the planned shot lists in each report are the reliable numbers.

## Not tested yet
- Real art (about 8-15 Flow images per palette, listed with prompts in each TEST_REPORT.md).
- Real ElevenLabs voices and licensed music (piper TTS and synthesized stand-ins were used).
