import { Arc, Dm, Dot, L, Poly, T, polar, rad } from "../engine/geo";
import type { Dir } from "../engine/geo";
import type { Kind, Prim, Pt } from "../engine/types";
import type { Sheet } from "../engine/sheet";

/** the reference line XY and its labels (2 clicks) */
export function xyLine(S: Sheet, x0: number, x1: number, label = "XY is the hinge between the two views: the front view (elevation) sits above it, the top view (plan) below it.") {
  S.add("Draw the reference line XY", L([x0, 0], [x1, 0], "ref"), label);
  S.add("Label the ends X and Y", [T([x0, 0], "X", "W", 2.2, true), T([x1, 0], "Y", "E", 2.2, true)]);
}

/** draw the sides of a closed outline one by one (one click per side) */
export function sides(S: Sheet, names: string[], pts: Pt[], k: "object" | "result" = "object", labelPrefix = "Draw side") {
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    S.add(`${labelPrefix} ${names[i]}${names[j]}`, L(pts[i], pts[j], k));
  }
}

/** compass direction that points away from the centre at polar angle `d` (degrees) */
export const dirAt = (d: number): Dir => {
  const dirs: Dir[] = ["E", "NE", "N", "NW", "W", "SW", "S", "SE"];
  return dirs[Math.round((((d % 360) + 360) % 360) / 45) % 8];
};

/** Isometric projection helper: maps 3D (x along +30 deg right, y along 150 deg left, z vertical) to 2D */
export const ISO_SCALE = Math.sqrt(2 / 3); // ≈ 0.8165
export function isoPt(origin: Pt, x: number, y: number, z: number, scale = 1): Pt {
  const s = scale;
  const c30 = Math.cos(rad(30));
  const s30 = Math.sin(rad(30));
  return [
    origin[0] + (x - y) * c30 * s,
    origin[1] + (x + y) * s30 * s + z * s,
  ];
}

/** Four-centre isometric ellipse approximation (36 points) for a circle of diameter D on horizontal (xy), front-left (yz), or front-right (xz) plane */
export function isoCirclePts(center: Pt, D: number, plane: "H" | "FL" | "FR", scale = 1, n = 48): Pt[] {
  const r = (D / 2) * scale;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (2 * Math.PI * i) / n;
    const u = r * Math.cos(a);
    const v = r * Math.sin(a);
    let dx = 0, dy = 0, dz = 0;
    if (plane === "H") { dx = u; dy = v; }
    else if (plane === "FL") { dy = u; dz = v; }
    else { dx = u; dz = v; }
    pts.push(isoPt(center, dx, dy, dz, 1));
  }
  return pts;
}

/** Parallel hatch lines inside a convex or simple polygon at angle `degAngle` and spacing `step` */
export function hatchPoly(poly: Pt[], degAngle = 45, step = 3.2, k: Kind = "dim"): Prim[] {
  if (poly.length < 3) return [];
  const th = rad(degAngle);
  const ux = Math.cos(th), uy = Math.sin(th);
  const nx = -uy, ny = ux;
  let minN = Infinity, maxN = -Infinity;
  for (const [x, y] of poly) {
    const d = x * nx + y * ny;
    if (d < minN) minN = d;
    if (d > maxN) maxN = d;
  }
  const out: Prim[] = [];
  for (let d = minN + step * 0.7; d < maxN - step * 0.3; d += step) {
    const hits: number[] = [];
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i];
      const [x2, y2] = poly[(i + 1) % poly.length];
      const d1 = x1 * nx + y1 * ny - d;
      const d2 = x2 * nx + y2 * ny - d;
      if ((d1 <= 0 && d2 > 0) || (d2 <= 0 && d1 > 0)) {
        const t = d1 / (d1 - d2);
        const xi = x1 + t * (x2 - x1);
        const yi = y1 + t * (y2 - y1);
        hits.push(xi * ux + yi * uy);
      }
    }
    hits.sort((a, b) => a - b);
    for (let j = 0; j + 1 < hits.length; j += 2) {
      const p1: Pt = [hits[j] * ux + d * nx, hits[j] * uy + d * ny];
      const p2: Pt = [hits[j + 1] * ux + d * nx, hits[j + 1] * uy + d * ny];
      if (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) > 0.6) out.push(L(p1, p2, k));
    }
  }
  return out;
}

/** Cutting plane chain line with viewing arrows at both ends */
export function cutPlane(a: Pt, b: Pt, arrowDir: Pt, len = 6): Prim[] {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const Lmag = Math.hypot(dx, dy) || 1;
  const ux = dx / Lmag, uy = dy / Lmag;
  const p0: Pt = [a[0] - ux * 5, a[1] - uy * 5];
  const p1: Pt = [b[0] + ux * 5, b[1] + uy * 5];
  const amag = Math.hypot(arrowDir[0], arrowDir[1]) || 1;
  const ax = (arrowDir[0] / amag) * len, ay = (arrowDir[1] / amag) * len;
  const side: Pt = [-(arrowDir[1] / amag) * 1.4, (arrowDir[0] / amag) * 1.4];
  const arrowAt = (tip: Pt): Prim[] => {
    const tail: Pt = [tip[0] - ax, tip[1] - ay];
    const b1: Pt = [tip[0] - ax * 0.35 + side[0], tip[1] - ay * 0.35 + side[1]];
    const b2: Pt = [tip[0] - ax * 0.35 - side[0], tip[1] - ay * 0.35 - side[1]];
    return [L(tail, tip, "cut"), Poly([tip, b1, b2], "cut", true)];
  };
  return [L(p0, p1, "cut"), ...arrowAt(p0), ...arrowAt(p1)];
}

export { Arc, Dm, Dot, L, Poly, T, polar, rad };
