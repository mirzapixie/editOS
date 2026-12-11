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

## v4 TWIN (2026-12-05, cloud) — v3.2 motion on the Flow twin (our own face), renders/suitman_walkin_v4_twin/
- Plate: img/twin/suitman_twin.png (1043×2247, rembg isnet cut of Flow "Man_walking_with_chainsaw_abe7b818" option 1; Gemini
  sparkle watermark dropped by the largest-component filter). Page: **twin.html** (copy of suitman.html v3.2) + **rig/twinwalk.js**
  (copy of suitwalk.js with the twin's joints/hulls/table; exports the same `SuitWalk` API, plus `PY` = pelvis y).
- suitref.js and suitman.html no longer assume pelvis y = 1080 (use `SuitWalk.JP.pelvis[1]` / PY) — old page still works (1080).
- multi.js: new region option `splitFn: [fn per inner joint]` — signed distance (+ = distal) replaces the split plane. Used at the
  ankles (shoeA / shoeB in twin.html): the hem overlaps the shoe and B's shoe collar rises beside the trouser, so no single plane
  separates trouser from shoe. Ankle blend 12 px.
- Twin joints (plate px): pelvis 542,1131 · chest 550,721 · neck 525,394 · head 471,28 · hipA 565,1133 · kneeA 447,1595 ·
  ankleA 305,2090 · toeA 24,2093 · hipB 515,1128 · kneeB 651,1560 · ankleB 912,2002 · toeB 722,2156.
  **Hips cross**: body is turned 3/4 to camera, A (near, forward) thigh axis runs up to the screen-RIGHT hip (checked on thigh
  centre lines + MediaPipe). Lanes A 2223 / B 2172, photo foot A +16 (toe up), B −26 (heel up).
- Occlusion edge between thighs (high-pass): notch (655,1245) → V apex (549,1540); A in front. Jacket/hand/sleeve/tail hem traced
  as HEM polyline; legs keep 40 px hidden trouser under it, never the hand/cuff/tail/left flap.
- Phase table: one gait table for both legs (photo keys A@0 = 104.3/106.0/+16, B@0.5 = 72.5/59.4/−26), hip +14/−17, knee peak ~46.
  cycleReport: swing clearance 47–91 plate px mid-swing.
- Whole-figure edge decontamination (was legs only) → no light rim anywhere on the ball.
- Params: s 0.4425 (figure height 973 px = v3.2 974, ref 972), Xe 608.5 (suit centroid 610.8 vs v3.2 611.2), Ye 1005 (feet on
  v3.2's ground line). Motion, camera, twos, blur, shadow, head flop, exit: unchanged from v3.2.
- Checks: identity pose = plate (only the decontaminated rim differs); sole hulls 100 % ankle-bound; chart_s4_v4_twin.png.
- Cloud render: PW_PKG=/opt/node-tools/node_modules/playwright/package.json CHROME=/usr/bin/google-chrome FFMPEG=/usr/bin/ffmpeg
  STAGE=twin.html node render_local.mjs out --range 4.45,8.9 (clean pass only).

## v4.1 TWIN (2026-12-05) — standing back-lean + lean-back on the beat (Sarath: "he stands leaning back slightly, and at the end leans back on the beat")
- Measured on the reference with ECC (affine) on the upper body, frames vs 3.07 s: rise from 3.21, peak +6.5° at 3.47, dip, settles +5°
  held to the cut. Fit: damped step t0 3.21, wn 14.5, zeta 0.35, A 5°. Ours (same measure): peak +6.4 at 3.47, settles +5.0.
- suitref.js: new optional O.leanP / O.leanC (static back-lean, rad, pelvis / chest; legs keep their world angles so the feet stay planted),
  O.beat {t0, pelvis, chest, wn, zeta} (lean-back step), O.headComp (share of the extra lean the neck takes back). Defaults 0 → v3.2 unchanged.
- twin.html: leanP 0.087 (5°), leanC 0.07 (4°), beat t0 3.16 (render is on twos → 1 frame earlier than the fit), pelvis 0.035 + chest 0.059
  (5.4° set = 5° measured), headComp 0.3.
- Seam fix: leg masks now tuck 6 px under the hand / jacket tail (a 1–3 px see-through line showed under the hand in v4).
- Renders: renders/suitman_walkin_v4.1_twin/ (side-by-side + VO, clean VO, silent, chart_s4_v41_lean.png).

## Sections 4–5 text layer — s45.html (2026-12-05)
Page: `s45.html` = approved twin v4.1 man + text layer + reference exit. Render: `STAGE=s45.html node render_local.mjs out --range 4.45,8.9`.
Font: FreeSans Bold (GNU FreeFont, Helvetica clone) in `fonts/FreeSansBold.ttf`, ink #2e2e2e. Chosen by fitting FreeSans / Liberation / Inter / Inter Display
to the reference glyphs (FreeSans had the lowest error on "every", "cut", "is").
Measured on the reference (540-px frames, ×2 to 1080), all screen px, keys on the twos grid (k/15 s):
- every: 129.4 px, track −4.7, origin (98.7, 407.1). In at 2.133 from (+19, +22), scale 0.963, blur 9 → sharp by 2.333.
- cut: 186.1 px, track −3.7, origin (284.2, 518.7). Hard slam at 2.467 (two frames after VO CUT, like the reference).
- every+cut ride their own zoom-out (not the ball camera) about (568, 824): 1 → 0.879 between 2.60 and 3.133; both cut off at 3.20.
- is: 79.2 px, origin (266.7, 457.7). Fades/rises from +42 px, blurred, 3.267 → settled 3.933.
- a: 88.9 px, origin (764.3, 479.2). In at 3.467 from +19 px → settled 3.867.
- Decision: 152.3 px, track −6, origin (251.9, 575.6), per-letter nudges (tighter after "i"). Typed: D 3.40 faint/low → 3.467 (soft) ·
  e 3.533 · c, i 3.60 · s 3.667 · i 3.733 · o 3.80 · n 3.933; each letter shows one faint/blurred step first.
- Exit (replaces the v4.1 radial zoom-blur): whole-frame push about (560, 954) 1 → 1.068 and Gaussian blur 0 → 18 px over 4.133–4.40,
  = reference 3.933–4.20 moved onto our VO-driven cut at 4.45.
Known difference: our twin's head sits lower/right of the reference man's, so "Decision" reads in full (reference hides "ion" behind his head).
Scratch measurement scripts: /tmp/tw/fit_text.py, fit_anim.py, txtecc.py (cloud, not kept).
