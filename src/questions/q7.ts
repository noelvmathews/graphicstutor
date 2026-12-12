import { Arc, Dm, Dot, L, Poly, T, Tint, f1, polar } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { sides, xyLine } from "./common";

export function q7(): Question {
  const S = new Sheet();
  const B = 40, H = 80, ZC = 50, cx = 50, h = B / 2;
  const o: Pt = [cx, -45];
  const names = ["a", "b", "c", "d"];
  const V: Pt[] = [[cx - h, o[1] + h], [cx - h, o[1] - h], [cx + h, o[1] - h], [cx + h, o[1] + h]]; // a b c d
  const apex: Pt = [cx, H];
  const half = h * Math.SQRT2, TL = Math.hypot(H, half);
  // plane z = ZC + x (45°, rising to the right) meets the edge whose base corner is at x = ±h
  const cutAt = (bx: number) => { const x = (bx * (1 - ZC / H)) / (1 + bx / H); const z = ZC + x; return { x: cx + x, z, t: 1 - z / H, d: (1 - z / H) * TL }; };
  const left = cutAt(-h), right = cutAt(h);
  const pc = [left, left, right, right]; // for a, b, c, d — a,b on the left; c,d on the right
  const lowOf = ["q", "p", "r", "s"];
  const plan = (i: number): Pt => [o[0] + pc[i].t * (V[i][0] - o[0]), o[1] + pc[i].t * (V[i][1] - o[1])];

  S.stage("Draw XY and the TOP VIEW (square with diagonals)",
    "Draw XY. Below it draw a 40 mm square abcd with its sides parallel and perpendicular to XY. Draw both diagonals — they meet at the centre o. The diagonals are the 4 slant edges seen from above.");
  xyLine(S, 15, 105);
  sides(S, names, V);
  S.add("Draw the diagonal ac", L(V[0], V[2]));
  S.add("Draw the diagonal bd", L(V[1], V[3]));
  S.add("Label a, b, c, d and the centre o", [T(V[0], "a", "NW"), T(V[1], "b", "SW"), T(V[2], "c", "SE"), T(V[3], "d", "NE"), Dot(o), T(o, "o", "N")]);
  S.add("Dimension the base side 40", Dm(V[1], V[2], -8, "40"));

  S.stage("Project up — FRONT VIEW of the pyramid",
    "Project the corners to XY: b′(a′) and c′(d′). Mark the apex o′ at 80 mm above the centre and join it to the base corners. Draw the axis as a centre line.");
  S.add("Project a, b up to XY as b′(a′)", L(V[1], [V[1][0], 0], "guide"));
  S.add("Project c, d up to XY as c′(d′)", L(V[2], [V[2][0], 0], "guide"));
  S.add("Draw the base of the front view on XY", L([cx - h, 0], [cx + h, 0]));
  S.add("Mark the apex o′ 80 mm above the centre", [L([cx, 0], apex, "axis"), Dot(apex), T(apex, "o′", "N"), Dm([cx - h, 0], [cx - h, H], 9, "80")]);
  S.add("Join o′ to b′(a′)", L(apex, [cx - h, 0]));
  S.add("Join o′ to c′(d′)", L(apex, [cx + h, 0]));
  S.add("Label the base corners", [T([cx - h, 0], "b′(a′)", "SW"), T([cx + h, 0], "c′(d′)", "SE")]);

  S.stage("Draw the CUTTING PLANE at 45° through the axis at 50 mm",
    "Mark a point on the axis 50 mm above the base. Through it draw a line at 45° to XY. It meets the edges at p′(q′) and r′(s′). Remove the part above the plane (it contains the apex). Keep the lower part.");
  S.add("Mark the point on the axis 50 mm above the base", [Dot([cx, ZC]), Dm([cx - h, 0], [cx - h, ZC], 20, "50")]);
  S.add("Draw the 45° plane through it", L([cx - 16, ZC - 16], [cx + 16, ZC + 16], "cut"));
  S.add("Mark p′(q′) and r′(s′) where it meets the edges", [Dot([left.x, left.z]), Dot([right.x, right.z]), T([left.x, left.z], "p′(q′)", "W"), T([right.x, right.z], "r′(s′)", "NW")]);
  S.add("Keep the lower part (the truncated pyramid)", Poly([[cx - h, 0], [cx + h, 0], [right.x, right.z], [left.x, left.z]], "result", true));

  S.stage("Project the cut points down to the TOP VIEW",
    "From p′(q′) and r′(s′) draw verticals down to the diagonals: p on ob, q on oa, r on oc, s on od. Join p-q-s-r: this quadrilateral is the section (the cut face).");
  S.add("Project p′(q′) down to the diagonals", L([left.x, left.z], plan(1), "guide"));
  S.add("Project r′(s′) down to the diagonals", L([right.x, right.z], plan(2), "guide"));
  S.add("Mark p, q, r, s on their diagonals", [0, 1, 2, 3].flatMap((i) => [Dot(plan(i)), T(plan(i), lowOf[i], i < 2 ? "W" : "E")]));
  S.add("Join p-q-s-r — the section", Poly([plan(1), plan(0), plan(3), plan(2)], "object", true));

  const d1: Pt = [o[0] + half, o[1]];
  S.stage("Find the TRUE LENGTH of a slant edge",
    `With centre o and radius od draw an arc from d until it becomes horizontal (point d₁). Project d₁ to XY (d₁′) and join o′d₁′. o′d₁′ = TL = √(80² + 28.3²) = ${f1(TL)} mm — the true length of every slant edge.`);
  S.add("Swing d about o until od is horizontal", Arc(o, half, 45, 0));
  S.add("Mark d₁ on the horizontal through o", [L(o, d1, "guide"), Dot(d1), T(d1, "d₁", "SE")]);
  S.add("Project d₁ up to XY as d₁′", [L(d1, [d1[0], 0], "guide"), Dot([d1[0], 0]), T([d1[0], 0], "d₁′", "SE")]);
  S.add(`Join o′d₁′ — TRUE LENGTH = ${f1(TL)} mm`, L(apex, [d1[0], 0], "result"));

  const onTL = (z: number): Pt => [cx + half * (1 - z / H), z];
  S.stage("True distances of the cut points from the apex",
    `Draw horizontal lines from p′(q′) and r′(s′) to the TL line o′d₁′. Their distances from o′ are the true lengths along the edge: OP = OQ = ${f1(left.d)} mm, OR = OS = ${f1(right.d)} mm. ⚠ Measure from the APEX o′, not from the base.`);
  S.add(`Project p′(q′) onto o′d₁′ → OP = OQ = ${f1(left.d)}`, [L([left.x, left.z], onTL(left.z), "guide"), Dot(onTL(left.z)), T(onTL(left.z), `OP = OQ = ${f1(left.d)}`, "E")]);
  S.add(`Project r′(s′) onto o′d₁′ → OR = OS = ${f1(right.d)}`, [L([right.x, right.z], onTL(right.z), "guide"), Dot(onTL(right.z)), T(onTL(right.z), `OR = OS = ${f1(right.d)}`, "SE")]);

  const O: Pt = [125, 40];
  const phi = 2 * (Math.asin(B / (2 * TL)) * 180) / Math.PI;
  const a0 = -2 * phi;
  const D = Array.from({ length: 5 }, (_, k) => polar(O, TL, a0 + k * phi));
  const dn = ["A", "B", "C", "D", "A"];
  const gi = [0, 1, 2, 3, 0]; // generator → data index for cut distance
  const dOf = (k: number) => (gi[k] === 0 || gi[k] === 1 ? left.d : right.d);
  const mk = (k: number): Pt => polar(O, dOf(k), a0 + k * phi);
  const pOf = ["Q", "P", "R", "S", "Q"];

  S.stage("Development of the pyramid: arc of radius TL, chords of 40",
    `Take O and draw an arc of radius TL = ${f1(TL)} mm. From any point A step off four chords of 40 mm: B, C, D, A. Join O to all points — 4 triangles = the 4 faces of the full pyramid.`);
  S.add("Mark the centre O", [Dot(O), T(O, "O", "W")]);
  S.add(`Draw an arc of radius TL = ${f1(TL)}`, Arc(O, TL, a0 - 8, a0 + 4 * phi + 8, "guide"));
  S.add("Take A on the arc and join OA", [L(O, D[0], "guide"), Dot(D[0]), T(D[0], "A", "SE")]);
  for (let k = 1; k <= 4; k++) S.add(`Step off chord ${dn[k - 1]}${dn[k]} = 40 mm`, [L(D[k - 1], D[k], "result"), Dot(D[k]), T(D[k], dn[k], k === 4 ? "NE" : "E")]);
  for (let k = 1; k <= 4; k++) S.add(`Join O to ${dn[k]}`, L(O, D[k], "guide"));

  S.stage("Mark OP, OQ, OR, OS and finish — DEVELOPMENT COMPLETE",
    `On OA mark OQ = ${f1(left.d)}, on OB OP = ${f1(left.d)}, on OC OR = ${f1(right.d)}, on OD OS = ${f1(right.d)}, and again OQ on the last OA. Join Q-P-R-S-Q (straight lines) and darken the lower boundary. The shape A-B-C-D-A + Q-P-R-S-Q is the truncated pyramid.`);
  for (let k = 0; k < 5; k++) S.add(`Mark ${pOf[k]} on O${dn[k]}${k === 4 ? " (last)" : ""} at ${f1(dOf(k))} mm`, [L(mk(k), D[k], "result"), Dot(mk(k)), T(mk(k), pOf[k], "W")]);
  for (let k = 0; k < 4; k++) S.add(`Join ${pOf[k]}-${pOf[k + 1]}`, L(mk(k), mk(k + 1), "result"));
  S.add("Shade the finished development (the answer)", Tint([...D, ...[4, 3, 2, 1, 0].map(mk)]));

  return {
    id: 7, name: "Truncated square pyramid", family: "Pyramid · cut by a 45° plane",
    text: "A square pyramid of 40 mm side of base and 80 mm height rests on its base. A cutting plane is making an angle of 45° with the HP and cutting the axis at a height of 50 mm from the base. Develop the truncated pyramid.",
    twist: "First find the TRUE LENGTH of the slant edge by rotating one edge (od) until it is parallel to XY: TL = √(80² + 28.3²) = 84.9 mm. Then the cut points p′(q′) and r′(s′) are carried horizontally onto the TL line to get their true distance from the apex (OP = OQ = 42.4, OR = OS = 25.5). In the net the cut appears as the polygon Q-P-R-S-Q.",
    answer: "Four trapezoid-like faces: chords AB, BC, CD, DA = 40 mm on the arc of radius 84.9, with the cut polygon Q-P-R-S-Q marked on the edges.",
    facts: [
      { label: "True length of slant edge", value: `${f1(TL)} mm` },
      { label: "OP = OQ", value: `${f1(left.d)} mm` },
      { label: "OR = OS", value: `${f1(right.d)} mm` },
      { label: "Angle between edges", value: `${f1(phi)}°` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
