# Reel DgxmPL6obFi: section-by-section breakdown

Reference: Instagram reel DgxmPL6obFi (podcast clip, creator watermark `@mahincreate`).
**48.5 s, 1455 frames, 1280x720, 30 fps, on twos (53 % repeated frames).** Landscape 16:9 file; the picture sits in a
letterbox, active area y 70-650 (~2.2:1), black bars top and bottom. Only the TV scene (S6, f729-838) fills the full frame.
Sound: **voice (podcast VO) + light music bed + SFX hits on the transitions** (mean -17 dB, peak 0 dB).

Measured with: `fetch_ref.sh` (probe), `decode_sheets.py --step 8` (sheets + `cuts.txt`), full-fps windows around every
transition (`transitions_a/b/c.jpg`), `cam_track.py --method orb --half` (camera), `texture.py` (`tex.json`),
pixel picks for colours, faster-whisper base.en for word frames (`words.txt`).

Files here: `section_sheet.jpg` (4 frames per section), `sheet_00-07.jpg` (every 8th frame), `transitions_*.jpg`
(frame by frame at each seam), `cuts.txt`, `words.txt`, `sections.json`, `tex.json`.

## Overall look (the "style")

- **Three worlds that alternate**: (1) podcast footage, dark red room, red-lit plants, crushed blacks, soft bloom;
  (2) flat **off-white** graphic cards `#FAFAFA` with salmon/red type; (3) flat **black** `#040404` cards with white or red type.
- **Signature transition = 1-3 frame colour-INVERT flash** (negative, teal/cyan cast) at f32, f188-190, f236, f728-730,
  f917-919. Hard cuts everywhere else. No whips, no zoom transitions.
- **Type**: tight grotesk sans (Inter Tight / Satoshi class), negative tracking. Pattern on every caption: a small
  Regular **setup line** typed word by word, then one big Bold/SemiBold **punch word** below it. Words enter with
  **blur + fade + small rise** (~4-6 frames each, on twos).
- **Colours**: punch red `#FA544C` (DEAD, CALLS, KEEP ENDING THEM, THIS WEEK), highlight-box red `#FA6A62`
  (Most Cases, Objections, RESEARCH, EXACT WORDS, lower third), quote salmon `#F4807A` (S2 quotes), white bg `#FAFAFA`,
  black `#040404`, glow caption pinkish white `#D4C4C4` with red bloom.
- **Textures** (`tex.json`): footage sections have film grain ~0.13-0.15 and a halftone/softness score 8-17; graphic
  cards are clean (grain 0.00-0.03). Footage has a soft diffusion/bloom and dark red grade (sat 82-92, luma ~34-41).
  S7 has one black-and-white stretch (f920-973). S6 TV scene has a big diagonal light/shadow sweep over grey.
- **Camera**: footage is never static. Slow digital push-ins (x1.06-1.18 per shot) and a few pull-outs (x0.85),
  ease-out on the push-ins (most of the scale happens in the first quarter of the shot). Numbers per section below.
- Story is a **list of brush-offs -> myth (cold calling is dead) -> this week's promise -> the alternative
  (permission-based) -> the verdict -> the method -> CTA**.

## The 10 sections

