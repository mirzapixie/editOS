# Suit-man rig — hand-off (2026-12-04)

Project: Pinterest pin "Editing is Storytelling!!!!" recreated as an editOS piece, 10 sections, each approved one by one,
each section matching into the next (Sarath's standing rule). Reply to Sarath in Malayalam, technical terms in English.
Shot list: ../00_SHOTLIST_prelim.md (in the project-files copy). VO: audio/vo_v1_elevenlabs_jon.mp3. Hero words:
CUT ≈ 2.40 s, DECISION ≈ 3.35, FRAME ≈ 4.85, STORY ≈ 5.90, SKILL ≈ 8.40, FEELING ≈ 9.75, "Edited on editOS" 10.83–12.62.

## Files
- rig/rig.js — engine: skeleton, solve, buildPart, skin, gl (WebGL2), ik2, alphaOf, drawRigOverlay, smooth.
- rig/multi.js — one photo plate → mesh skinned to chains. `build(sk, plate, regions, cell, cellMask)`.
  NEW: region option `plane:true` + `split:['bis'|'in'|'out', …]` — joint membership by split planes instead of arc length
  (use 'in' at the ankle so the trouser hem stays with the shin and the whole shoe, heel included, goes with the foot).
  Root blend: `root:{bone:'pelvis', width:170, from:0}` (only for segment 0).
- rig/walk.js — side-view walk planner (test character). rig_demo.html / rig_sheet.html — test character demo.
- suitman.html — CURRENT suit-man page (old version: one shared leg mesh + IK → legs cross, knees flip, stretched
  triangles between the legs). Must be rewritten as below.
- render_local.mjs — `STAGE=suitman.html node render_local.mjs outDir [--frames 1.2,1.5] [--range a,b] [--nomb]`
  (Playwright + Chrome, 1080×1920 @30). On the Mac change executablePath / ffmpeg paths if needed.
- cutout_prep.py — rembg + MediaPipe joints for new Flow cut-outs.

## Suit man (img/suit/suit.png, 926×2185) — marked joints (plate px)
pelvis 500,1080 · chest 537,700 · neck 542,392 · head 509,30
hipA 432,1118 · kneeA 440,1559 · ankleA 276,2038 · toeA 17,2113   (A = screen-left leg, forward, heel strike, FAR, z=1)
hipB 573,1118 · kneeB 583,1507 · ankleB 781,1914 · toeB 624,2057   (B = screen-right leg, trailing, heel up, NEAR, z=2)
Body z=3 (chainsaw on shoulder + hand in pocket stay with the body).

Sole bottom hulls (for "lowest point" foot lock), lanes = lowest y in the photo:
- A: (24,2082)(42,2097)(74,2115)(103,2128)(124,2136)(151,2145)(171,2150)(187,2153)(250,2159)(274,2161)(290,2161)(314,2158)(329,2155)(342,2149)(345,2143)  lane 2161
  Photo foot angle vs flat: +6.5° (toe up, heel strike). Flat contact = heel ≈(290,2161) + ball ≈(150,2145).
- B: (581,2058)(591,2067)(612,2071)(627,2072)(664,2072)(690,2070)(711,2067)(730,2062)(854,2008)(866,2002)(879,1989)  lane 2072
  Photo foot angle vs flat: −17° (heel raised, push-off).

## Rewrite plan for suitman.html
1. THREE meshes from the same plate (no shared leg mesh → no bridging triangles):
   - body (z=3): cellMask = y<1140 || (x<368&&y<1142) || (x>545&&x<620&&y<1165) || (x>612&&y<1192)
     chain pelvis→chest→neck→head, blend [110,34]. Check the right jacket hem: the cut at x>612 should follow the real
     jacket bottom edge (crop 520–760 × 1080–1240) so no straight cut crosses trouser fabric.
   - legA (z=1): y>1100 && dA−dB < m(y);  legB (z=2): y>1100 && dB−dA < m(y)
     dA/dB = distance to each leg's polyline; m(y) = 110·clamp(1−(y−1100)/240) + 6 (crotch duplicated in both legs).
     Legs keep the hidden trouser under the jacket (no gaps when the thigh moves). Regions: plane:true,
     split ['bis','in'], blend [50,22], root {bone:'pelvis', width:170, from:0}.
   - draw order [legA, legB, body].
2. FK walk with phase tables (world degrees, 90 = straight down, >90 = toward −x = forward; he walks LEFT).
   Leg phase p: A = φ, B = φ+0.5. φ=0 is exactly the photo (A heel strike 88.96/108.9/+6.5, B push-off 88.53/64.05/−17).
   Starting table (tune after looking at frames):
     p     thigh  shin   foot(+ = toe up)
     0.00  88.96  108.9  +6.5
     0.10  90.5   100     0
     0.25  91     89      0
     0.40  90     74     −4
     0.50  88.53  64.05  −17
     0.60  93     56     −32
     0.70  100    62     −22
     0.80  104    80     −4
     0.90  98     102    +8
   Periodic Catmull-Rom between keys. Local r: hip = Δthigh − lean, knee = Δshin − Δthigh, ankle = Δfoot − Δshin,
   Δfoot = (foot(p) − photoFoot) in rad (+ = toe up = +r for a left-pointing foot).
3. Phase easing so the walk stops exactly in the photo stride: ω = 1/(2·Ts); F(τ)=ω(τ−D/2) for τ≥D, ωτ²/(2D) for τ<D;
   φ(t) = 0 − F(max(0, tL−t)). Land tL on CUT ≈ 2.40 s.
4. Foot lock (simulate at 240 Hz at init): pose with root at 0 → sole hull points of each foot (via S[ankle]);
   req_k = laneW_k − maxY_k, laneW = Ye + (lane−1080)·s; root y = min_k req_k. Root x locked to the lowest sole point of
   the touching foot; re-anchor (keep current world x) whenever the touching foot or its lowest point changes.
   Then shift x so the final pelvis = Xe. Check x(0) is off-screen right.
   Pass 1 without lean → x(t) → acceleration; pass 2 with springs (lean forward on the stop = negative r, head nod lag,
   chest rock 0.015·sin(2πφ) while walking, breathing + tiny head sway when holding).
5. Verify with rig-view close-ups of the legs (crop ~300–1000 × 900–1720) mid-walk + final hold: no crossing, no
   stretched triangles, swing foot never below its lane (≥ ~25 plate px clearance), final frame = photo.
   Then render rig-view + clean pass video, wireColor back to subtle, and show Sarath.

Old page params: s 0.53, Xe 560, Ye 1105, Ts 0.34, background grey radial + yellow ball (cx 600, cy 1080, R 330),
PASS 3.6 (rig view then clean), 6-sample motion blur, soft ground shadow.

## v2 DONE (2026-12-05, Mac) — suitman.html rewritten, video in ../renders/suitman_walkin_v2/
- **Correction to the joint notes above: A is the NEAR leg, B the FAR leg.** High-pass + shadow check on the plate: the
  thighs' occlusion edge runs (605,1320) → (520,1575) (V apex), A's side is lit, B's side is in shadow; B's lane is also higher
  in frame. Draw order is now [legB, legA, body]. B keeps a hidden thigh band behind A (capsule r 100 around hipB→kneeB +
  r 88 around kneeB→ankleB) so it reads as a thigh when it swings ahead of A.
- Cuts are pixel-exact **mask textures** (rig.js: uMask/uHasMask; mesh.mask = plate-sized canvas), mesh cells only need to
  cover them (dilated cellMask). No 9-px staircase on any cut. (multi.js also supports per-vertex `feather`, unused now.)
- Plate edge decontamination on the legs (y > 1100): the photo's 2-px opaque light rim is recoloured from the cloth inside,
  otherwise it shows as a light line when one leg passes over the other.
- Walk planner moved to **rig/suitwalk.js** (pure maths, runs in node for tuning). Per-leg FK phase tables (legs are
  foreshortened differently: A 441/506, B 389/452 px) tuned by an optimiser: speed ±5 %, swing clearance B ≈ 40 plate px but
  A only ≈ 19 (target was 25; A's leg is longer in the photo), heel comes down cleanly, no backward foot kick, knee never past the photo.
  Photo keys fixed: A@p0 and B@p0.5. Foot lock = per-foot anchors with a 10-px double-support cross-fade + 10 ms smoothing
  of root x (removes the hand-over kink). Measured foot drift while a sole point touches: ≤ 1.1 world px.
- OPEN QUESTION: the diagonal crease that ends in A's shin starts at the right side pocket, so A may really hang from the
  pocket-side hip (hip x positions swapped). Not needed for v2 (the pocket band holds in every frame), revisit if Sarath
  wants bigger strides.
- Params: s 0.53, Xe 560, Ye 1105, Ts 0.34, tL 2.40 (CUT), D 0.20 decel, PASS 3.6. He enters frame ≈ 1.3 s.
  Lean: pelvis −0.035 rad while walking only (both soles stay planted on the hold); stop inertia in the chest spring
  (peak ≈ −3.9°); neck keeps the head level, late. Breathing 2.4 s / sway 1.2 s periods → both zero on the last frame.
- Checks: `node check_suitman.mjs <out> --closeups 1.75,1.90,2.30,3.50` → walk numbers, identity-pose diff vs plate
  (only resampling noise), sole-hull points 100 % ankle-bound, rig + clean leg close-ups.
- Renderer on the Mac: Playwright from kits/cutout-explainer-reel/node_modules (bundled Chromium, no Chrome installed),
  ffmpeg ~/.local/bin/ffmpeg; override with PW_PKG / CHROME / FFMPEG env vars.
- Output: renders/suitman_walkin_v2/suitman_walkin_v2_silent.mp4 and _vo.mp4 (VO under the clean pass, CUT at 3.6+2.4 s).
- Next (after Sarath approves): TV-head man.

## v3 (2026-12-05) — reference-timed entry (Sarath: "match the reference timing and style")
- Reference measured in the browser (pin not downloaded): analysis/ref_s4_walkin.json, chart analysis/chart_s4_walkin_ref_vs_ours.png
  (script analysis/chart_s4.py). The reference is NOT a walk: a fast cut-out slide ≈1550 px/s, one step, hard brake into the
  stride, camera pull-out 1.32 → 1.0 after the landing.
- rig/suitref.js = v3 plan (measured screen-x and ball-size curves, monotone cubic; x converted through the camera;
  one-step phase, lean BACK ≈5° while fast, no stop-lean, still hold). suitman.html now uses SuitRef; v2 planner
  (rig/suitwalk.js makePlan) is still there. Our time = reference time − 0.22 s ("cut" on VO CUT 2.40).
- Page: PASS 4.45 (clean pass ends on the hard cut at "Every FRAME"), on twos (15 fps animation in a 30 fps file),
  12-sample full-frame shutter only while he moves, shadow fades in 2.64–2.90, zoom-blur exit 4.38–4.45.
- Renders: renders/suitman_walkin_v3/ (silent, _vo, suitman_v3_vs_reference.mp4 side-by-side, chart).
- Section 3 must end on the zoomed-in framing (camera scale 1.32 about (600, 959)) so it matches into this section.
- v3.1 (Sarath chose "reference size"): s 0.53 → 0.456, Xe 600, Ye 1161 (feet stay on the same ground relative to the ball).
  Held man height 966 px vs reference 972. Position curve within ~15 px of the reference, camera unchanged.
  Renders: renders/suitman_walkin_v3.1/ (+ chart _v3.1 and side-by-side). Open: the reference frames ball + man ~165 px
  higher (ball centre y 914 vs our 1080); not changed.
- v3.2 (Sarath chose "reference position"): ball + man moved up 166 px together — ballY 914 (O.ballY, BG ball now reads O),
  Ye 995. Measured: ball centre 913 (ref 914), man height 963 (ref 972), x within ~13 px. Renders: renders/suitman_walkin_v3.2/.

## FULL FILM v1 (2026-12-05) — all 10 sections + editOS CTA, renders/storytelling_editos_v1/
Sarath: "do all 10 sections at the S4–S5 perfection, no approval questions". One page per part, each renders on its own;
film = concat of 5 part renders + VO (13.2 s, 396 frames, 1080×1920 @30).
Render: `NOLABEL=1 STAGE=<page> node render_local.mjs <out> --range a,b` (NOLABEL hides the debug label).

| part | page | film frames | --range |
|---|---|---|---|
| S1–S3 statue card | s123.html | g0–61 | 0,2.0666667 |
| S4–S5 ball + suit man | s45.html | g62–133 | 6.5333333,8.9333333 (page time = 4.45 + film time) |
| S6–S8 TV man | s678.html | g134–203 | 4.4666667,6.8 |
| S9–S10 computer + heart | s910.html | g204–319 | 6.8,10.6666667 |
| editOS CTA | cta.html | g320–395 | 10.6666667,13.2 |

Then: ffmpeg concat → _silent.mp4, mux audio/vo_v1_elevenlabs_jon.mp3 (-t 13.2).
Shared look: canvas = ref px ×1.5 (KC); lens vignette L = clamp(263.4 − 85.5·r^1.162, 141, 252), r = |p − (374.7, 642.5)|/490 (ref px),
applied as a final screen-space multiply in every page (s45 now too: its old warm radial backdrop was replaced, ball/man untouched).
Everything animates on twos. Each page maps film frames to reference frames with a TMAP (retimed to the VO words).
- s123: per-layer camera tables (square SQK / statue STK / type TXK) fitted to the reference, CAMK tail f44–66.
- s45: POP blob (superellipse) f66–71 hand-off from S3, then the approved v4.1 twin walk-in + text.
- s678: yellow panel = multiply + small normal lift; man rises out of white fog; hard cut at f166 to the closer S8 framing;
  exit f206–213 = whip pan left (EXPAN, measured on 'Story' + TR bracket) + blur, panel off at f210, man/brackets/paragraph off at f212.
  Paragraph text is our own editOS copy (not the reference's).
- s910: computer slides in from bottom-right (continues the whip pan), doodle limbs, word build "Editing is more than a SKILL",
  push-in about (1160,690), blur out; heart settles, "Its a feeling" + tapered underline.
- cta.html: brand kit cta_anim.js (kit/), shot14 frames 952→1044 stretched over g320–395. Never hand-draw the logo.
  The reference creator's sign-off (ref f≥310) is not copied.
Known approximations: twin assets differ from the reference (statue, TV man, computer proportions); S9 per-word drift = one camera.
