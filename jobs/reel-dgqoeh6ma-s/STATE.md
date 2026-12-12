# Edit job: reel-dgqoeh6ma-s

Status: in progress
Branch: edit/reel-dgqoeh6ma-s (draft PR on GitHub)
Started: 2026-12-12T14:01Z by mirzapixie

## The request (person's own words)
https://www.instagram.com/reel/DgQoeH6Ma_S — ഈ വീഡിയോ entirely from scratch റീക്രിയേറ്റ് ചെയ്യണം. footage എല്ലാം Pinterest-ൽ നിന്ന്. browser വേണമെങ്കിൽ Brave.

## Style / palette
Recreate: Jobs 'passion' kinetic-caption edit, 1:1 square reference → 1080x1920 9:16 export

## Inputs (all inside this folder unless a link is given)
- ref/source.mp4 (reference, yt-dlp)
- director/sheets/ (every 4th frame), director/BREAKDOWN.md (10 sections + footage list)

## Decisions so far
- 10 sections per BREAKDOWN.md. No cut-outs in this reel; Flow only as fallback for B-roll.
- Footage from Pinterest via Sarath's Brave (Remote Control on Mac, folder /Users/mirzathaj/editing/reel-dgqoeh6ma-s/pinterest).
- Captions/cards = simple → HyperFrames/Remotion.

## Done
- Reference downloaded, decoded, 10-section breakdown
- Pinterest footage collected on the Mac (D5 clips all have burned-in captions: crop/inpaint)
- build/build.py engine (Pillow+ffmpeg) written, tested on placeholders here

## Next step
- Mac (Sarath chose render on Mac, 14:19Z): footage in /Users/mirzathaj/editing/reel-dgqoeh6ma-s/pinterest (39 files, sources.csv). Mac gh account mirzathaj has no access to this repo, so media is not on this branch. Run build/build.py there with assets.json + words.json (VO = pinterest d5_quote_audio_1), check side-by-side, report renders/recreate_v1.mp4.

## How to continue
`tools/wip.sh resume reel-dgqoeh6ma-s`, read this file, carry on from "Next step". Commands that were used are in "Log".

## Log
- 14:01Z started
- 14:03Z reference decoded, 10-section breakdown
- 14:23Z render engine build.py written and tested on placeholders
- 14:25Z handed render to Mac


## invideo build (2026-12-12)
- Project: https://invideo.io/@kansei-763123/jobs-passion-reel-recreate , timeline seq-2.1 (edit), export card seq-3.1.
- build v4 (invideo/build.ts + inputs.json) + glow patch v5 (blurred radial ellipses) + hard/quit 118px patch v6.
- Compare fixes: Oftentimes caption added f375, love (not loved), didn't f574, Who f648, hands mblur only f439-443, glows soft.
- Ref has NO grain (flat card std 0), so no grain overlay. Ref has a music bed; ours has none (no source).
- Known source limits: D5 close-ups tighter than ref (Pinterest clip is cropped), B-roll subjects differ.

## Next step
Send Sarath the export link; on feedback patch single segments in invideo (run_script on seq-2.1). Optional: add a music bed.
- 15:07Z invideo v4-v6 compare fixes, export started
