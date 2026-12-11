# Talking head edit palette 8: breakdown of the reference

Reference: Instagram reel Df9STeNBxUT. 54.31 s, 1629 frames, 1080x1920, 30 fps, not on twos (6 % repeated frames). Voice + SFX in the reference; ours is SFX only (Sarath: "sfx only no vo").
Recreated frame for frame (same frame counts, our time = reference time). Measurements: `skills/breakdown/scripts` (fetch_ref.sh, decode_sheets.py step 6 / step 3 / step 1 windows, cam_track.py --method orb --half --mask 0,0,1,0.28, camera_luts.py, elements.py mask, texture.py, sfx.py probe), plus pixel boxes read with numpy on single frames (commands in `jobs/th-palette-7/STATE.md`).

## The 10 sections

| # | Frames | Time | Words | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-11 | 0.00-0.37 | hook1 | White silhouette strobe on f0/2/4/6 (him as a white shape with a haze), camera pulls back 1.475 → 1.0 by f10 (decelerating, measured CAM_A). The wavy lime-edged B-roll panel drops from the top (edge y 25 → 470 at x 540, f2-f12). The lime word rises from the bottom with a vertical smear f3-f7, overshoots to y 1090 and springs back | Stop the scroll |
| 2 | 12-76 | 0.40-2.53 | hook1-4, panel1-3 | Panel keeps sinking (edge 470 → 990), B-roll behind him (matte in front), words on the clip: small/small/yellow script f22-50, then three words one by one f50/56/62 + script f66. Thin line types under the lime word f14-21. Swap at f44-45: lime GLOW pops (scale 1.18 → 1, blur) and "EFFECT??" types f46-56. Slow push 1.0 → 1.05 | Hook: the topic |
| 3 | 77-147 | 2.57-4.90 | s3line, s3script1, s3big, s3script2 | Hard cut (panel gone), push-in 1.0 → 1.22 f77-100 (measured CAM_B). White line builds word by word f78-99 and floats up 1272 → 1222. Lime squiggle draws f90-104, script line types f102-111, condensed lime word pops letter by letter f113-126 (each letter 1.55x → 1 in 2 frames), script fades and the second script line types f126-139. Pull-out starts f143 and the captions shrink with it | The claim |
| 4 | 148-203 | 4.93-6.77 | s4line, s4big, s4small, s4drop | Pull-out lands at 1.0 by f160. Small line (one word grey, lower) jumps up f154-158, condensed lime word pops f155-168, small white word slides up f158-168, vertical squiggle f150-158 and an underline f161-168. Cut of captions f180: lowercase line drops in from y 1056 with a bounce (1237 → 1171 → 1194) | The twist (it is a rookie move) |
| 5 | 204-290 | 6.80-9.67 | s5box, s5sub, s5line, s5box2, s5sub2 | Lime box wipes left → right f204-213 and types the app name letter by letter (dark olive text); logo stickers pop with overshoot f204/207/210 and float; small line f216. f231-237 "PROFESSIONAL" drops in while the box fades; bounce 1060 → 1235 → 1184. Second lime box wipes f255-261, types f257-276, thin line rises under it f264-270 | The promise |
| 6 | 291-401 | 9.70-13.37 | day, dayNum, card_words | Clean beat f291-299. f300 giant italic "DAY 14" behind him (white→clear gradient word, lime number), flickers off on f301 and f303. Three phone cards with lime corner brackets rise from the bottom one after another f300-354 and hold | Proof / series |
| 7 | 402-826 | 13.40-27.53 | handle | Hard cut to the split screen: editor recording in the top glowing panel, him in the bottom panel, handle pill on the seam. The recording pans exactly as the reference recording (measured UI_PAN: -306 → 0 → -636 → 0). Colour picker until f500, effects list, text panel, effects grid f636-711 | The tutorial |
| 8 | 827-960 | 27.57-32.00 | c1, c2 | "COMMENT" types on with wide tracking closing f828-846, quotes + lime keyword pop letter by letter f850-866, hold, fade f946-959 | Mid CTA |
| 9 | 961-1405 | 32.03-46.83 | preview1-3 | Recording: timeline with text clips, then the preview column (pan -476 / -638) shows the glowing preview word on black f1090-1217, then on the room f1218-1405 | The result |
| 10 | 1406-1628 | 46.87-54.27 | c1, c2, end1-3 | Hard cut to full frame. COMMENT block types f1408-1446; push-in 1.0 → 1.25 f1457-1490 (CAM_C); fade f1555-1566; punch-out cut at f1563 to 1.0 (CAM_D); end line types f1567-1580, FOLLOW pops f1583-1600, small line f1596 | Final CTA |

