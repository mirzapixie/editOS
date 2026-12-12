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

## Blocker
- Mac has no ~/.secrets/gemini_key and Flow in the app browser is signed out. Sarath to add the key or sign in.

## Next step
When Flow works: on the Mac run flow_jobs/circe-artworld: flowgen.py jobs_a.json, pick s2_hands_fresco, flowgen.py jobs_b.json; copy chosen *_opt1.png into assets/flow/, re-run build/render_s1s2.py, side-by-side vs ref f0-119.
- 19:49Z S1-S2 stand-in build + Flow prompts; blocked on Gemini key / Flow sign-in
