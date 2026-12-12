# Edit job: circe-artworld

Status: in progress
Branch: edit/circe-artworld (draft PR on GitHub)
Started: 2026-12-12T19:42Z by mirzapixie

## The request (person's own words)
ഇനി ഫ്ലോ ഉപയോഗിച്ച് റീക്രിയേറ്റ് ചെയ്യും. (recreate of the WhatsApp art-world motion graphics reel, breakdown in project breakdowns/wa_20261213_0103)

## Style / palette
recreate / new palette: art-world (AI painting music video)

## Inputs (all inside this folder unless a link is given)
-

## Decisions
- Sarath picked: same art-world concept, S1-S2 first (2026-12-13 01:16 IST).
- S1 mark is ours: ink ">_" (reference ident not reused). S2 light ring procedural. S2 stills from Flow (flow/FLOW_PROMPTS.md, jobs_a then jobs_b with hands_fresco as ref).
- Preview renderer: build/render_s1s2.py (PIL, frame = f(reference frame), camera zoom/dx and dup pattern from director/frames.json). Final complex render per the hybrid rule goes through Effects Craft on the Mac.

## Done
- renders/s1s2_standin_v1.mp4 (stand-in images for S2).

## Assets
- 24 Flow S2 stills (Nano Banana, Flow account jamesvoguexx, project "Dec 13 - 01:55"): on the Mac in
  /Users/mirzathaj/editing/flow_jobs/circe-artworld/out (2720x1530 PNG) and jpg_2560/. Sarath chose NOT to push them to GitHub.
  They carry the Gemini sparkle; render_s1s2.py removes it on load (unsparkle).
- Renderer also on mirzapixie/editing-director branch claude/project-thread-m2kp3u: jobs/circe-artworld/build/run_mac.sh renders on the Mac.

## Done (2)
- S1-S2 v1 rendered on the Mac: editing-director-git/jobs/circe-artworld/renders/s1s2_vs_reference_v1.mp4; sparkle removal measured and fixed.

## Next step
Sarath reviews S1-S2 side-by-side; on OK, write S3-S4 Flow prompts (still-life, eye slit, barrage, 3D title, piano) and build.
- 20:59Z S1-S2 v1 rendered on Mac, sparkle fixed; waiting on Sarath review
