# Palette test harness
1. Write `story.json` for a NEW topic (not the reference topic) from the palette's beat templates.
2. Write `stage.html`: a 1080x1920 canvas, window.DURATION, window.renderFrame(t) = pure function of t, built ONLY from palette.json values (timings, colours + arc, fonts, motion curves, transitions). Imagery = procedural vector stand-ins (shapes/silhouettes) clearly marked as placeholders where the palette needs Flow assets.
3. Render: `mkdir -p /tmp/run && ln -sf /opt/node22/lib/node_modules /tmp/run/node_modules && cp render.mjs /tmp/run/ && node /tmp/run/render.mjs stage.html /tmp/frames_rNN --fps 30 [--step 2 for on-twos palettes]`
   then `ffmpeg -framerate 30 -i /tmp/frames_rNN/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 test_rNN.mp4` (+ music-free; VO not available here).
4. Measure: `python3 -I measure.py test_rNN.mp4 ../../rNN/palette.json story.json measure.json`
5. Contact sheet: ffmpeg fps=2 tile -> sheet.jpg ; look at it.
