---
name: motion-principles
description: Camera work, camera glide, easing, springs and depth layering from our editOS videos, as rules and code any engine can use (canvas, CSS/JS, GSAP, Remotion, SaaS UI). Use when building or fixing camera moves, layering, parallax or UI motion.
---

# Motion principles (from the editOS films)

Use these for any motion: a video, a product demo, a SaaS UI, a landing page. The numbers come from the films
we matched frame by frame. Use them as given; do not swap a measured curve for a generic preset.

## 1. One camera, one world
Never animate the elements to fake a camera. Put everything that lives in the scene inside **one world
container** and move only that container. The UI or the elements keep their own small motions on top.

```
stage (fixed, overflow hidden)
└── camera   ← the only thing that zooms, pans and rotates
    ├── layer: background   (depth 0.3)
    ├── layer: mid          (depth 0.6)
    ├── layer: subject      (depth 1.0)  ← the focus point lives here
    └── layer: foreground   (depth 1.3)
overlays (NOT in the camera): texture, grain, vignette, captions, cursor
```

Zoom about a point, never about the top-left corner:
`translate(px, py) → scale(s) → translate(−px, −py)`. In CSS: set `transform-origin` to the focus point in the
camera's own space, or compute `translate(px*(1−s), py*(1−s)) scale(s)`.

## 2. The camera never stops (glide)
- While a scene is on screen the camera **drifts**: a slow push-in of 2–5 % per second (linear), or a pan of
  10–40 px per second. A frozen frame reads as dead.
- A **hold** is a drift, not a stop. When a scene needs to last longer, the extra time goes into the drift.
- Add a tiny handheld breath to the frame if it is a "filmed" look: ±1–2 px drift, light ±2.5 % flicker. Skip
  this for crisp SaaS UI.

## 3. Moves have a fixed length; holds stretch
- A move (zoom in, slide in, card land) keeps its length whatever the scene length. Measured lengths at 30 fps:
  pop-in 4–5 frames, slide-in 10–12 frames, zoom kick 4 frames up + 40 frames decay, scene-change zoom-out 10 frames.
- Every move has a **cause**: a spoken word, a click, a value changing, the previous element landing. Start the
  move on the cause, not before. If nothing causes it, it does not move.
- Cuts land on the first syllable of the new idea.

## 4. Easing kit (use these exact shapes)
```js
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const eOut  = u => 1 - Math.pow(1 - clamp(u), 3);           // arrivals: things that come in and stop
const eIn   = u => Math.pow(clamp(u), 3);                   // exits: things that leave
const eIO   = u => (u = clamp(u)) < .5 ? 4*u*u*u : 1 - Math.pow(-2*u + 2, 3) / 2;  // camera travels A→B
const eBack = (u, s = 1.7) => { u = clamp(u) - 1; return u*u*((s + 1)*u + s) + 1 }; // pop-ins with overshoot
// damped spring 0→1: w = stiffness (rad/s), z = damping. Things that LAND (cards, badges, phones, digits)
const spring = (t, w = 18, z = .45) => t <= 0 ? 0 : 1 - Math.exp(-z*w*t) * Math.cos(w*Math.sqrt(1 - z*z)*t);
// measured camera path: keys [[frame, value], ...], linear between keys
const lin = (K, f) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (f <= K[i+1][0]) return K[i][1] + (K[i+1][1] - K[i][1]) * (f - K[i][0]) / (K[i+1][0] - K[i][0]); return K[K.length-1][1] };
```
| Use | Curve | Typical |
|---|---|---|
| Element arrives | eOut | 6–10 frames |
| Element leaves | eIn | 5–8 frames |
| Camera travels between two framings | eIO | 15–30 frames |
| Badge / chip / sticker pops | eBack(1.7) or scale 1.2→1 eOut | 4–6 frames |
| Card / phone / panel lands | position eOut + rotation on `spring(t, 14–20, .5–.55)` | 6 frames + settle |
| Number digits drop | `spring(t, 24, .5)`, 2 frames apart per digit | |
| Hanging / pinned object | `A·e^(−3.4t)·cos(2π·1.25t + .2)` | A = 16° |
| Ambient float | sine, 0.3–1.5 Hz, 6–14 px, a different phase per object | |

