# r03 Silent Sacrifice Toon — palette test
**Verdict: PASS WITH FIXES.** The JSON alone gave me enough to build a 23.83 s, 13-shot, wordless night-shift-nurse film. Timing, moves, transitions and colour arc all match. The weak points were the hero colours and the shot list: both lived only in the MD, or were missing.
Topic: a nurse mother on night shifts. One insert (school-fee note, then a rack focus to her child's "MY MOM" drawing) shows why she keeps going. She gets home before dawn, pulls her surgical mask down and puts on a smile for her kid.
Files: story.json, stage.html (fonts/ holds real Google woff2 files: Archivo Black, Montserrat 800, Oswald variable), test_r03.mp4, sheet.jpg, measure.json.
Audio: a synthesised stand-in, not a real track. 88 BPM pad plus a hum voice, following the palette's level build. Integrated loudness -15.6 LUFS, peak -0.5 dBFS.

| Check | Palette value | Test video | OK? |
|---|---|---|---|
| Length / format | 20-30 s, 1080x1920, 30 fps | 23.83 s, 1080x1920, 30 fps on ones | OK |
| Shots / avg | 13 shots, 1.83 s avg, 0.70-3.00 s | 13 shots, 1.83 s avg, 0.67-2.97 s (measure.py says 14 / 1.59 s because it counts dip frames as cuts) | OK |
| Hook | subject on screen at frame 1, first cut 1.90 s | hero front-on at frame 1, first cut 1.90 s | OK |
| Beat shares | 8 / 15.8 / 19.7 / 12.6 / 28.4 / 15.5 % | 8.0 / 15.8 / 19.7 / 12.4 / 28.7 / 15.4 % | OK |
| Turning point | 43.5 % (10.37 s), insert held about 3 s | 43.5 %, insert held 2.97 s, rack focus 10 f at 11.97 s | OK |
| VO / WPM / captions | none, 0 WPM | none; the only words are on props (HOSPITAL, DOCTOR, CHART - A..F, the note) | OK |
| Type sizes | sign 76 px, labels 25 px, note 26 px | 76 / 25 px as given; note heading 46 px and list 34 px (26 px was unreadable at this framing) | ~ |
| Transitions per minute | 10 cuts + 2 dips = 30.2/min | 10 + 2 = 30.2/min, plus 1 rack focus | OK |
| Dips | 6-8 f out / 3-6 f black / 6-8 f in, both in the first 6 s | 7/6/7 f at 2.73 s and 6/4/7 f at 5.47 s | OK |
| Camera moves | 7 moves, overshoot 0 | all 7 at their listed amount, frames and curve; no overshoot | OK |
| Colour arc | beige, then grey/cyan, red, cyan + yellow, drain, navy | luma 132, 134, 121, **162 (turn is brightest)**, 94, **88 (ending darkest)** | OK* |
| Turn is darkest? | not in this palette (the turn is the cyan/yellow clarity beat) | measure.py reports false, which is correct for this style | n/a |
| Colour coverage (ΔE<40) | primary, background, text | primary 18.5 %, background 19.8 %, text 13.2 %, secondary 3.5 %, accent 2.5 % (accent is only the windows, as specified) | OK |
| Music build / beat cuts | -22 dB bed, +8 dB swell at 11.97 s, -15 dB, fade to -27.6 dB; cuts on the beat after the swell | -22.3 / -15.0 / -26.3 dBFS RMS; the 6 cuts after the swell land within 0.00-0.02 s of an 88 BPM grid | OK |
| Do's / don'ts | same costume; hook mirrored; no overshoot; no end card | the commute shot comes back dim (S9); no text overlay or end card | OK |

\*Adaptation: for a night shift the time-lapse runs night to pre-dawn, not day to night. I kept the ending navy so the warm windows stay the only warmth.

## Style-family check against the reference sheets
**Same family:** the shot grammar matches (over-shoulder shouting behind a nameplate, front-on bowed reverse, back view at a door with orange windows, front-view forced-smile ending on navy), as do the props-only storytelling, colour temperatures and hold-plus-one-move rhythm.
**Not the same yet:** (1) **Finish.** The reference has detailed painted toon backgrounds (city glass, bricks, moon, bare trees) and expressive, anime-leaning characters; my stand-ins are flat geometry, which only generated art can fix. (2) **Conflict colour.** The reference's red is the desk inside a glass-windowed office, not a red wall; the JSON was ambiguous (fixed below). (3) **Smile prop.** The reference uses a separate held cut-out face; my surgical-mask pull-down fits the topic but is a different gesture.

## Missing or ambiguous in the JSON (field to add or fix)
1. `colors.hero` was only in the MD, so the costume was not reproducible from the JSON. Added.
2. `colors.crowd` (#5F5D5E) was only in the arc text. Added.
3. `typography.fonts[Archivo Black].weight` was 900, but that weight does not exist; the font only ships 400. Fixed.
4. There was no per-shot list. Camera moves are not tied to shots, and the conflict and ending shot splits are unstated. Added `shot_list` (derived times flagged in `shot_list_note`).
5. Dip frame timings were in the hook text only, and the second dip was undefined. Added `transitions.dips`.
6. The beat-grid rule (anchor on the swell, cut on the beat afterwards) was buried in a prose string. Added `sound.beat_grid`.
7. The colour arc did not say the turn is the brightest beat, or how to adapt the arc to non-daytime stories. Added `colors.arc_rule` and clarified the conflict entry (red desk under a glass office).
8. Still open: the 26 px note size only works at the reference's insert framing (a full-frame insert needs about 34-46 px; suggest `typography.note_min_px_fullframe`), and the sign slate colour is unmeasured (added as approximate).

## Palette fixes applied (r03/palette.json, valid JSON, backup at /tmp/r03_palette_backup.json)
- Archivo Black weight changed from 900 to 400, with a note.
- Added `colors.crowd`, `colors.hero{shirt,tie,hair,skin,trousers,bag}`, `colors.sign`, `colors.arc_rule`; appended the glass-office note to the conflict entry in `colors.arc`.
- Added `transitions.dips` (frame ranges), `sound.beat_grid`, `shot_list` (9 entries covering 13 shots) and `shot_list_note`.

## Harness issues (not palette)
- measure.py crashes on numpy bools ("not JSON serializable"); I ran a patched copy at /tmp/r03_measure.py. Fix: `default=` in `json.dump`.
- measure.py counts luma steps inside fades as cuts, inflating the cut count on dip-to-black palettes. Fix: ignore jumps where either frame is near black.

## Needs generated art (Flow asset list)
| Asset | Prompt one-liner | Type |
|---|---|---|
| nurse_front / nurse_back / nurse_bowed / nurse_tired / nurse_grin | flat cel-shaded toon nurse mother, white uniform, navy lanyard, hair bun, brown shoulder bag, tiffin; front, back and pose variants | cut-out |
| bus_evening / bus_dawn_dim | toon bus interior packed with flat grey silhouettes, warm beige; same set dim brown, nearly empty | plate |
| hospital_ext | toon hospital facade, pale blue sky, slate HOSPITAL sign | plate |
| nurse_station_night | grey ward station, cyan glass partition, night window, wall clock | plate (wide 1400 px for the truck) |
| doctor_office | glass office with skyline, red-wood desk, DOCTOR nameplate, shouting doctor | plate + cut-out |
| fee_note / kid_drawing | pale-yellow note taped to a cyan monitor; crayon "MY MOM" drawing on a locker | plate pair for the rack focus |
| home_predawn | brick house at pre-dawn, navy sky, two orange windows, porch light | plate |
| door_ajar_kid | door opening onto warm light, small child silhouette | plate |
