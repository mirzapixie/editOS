---
name: camera-motion
description: Camera moves, camera glides, easing curves and depth/layering rules from our editOS videos, as exact values and code. Use when building or fixing camera work, parallax or layer order in any HTML/Canvas/DOM animation, especially SaaS UI promos.
---

# Camera motion & layering (standalone)

Measured from the editOS one-shot (1080×1920, 30 fps) and the retro editOS film. Works for any SaaS UI scene:
dashboards, cards, search bars, cursors, pills, charts. Numbers are tested in shipped videos: use them as-is first,
tweak only after you see a render.

## 1. The five laws (why SaaS camera usually looks wrong)
1. **One world, one camera.** Put every UI element in ONE big world (a canvas or a `div`) at fixed world
   coordinates. Never animate each element's position to fake a camera; move the camera. Things that must stay
   put on screen (captions, logo bug, VO words) live in a separate **screen layer** that the camera never touches.
2. **Frame = pure function of t.** `render(t)` draws everything from `t` alone (no `requestAnimationFrame`
   deltas, no state). That makes scrubbing, motion blur and frame-exact export possible.
3. **Every move has a cause.** A VO word, a click, a card landing, the camera arriving. Key the move so the
   *hit* (the end of the fast part) lands on that word's onset, not the start of the move.
4. **The camera never fully stops** while a world is on screen: after a move, keep a slow glide (Section 4).
   A dead-still frame reads as a screenshot.
5. **Depth = different speeds + blur.** Layers at different depth scale/move at different rates and get blur by
   distance from the focus plane. Same speed everywhere = flat.

## 2. Camera transform (zoom about a point)
Camera state = `[s, cx, cy]`: scale, and the world point that sits at the screen centre.
```js
const W = 1080, H = 1920;
// screen = (world - (cx,cy)) * s + (W/2, H/2)
function camera(ctx, s, cx, cy) { ctx.translate(W/2, H/2); ctx.scale(s, s); ctx.translate(-cx, -cy); }
// zoom about an arbitrary screen anchor instead of the centre:
function zoomAbout(ctx, s, ax, ay) { ctx.translate(ax, ay); ctx.scale(s, s); ctx.translate(-ax, -ay); }
```
Order is always **translate(target) → scale → translate(-anchor)**. Getting this order wrong is the #1 cause of
"the zoom drifts sideways".

DOM / CSS version (same maths):
```css
.world { position:absolute; left:0; top:0; transform-origin:0 0; will-change:transform; }
```
```js
world.style.transform = `translate(${W/2}px,${H/2}px) scale(${s}) translate(${-cx}px,${-cy}px)`;
```
Keep line widths and shadows constant on screen by dividing by `s` (`lineWidth = 3.4 / s`) or multiplying
shadow blur by `s` when it should zoom with the world (`shadowBlur = 30 * s`).

Camera paths are **keyframes**, not tweens per element:
```js
// [frame, scale, cx, cy]; linear between measured keys (dense keys = the curve)
function kint(K, f){ let i=0; while(i<K.length-2 && f>K[i+1][0]) i++;
  const A=K[i], B=K[i+1], u=Math.min(1,Math.max(0,(f-A[0])/(B[0]-A[0])));
  return A.map((v,j)=>v+(B[j]-v)*u); }
const [, s, cx, cy] = kint(CAM, t*30);
```

## 3. Easing kit
### Named curves (cubic-bezier, same as CSS)
| Name | bezier | Use |
|---|---|---|
| `MOVE` | (.85, 0, .15, 1) | camera travel between two framings (strong in-out) |
| `ENTER` | (.5, 0, 0, 1) | arrivals: card, button, chip lands |
| `SNAP` | (.16, 1, .3, 1) | instant-feeling UI snaps: highlight block, select, toggle |
| `EXIT` | (.7, 0, .84, 0) | leaving: accelerate out, no settle |
| `eOut` | cubic out `1-(1-u)^3` | glides, zoom-outs |
| `eBack(u,1.7)` | back-out | pop-ins with a little overshoot |
| `spring(t,w,z)` | `1 - e^(-z·w·t)·cos(w·√(1-z²)·t)` | things that land and wobble (w 14–24 rad/s, z .45–.55) |

