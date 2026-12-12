import type { Anchor, Base, Kind, Prim, Pt, Step } from "./types";
import { deg, rad } from "./geo";

/* Converts drawing primitives into plain SVG nodes (y is flipped here: paper y-up → screen y-down).
   Pure functions, so the React renderer and the preview script share exactly the same output. */

export interface PathNode { tag: "path"; d: string; kind: Kind; arrow?: boolean }
export interface TextNode { tag: "text"; x: number; y: number; s: string; anchor: Anchor; base: Base; rot: number; kind: Kind; em?: boolean }
export interface DotNode { tag: "dot"; x: number; y: number }
export type Node = PathNode | TextNode | DotNode;
export type Box = [number, number, number, number]; // x0, y0, x1, y1 in SCREEN coords

const n3 = (n: number) => (Math.round(n * 1000) / 1000).toString();
const S = (p: Pt): Pt => [p[0], -p[1]];
const pt = (p: Pt) => `${n3(p[0])} ${n3(-p[1])}`;

function catmull(pts: Pt[], close: boolean): string {
  const n = pts.length;
  if (n < 3) return "M" + pts.map(pt).join("L");
  const g = (i: number) => (close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${pt(pts[0])}`;
  const segs = close ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return close ? d + "Z" : d;
}

function arcPath(c: Pt, r: number, a0: number, a1: number): string {
  const at = (a: number): Pt => [c[0] + r * Math.cos(rad(a)), c[1] + r * Math.sin(rad(a))];
  const delta = a1 - a0;
  if (Math.abs(delta) > 359.99) {
    const m = at(a0 + delta / 2);
    return `M${pt(at(a0))}A${n3(r)} ${n3(r)} 0 0 ${delta > 0 ? 0 : 1} ${pt(m)}A${n3(r)} ${n3(r)} 0 0 ${delta > 0 ? 0 : 1} ${pt(at(a1))}`;
  }
  const large = Math.abs(delta) > 180 ? 1 : 0;
  return `M${pt(at(a0))}A${n3(r)} ${n3(r)} 0 ${large} ${delta > 0 ? 0 : 1} ${pt(at(a1))}`;
}

export function nodesOf(p: Prim): Node[] {
  switch (p.t) {
    case "line":
      return [{ tag: "path", d: `M${pt(p.a)}L${pt(p.b)}`, kind: p.k }];
    case "poly":
      return [{ tag: "path", d: "M" + p.pts.map(pt).join("L") + (p.close ? "Z" : ""), kind: p.k }];
    case "curve":
      return [{ tag: "path", d: catmull(p.pts, !!p.close), kind: p.k }];
    case "arc":
      return [{ tag: "path", d: arcPath(p.c, p.r, p.a0, p.a1), kind: p.k }];
    case "circle":
      return [{ tag: "path", d: arcPath(p.c, p.r, 0, 360), kind: p.k }];
    case "dot":
      return [{ tag: "dot", x: p.p[0], y: -p.p[1] }];
    case "text":
      return [{ tag: "text", x: p.p[0], y: -p.p[1], s: p.s, anchor: p.anchor, base: p.base, rot: p.rot, kind: "object", em: p.em }];
    case "dim": {
      const len = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]) || 1;
      const u: Pt = [(p.b[0] - p.a[0]) / len, (p.b[1] - p.a[1]) / len];
      const n: Pt = [-u[1], u[0]];
      const sg = p.off >= 0 ? 1 : -1;
      const a2: Pt = [p.a[0] + n[0] * p.off, p.a[1] + n[1] * p.off];
      const b2: Pt = [p.b[0] + n[0] * p.off, p.b[1] + n[1] * p.off];
      const e = (q: Pt, q2: Pt): Node => ({
        tag: "path", kind: "dim",
        d: `M${pt([q[0] + n[0] * sg * 1.2, q[1] + n[1] * sg * 1.2])}L${pt([q2[0] + n[0] * sg * 2, q2[1] + n[1] * sg * 2])}`,
      });
      const arrow = (tip: Pt, dir: number): Node => {
        const bs: Pt = [tip[0] + u[0] * 3.2 * dir, tip[1] + u[1] * 3.2 * dir];
        const l: Pt = [bs[0] + n[0] * 0.9, bs[1] + n[1] * 0.9];
        const r: Pt = [bs[0] - n[0] * 0.9, bs[1] - n[1] * 0.9];
        return { tag: "path", kind: "dim", arrow: true, d: `M${pt(tip)}L${pt(l)}L${pt(r)}Z` };
      };
      let th = deg(Math.atan2(u[1], u[0]));
      let up: Pt = n;
      if (th > 90 || th <= -90) { th += th > 0 ? -180 : 180; up = [-n[0], -n[1]]; }
      const m: Pt = [(a2[0] + b2[0]) / 2 + up[0] * 0.8, (a2[1] + b2[1]) / 2 + up[1] * 0.8];
      return [
        e(p.a, a2), e(p.b, b2),
        { tag: "path", kind: "dim", d: `M${pt(a2)}L${pt(b2)}` },
        arrow(a2, 1), arrow(b2, -1),
        { tag: "text", x: m[0], y: -m[1], s: p.s, anchor: "middle", base: "above", rot: th, kind: "dim" },
      ];
    }
  }
}

/** rough bounding box (screen coords) of a primitive */
export function boxOf(p: Prim): Box {
  const pts: Pt[] = [];
  switch (p.t) {
    case "line": pts.push(p.a, p.b); break;
    case "poly": case "curve": pts.push(...p.pts); break;
    case "arc": for (let i = 0; i <= 16; i++) { const a = rad(p.a0 + ((p.a1 - p.a0) * i) / 16); pts.push([p.c[0] + p.r * Math.cos(a), p.c[1] + p.r * Math.sin(a)]); } break;
    case "circle": pts.push([p.c[0] - p.r, p.c[1] - p.r], [p.c[0] + p.r, p.c[1] + p.r]); break;
    case "dot": pts.push(p.p); break;
    case "text": {
      const w = p.s.length * 2.4;
      const x0 = p.anchor === "start" ? p.p[0] : p.anchor === "end" ? p.p[0] - w : p.p[0] - w / 2;
      pts.push([x0, p.p[1] - 3], [x0 + w, p.p[1] + 4]);
      break;
    }
    case "dim": {
      const len = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]) || 1;
      const nx = -(p.b[1] - p.a[1]) / len, ny = (p.b[0] - p.a[0]) / len;
      pts.push(p.a, p.b, [p.a[0] + nx * (p.off + 6 * Math.sign(p.off)), p.a[1] + ny * (p.off + 6 * Math.sign(p.off))], [p.b[0] + nx * p.off, p.b[1] + ny * p.off]);
    }
  }
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const q of pts) { const s = S(q); x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); }
  return [x0, y0, x1, y1];
}

export function unionBox(boxes: Box[]): Box {
  const b: Box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const q of boxes) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[2]); b[3] = Math.max(b[3], q[3]); }
  return b;
}

export interface Compiled { nodes: Node[][]; boxes: Box[]; sheet: Box }

/** pre-computes SVG nodes and focus boxes for every step of a question (done once) */
export function compile(steps: Step[]): Compiled {
  const nodes = steps.map((s) => s.prims.flatMap(nodesOf));
  const boxes = steps.map((s) => unionBox(s.prims.map(boxOf)));
  const all = unionBox(boxes);
  const m = 14;
  return { nodes, boxes, sheet: [all[0] - m, all[1] - m, all[2] + m, all[3] + m] };
}