## Seams (hand-offs)

| Seam | Hand-off |
|---|---|
| 1 to 2 | No cut: the pull-back lands (f10), the panel and the lime word keep moving (spring) into section 2 |
| 2 to 3 | Hard cut at f77 on the SFX hit: the panel and the words are gone, the push-in starts on the cut |
| 3 to 4 | The push-in is undone by a pull-out f143-160 that carries the captions (they shrink with it), new words land on f148 |
| 4 to 5 | The lowercase line stays from f180 into section 5 and sits above the lime box until f231 |
| 5 to 6 | Hard caption cut at f291 (stickers and box off), same camera, 9 clean frames before DAY 14 |
| 6 to 7 | Hard cut f402 to the split screen; the recording starts mid-pan (-306) and settles |
| 7 to 8 | Same layout; the COMMENT block types on over the recording at f828 |
| 8 to 9 | The block fades f946-959, the recording continues |
| 9 to 10 | Hard cut f1406 from the split to full frame, the COMMENT block repeats full size |

## Measured

- Camera: ORB + RANSAC similarity on the top 28 % of the frame (the wallpaper), chained per shot, anchors A f30, B f200, S f600, C f1420, D f1600 (director/shots.json). No filled frames (the tracker lost only the cuts f402 and f1406). → `CAM_A`, `CAM_B`, `CAM_C`, `CAM_D`, and `UI_PAN` (the recording's own pan in the split screen, same tracker).
- Positions / sizes: lime word S2 x246-834 y1254-1323; glow word x323-755 y1200-1305; S3 white line x190-887 y1187-1257; S4 lowercase line 548x57; box 1 x247-832 y1226-1397; box 2 x154-926 y1239-1447; PROFESSIONAL x235-828 y1154-1214; DAY 14 cap y261-633, DAY x127-680, 14 x771-1009; cards (brackets) x69-370 / 389-690 / 714-1015, y1283-1813; split panels top x64-1015 y110-918 r46, bottom x66-1013 y938-1843, pill y905-949; S8 COMMENT y368-419, GLOW 2 cap ~470-670; S10 COMMENT y1293-1345, GLOW 2 cap 1395-1590 x280-798; FOLLOW x242-835 y1289-1497. Panel edge height per frame in `EDGE`.
- Colours (pixels): lime text/box #d6ff1e (read #d7fa1f on the pill, #d8ff3a in text cores), panel stroke #c2d60c with glow, box text #2f3a00, split background #324200 corners → #060801 centre, B-roll script yellow #fff36a.
- Type: bold geometric sans (Poppins 800/700) for white lines and the hook word; condensed heavy sans (Anton) for the lime pop words, boxes, DAY 14, GLOW 2, FOLLOW; thin condensed (Oswald 300) for the small lines; formal script (Great Vibes) for the script lines. Every word is fitted to its measured box (cap height + width). Letter pops: one letter per frame (s3big 11 letters in 13 frames), 1.55x → 1 in 2 frames.
- Textures / overlays: texture.py per section: grain 0.26-0.63 (near clean), vignette 0.37-0.88 (strong), luma 54-123. Rebuilt as one radial vignette (0.55 room, 0.35 split) + a light grain layer. The reference's warm room grade is not copied: Sarath keeps his own colour (palette 3 rule).
- Rig: no rigged characters in this reel (live presenter only); the stickers float on a slow sine.
- SFX: reference has voice; demucs htdemucs two-stem split, the no-vocals stem gated at -52 dB = the SFX track, copied as is. Correlation of our render's audio with that stem: 0.999 at 0 ms. Hits (sfx.py probe) at f35, 42, 99, 138, 195 ... line up with the word pops and cuts.

## Presenter

Sarath avatar blue-room clip (the kit's palette 1 footage, one continuous take, clip frame = film frame), room mode: his own room and colour, no box. Clip scaled 1.75x of full width, eyes at y 680 (reference eyes ~680), head ~560 px (reference ~520 px: he is bigger). The B-roll panel (S1-2) and DAY 14 (S6) hang behind him through the matte; captions, cards and stickers sit in front. In the split screen his panel shows the same take at 0.9x with eyes at y 1370.