### Measured curves (smooth LUTs; better than any named ease)
Progress values sampled every 2 frames at 30 fps; play them through a monotone Hermite LUT:
```js
function LUT(a){const n=a.length-1,d=[];for(let i=0;i<n;i++)d.push(a[i+1]-a[i]);
  const m=[d[0]];for(let i=1;i<n;i++)m.push(d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2);m.push(d[n-1]);
  return u=>{u=Math.min(1,Math.max(0,u));const x=u*n,i=Math.min(n-1,Math.floor(x)),s=x-i,s2=s*s,s3=s2*s;
    return (2*s3-3*s2+1)*a[i]+(s3-2*s2+s)*m[i]+(-2*s3+3*s2)*a[i+1]+(s3-s2)*m[i+1]}}
const prog = (t,t0,frames) => Math.min(1,Math.max(0,(t-t0)/(frames/30)));
```
| Curve | Values | Frames | Use |
|---|---|---|---|
| `C_WHIP` | 0 .10 .26 .52 1 | 8 | whip pan / whip zoom between scenes (with blur) |
| `C_PUSH` | 0 .09 .35 .58 .72 .83 .88 .92 .97 1 | 18 | push-in onto a UI element |
| `C_PULL` | 0 .13 .26 .36 .45 .54 .61 .68 .73 .79 .83 .88 .91 .95 .97 .99 1 | 32 | long pull-back reveal |
| `C_SETTLE` | 0 0 0 0 0 .37 .68 .68 .83 .93 1.02 1.08 1.11 1.13 1.14 1.15 1.15 1.11 1.10 1.05 1.04 1 | 42 | camera arrives with ~15 % overshoot, eases back |
| `C_PULLOUT` | 0 0 0 0 0 .02 .02 .02 .03 .09 .19 .41 .64 .64 .64 .74 .74 .80 .86 .94 .98 .98 .98 1.05 1.05 1.08 1.08 1.05 1 | 56 | hold, S-curve pull-out, small overshoot ("lost in the noise" reveal) |
| `C_CRASH` | 0 .41 .74 .79 .80 → 1 | 8–10 | crash zoom in on a word / field |
| `C_RELAX` | 1.65 1.61 1.53 1.41 1.31 1.22 1.15 1.11 1.07 1.04 1.02 1 | 26 | slow ease-out drift after a crash (scale ratio) |
| `C_VERB` | 0 .12 .18 .26 .39 .54 .76 1 | 10–16 | accelerating pull-back that ends in a whip |
| `C_BOUNCE` | 0 .48 .83 1.11 1.34 1.51 1.65 1.75 1.79 1.80 1.77 1.70 … 1.46 1.31 1.19 1.11 1.06 1.03 1.01 1 | 46 | push past the target (×1.8), hold, settle back |
| `C_REVEAL` | 0 0 0 0 0 0 .07 .21 .30 .40 .48 .58 .63 .73 .80 .83 .87 .90 .92 .94 .96 .97 .98 … 1 | 110 | hero / logo reveal: 12 f hold, long ease-out |
| `C_COLLAGE` | 0 .38 .64 .80 .91 .91 .93 .95 .99 1.01 1.02 1.02 1.02 1.01 1 | 28 | fast-start pan, settles by 2/3 |
| `C_CARDIN` | 0 .11 .11 .53 .99 1.08 1.11 1.15 1.12 1.10 1.09 1.07 1.06 1.05 1.03 | 28 | card slides in with overshoot |
| `C_RISE` | 0 .55 .83 .95 .98 .995 1 | 12 | element rises from the bottom edge |
| `C_OPEN` | 0 .5 .85 1 | 4 | box/card opens, highlight bar wipes |
| `C_WORD` | 0 .75 .95 1 | 6 | a word lands (with blur-in) |

