# Kit test — fresh idea through the retro-collage pack (2026-12-05)

Idea: "The hook collector": an editor sits on 512 saved hooks and keeps testing while everyone chases trends.
Script `films/hooks/script.txt`, slots `films/hooks/idea.json`, nothing else written by hand.

| Step | Result |
|---|---|
| Identity check (engine refactor vs original v3 build, 26 frames) | same frames (mean pixel diff 1–3.5/255 = grain noise only) |
| Aligner on the real v3 ElevenLabs VO vs its hand-set hits (58 cues) | median 0.09 s, mean 0.11 s, 6 cues > 0.25 s |
| Render 1 | 33/33 wow moments present; S9 "sitting / lid lift" was rushed (the VO said it in 1.1 s) |
| Fix | compile_spec now prints SQUEEZE warnings; script line lengthened ("on all those hooks") |
| Render 2 | 33/33 wow moments match v3 at the same cue (cue_sheet), 42.4 s, 30 fps, 1080×1920 |

Kept automatically: character neck rig + nods on stressed words, S5 walk, S4 parallax, S6 hands, every camera
key, motion blur, paper fibre + grain + dust + light + vignette, no caption pill, editOS CTA.

Known limits:
- Props stay the editor library (film strips, SSD stack, VIEWS stamp). A topic far from editing needs new Flow props (ASSETS.md).
- Test VO is the offline Kokoro voice; the final film uses the ElevenLabs house voice + align_vo.py.
- Numbers in S2 and S8 are 3 digits; S4 counts 1–3 years; S9 high/sitting take exactly 3 lines.
