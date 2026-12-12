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
