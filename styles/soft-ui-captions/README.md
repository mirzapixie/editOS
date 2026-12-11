# Soft UI Captions kit

A 9:16 talking-head edit style: one continuous shot with eased camera pushes, black caption blocks beside and above the head, and light "soft UI" graphics (photo frames, year dial, notification cards, checklist, strike-through, glass orbs, widgets, chart cards, a glass input pill). Sound is SFX only.

`example/gold-showcase__soft-ui-captions__v4.mp4` is the finished example (39.3 s, 1080x1920, 30 fps).

## What is in the kit

| Path | What it is |
|---|---|
| `template/stage/su.html`, `su.js` | The whole edit: camera, captions, graphics. A pure function of time, drawn in a headless browser. |
| `template/stage/assets/fonts/` | Inter (OFL). |
| `template/stage/assets/gold/` | Three example photos for the photo frames (Unsplash License, see `CREDITS.txt`). |
| `template/prep.py` | Clip -> plate frames + `clip.json`. |
| `template/frames.py` | Check frames at chosen times. |
| `template/render.py` | Full render with parallel workers. |
| `template/mix.py` | SFX cue list and mix. |
| `template/build.sh` | All steps in one go. |
| `sfx/` | Only the 32 sounds this edit uses. For use in videos; do not redistribute them as a sound pack. |
| `STYLE.md` | The measured rules of the style: camera curve, zones, timings, sizes, sound map. |

Not included: your footage. The example clip is not in the kit.

## Setup (once)

```bash
python3 -m pip install -r template/requirements.txt
```

```bash
python3 -m playwright install chromium
```

You also need `ffmpeg` on the PATH.

## Make a video

1. Put your clip at `template/footage/source.mp4`. It should be 9:16 with the presenter centred and some empty room above the head.
2. Run the pipeline from `template/`:

```bash
sh build.sh my_video.mp4
```

That runs `prep.py`, `render.py`, `mix.py` and the Instagram encode. To work step by step instead:

```bash
python3 prep.py
```

```bash
python3 frames.py check 0.5 1.6 4.2 7.4 12.5 16.9 23.5 26.5 33.1 36.5
```

Open `check/sheet.png`, fix what is wrong in `stage/su.js`, repeat. Then `python3 render.py 4`, `python3 mix.py`, and the `ffmpeg` line from `build.sh`.

## Adapting it to your clip

The example is timed for a 39.3 s clip. Everything you change lives in `template/stage/su.js` and `template/mix.py`.

| To change | Edit |
|---|---|
| Words and their timing | `BLOCKS` in `su.js`. Each block: zone `A` (beside the head) or `B` (above the head), `pre` / `key` / `post` text with start times `t` / `tk` / `tp`, and `out`. |
| Where the zones sit | `ZONE` in `su.js` (x, y, max width, key font size). Move zone A if your presenter's head is somewhere else. |
| Camera | `CAM` in `su.js`: `[time, scale, shift x, shift y, ease]`. Screen = scale x source + shift. Keep `shift <= 0` and `shift >= -(scale-1) x 1080` (x) or `x 1920` (y), or a black edge shows. |
| Photos | Replace `stage/assets/gold/g1.jpg`, `g2.jpg`, `g3.jpg` (3:4). |
| Card text | The text arrays in `buildGraphics()` in `su.js` (notifications, checklist, widgets, pill). |
| When a graphic appears | The times inside `drawGraphics()` in `su.js`. |
| Sounds | The cue list in `mix.py`. Each cue is `(time, sound, gain dB, align, pan)`. When you move an event in `su.js`, move its cue. |

A shorter or longer clip works as it is: the stage reads the clip length from `clip.json`, the end fade follows it, and events past the end are simply not seen. For a different script, re-time `BLOCKS`, the graphics and the cues.

## Using it with Claude

Give Claude this folder and say: "Use the Soft UI Captions kit on this clip." Ask for a storyboard (one row per caption block or graphic, with times) before any rendering, and approve it first. `STYLE.md` has the rules Claude should keep.

## Licences

- Code and stage: yours to use and change.
- Inter font: SIL Open Font License (`stage/assets/fonts/`).
- Example photos: Unsplash License (`stage/assets/gold/CREDITS.txt`).
- Sounds: `Free SFX (CC0)` are public domain; `Original Synth SFX` are Everskill originals. Use them in videos; do not redistribute them as a pack.