Exponential settle with no overshoot (body/panel slides): `x(t) = x1 + (x0-x1)·e^(−(t−t0)/0.145)` → 90 % in 0.33 s.

## 4. Camera move vocabulary (exact values)
| Move | Recipe |
|---|---|
| **Constant glide (always on)** | world scale 1 → 1.02–1.05 over 1–3 s, linear, about the subject. Use 1→1.045/2 s for a dashboard hold, 1→1.03/5 s for a long hero hold. Add a tiny pan (−12 px x, −14 px y over the hold) |
| **Push-in on a UI element** | `C_PUSH` over 18 f, scale ×1.15–1.35 about the element, element centre ends on the screen's optical centre (540, 900) |
| **Crash zoom** | scale ×2–3.6 → 1 in 8–12 f (`C_CRASH`), element blurred while S > 1.3, sharp below |
| **Crash-in sequence (cards)** | per card, scale by frame: 3.2 · 2.4 · 1.9 · 1.40 · 1.16 · 1.04 · 1.0 (2-frame steps), then "goes back" .967 · .95 · .915 · .866 · .80 · .72 · .60; tilt 0.3 rad straightens as S → 1 |
| **Zoom kick on a hit** | +30 % in 2 frames, then decay over ~20: `[[0,1],[1,1.22],[2,1.30],[4,1.22],[6,1.16],[10,1.08],[15,1.05],[22,1.02]]` (frames at 16 fps: multiply by 1.875 for 30 fps) |
| **Zoom-out after a cut** | scale 1.24 → 1 in 5 f `eOut`, then keep drifting −1.2 %/s |
| **Pull-back reveal** | hold 18 f, then `C_PULLOUT` to ×0.40–0.55; background elements appear as the frame widens |
| **Whip pan** | `C_WHIP` 8 f, travel ≥ 1 screen, directional blur along travel (Section 6); the next scene starts already moving at the same speed |
| **Follow / caret track** | camera x follows a moving target (cursor, caret, typed text) smoothed by averaging the target over the last 0.18 s, so it stays a pure function of t |
| **Settle with overshoot** | `C_SETTLE`: ~15 % past target, back by the end |
| **Glide-away** | group scale 1 → .86 and move (540,1000)→(450,650) in 6 f, then drift −70 px over 0.95 s |
| **Focus lens ("look here")** | circle mask sweeps in from the side in 3–4 f `eOut` (cx 1250→540); outside blurred 16 px + 50 % darker; inside zoomed 1.45–1.9×; lens push: radius 840→1010, inner zoom 1.2→1.9 in 3 f |
| **Reveal zoom-out** | 1.55 → 1 in 6 f `eOut` while an ellipse mask grows (rx 700→440 … ry 1100→600); inner world 1 → .86 |
| **Parallax push** | background +2 %, subject +6.5 % over the same 1.3 s |
| **Handheld life** | scale × (1 + .025·sin(7.3t)·sin(2.1t)) on very long holds only; skip on clean SaaS UI |

Timing rule: the fast part of a move is 4–10 frames; holds stretch, moves don't. Hits land on the word onset;
words often lead the camera by 2–4 frames.

## 5. Depth, layering and parallax
### Layer stack (back → front), every frame
1. **Background plane** (paper / gradient / grid): drawn in world space but with parallax weight 0.6–0.8,
   grid covers `±(W/2/s + 200)` around the camera so it never runs out.
2. **Far field** (secondary cards, logos, pills): small, soft, weight 0.6–0.9, blur 4–14 px, 15–40 % alpha if decorative.
3. **Hero plane** (the UI you are selling): weight 1.0, always sharp, soft shadow
   `blur 30·s, offsetY 14·s, rgba(40,30,20,.22)`; big floating panels: `blur 40, y 24, 25 %`.
4. **Near plane** (cursor, highlight words, callouts): weight 1.1–1.3, enters big and soft (scale ×1.35, blur 16 → 0).
5. **Screen layer** (captions, VO words, logo bug): no camera at all.
6. **Finish**: soft bloom (soft-light 35 % + screen 10 % of a 1/4-size 6 px blur), vignette (radial, 10 % at edges),
   grain (overlay 11 %, new frame every frame). Retro look adds paper fibre 22 % first and dust last.

