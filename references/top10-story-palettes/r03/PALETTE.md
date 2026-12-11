# Silent Sacrifice Toon

**One line:** a music-only, flat cel-shaded 2D cartoon "day in the life" that shows a quiet hero's daily grind, reveals *why* he endures in one insert shot, and ends on a bittersweet visual twist — no voice, no captions.
**Best use case:** short emotional slice-of-life stories about hidden sacrifice (the worker, parent, student or carer who swallows the day's pain for someone they love); relatable "this is so me" reels; any story whose payoff is a single visual reveal.

Decoded from `r03/director/01_DECODE.md` (23.83 s, 30 fps, 13 shots, 10 sections).

---

## Story structure (beats, measured on the reference)

| Beat | Time (s) | Share | Decoded sections | Fill-in-the-blank template |
|---|---|---|---|---|
| Hook | 0.00–1.90 | 8 % | 1 | Hero stands still in a crowded **[everyday place: bus / train / queue]**, front-on, full body, holding **[two daily props]**; the crowd is flat grey silhouettes. |
| Setup | 1.90–5.67 | 16 % | 2, 3 | Hero arrives at **[the place with a one-word sign: OFFICE / SCHOOL / CLINIC]** (back view) → dip to black → someone dumps **[a pile of labelled work items]** in front of him; worried face, push-in. |
| Conflict | 5.67–10.37 | 20 % | 4, 5, 6 | Dip to black → **[authority figure]** shouts behind a nameplate **[ROLE]** (over-shoulder) → reverse: hero head bowed, push-in → back at his place, fist clenched, says nothing. |
| Turning point | 10.37–13.37 | 13 % | 7 | Insert of **[a note/list on a screen or paper: IMPORTANT → [bill 1] / [bill 2] / [duty 3] / [big cost]]** sharp in the foreground → rack focus to **[photo of the people he does it for]** in the background; music swells here. |
| Resolution | 13.37–20.13 | 28 % | 8, 9 | Time-lapse at the same place: window goes day → night, the pile moves from "to do" side to "done" side (truck across) → same commute as the hook, now dim and drained → walks up to **[home door with warm-lit windows]** at night (back view, pull-back). |
| Ending | 20.13–23.83 | 16 % | 10 | Front view outside home: hero lifts **[a smiling mask / a forced smile prop]** to his tired face and puts it on (pull-back, hold on the fake grin) → cut back to the door: he faces it. No end card, no text. |

## Hook template (first 3 s)
- **Visual:** 0.00–1.90 s — locked, centred, front-on full-body hero in a packed **[commute place]**; neutral-tired face, tiny body sway; crowd as a flat grey (#5F5D5E) silhouette mass; linear push-in +8 % over 57 f. 1.90 s hard cut to his back facing **[destination]** with a one-word sign; 2.73–2.97 s fade to black, black to 3.17 s.
- **Text / voice:** none. The only word is diegetic signage (**[PLACE]**). Music starts soft (≈ −22 dB) under the first frame.

## Narration
- **Mode:** text-free, VO-free. Music only; meaning is carried by props, faces and one readable insert.
- **Tone:** melancholic, quiet, empathetic; sad-sweet twist at the end.
- **Pace:** 0 WPM (Whisper output is a single junk token "chanting"; 0 spoken words ÷ 0 speech s). Readable prop words: 2 single words (sign, nameplate) + one 5-line list held ≈ 3 s.
- **Sentence length:** n/a (no sentences). List items 2–3 words each.
- **Register:** everyday, list-style labels in caps (bills, dates, amounts) — concrete numbers make the reason hit.

## Animation style
- **Dimension:** 2D.
- **Look:** flat cel-shaded cartoon — clean dark outlines, flat fills with one hard shadow tone, soft painted-gradient backgrounds (sky, glass, night), light depth-of-field blur on backgrounds in inserts.
- **Detail level:** medium; characters simple and readable, backgrounds more detailed (office glass, brick walls, train interior). Crowds reduced to flat grey silhouettes.
- **Frame rate:** 30 fps, **30 unique fps** (camera moves on ones); facial lip poses in dialogue-like moments held 3–6 frames (limited animation).

## Protagonist treatment
- One everyman hero in the same costume in every shot (white shirt, striped tie, dark trousers, shoulder bag, a daily carry item) — instantly re-identifiable from front or back.
- Shown front-on (feelings) or back-on (going somewhere); back views open and close the day.
- Emotion carried by small face changes: worried open mouth → bowed head → frown + clenched fist → half-closed tired eyes → forced grin. He never speaks.
- Other characters are types (helper, authority figure, family in a photo) defined by one prop or label.

## Scene rhythm
- **Average shot:** 1.83 s (55 f); **min** 0.70 s (21 f); **max** 3.00 s (90 f, the "reason" insert gets the longest hold).
- 13 shots over 10 sections; each shot = one held pose + one camera move.
- **Connection:** hard cuts on shot/reverse-shot and cut-ins (wide → detail); two dips to black mark time skips in the first half; a hook-mirroring shot (same commute set-up, darker light) brings the day full circle.

## Motion principles (measured, 30 fps, 720 frame → ×1.5 for 1080)
- **Easing:** linear for slow drifts and fades; ease in-out for mid-shot pushes and trucks; ease-out (fast start, long settle) for emotional push-ins and the final pull-back. **No overshoot (0 %).**
- **Speed:** slow; camera never moves faster than ≈ 3.5 % zoom per 10 f.
- **Camera moves:**
  - Hook push-in +8.1 %, 57 f, linear.
  - Desk push-in +21.4 %, f134–154 (20 f), ease in-out (stress beat).
  - Shame push-in +17.9 % + tilt-up 48 px (72 px @1080), ≈ 51 f, ease-out.
  - Insert drift 28 px (42 px @1080) over 90 f, linear + rack focus 10 f (0.33 s) foreground → background.
  - Time-lapse truck right 207 px (311 px @1080), f415–479 (64 f), ease in-out, after a 14 f hold.
  - Home approach pull-back −9.7 %, 60 f, ≈ linear.
  - Mask pull-back −26.6 %, ≈ 51 f ease-out, then 29 f hold.
- Fades: linear, 6–8 f out, 3–6 f black, 6–8 f in.

## Character rig (measured)
- **Build:** image-to-video. Each shot is a flat cel still animated by a generator for one short action, and the last frame is then frozen. It is **not** a bone rig or cut-out layers. Evidence: in the truck the wall moves −202 px and the hero −208 px (one plane), and 86 of 714 frames are exact duplicates in 8 freeze runs.
- **Pose method:** one action per shot (4–47 f, on ones), then a frozen hold until the cut. Frozen holds before cuts are 6 / 6 / 27 / 3 / 6 / 20 f (median 6 f), and the mask grin holds 32 f while the camera still moves.
- **Parts:** the head sways ±4 px (hook) / ±6 px (tired reprise) @720, so ±6/±9 px @1080, over a period of about 60 f (est). The hand on the strap jitters 3–5 px/f in bursts. No blinks, no hair follow-through, no walk cycle: back-view "approach" shots are a standing hero with a camera pull.
- **Mouth:** the boss shout redraws the mouth on **every frame** for 6 f (f178–184), then freezes for 27 f. This corrects the decode's "3–6 f lip holds".
- **Gestures:** binder stack drop 4 f (ease-in, 10→30 px/f). Fist clench is a 2 f pop, then settle. Mask raise: 47 f, arm 2.5→8.8 px/f, then a one-frame snap onto the face. 0 % overshoot, no squash/stretch.
- **Recipe for a new character:** make one cel still per shot from the Flow sheet (pose and expression baked in), then run image-to-video with ONE action and a locked camera. Trim to the action, freeze the last frame to fill the shot, and add every camera move afterwards in 2D.

## Camera rules (measured, 720-wide → ×1.5 @1080)
- **Default:** one slow 2D scale or pan of the flat frame per shot. No parallax, no shake, no motion blur, 0 % overshoot, and every move settles before the cut (speed is never carried across).
- **Hook / arrival:** push +8.1 % over 57 f, linear (LUT 0, .03, .06, .12 … .93, .97, 1). Arrival push is +2.4 % over 26 f, then the dip.
- **Stress push:** +21.4 % over 20 f (f134–154) after 18 f locked, ease-in-out (LUT .07, .1, .17, .25, .36, .5, .64, .76, .86, .93, .98, 1), aimed at the face.
- **Shame reverse:** +17.9 % and a tilt-up of −48 px over 59 f, ease-out (LUT 0, .07, .14, .2, .27 … .95, .97, 1).
- **Insert:** drift −28 px over 90 f, ease-out (settles ≈f390), with a 10 f rack focus on the music swell. **Time-lapse:** truck −206.5 px (−310 @1080) over 64 f, ease-in-out, after a 14 f frozen hold.
- **Ending:** home pull-back −9.7 % over 60 f, ≈ linear. Mask pull-back −26.6 % moves for about 51 f (ease-out), then holds about 29 f. The final shot drifts −1 %.
- **Never:** whips, handheld shake, roll, bounce, multiplane parallax, motion blur, or more than ~3.5 % scale per 10 f.

## Textures and overlays (measured)
- **Layers:** pure-black outline 3–4 px @720 (5–6 px @1080); one hard cel shadow per form (×0.75 luma); painted vertical background gradients (office wall 105→135 luma); DOF blur only in the insert (rack focus over 10 f); linear fades to black for the 2 dips.
- **Grade:** blacks sit at p1 18–21 by day and 1–4 at night; whites peak at p99 236–252. Saturation: office S 32–40 (muted), boss room 99, night 87–123. Interiors are warm (B−R −10…−25) and exteriors cool (+18…+34). The reprise is the hook set-up darkened about ×0.55–0.85 with a warmer cast (est).
- **Per section:** no overlay layer changes from beat to beat; only the grade and the time-of-day colour change.
- **Forbidden:** grain/noise (flat-area std 0.0–0.1), paper texture, vignette (flat rows are constant from edge to edge), light leaks, dust, halftone, scanlines, bloom, stickers, borders, caption overlays.

## Typography
No overlay type at all. Words exist only as in-world props, read in place:
- **Place sign / nameplate:** heavy grotesque caps, white on a slate sign — closest free font **Archivo Black**; sign cap height 55 px on 1080×1920 (font-size ≈ 76 px).
- **Labels on work items:** bold sans caps, black on white strips ("[ITEM] - [LETTER]") — **Montserrat ExtraBold**, cap ≈ 18 px (≈ 25 px font) @1080.
- **"Reason" note:** heading bold condensed caps, list in condensed caps with "->" bullets and (brackets) for dates/amounts, black ink on pale yellow — **Oswald** 700 heading / **Oswald** 400 list (or Bebas Neue), cap ≈ 18–19 px (≈ 26 px font) @1080 at the insert framing.
- **In / out:** none — text arrives with the shot (hard cut) and leaves by rack-focus blur (sharpness falls ≈ 99 % in 10 f) or a cut.
- **Highlight:** none; emphasis is by framing (insert, longest hold) not by colour.

## Color palette (hex measured on pixels)
| Role | Hex | Where |
|---|---|---|
| Primary (world neutral) | #706B6B | office wall grey (also crowd silhouettes #5F5D5E) |
| Secondary | #8EDBEC | daylight sky through office windows / glass #ABE3F6 |
| Accent | #E39E6C | warm lit home windows at night (also note yellow #F6F3C4, wood desk #A4684D) |
| Background | #1B2D46 | night sky / home scene (deepest #0C111B); day scenes on #706B6B |
| Text | #1E1718 | dark ink on labels/notes; white #E5EDF2 on signs |
| Hero | shirt #E8ECF0 · tie #464E78 · hair #302E2F · skin #ECB98C · trousers #2E2C34 · bag #772C01 | every shot |

**Colour arc:** warm beige commute (#DDB586) → cool blue-white office exterior → flat grey office (#706B6B) with cyan windows → warm red-wood boss room (#AA533E, anger) → cyan screen + pale-yellow note (clarity, the reason) → window sky drains #8EDBEC → #203E5B (day → night) → dim brown train (#8E5B36) → navy night (#1B2D46 / #0C111B) with orange windows (#E39E6C) as the only warmth = home.

## Transitions
| Type | Count | Notes |
|---|---|---|
| Hard cut | 10 | shot/reverse-shot, cut-in to detail, cut back to wide |
| Dip to black | 2 | linear 6–8 f out / 3–6 f black / 6–8 f in; both in the first 6 s (time skips) |
| Rack focus (in-shot) | 1 | 10 f, foreground note → background photo |
**Per minute:** 12 shot transitions / 23.83 s = **30.2 per minute** (25.2 cuts + 5.0 dips).

## Sound design
- **Music:** one emotional/melancholic track with a soft vocal hum/chant (Whisper heard only "chanting"); no VO.
- **BPM:** ≈ 92 (librosa beat track; alternative tempo candidates 68 / 117) → use 88–96.
- **Build:** quiet bed ≈ −22 dB from 0–11.9 s → **+8 dB swell at 11.97 s exactly on the rack focus to the family photo** → full level ≈ −15 dB to 21 s → fade to −27.6 dB by 23.8 s. Before the swell cuts sit off-beat; after it every cut lands on a beat (Δ 0.00–0.10 s).
- **SFX:** none detectable by onset analysis; strongest onsets are musical (0.09 s, 3.13 s near the first fade-in, 11.98 s swell, 18.16 s on the cut to home). SFX could not be confirmed without listening.

## Ideal length and aspect ratio
- 20–30 s (reference 23.8 s); 9:16, 1080×1920, 30 fps.

## Do's
1. Keep the hero's costume and props identical in every shot so front and back views read as one person; mirror the hook's set-up later in darker light.
2. Put the whole "why" into one readable insert (concrete list with dates/amounts) held ≈ 3 s, then rack-focus to the people it's for — and hit the music swell on that focus pull.
3. One held pose + one slow, un-bouncy camera move per shot (push for pressure, pull-back for loneliness); let colour temperature tell the time of day.

## Don'ts
1. Don't add VO or captions — the silence is the style; words appear only on props.
2. Don't use overshoot, whip pans or flashy transitions; only hard cuts, short dips to black and one rack focus.
3. Don't explain the twist — end on the image (mask on, facing the door) with no end card or moral text.
