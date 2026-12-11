# Brief for each decode worker (rN = r01..r10)

Folder: /mnt/project-files/top10_story_palettes/rN/  (network mount: use trailing slashes, never search the whole /mnt/project-files, re-read a file ~10 s after writing it; only write inside your own rN/ folder)
Inputs: ref/source.mp4 (Pinterest reel), ref/transcript.txt (Whisper; may be junk if the reel is music-only — then read words off the frames), ref/captions.vtt if present.
Framework: /mnt/project-files/EDITING_DIRECTOR_MASTER_PROMPT.md. Example of a finished decode: /mnt/project-files/palette_A_reel1/director/01_DECODE.md.
Tool: python3 -I /mnt/project-files/palette_A_reel1/tools/decode_sheets.py rN/ref/source.mp4 rN/director/sheets/ --step 4  (copy it to /tmp first and run from there; for >60 s videos use --step 8). Extra full-fps sheets around cuts if needed.

## Deliverable 1: rN/director/01_DECODE.md — follow the framework's 01_DECODE template EXACTLY, same sections and order, nothing invented:
1. Source line (pin link given to you, size, fps, frames, duration, audio) · transcript with frames
2. Story shape line (beat grammar)
3. Table `# | Ref frames | Time | Words (ref) | Shots | On screen | Story job` — ALWAYS exactly 10 rows (standing rule 1)
4. Hand-offs table `Seam | Type | What carries over` (9 seams)
5. Rhythm notes (cut timing vs VO, typing speeds, holds, on twos or not)
Measure: fps & unique-frame rate (on twos?), cut list, colours as hex read from pixels (python/PIL on frames), font shapes (x-height, serif/sans, weight, case), camera moves (zoom %, pan) and curves where visible, transitions per seam. Work by numbers.

## Deliverable 2: rN/PALETTE.md + rN/palette.json — the reusable palette (STYLE ONLY)
Name it after the style (e.g. "Kinetic Origin Story", "Flat Fable"), never the creator. Do NOT copy the creator's name, logo, characters, illustrations, brand, CTA/watermark or exact script; examples must be fill-in-the-blank templates with neutral topics.
PALETTE.md sections, in this order:
- Name + one-line description + best use case (which kind of story)
- Story structure: beats with timings (hook → setup → conflict → turning point → resolution → ending/CTA), fill-in-the-blank example per beat (map onto your 10 decoded sections)
- Hook template (first 3 s: visual + text/voice)
- Narration: VO or text-only, tone, pace in WPM (computed from the transcript: words ÷ speech seconds × 60), sentence length (avg words)
- Animation style: 2D/2.5D/3D/kinetic type, line/flat/gradient/textured, detail level
- Character / protagonist treatment
- Scene rhythm: average scene (shot) length in s (measured), how scenes connect
- Motion principles: easing curves, speed, overshoot/bounce, camera moves (zoom/pan/parallax) — with measured numbers
- Typography: font style (closest free Google font), sizes in px on a 1080×1920 frame, in/out animation, word highlighting
- Color palette: primary, secondary, accent, background, text (hex measured), and how color shifts across the story
- Transitions: types and frequency (count per minute)
- Sound design: music type, BPM range (estimate with librosa/onset if available, else say "estimated by ear from onsets"), how music builds, SFX list and where they hit (times)
- Ideal length and aspect ratio
- Do's (3) and Don'ts (3)
palette.json: one object with the SAME fields as snake_case keys:
{ "id","name","description","best_use_case",
  "story_structure":[{"beat","start_s","end_s","share_pct","template","decoded_sections":[n..]}],
  "hook_template":{"visual","text_or_voice","duration_s"},
  "narration":{"mode","tone","wpm","avg_sentence_words","language_register"},
  "animation_style":{"dimension","look","detail_level","frame_rate":{"fps","unique_fps"}},
  "protagonist":{"treatment","notes"},
  "scene_rhythm":{"avg_scene_s","min_scene_s","max_scene_s","connection"},
  "motion":{"easing":[...],"speed","overshoot_pct","camera_moves":[{"type","amount","frames","curve"}]},
  "typography":{"fonts":[{"role","family","weight","case","size_px"}],"in_anim","out_anim","highlight"},
  "colors":{"primary","secondary","accent","background","text","arc":[{"beat","shift"}]},
  "transitions":{"types":[{"type","count"}],"per_minute"},
  "sound":{"music","bpm_range":[a,b],"build","sfx":[{"sfx","hits_on"}]},
  "format":{"ideal_length_s":[a,b],"aspect_ratio","resolution":[1080,1920]},
  "dos":[3],"donts":[3],
  "source":{"rank","pin_url","decoded_from":"rN/director/01_DECODE.md"} }
Validate the JSON parses (python -m json.tool).

## Final reply (to the coordinator, ≤250 words): palette name, one-line description, story type, animation style, measured avg scene length, WPM, length, hook (first 3 s in one line), topic of the reference in one line, anything you could not measure. Do not post anywhere else.
