---
name: editos-split-canvas-reel: Edit a raw talking-head clip into a 9:16 split-canvas explainer reel (dark dot-grid canvas, speaker card, hero diagram, phrase captions, restrained sound) with beat-by-beat editorial decisions. Use when someone uploads this package, gives a raw clip to edit, or asks for a split-canvas explainer edit. Always run the intake questions first.
---

# EditOS — split-canvas explainer reel

This package reproduces one specific, approved editing system. It has three parts:

1. A **style** (the look): measured style rules in `references/style_dna.json`.
2. A **method** (the judgment): the EditOS spec — `references/editos_spec.md`. Read it once per session. It decides what each moment gets.
3. An **engine** (the execution): `scripts/` plus two finished edits in `examples/` that are the quality bar.

The two examples were delivered and approved. `examples/*_edit.py` render them exactly. A new edit must look like them and be decided like them — same layout, type, colour, motion and restraint; new beats, new hero, new timings.

**Do not skip the intake. Do not start rendering until the clip, the transcript and the beat plan exist.**

---

## Step 0 — Intake (always first)

When this package is opened, or a clip arrives with no instructions, ask before doing anything else. Use the multiple-choice question tool if one is available, otherwise plain text. Ask round 1, wait, then round 2. Never ask something the conversation already answers.

### Round 1 — blocking (the edit is wrong without these)

1. **The raw clip.** One vertical talking-head take (1080×1920 preferred), speaker facing camera, with clean speech. If it is not attached, ask for it. If it is horizontal, multi-camera, or has no speech, say this style needs a single vertical talking head and ask how to proceed.
2. **Things the speaker refers to but does not show.** Read or transcribe the clip first if you can, then ask specifically: "You say 'this tool' / 'this feature' / name a product — which one is it, and can you send screenshots or a screen recording?" Options: *I'll send real screens* · *Use clean generic mocks* · *Leave those moments on the speaker*.
3. **Proof for every claim that has a number.** List the numbers you heard ("₹3 lakh", "38,000 followers", "400+ waitlist") and ask: *Are these exact?* and *Do you have screenshots to show as proof?* Never put a number on screen that the speaker did not say or the user did not confirm.
4. **The call to action.** The comment keyword, and what the viewer receives (doc, workflow, video, link). If the clip has no CTA, ask whether to end on the speaker.

### Round 2 — has defaults (ask once, in one message; proceed on defaults if unanswered)

5. **Names for on-screen mocks.** Brand handle (default `your_brand`), an example first name (default `Arjun`), example email, offer title. These appear in DM mocks and the end card.
6. **Accent colour.** Default red `(214, 22, 44)`. One accent only.
7. **Cuts.** *Keep the full take* (default) · *Tighten pauses and filler* · *Cut to a target length*. Never remove speech that changes meaning.
8. **Sound.** *Restrained effects, no music* (default) · *Add my music track* (ask for the file) · *Voice only*.
9. **B-roll, logos, the speaker's other footage** to use, if any.
10. **Caption language and spelling** of names and jargon. Captions follow the spoken language; if it is not English, ask whether a font for that script is available.

### After transcription — confirm before building

Show the corrected transcript in full and ask the user to fix mis-heard words, names and every number. Captions and all on-screen text come from this.

### If nobody answers

Proceed on the defaults, use generic mocks, keep the full take, and put a line at the top of the final reply listing each assumption. Still never invent numbers or product names.

---

## Step 1 — Set up

```bash
pip install numpy opencv-python-headless pillow soundfile sherpa-onnx        # add --break-system-packages if pip requires it
bash scripts/setup_audio.sh <work>/kit                                       # earshot sound kit (skip if sound = voice only)
```
Needs `ffmpeg`. Fonts are bundled in `assets/fonts` (Inter, Crimson Text Italic; SIL OFL). If the transcription model or earshot cannot be downloaded in this environment, say so, ask the user for a transcript with rough timings, and deliver voice-only sound. Never pretend a step ran.

## Step 2 — Media intelligence

