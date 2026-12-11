# Style pack: canvas-oneshot (editOS motion graphics), from the editOS canvas one-shot v4

Give it a topic, get a new film in the editOS canvas look: the same approved sections (camera keys, measured curves,
ball, pills, cursor, search bar, cut-out cards, CTA reveal), **played in a new order every time**, with your words
and your pictures. Status: **draft until Sarath ticks it** after a fresh-topic test.

## Production-ready rules (Sarath, 2026-12-06): built into the code, not just written down
| Rule | Where the kit enforces it |
|---|---|
| **One continuous canvas.** No visible cut, lag or static frame between sections. | `blocks.js` JOIN: at every join both sections are drawn side by side on the same canvas and the camera travels from one to the other in one whip (C_JOIN, 12 frames) or crashes through (zoom). |
| **Each scene hands its camera move into the next, like the reference.** | `blocks.json` entry / exit per block (measured from each block's own first and last move). `shuffle.py` only allows a join where exit == next entry, the next entry is `any` or a crash `zoom`, or the outgoing block has no exit of its own (`free`, it takes the next entry). In v4 every join follows this rule. |
| **A section only shows its own animation.** Anything that is really the start of the next section plays only when that section follows. | `solo1` / `with` in `blocks.js`: s2's three cards turning into photos belong to s3, so s2 ends at 4.78 unless s3 is next. Check every new block's last 0.6 s for this before adding it. |
| **No lag or frozen hold.** | `compile_spec.py`: a lead-in or exit gets 100–125 % of its house time; too little room opens a VO pause between lines, too much room cuts VO silence. |
| **One theme and one colour for the whole video.** | `shuffle.py` picks one theme per film (default black-gold, which matches the dark s4 world and the CTA). `--theme goldwhite` drops s4 so nothing black appears in a white film. Themes never rotate inside a video or automatically between videos. |
| **Beats fit the topic's storyboard, with the reference's wonder movement.** | Story rules in `shuffle.py` (opener, problem before answer, s9b→s10 pair); the script is written block by block on the skeleton it prints, and every block keeps its v4 moves. |

## How it stays the same quality
Every block is one approved section of v4, drawn by its untouched `shotN()` code in the v4 clock ("house time").
Nothing is simplified or re-animated. Only three things change per film:
1. **Words**: every on-screen word is a slot (`TX(key)`); long words shrink to stay inside the measured box, never re-layout.
2. **Pictures**: every photo / cut-out is a slot (`idea.json img_src`).
3. **Time**: each cue lands on its VO word. After a cue the move plays 1:1 (v4 frame count); spare time goes into the hold.
   A block's lead-in and exit always play 1:1; if the VO runs on too soon, `compile_spec.py` opens a pause in the VO
   between lines (never mid-sentence).

## How films stay different
`tools/shuffle.py` draws a new block order per topic (seeded by the topic) and scores 4000 candidates against every
film in `films/HISTORY.json` (and v4 itself): different opener, few shared neighbour pairs, blocks in new positions.
and it flips the gold theme from the last film (black-gold ↔ gold-white). It can also drop blocks (`--n`).
Story rules: CTA is always last; the opener must be an "open" block; the answer block (s7) comes after a problem or
claim; s9b ("Not one that just X") is always followed by s10 ("but one that A, B, C"); the dark world (s4) never sits
right before the CTA; every join must connect (rules above).


## The deck (12 blocks)
| Block | v4 section | Role | Wow moment | Slots |
|---|---|---|---|---|
| s1 | 1 | setting | reel globe, slit opens, 7 phones pop and shake, hero wipes in | 5 small words + hero; 9 photos (reel, band, phones) |
| s2 | 2 | claim | gold card wall slides in, pull-back ×3.5, giant condensed hero, second hero; 3 cards turn into photos | 5 small words + 2 heroes; 3 photos |
| s3 | 3 | punch | photo trio converges, serif hero on a gold block wipe, whip down | hero + phrase; 3 photos |
| s4 | 4 | method | dark world: ball lands on 3 bars → word chips, 4 emoji pop from the ball, serif hero | title, 3 chips, hero, phrase; glyph words |
| s5 | 5 | method | full-bleed B&W photo shrinks to a card, swaps on the beat, mind map chip → whip down a line → second chip + dashed select box | hero, 2 chips, 2 words; 4 photos |
| s6 | 6 | problem | gold pill slides in, pull-back ×0.4 through depth pills, whip up | pill, 3 words |
| s7 | 7 | answer | serif "Answer?" + gold block, crash zoom, whip, button collapses into a cursor that clicks the second hero | 7 words |
| s8 | 8 | proof | collage pans in, two rotated condensed words, whip, big head + photo card cutting on the words, giant hero rises | 2 sideways words, head, 5 words, hero; 10 photos |
| s9a | 9a | need | search bar crash zoom, query types in, camera follows the caret, wraps, pulls out | query line 1 + line 2 |
| s9b | 9b | negation | two lines land on the beat, push in onto the gold hero | 4 words + hero |
| s10 | 10a–c | list | three cut-out collage cards crash in from the camera and recede into depth | 3 verbs; 3 cut-out PNGs |
| cta | 10d–e | cta | glyph wall, wordmark pops, EditOS reveal (light, neon, rays, slashes), tagline | tagline (brand, normally fixed) |
The v4 line of every block, its cue tags and slot limits are in `tools/blocks.json`; `shuffle.py` prints them as the
script skeleton.

## Themes
One per film: `gold` (black-gold, default) or `goldwhite` (gold + white, s4 left out). See `brand/THEMES.md`.

## Files
- `engine/stage.html`: the v4 engine (`stage_full.html`) with slots; `engine/kit.js` slot + fit helpers; `engine/blocks.js` the block player (warp, seams).
- `tools/`: `shuffle.py`, `blocks.json`, `vo_tts.py` / `align_vo.py` (same as retro-collage), `compile_spec.py`, `prep_assets.py`.
- `films/<job>/`: `order.json`, `script.txt`, `idea.json`, `src/` (Flow images), `img/`, `vo/`, `spec.js`, `vo_film.wav`, `timeline.txt`.
- Missing fonts fall back to Archivo Black: Clash Display (s1 hero) and Loverine are not in the cloud copy yet.
