# Brief: add rig / camera / texture rules to palette rNN (Sarath's standing rule, 5 Dec 2026)

Rule: every palette must carry the reference's own character animation rigging, camera motion and textures/overlays as RULES,
measured on the reference, so any new video built from the palette moves and looks the same.

Work only in /mnt/project-files/top10_story_palettes/rNN/ (network mount: trailing slashes, never search the whole /mnt/project-files, re-read ~10 s after writing). Scratch in /tmp/rNN_rules/.
Inputs: rNN/ref/source.mp4 (measure on it: frame diffs, crops, template matching, optical flow, pixel stats), rNN/director/01_DECODE.md, rNN/director/sheets/, rNN/palette.json, rNN/PALETTE.md, and the test report tests/rNN/TEST_REPORT.md (what the test could not build).
Do NOT copy creator characters/logos; rules describe HOW things are built and move, not WHO.

Add three blocks to rNN/palette.json (keep everything else; valid JSON; numbers measured, estimates marked "est"):
1. "character_rig": {
   "applies": true/false (false only if no character/creature/object moves; then say what moves instead),
   "build": "cut-out layers | mesh/bone rig | cel redraw (frame-by-frame) | 3D rig | image-to-video | none",
   "parts": [{"part","pivot","moves":"rotate/translate/scale/swap","range","notes"}],   // head, neck, torso, upper/lower arm, hand, legs, eyes, lids, mouth, hair, props
   "pose_method": "pose-to-pose holds | in-betweened | swaps", "frame_rate":{"unique_fps","on":"ones/twos/threes/mixed"},
   "cycles":[{"name":"walk/blink/breath/idle/talk","period_frames","amplitude"}],
   "acting":{"expression_changes","hold_frames_before_cut","overshoot_pct","squash_stretch"},
   "secondary":["hair follow-through", "tears loop", ...], "prop_attach":"how props are parented", "rig_recipe":"step-by-step to build this rig for a NEW character (from a Flow character sheet)" }
2. "camera_rules": {
   "default":"what the camera does when nothing special happens (e.g. constant slow push 0.1 %/frame)",
   "by_shot_type":[{"shot_type","move","amount","frames","curve_lut_2f":[0,...,1] (measured where possible),"anchor","trigger":"VO word / beat / cut","motion_blur","depth_layers"}],
   "transitions_camera":"what the camera does across cuts (speed carried, whip direction)", "shake":"none / amplitude px / frequency", "forbidden":["moves never used"] }
3. "textures_overlays": {
   "layers":[{"name","type":"grain/paper/halftone/vignette/light leak/dust/scratches/glow/bloom/DOF blur/grade/border/doodle/tape/sticker/scanlines","order":"under|over","blend":"normal/multiply/screen/overlay/add","opacity","size_or_scale","animated":"static / per frame / on twos","measured":"how you measured it"}],
   "grade":{"black_point","white_point","saturation","tint","contrast_curve"}, "per_section":"which layers change by beat", "forbidden":["looks never used"] }
Then add matching sections "Character rig", "Camera rules", "Textures and overlays" to rNN/PALETTE.md (after "Motion principles"), concise, with the numbers.
Validate: python3 -m json.tool rNN/palette.json.
Final reply ≤120 words: build type, 3 key rig facts, 3 key camera rules, main texture layers, anything not measurable.