| # | Frames | Time | Words (VO) | What happens | Story job |
|---|---|---|---|---|---|
| 1 | 0-34 | 0.00-1.13 | "Because they're only gonna say..." | Podcast close-up, starts tight and settles (drift tx +133 px, no net zoom). Caption left-middle: small "Because they're only" + bold "gonna say", word by word with blur-in. **f32 one-frame INVERT flash**, f33-34 black. SFX hit f2-3 (strongest of the reel). | Stop the scroll |
| 2 | 35-190 | 1.17-6.33 | "Hey, we're already tackling this / We've already got something in for this / We're not interested / This is not a right priority" | White card. Four quoted brush-offs, each: small salmon line types in word by word (~1 word / 4 frames), then the big Bold salmon punch line rises in with blur ("Tackling this", "in for this", "Interested", "Right Priority"). Between quotes the card clears to white for ~4-8 frames. The text block pushes in slowly through the section (tracker x1.53 over the 4 quotes, each quote creeps bigger). Exit: **f188 inverted white card (teal text) -> f189-190 inverted podcast -> f191 normal**. | Hook: the pain he knows |
| 3 | 191-337 | 6.37-11.23 | "There's going to be things that they'll say. Most cases they're stalls, they're not really objections." | Podcast mid shot. Big white quote marks top-left + "There's gonna be things that / **they will say**" (f191-233). **f236 single INVERT frame**, then a red bar wipes open from a thin sliver (f237-240) and "Most" types into the red box `#FA6A62`, box grows with the word ("Most Cases"), "they're stalls" below in white. f280: text clears, "they're not really" + red box grows again -> "Objections". Camera: slow pull-out x0.85 (f237-308), mostly 2nd half. **f309-337 full black hold, 29 frames** (pause before the turn, under VO "...objections"). | Twist: they're stalls, not objections |
| 4 | 338-470 | 11.27-15.67 | "Everybody has been saying cold calling is dead for about a decade now. This week..." | One idea per card, hard cuts on the words. White card f338: "Everybody has been saying" salmon word by word, block pushes in x1.18 (accelerating at the end). "COLD / CALLING / IS" red caps. **f398 hard cut to black: "DEAD" red with an echo/trail** (3-4 scaled ghost copies of DEAD offset left/right, collapsing to one by f405, x1.015 settle). f414-449 black cards white caps "ABOUT A" -> "DECADE" -> "NOW" (one word swap per VO word). **f450 cut to white "THIS WEEK" red caps, shrinking x0.73** over 20 frames (fast ease-out pull-back). SFX hit f339. | Myth + promise |
| 5 | 471-655 | 15.70-21.83 | "Luigi breaks the whole call down from the research before you dial to the exact words when they push back." | White bg, podcast in a **rounded-corner card** (radius ~30 px) pops in at f471 (scale x1.07 over 6 frames, overshoot feel). Lower third red box "Luigi breaks the whole call down" types in word by word (f478-505). f522-566 card **shrinks to a narrow portrait card in the centre** (x0.86 squeeze) to make room. Left: red box "RESEARCH" wipes open letter by letter (f536-560) + "before you dial" black small below, word by word. Right (f608+): red box "EXACT WORDS" + "when they pushback". Labels are timed to the VO words. | Promise / what you'll get |
| 6 | 656-838 | 21.87-27.97 | "There are others out there, like permission based. Do you mind if I have 30 seconds to have a conversation with you?" | Hard cut f656 to full podcast, push-in x1.15 (speeds up in the 3rd quarter). "There are others out there" types left, then red bar wipes in under it -> "PERMISSION BASED" white caps in red box (f712-727). **f728 INVERT -> f729-730 inverted TV scene -> f731 normal.** TV scene: retro CRT TV (wood/grey, knobs right) centre, the podcast playing inside the screen, grey studio floor with a big **diagonal light-and-shadow sweep** moving across, a horizontal red line through the TV (dark/light red dashes = a progress bar). Fills the full 16:9 frame. Above the TV: "Do you mind if I have" types word by word, then "**30 SECONDS**" bold black types letter by letter (f765-800). Text block and TV rise slightly (f808+), then "to have a conversation with you?" types under the TV. Camera: slow pull then push (x0.90 then x1.15 across quarters). | The alternative opener |
| 7 | 839-973 | 27.97-32.43 | "Yes, it works. I've seen it work. I personally am not a fan of that." | Hard cut f839 podcast close (pull-out x0.85). **Text-scramble decode**: random glyphs "X2 ;" -> "Y 'R" -> "YCS" -> "YES" (f840-848, ~1 glyph change every 2 frames), then "IT", "WORKS" stacked left, white bold caps. f888 cut to **wide shot** (punch-in x1.15 in the first 8 frames, ease-out). "I've seen it" small + "**WORK**" huge red-white caps rising from behind the bottom edge (masked by the frame bottom). **f917 INVERT (teal) -> f918-919 invert B&W -> f920-973 black-and-white wide shot**, no text, slow push x1.07 = "I personally am not a fan". SFX hit f922. | Verdict: works, but not for him |
| 8 | 974-1142 | 32.47-38.07 | "The whole purpose of that initial interaction is to create awareness. That's our job. And you can actually qualify in..." | **f974 hard cut back to colour** (biggest SFX hit, f974-975 boom). Podcast close, one long slow push-in for S8+S9 (x1.12 over 11 s, drifting up-left: tx -214, ty -333). **Glow captions**: pinkish-white with red bloom, left side. "The whole purpose of that" small -> "INITIAL / INTERACTION" big caps stacked. Clear, "IS TO CREATE / AWARENESS". f1072 cut to a wider angle, "THAT'S OUT JOB" (sic) bottom-centre big caps. f1096 back to close: "AND YOU CAN ACTUALLY / QUALIFY IN". Each word blur-fades in. | The reframe: awareness, not a pitch |
| 9 | 1143-1301 | 38.10-43.37 | "...during that 3-4 minutes anyway by just asking a few key questions." | Same close shot, push-in continues. "DURING THAT" small + "**3-4 MINUTES**" big with a **blinking text cursor "\|"** after it (typewriter; f1176 shows a scramble "; X  \|" before the digits land). "ANYWAY" small under. f1224 cut, text moves to the **right** side: "BY JUST ASKING A FEW / KEY / QUESTIONS" (KEY first grey, then bright). | The method |
| 10 | 1302-1454 | 43.40-48.50 | "If you're making calls and the same three brush-offs keep ending them, then this one is for you." | **f1302 hard cut to full black**, end card. "If you're making" white small + "CALLS" big red `#FA544C`. Clear, "and the same three brushoffs" white + "KEEP ENDING THEM" red, typed word by word, held f1384-1408. Clear, "Then this one is for you" white medium, word by word, held to the end. Black card drifts a tiny push-in (x1.06). SFX hits f1337, f1413, f1437 on the word lands. | CTA / payoff |

