# Cut-out motion graphics (editOS): give it a topic, get a finished short

A 9:16, 30 fps cut-out collage short with a rigged twin character, paper props, kinetic type, film texture and the
editOS ending. It is built from two approved films (retro editOS v3 + storytelling v1), cut into **16 beats**. Every new
topic gets its own **shuffled** beat order, so no two videos look alike, while every beat keeps its wonder movement.

Demos: `demos/sound_is_half_the_picture.mp4` (seed 11) · `demos/the_first_three_seconds.mp4` (seed 12).

## Production-ready rules (every video must pass all four)
1. **Connected camera:** every scene hands its camera move into the next, like the reference. No visible cut, lag,
   blank or static frame between beats.
2. **Shuffled beats still connect:** whatever order the seed picks, each handoff flows.
3. **One theme, one colour:** one theme per video, one accent colour. Never mix themes.
4. **Fits the storyboard:** beats are picked by the role of each storyboard scene and keep their source movement.

## Make a new video (about 15 minutes of work, then render)
1. **Storyboard → roles.** Write the topic as 6–8 scenes and give each a role:
   `hook · number · compare · twist · action · contrast · proof · payoff · tension · statement · feeling · cta`
   (the last scene is always `cta`).
2. **film.json** in `films/<name>/`:
   ```json
   {"title": "My topic", "seed": 21, "theme": "paper-red", "roles": ["hook","number","statement","twist","action","feeling","cta"]}
   ```
   Themes: `paper-red`, `night-gold`, `blueprint` (`themes/themes.json`). Change the seed for a different order.
3. **Plan:** `python3 tools/compose.py plan films/<name>/film.json` → `plan.md` lists the beats picked, each with its
   cue tags, text slots, image slots and the original line as an example.
4. **Script:** `films/<name>/script.txt`, one line per beat, cue tags right before the word they should hit
   (`{s8_flip}sixty`, `{st_tvman.story}story`). Put the on-screen words in film.json `slots` and new PNGs in `img`.
5. **PNGs:** make them in Google Flow, screenshot the full-size image pixel-exact, then
   `python3 tools/prep_png.py in.jpg out.png --cut` (removes the Flow watermark + background). Twin characters only,
   never a real person's face. No text, logos or brands in props.
6. **VO:** `python3 -I tools/vo_tts.py films/<name>/script.txt films/<name>/vo` (draft voice with exact word times).
   For a real voice take, replace `vo/vo.wav` and run `tools/align_vo.py` to move the word times onto it.
7. **Build + render:**
   ```
   python3 tools/compose.py build films/<name>/film.json --record
   node engine/render_plan.mjs films/<name>/render.json films/<name>/video_silent.mp4
   ffmpeg -i films/<name>/video_silent.mp4 -i films/<name>/vo/vo.wav -filter_complex "[1:a]apad,loudnorm=I=-16:TP=-1.5[a]" \
          -map 0:v -map "[a]" -c:v copy -c:a aac -shortest films/<name>/final.mp4
   ```
   `--record` adds the plan to `library/history.json`, so the next video moves away from it.
8. **Check before delivery:** a frame strip around every cut (−3, −1, +1, +3, +6 frames) and a contact sheet of the whole
   film. Every cut must land moving, in one palette, with no blank frame.

## What is inside
| Folder | What |
|---|---|
| `library/beats.json` | the 16 beats: source range, hits, roles, world, wow moment, slots |
| `engine/retro/` | retro v3 engine (10 beats, cue time-warp, text + image slots) |
| `engine/story/` | storytelling v1 pages (WebGL mesh rig, slots via `slots.js`) |
| `engine/render_plan.mjs` | renders any plan in one pass: beat time-warp, camera carry at every cut, theme LUT |
| `tools/compose.py` | seeded shuffle + build (rules: no repeat, no same world twice in a row, ≤2 beats in a row from one engine, least like earlier videos) |
| `tools/theme_lut.py`, `themes/` | one theme, one colour |
| `tools/prep_png.py` | Flow screenshot → clean cut-out |
| `assets/`, `films/`, `demos/` | sample cut-outs, the two test films, the demo videos |

Needs: Python 3 (numpy, Pillow, opencv-python-headless, rembg, kokoro-onnx, soundfile), Node 22 + Playwright, Google
Chrome, ffmpeg. Kokoro models (`kokoro.onnx`, `voices.bin`) from the kokoro-onnx GitHub releases. Details of every
locked layer and timing rule: `STYLE.md`.