## 5. Camera moves (recipes)
| Move | Recipe | Use for |
|---|---|---|
| Slow push-in | scale 1 → 1.03–1.05 over 1–3 s, linear, about the focus point | every hold |
| Measured push (opener) | keys `[[0,1],[2,1.06],[4,1.17],[6,1.21],[8,1.27],[12,1.29],[16,1.36],[22,1.38]]` (frames at 16 fps; ×1.875 for 30 fps) | first shot, hero intro |
| Zoom kick (impact) | `[[0,1],[1,1.22],[2,1.30],[4,1.22],[6,1.16],[10,1.08],[15,1.05],[22,1.02]]` | a big number, a "wow" stat |
| Zoom-out after a cut | 1.24 → 1 in 5 frames eOut, then keep drifting −1 %/s | landing in a new scene |
| Reveal zoom-out | 1.55 → 1 in 6 frames eOut while a mask grows | showing context around a subject |
| Focus (lens) | circle mask sweeps in from the side in 3–4 frames eOut; outside blurred 16 px + 50 % darker; inside zoomed 1.45–1.9× | "look here" on a UI element |
| Glide-away | group scale 1 → .86 and move up-left in 6 frames eOut, then drift | making room for the next element |
| Parallax push | background +2 %, subject +6.5 % over the same 1.3 s | depth on a flat image or a dashboard |

## 6. Depth and layering (where most builds go wrong)
- **Order is fixed, back to front:** world plate → props/panels → subject → kinetic type → camera-free overlays
  (texture, grain, vignette) → cursor/captions. Overlays never move with the camera.
- **Parallax by depth:** each layer moves `cameraDelta × depth` (bg 0.3, mid 0.6, subject 1.0, fg 1.3).
  Same for zoom: `scale = 1 + (camScale − 1) × depth`.
- **Shadows sell depth:** soft drop shadow on everything that sits on something: blur 30–50 px, offset y 12–26 px,
  `rgba(0,0,0,.45–.6)`. The higher the object (cards in flight), the bigger the offset and blur. Light from the top-left.
- **Things that land cast a shadow that shrinks as they land.**
- **Motion blur on fast moves only:** average 5–7 sub-frames over 30 % of a frame for slides, swings, wipes, fly-ins.
  In CSS/UI use a short directional blur (`filter: blur(4–8px)`) for the first 2–3 frames of a fast move.
- **Stagger:** siblings enter 2–4 frames apart, in reading order. One word / one item per beat.

## 7. Living subjects (characters, avatars, mascots)
- Split into body + head; rotate the head about the **neck pivot**, not its centre.
- Breathing: scaleY `1 + .008·sin(2π·.32t)` from the feet, scaleX 40 % of that.
- Idle head sway: `1.8°·sin(2π·.42t) + .8°·sin(2π·1.07t)`.
- Nod on every stressed word / event: for 1 s after it, `k = e^(−5.5u)·sin(15u)` → +4.2°·k and +7 px·k down.
- Walk: bob `−12·|sin φ|` px, hip sway `1.3°·sin φ` about the feet, φ = 2π·0.95·t, slight forward scale.
- Hands: enter 7 frames eOut with 14–18° rotation unwinding, idle drift 4–5 px, leave 5 frames eIn.

## 8. Text in motion
- One word per spoken word. Each word: scale 1.15–1.25 → 1 eOut over 2–3 frames + opacity .35 → 1.
- Type-on: one letter per 2 frames (30 fps). Write-on: left→right mask over ~24 frames.
- Emphasis word: colour change or grey→white over 3 frames, not a bigger bounce.
- Slam (a card or label hitting): scale 1.35 → 1 in 2 frames + shake `8·sin(3k)` px for 3 frames.

## 9. Applying it to a SaaS UI / product demo
- The app screen is the **subject layer**; the camera container wraps it. Zoom the camera onto the feature being
  talked about (focus point = that element's centre), push in slowly while it is explained, then eIO to the next one.
- Never scale the UI and the cursor separately: the cursor lives in the camera too, unless it is a "presenter" cursor.
- Callouts, badges and tooltips are mid/foreground layers: they pop with eBack, cast a shadow, and ride the
  camera with depth 1.1–1.3 so they float above the UI.
- A click is a cause: the camera starts moving on the click frame; the clicked element does a 0.96 → 1 press spring.
- Numbers that change (MRR, views): digits drop on springs 2 frames apart; the camera does a small zoom kick.
- Keep 30 fps continuous. No stepped/held frames unless the style asks for it.

## 10. Checklist before you ship a shot
1. Is there one camera container, and does nothing fake a camera move?
2. Does the camera drift on every hold?
3. Does every move start on a cause?
4. Are the moves at their fixed lengths, with the spare time in holds?
5. Back→front order right, overlays outside the camera, shadows on everything that sits on something?
6. Parallax by depth, motion blur only on fast moves, stagger 2–4 frames?
