# 04 · B-ROLL: editOS sections 5–10

Source rule (job rule 3): Pinterest via `pinterest-dl` first; if nothing matches, a Google Flow look-alike. Every
asset used goes into `pinterest/USED.txt`. No borders or white frames on photos (job rule 4). Never the reference's
footage, faces, brands or client logos.

| Slot | Section / ref frames | Reference shows | Job | Shape + treatment | Our brief | Search terms | State |
|---|---|---|---|---|---|---|---|
| B5-1 | 5a f268–f283 | B&W concert crowd, phones up, stage light | energy, "experience" | full-bleed → rounded card; B&W, crushed blacks, grain | B&W editor from behind, in a dark suite, timeline on 2 monitors | "dark editing room black and white", "video editor night monitors" | todo |
| B5-2 | 5a f284–f291 | B&W stage backdrop with a tour title | the event itself | inside the card | B&W close-up of a timeline full of clips on a monitor | "premiere pro timeline closeup monochrome" | todo |
| B5-3 | 5a f292–f304 | B&W person in a cap, hand up | a face, emotion | inside the card | B&W editor's face lit by the screen, headphones | "editor headphones screen light portrait" | todo |
| B8-1 | 8a top tile | car detail (video) | bold, premium | large rounded tile, colour, playing | cinema camera / lens close-up, moving | "cinema camera closeup video", Flow fallback | todo |
| B8-2…5 | 8a 2×2 tiles | people, fire, fashion, pool jump (videos, 2 cuts each) | variety, speed | small rounded tiles, warm colour | fast b-roll: clapper snap, gimbal run, skate trick, colour-grading wheel | "clapperboard slow motion", "gimbal running shot", "skateboard trick cinematic" | todo |
| B8-6…8 | 8b landscape card | woman at a golden restaurant, woman by a pool (3 clips) | stop-and-stay: people captivated | landscape rounded card, warm cinematic grade | 3 clips of people stopping to watch a screen / phone, warm light | "woman watching phone cinematic warm", "audience watching screen golden light" | todo |
| B10-1 | 10a | B&W man thinking, hand on chin | THINKS | cut-out, white sticker edge, B&W | B&W man or woman thinking, looking up, glasses | "man thinking hand chin isolated black and white" | todo |
| B10-2 | 10b | B&W man stacking bricks | BUILDS | cut-out | B&W person stacking blocks / clips (timeline blocks) | "man stacking blocks isolated" | todo |
| B10-3 | 10c | B&W delivery man with box | DELIVERS | cut-out | B&W person handing over a box / hard drive | "delivery man holding box isolated" | todo |
| B10-4 | 10d | wall of real client logos (Sony, CRED, MINI …) | social proof | ~15 % alpha grid | **generic** icon marks (camera, clapper, waveform, film strip, play) in grey, not real brands | drawn in code | todo |
| T1 | 10a–c | torn paper: red grid, blue halftone, yellow dots, dark with sketch | collage texture | torn edges, paper grain | same family, our own scans or Pinterest textures | "torn paper texture png halftone" | todo |

Cut-outs: `npx hyperframes remove-background` (or rembg), then a 10 px white stroke + soft shadow in the engine.
