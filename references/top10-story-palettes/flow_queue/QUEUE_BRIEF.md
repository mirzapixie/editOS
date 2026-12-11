# Brief: Flow image queue for palette rNN

Write /mnt/project-files/top10_story_palettes/flow_queue/rNN.json (only that file; network mount: re-read ~10 s after writing).
Inputs: tests/rNN/TEST_REPORT.md (Flow asset list), tests/rNN/story.json + stage.html (the story and shots to dress), rNN/palette.json (incl. character_rig, camera_rules, textures_overlays), rNN/PALETTE.md, and a look at rNN/director/sheets/ for the finish level (do NOT describe or copy the creator's characters, logos or exact frames).
Rules: no real person's likeness (historic people = invented look-alike-free generic figures of the era; say "an invented 1930s shopkeeper", never a real name), no brands/logos, no text in images unless the palette bakes text in plates (then give exact short text), 9:16 portrait 1080x1920 (plates wider/taller when the camera pans or zooms: give size), plain flat background for cut-outs (light grey #E0E0E0 or pure green #00FF00 per subject colour, say which) so they cut out cleanly, one consistent character sheet first for any recurring character, then poses that reference it.
Format:
{ "palette":"name", "topic":"...", "style_prefix":"one paragraph prepended to every prompt: medium, lighting, palette hexes, texture, finish (from palette.json)",
  "assets":[{"id":"r01_a01","kind":"plate|cutout|character_sheet|pose|texture","prompt":"...","size":"1080x1920 or WxH","ref_ids":["character sheet id if a pose"],"shots":["shot ids from story/stage"],"rig_use":"how it is rigged/animated per character_rig","priority":1-3}],
  "count":N }
Keep it to what the video needs (8-16 assets). Validate JSON. Reply ≤60 words: count, recurring characters, anything that needs image-to-video instead of a still.