### Parallax maths
Each layer has a depth weight `w` (1 = hero plane). Scale it by the camera to the power w; pans scale with w too:
```js
const k  = Math.pow(s, w);                 // per-layer scale
const x  = cx + dx * k,  y = cy + dy * k;  // dx,dy = offset from the hero at scale 1
const yW = y - rise * (w - 1) * 2.2;       // in a vertical whip, nearer layers rise faster (text plane ~3×)
```
Simple 2-layer push: background +2 %, subject +6.5 % over 1.3 s.

### Depth of field
`blur = |w − focus| × 14 px` per layer (or a per-element blur value × focus factor). Focus can rack: e.g.
`foc = 1 − .7·clamp((f − f0)/10)` to sharpen the field while the camera pulls back. Skip elements whose on-screen
size is < 6 px. While a card is in front of the lens (S > 1.3) it is out of focus: `blur = (S − 1)·9`;
when it recedes (S < .86) `blur = (.86 − S)·30`.

### Two pivots per card
A card made of a word group and an image group scales each group about its **own** centre: an arrival centre
while S > 1, a recede centre while S < 1. One shared pivot makes the card look like a flat screenshot.

### Stagger and shadows
- Siblings enter 2–4 frames apart, in reading order; one word / one item per beat.
- Things in flight cast bigger, softer, lower shadows; a card that lands shrinks its shadow as it lands.
- Light from the top. Clean SaaS look: 22–25 % shadow; collage/retro look: 45–60 %.

## 6. Motion blur (makes the camera feel real)
Render 8 sub-frames inside a half-frame shutter and average them; only while things move fast:
```js
// S/sx = one-sample canvas, A/ax = accumulator canvas, out = visible ctx; scene(ctx, t) draws one frame
function renderMB(scene, t, n = 8, shutter = 0.5/30){
  ax.clearRect(0,0,W,H);
  for (let i=0;i<n;i++){ const ts = t - shutter/2 + shutter*(i+.5)/n;
    sx.setTransform(1,0,0,1,0,0); sx.clearRect(0,0,W,H); scene(sx, ts);
    ax.globalAlpha = 1/(i+1); ax.drawImage(S,0,0); }        // running average
  ax.globalAlpha = 1; out.setTransform(1,0,0,1,0,0); out.drawImage(A,0,0);
}
```
Whips: add directional blur along travel (or let MB do it) up to 30–40 px, plus element blur ramp
`min(40,(f − f0)·6)` px in the last frames before the cut. In DOM/CSS, fake it with `filter: blur()` scaled by
camera speed, or render frames headless (Puppeteer/Playwright) and use the canvas path.

