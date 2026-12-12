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

## Decisions so far
-

## Done
-

## Next step
-

## How to continue
`tools/wip.sh resume circe-artworld`, read this file, carry on from "Next step". Commands that were used are in "Log".

## Log
- 19:42Z started


## Inputs
- ref/source_full.mp4 (WhatsApp 9:16 reaction clip), ref/source.mp4 = MG panel crop 476x270 (y424-694), 1083 f, 29.97 (24 fps source)
- director/BREAKDOWN.md + timings/S01-S10.md (one row per frame), frames.json, elements.json, audio.json

## Decisions
- Only the bottom MG panel is recreated. 10 sections as in BREAKDOWN.md.
- Waiting on Sarath: content (same art-world concept vs his topic) and scope (S1-S2 test first recommended).
- Flow: no browser tools in the cloud session; generation must run on Sarath's Mac (flowgen.py + ~/.secrets/gemini_key) via Remote Control.

## Next step
Get Sarath's content/scope answer, then write FLOW_PROMPTS.md for S1-S2 and generate on the Mac.
- 19:43Z breakdown + reference crop added; waiting on content/scope decision