## Seams (hand-offs)

| Seam | Frame | Hand-off |
|---|---|---|
| 1 to 2 | f32-35 | 1 frame INVERT of the podcast (caption stays, turns teal), 2 frames black, cut to white card. SFX hit f2-3 is the reel's open; this seam is silent-ish. |
| 2 to 3 | f188-191 | Last white card inverts (text teal), then 2 frames of the *next* podcast shot inverted, then normal. Invert spans the cut. |
| (inside 3) | f236 | 1 frame INVERT, same shot either side: used as a beat before the red box opens. |
| 3 to 4 | f309-338 | Cut to black, hold 29 frames, hard cut to white (SFX hit f339). |
| 4 internal | f398, f450 | Hard cuts white -> black (DEAD echo) -> white (THIS WEEK). |
| 4 to 5 | f471 | Hard cut from the white THIS WEEK card to the white bg with the rounded podcast card popping in (bg colour carries over). |
| 5 to 6 | f656 | Hard cut, white -> full podcast. |
| 6 internal | f728-731 | INVERT podcast (PERMISSION BASED box teal) -> 2 frames inverted TV scene -> TV scene. |
| 6 to 7 | f839 | Hard cut TV scene -> podcast close; text scramble starts the next frame. |
| 7 internal | f888, f917-920 | Cut to wide; then INVERT -> inverted B&W -> B&W. |
| 7 to 8 | f974 | Hard cut B&W -> colour close, big boom SFX f974-975. |
| 8 to 9 | f1143 | No cut: same shot and push-in continue, only the caption block changes. |
| 9 to 10 | f1302 | Hard cut to black end card. |

## Measured

- **Camera** (orb tracker on the footage, whole-shot scale; graphic cards read the text block scale):
  f0-31 drift x1.00 (tx +133) · f35-187 text push x1.53 · f191-235 x0.98 · f237-308 pull x0.85 · f338-397 x1.18
  (accelerating) · f450-470 THIS WEEK pull x0.73 (ease-out) · f471-477 card pop x1.07 · f478-655 card squeeze x0.88 ·
  f656-727 push x1.15 · f731-838 TV x1.03 (pull then push) · f839-887 pull x0.85 · f888-916 punch-in x1.18 (most in
  the first 8 frames) · f920-973 B&W push x1.07 · f974-1301 long push x1.12 drifting up-left · f1302-1454 x1.06.
  Failed (cuts/flashes): f32, 33, 309, 338, 398, 450, 656, 839, 917, 920, 1302. Footage tracks include the speaker's
  own movement, so treat footage numbers as close, not exact.
- **Colours**: red `#FA544C` · box red `#FA6A62` · quote salmon `#F4807A` · white `#FAFAFA` · black `#040404` ·
  TV floor grey `#9C9C9C` to white · glow caption `#D4C4C4` with red bloom · invert flash = negative with teal/cyan cast.
- **Type**: tight grotesk sans; setup line Regular ~20-24 px (at 720p), punch Bold 45-70 px, DEAD ~110 px. Word
  timing ~1 word per 4-6 frames following the VO; S7 scramble 1 glyph swap per 2 frames; S9 has a typing cursor.
- **Textures** (`tex.json`, grain / halftone): S1 0.14/8.2 · S2 0.00/7.7 · S3 0.13/9.6 · S4 0.03/12.6 · S5 0.02/12.3 ·
  S6 0.13/6.3 (vignette 1.44, light sweep) · S7 0.15/17.0 · S8 0.12/8.5 · S9 0.14/11.3 · S10 0.00/7.6.
  Footage = grain + soft bloom/diffusion + dark red grade; cards clean.
- **Rig**: no character rig. Real podcast footage only (one presenter, 3 camera angles: close, mid, wide).
- **SFX hits** (frame: strength): f2-3 open, f339 (black -> white), f922 (B&W invert), **f974-975 boom (biggest)**,
  f1337, f1413-1414, f1437 (end words). Soft clicks/ticks with the word swaps (f80-f300 range, +14-21 dB).
- **On twos**: animate on even frames.

## Notes for a recreate (when asked)

- Our avatar replaces the podcast footage (no reference face, no `@mahincreate` watermark).
- The TV in S6 = a Flow asset (retro CRT, plain bg) with our footage composited in the screen; light sweep and red
  line are drawn layers.
- Engine split (CLAUDE.md hybrid render): invert flashes, captions, cards, cursor/scramble = HyperFrames/Remotion;
  DEAD echo trail, TV scene light sweep and card morph in S5 = Effects Craft.
