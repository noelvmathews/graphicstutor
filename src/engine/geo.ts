import type { Anchor, Base, Kind, Pt, Prim } from "./types";

export const rad = (d: number) => (d * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
export const polar = (c: Pt, r: number, d: number): Pt => [
  c[0] + r * Math.cos(rad(d)),
  c[1] + r * Math.sin(rad(d)),
];
export const lerp = (a: Pt, b: Pt, t: number): Pt => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];
export const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mid = (a: Pt, b: Pt): Pt => lerp(a, b, 0.5);
export const f1 = (n: number) => n.toFixed(1);
/** wrap an angle to (-180, 180] */
export const norm180 = (d: number) => {
  let x = ((d % 360) + 360) % 360;
  if (x > 180) x -= 360;
  return x;
};

/* ---------- primitive constructors ---------- */
export const L = (a: Pt, b: Pt, k: Kind = "object"): Prim => ({ t: "line", a, b, k });
export const Poly = (pts: Pt[], k: Kind = "object", close = false): Prim => ({ t: "poly", pts, k, close });
export const Curve = (pts: Pt[], k: Kind = "object", close = false): Prim => ({ t: "curve", pts, k, close });
export const Arc = (c: Pt, r: number, a0: number, a1: number, k: Kind = "guide"): Prim => ({ t: "arc", c, r, a0, a1, k });
export const Circ = (c: Pt, r: number, k: Kind = "object"): Prim => ({ t: "circle", c, r, k });
export const Dot = (p: Pt): Prim => ({ t: "dot", p });
/** aligned dimension; positive `off` puts it on the LEFT of the direction a→b */
export const Dm = (a: Pt, b: Pt, off: number, s: string): Prim => ({ t: "dim", a, b, off, s });
export const Tint = (pts: Pt[]): Prim => ({ t: "poly", pts, k: "tint", close: true });

export type Dir = "N" | "S" | "E" | "W" | "NE" | "NW" | "SE" | "SW" | "C";

/** A text label placed next to a point, in the compass direction `dir`. */
export const T = (p: Pt, s: string, dir: Dir = "NE", gap = 1.8, em = false): Prim => {
  const dx = dir.includes("E") ? gap : dir.includes("W") ? -gap : 0;
  const dy = dir.includes("N") ? gap : dir.includes("S") ? -gap : 0;
  const anchor: Anchor = dir.includes("E") ? "start" : dir.includes("W") ? "end" : "middle";
  const base: Base = dir.includes("N") ? "above" : dir.includes("S") ? "below" : "mid";
  return { t: "text", p: [p[0] + dx, p[1] + dy], s, anchor, base, rot: 0, em };
};

/** a dot plus a label */
export const P = (p: Pt, s: string, dir: Dir = "NE"): Prim[] => [Dot(p), T(p, s, dir)];

/** points of an arc (degrees, CCW) */
export const arcPts = (c: Pt, r: number, a0: number, a1: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => polar(c, r, a0 + ((a1 - a0) * i) / n));