## 7. SaaS UI recipes
| Element | Motion |
|---|---|
| Word / label lands | blur 10 → 0, alpha 0 → 1, x offset 40–60 px → 0 over 3–6 f (`C_WORD` / `ENTER`); one word per spoken word |
| Highlight block behind a word | scaleX 0 → 1 from the left in 4 f `SNAP`, 10–14 px wider than the word each side |
| Chip / pill | snap on (no fade) with soft shadow; field pills get depth blur |
| Select box | dashed 2–3.4 px (dash 13/gap 9), 16–24 px outside the target, draws on clockwise over 10 f, or snaps in 1 f |
| Button → cursor | button rises +60 px with blur 12 → 0 (`C_RISE`); on the click word collapses to a 40×40 square (`SNAP`, 4 f); morphs to an arrow; path goes down-right 120 px first, then to the target (`MOVE`), click lands with the select box on the same frame |
| Search bar | slides in from +400 px x (`ENTER`, 8 f), crash zoom on the text (`C_CRASH`), camera tracks the caret, pulls out (`C_PULLOUT`) |
| Typed text | characters per word, each word starts on its VO word |
| Card slide-in | x −300 → 0 with blur 16 → 0 (`C_CARDIN`); or x −520 → 520, rotation 14° → −4.5° on `spring(t,20,.55)` |
| Photo/screen → card | full-bleed rect shrinks to the card (r 40) in 4 f `C_OPEN`, shadow fades on; text on top stays in screen space |
| Stroke / connector lines | stroke length 0 → 100 % linear, segments start 2 f apart, camera follows the line |
| Floating device / phone | fly-in (1500,1700)→(600,1000) in 6 f `eOut`, rotation 42° → 9° on `spring(t,14,.5)`, scale 1.25 → 1, then float ±10 px |
| Number / stat | digits fall −170 px on `spring(k,24,.5)`, 2 f apart |
| Click | the camera starts moving on the click frame; the clicked element does a 0.96 → 1 press spring; select box/result lands the same frame |
| Cursor | lives inside the camera (it zooms with the UI) unless it is a "presenter" cursor in the screen layer; never scale UI and cursor separately |
| Callout / tooltip / badge | near plane (w 1.1–1.3), pops with `eBack(1.7)` or scale 1.2 → 1 `eOut` in 4–6 f, casts a shadow |
| Slam (label hits) | scale 1.35 → 1 in 2 f + shake `8·sin(3k)` px for 3 f |
| Emphasis | colour change or grey → white over 3 f, not a bigger bounce |
| Pop-in logo | scale .435 → .62 → .74 → .84 → .896 → .93 → .954 → .981 → 1 (2-frame steps) about 33 %/43 % of the logo box |

## 8. Transitions (seams)
- Hard cut on a VO word; whip (8 f, `C_WHIP`) when the camera keeps travelling; push-through (zoom into an element
  until it fills the frame, next scene starts inside it); shrink-into-card.
- **Across a seam:** same camera speed, same blur direction, carried element in the same place and colour.
  Scene N ends on the framing scene N+1 starts on (e.g. both at ×1.32 about the same point).
- Last 0.27 s before a push-out: scale 1 → 1.068 with blur 0 → 18 px.

## 9. Living subjects (avatars, mascots, presenters)
- Split into body + head; rotate the head about the **neck pivot** (cut at the chin), not its centre.
- Breathing: scaleY `1 + .008·sin(2π·.32t)` from the feet, scaleX 40 % of that.
- Idle head: `1.8°·sin(2π·.42t) + .8°·sin(2π·1.07t)`; nod on each stressed word for 1 s: `k = e^(−5.5u)·sin(15u)` → +4.2°·k, +7 px·k down.
- Walk: φ = 2π·0.95·t; bob `−12·|sin φ|` px, hip sway `1.3°·sin φ` about the feet, x wobble `10·sin φ`, +7 % forward scale.
- Hands: enter 7 f `eOut` with 14–18° rotation unwinding, idle drift 4–5 px, leave 5 f `eIn`.
- Cut-out life: a new tiny pose every 2 frames (±2–3 px, ±0.01 rad) reads as hand-animated.

## 10. Checklist when camera or layering "looks wrong"
- [ ] Elements are animated one by one instead of one world + camera → move them into the world.
- [ ] Zoom drifts: transform order is not translate → scale → translate(−anchor).
- [ ] Moves end dead: add the constant glide after every arrival.
- [ ] Everything moves at one speed: give layers depth weights and `pow(s,w)` scaling.
- [ ] Everything sharp: add depth blur and blur on fast/near elements.
- [ ] Generic `ease-in-out` everywhere: use `MOVE` for travel, `ENTER`/`SNAP` for arrivals, the measured LUTs for camera.
- [ ] Moves too long: fast part 4–10 f; stretch the hold instead.
- [ ] Hit not on the word: shift the move so its end lands on the word onset.
- [ ] Shadows/lines grow with zoom when they shouldn't: divide by `s`.
- [ ] Captions move with the camera: put them in the screen layer.
- [ ] Callouts/cursor on a different camera than the UI → put them in the world (near plane).
- [ ] Choppy fast moves: motion blur 8 samples, shutter 0.5 frame.
- [ ] Render a contact sheet (every 2 f) of each move and check the curve before polishing anything else.