1. `ffprobe` the clip: duration, resolution, fps, audio. Set `engine.FPS` to the source fps (render at the source rate).
2. `python3 scripts/transcribe.py <clip> <work> [lang]` → `chunks.json`: pause-bounded chunks, pauses over 0.2 s, loudest chunks. Paste the printed `CH = [...]` into the edit script and **correct it by hand**. Keep words whole inside a chunk (no "wait-" / "list").
3. Make a contact sheet (16+ frames) and look at it: framing, hands, gestures, expression changes. Pull single frames at the moments you plan to stay on the speaker.
4. Note: the loudest lines (emphasis), open-hand or pointing gestures (reasons to show the full frame), natural pauses (cut points), and where the head sits (choose `card_top` so the eyes are ~40% down the speaker card; 250 suits head-and-shoulders).

## Step 3 — Beat plan (the creative work)

Split the transcript into beats: one unit of meaning each, starting on a sentence start. For every beat decide and record:

| field | meaning |
|---|---|
| `role` | hook, evidence, problem/contrast, explanation, argument, example, revelation, emotional emphasis, conclusion, call to action |
| `level` | 0 untouched footage · 1 framing only · 2 caption emphasis or a simple panel · 3 graphic sequence · 4 the big moment |
| `kind` | `split` (canvas + speaker card), `face` (full-frame speaker), `hook` (custom treatment on the footage) |
| `treatment`, `family` | what is shown, and its family for the repetition ledger |
| `why` | one sentence: why this beat gets this and not something else |

Rules that produced the approved edits:

- **One hero object per video**, chosen from the shape of the idea (a growing DM thread for a message funnel; a real still of the speaker for an avatar/identity idea). Introduce it early, return to it, pay it off. It is the only thing allowed to repeat; mark it `motif`. A new video gets a new hero.
- **Hook**: something meaningful on screen at frame 0. If the claim is about the footage itself, the hook stays on the footage (`kind="hook"`); otherwise a number or diagram built on the first words. Title complete by ~1 s.
- **Show a graphic only when it carries the meaning**: a count → counter or dots (one dot per person makes 400 concrete); a rate over time → curve or calendar; a list of "without X" → items struck out on their words; many → one → tiles collapsing; steps → the hero advancing. If nothing would be clearer than the speaker, stay on the speaker.
- **Speaker shots are chosen per line, never repeated by habit**: tight static (`z≈1.34`, anchor 0.10) for a reveal; medium static (`z≈1.12`, anchor 0.30) for an argument just after a graphic; untouched full frame (`z=1.0`, level 0, no sound) when the gesture or the line itself is the point; one slow push (`1.08→1.17`) reserved for the close. At most one push-in per video.
- **Leave quiet moments quiet.** At least one beat per video is level 0 or left untreated over an already-running graphic.
- **Slides (`whip`) only at real topic turns**: at most two per video. Everything else is a hard cut. The light-canvas end card is its own transition.
- **Never cut to a new beat mid-sentence.** Check each boundary against the chunk times; shift it to the sentence start.
- **No scene opens empty**: if the spoken cue for the first element is more than ~0.3 s into the beat, show the structure as a skeleton first and fill it on the words.
- **No invented content**: unnamed steps stay numbered bars; unseen products are generic mocks and are reported as such.
- Canvas: dark for the body; light grid paper for the end card (and for software demos with light UIs).

Write the plan down (`engine.write_plan`) and keep the repetition ledger honest: if two neighbouring beats share a family and neither is the hero, change one for a reason or keep it for a reason.

## Step 4 — Build the edit script

Copy the closer example (`examples/dm_funnel_edit.py` or `examples/ai_avatar_edit.py`) and replace its transcript, scenes and `BEATS`.

- `engine.py` — canvas, fonts (`F`, `S`), easing (`prog`, `eo`, `back`), `title2`, `stepchip`, `glass`, `polyline` (glowing stroke), `money`, captions (`words_from_chunks`, `build_caps`, `caption`), `Seq`, `compose`, `run`, `write_plan`.
- `components.py` — `phone` + DM bubbles (`it_sys`, `it_link`, `it_preview`, `it_name`, `it_follow`, `it_waitlist`, `it_voice`, `it_offer`, `it_email`), `tile` (portrait tile from a real still; call `set_still(engine.grab_still(clip, t))`), `cta_card`. Set `components.BRAND`, `LEAD`, `EMAIL`, `OFFER_TITLE`, `OFFER_SUB` from the intake.
- Scene patterns in the examples to adapt (rewrite, do not paste blindly): money counter with struck-out objections, growth curve + counter, 4-month calendar, stat tiles, 400-dot counter, five tiles → one, tile opening into a feature panel, still fanning into variants, speech bubble changing per word, generation rows, numbered workshop card, detection brackets + break-up on the footage.

