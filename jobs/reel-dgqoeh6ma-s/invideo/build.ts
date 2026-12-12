import edit, { frames, seconds } from "@iv/edit";

type Shot = { k: string; a: number; b: number; m?: string; in?: number; z?: number[]; invert?: boolean; wash?: number;
  mblur?: number; color?: string; title?: string | null; width?: number; x?: number; y?: number };
type Seg = { in: number; out: number; at: number };
type Txt = { t: string; a: number; b: number; x: number; y: number; size: number; wt: number; color: string; grow: boolean };
type Glow = { a: number; b: number; x: number; y: number; w: number; h: number; light: boolean };

export default ({ shots = [] as Shot[], vo = [] as Seg[], texts = [] as Txt[], glows = [] as Glow[] }) => {
  const tl = edit.timeline();
  for (const c of tl.clips()) { try { c.delete({ linked: false }); } catch (e) {} }
  for (const s of vo) {
    const v = tl.placeMedia("m2", { track: "VOPIC", at: seconds(s.at), sourceIn: `${s.in}s`, sourceOut: `${s.out}s`, audioTrack: "VO" });
    v.setOpacity(0);
  }
  for (const s of shots) {
    const at = frames(s.a), end = frames(s.b);
    if (s.k === "card") {
      tl.addShape("rectangle", { track: "V1", at, end, width: 1080, height: 1080, fill: s.color! });
      if (s.title) tl.addText(s.title, { track: "TXT", at, end, font: "Inter", fontWeight: 800, fontSize: 92, color: "#10143c", x: 0, y: 0 });
      continue;
    }
    let c;
    if (s.k === "img") {
      c = tl.placeMedia(s.m!, { track: "V1", at, end, fit: "cover" });
    } else if (s.k === "vid") {
      c = tl.placeMedia(s.m!, { track: "V1", at, end, fit: "cover", sourceIn: `${s.in}s`, audio: false, clampLength: true });
    } else {
      c = tl.placeMedia(s.m!, { track: "V1", at, end, width: s.width!, x: s.x!, y: s.y!, sourceIn: `${s.in}s`, audio: false, clampLength: true });
    }
    const z = s.z ?? [1, 1.04];
    if (s.b - s.a > 6) c.kenBurns({ from: { scale: z[0] }, to: { scale: z[1] }, ease: "ease_in_out" });
    if (s.invert) c.addEffect("invert_color", { invert_red: true, invert_green: true, invert_blue: true, blend: 1 });
    if (s.wash) tl.addShape("rectangle", { track: "FX", at, end, width: 1080, height: 1080, fill: "#fae4e68c" });
    if (s.mblur) c.addEffect("directional_blur", { angle: 90, length: 40 });
  }
  for (const g of glows) {
    const c3: [number, number, number] = g.light ? [0.94, 0.94, 0.92] : [0, 0, 0];
    const a0 = g.light ? 0.75 : 0.5, a1 = g.light ? 0.35 : 0.22;
    const gs = tl.addShape("ellipse", { track: "GLOW", at: frames(g.a), end: frames(g.b), x: g.x, y: g.y, width: g.w, height: g.h,
      fill: { radial: { radius: g.w / 2, stops: [[0, [c3[0], c3[1], c3[2], a0]], [0.6, [c3[0], c3[1], c3[2], a1]], [1, [c3[0], c3[1], c3[2], 0]]] } } });
    gs.addEffect("gaussian_blur", { radius: 60 });
  }
  for (const t of texts) {
    const c = tl.addText(t.t, { track: "TXT", at: frames(t.a), end: frames(t.b), x: t.x, y: t.y, font: "Inter",
      fontWeight: t.wt, fontSize: t.size, color: t.color });
    if (t.grow) c.animateText({ from: { opacity: 0, scale: 0.8, blur: 8 } }, { by: "all", each: frames(10) });
    else c.animateText({ from: { opacity: 0, blur: 14 } }, { by: "all", each: frames(4) });
  }
  tl.setDuration(frames(739));
  return { shots: shots.length, texts: texts.length };
};
