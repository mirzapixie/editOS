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