Conventions (these are the look — keep them):

- 1080×1920. Title two lines at y≈150/230: heavy grotesk with one phrase in italic serif; line 2 on a red bar; built word by word. Canvas content between y≈300 and 1290. Captions at y=1338. Speaker card at x 70–1010, y 1400–1920, radius 40.
- Entries: `back(prog(t, cue, 0.25–0.35))` overshoot or a short slide; lines draw on with `eo`; fades must go through `npl` (PIL draw replaces pixels). Guard with `if p <= 0.01`.
- Every element's cue time is a word time (`engine.word_time(WORDS, "word")`), not a guess.
- Captions: `build_caps` phrase groups (≤3 words, natural breaks), static swap, lowercase; `EMPH` substrings (the few phrases that matter) switch that caption to italic serif. Check the list — no caption may split a word or strand a single short word.
- One accent colour. Yellow = active/variable, green = confirmed. Nothing decorative.

## Step 5 — Stills, then render, then repair only what is wrong

```bash
python3 my_edit.py <clip> <out> --stills      # 18–20 moments incl. every beat boundary; LOOK at the sheet
python3 my_edit.py <clip> <out>               # one mp4 per beat, joined to <out>/video.mp4
python3 my_edit.py <clip> <out> B07 B08       # re-render only the beats you changed
```
Look for: empty canvas, overlaps, text over the face or hands, cut landing mid-sentence, an element appearing before its word, caption breaks.

## Step 6 — Sound

Dialogue first. Write `cues.json` (see `examples/*_cues.json`) with a `purpose` for every cue. A cue is justified only if it marks an event that matters: a number landing, a strike-out, a real topic slide (whoosh, `align: peak`, ~0.08 s into the slide), the first message of each step, a confirmation, the big collapse (hit + riser peaking on it), the end-card notification. Nothing on cuts to the speaker, nothing per caption, nothing on level-0 beats. Aim for roughly one cue per 3–5 s (the examples: 17 cues in 75 s and 17 in 59 s).

```bash
python3 scripts/mix.py <clip> <out>/video.mp4 cues.json <work>/kit <out>/final.mp4 [--music track.wav --music-db -24]
```

## Step 7 — QA and hand-over

Check the final file, not the plan: duration matches the source; `blackdetect` finds nothing; frames at start, middle, end and every beat boundary; captions against the confirmed transcript; pre-limit peak under 1.0. Fix what fails, re-render only those beats.

Then deliver the mp4 and the plan JSON, and say plainly:

- what each major beat does and why (short);
- every placeholder and generic mock that stands in for something real, and what asset would replace it;
- that caption timing is spread across pause-bounded chunks (approximate to a fraction of a second);
- that you checked frames and levels but cannot hear the mix, if that is the case;
- anything the user asked for that was not done.

Do not claim it matches or beats the reference. Known gaps versus the reference edits: the speaker's head does not overlap the card edge (needs a matte), the italic serif is a stand-in, there is no licensed analogy footage, and the reference's audio was never heard — the sound design here is this system's own.

---

## Files

```
SKILL.md
scripts/engine.py           core engine and compositor
scripts/components.py       DM thread, portrait tile, end card
scripts/transcribe.py       chunks + pauses + emphasis
scripts/setup_audio.sh      builds the earshot sound kit
scripts/mix.py              voice + cues (+ music) -> final mp4
examples/dm_funnel_edit.py, dm_funnel_cues.json, dm_funnel_edit_plan.json      approved edit 1 (74.8 s)
examples/ai_avatar_edit.py, ai_avatar_cues.json, ai_avatar_edit_plan.json      approved edit 2 (59.1 s)
references/editos_spec.md   the editorial method (operating contract)
references/style_dna.json                                                         the style and its evidence
assets/fonts/               Inter, Crimson Text Italic (SIL Open Font License)
```
