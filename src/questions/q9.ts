import { Arc, Circ, Curve, Dm, Dot, L, Poly, T, Tint, arcPts, f1, polar } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { dirAt, xyLine } from "./common";

export function q9(): Question {
  const S = new Sheet();
  const R = 30, H = 70, cx = 50, o: Pt = [cx, -50], off = 15, px = cx - off;
  const l = Math.hypot(R, H), th = (R / l) * 360;
  const nm = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ph = nm.map((_, i) => 180 + 45 * i);
  const G = ph.map((p) => polar(o, R, p));
  const apex: Pt = [cx, H];
  const grp = [[0], [1, 7], [2, 6], [3, 5], [4]];
  const baseLab = ["a′", "b′(h′)", "c′(g′)", "d′(f′)", "e′"];
  const al = (p: number) => (p * th) / 360;
  const half = Math.sqrt(R * R - off * off); // 25.98
  const tR = off / R; // t on generator a (x = −30)
  const tQ = off / (R * Math.cos((45 * Math.PI) / 180)); // t on generators h and b
  const zR = H * (1 - tR), zQ = H * (1 - tQ);
  const dR = tR * l, dQ = tQ * l;
  const pPlan: Pt = [px, o[1] + half], tPlan: Pt = [px, o[1] - half];
  const qPlan: Pt = [px, o[1] + off], sPlan: Pt = [px, o[1] - off], rPlan: Pt = [px, o[1]];
  const angP = 120; // plan angle where the plane meets the base circle (cos = −0.5)

  S.stage("Draw XY, the TOP VIEW and divide it in 8 parts",
    "Draw XY. Below it draw a circle of diameter 60 mm, divide it into 8 equal parts a–h and join the points to the centre o.");
  xyLine(S, 15, 105);
  S.add("Draw the circle of diameter 60 mm", [Circ(o, R), Dot(o), T(o, "o", "NE")]);
  S.add("Divide the circle into 8 equal parts — a to h", G.flatMap((g, i) => [Dot(g), T(g, nm[i], dirAt(ph[i]))]));
  G.forEach((g, i) => S.add(`Join o to ${nm[i]}`, L(o, g)));

  S.stage("Project up — FRONT VIEW of the cone",
    "Project the base points to XY: a′, b′(h′), c′(g′), d′(f′), e′. Mark the apex o′ at 70 mm and join.");
  grp.forEach((g, k) => S.add(`Project ${nm[g[0]]}${g.length > 1 ? `, ${nm[g[1]]}` : ""} up to XY as ${baseLab[k]}`, L(G[g[0]], [G[g[0]][0], 0], "guide")));
  S.add("Draw the base of the cone on XY", L([cx - R, 0], [cx + R, 0]));
  S.add("Mark the apex o′ at 70 mm", [L([cx, 0], apex, "axis"), Dot(apex), T(apex, "o′", "N"), Dm([cx - R, 0], [cx - R, H], 9, "70")]);
  grp.forEach((g, k) => S.add(`Join o′ to ${baseLab[k]}`, L(apex, [G[g[0]][0], 0])));
  S.add("Label the base points", grp.map((g, k) => T([G[g[0]][0], 0], baseLab[k], "S")));

  S.stage("Draw the cutting plane 15 mm LEFT of the axis",
    "The plane is perpendicular to BOTH HP and VP, so it is a vertical line, 15 mm to the left of the axis, in BOTH views. Draw it in the top view and in the front view. Keep the right portion (the one with the apex). In the top view it cuts the circle at p and t, and the generators at q (on oh), r (on oa), s (on ob).");
  S.add("Draw the plane 15 mm left of the axis in the top view", [L([px, o[1] - R - 6], [px, o[1] + R + 6], "cut"), Dm([cx, -12], [px, -12], -5, "15")]);
  S.add("Draw the plane in the front view", L([px, 0], [px, H - 6], "cut"));
  S.add("Mark p, q, r, s, t where the plane meets the circle and generators", [
    ...[[pPlan, "p", "NW"], [qPlan, "q", "NW"], [rPlan, "r", "NW"], [sPlan, "s", "NW"], [tPlan, "t", "SW"]].flatMap(([pt, s, d]) => [Dot(pt as Pt), T(pt as Pt, s as string, d as "NW")]),
  ]);

  S.stage("Project the section points to the FRONT VIEW",
    "Draw verticals up from p, q, r, s, t: t′(p′) lie on XY (they are on the base circle), s′(q′) and r′ lie on the generators o′b′(h′) and o′a′. Heights: r′ = 35 mm (half-way up o′a′), s′(q′) ≈ 20.5 mm. The kept part is the polygon t′ – e′ – o′ – r′.");
  S.add("Mark t′(p′) on XY", [Dot([px, 0]), T([px, 0], "t′(p′)", "S")]);
  S.add("Mark r′ on o′a′ — 35 mm high", [Dot([px, zR]), T([px, zR], `r′ (${f1(zR)} mm high)`, "E", 2.4)]);
  S.add("Mark s′(q′) on o′b′(h′) — about 20.5 mm high", [Dot([px, zQ]), T([px, zQ], "s′(q′)", "E")]);
  S.add("Keep the right portion: t′ – e′ – o′ – r′", Poly([[px, 0], [cx + R, 0], apex, [px, zR]], "result", true));

  const lx = (z: number) => cx - R * ((H - z) / H);
  S.stage("True lengths from the apex",
    `The extreme generator o′a′ is true length: l = √(30² + 70²) = ${f1(l)} mm. Draw a horizontal line from s′(q′) to o′a′ (r′ is already on it). Distances from o′: OR = ${f1(dR)}, OQ = OS = ${f1(dQ)}, OP = OT = l = ${f1(l)} (p and t are on the base).`);
  S.add(`Project s′(q′) horizontally onto o′a′ → OQ = OS = ${f1(dQ)}`, [L([px, zQ], [lx(zQ), zQ], "guide"), Dot([lx(zQ), zQ]), T([lx(zQ), zQ], `OQ = OS = ${f1(dQ)}`, "W", 3)]);
  S.add(`r′ is already on o′a′ → OR = ${f1(dR)}`, T([lx(zR), zR], `OR = ${f1(dR)}`, "W", 3));

  const O: Pt = [125, 40];
  const seq = [{ n: "A", p: 180 }, { n: "H", p: 135 }, { n: "G", p: 90 }, { n: "F", p: 45 }, { n: "E", p: 0 }, { n: "D", p: -45 }, { n: "C", p: -90 }, { n: "B", p: -135 }, { n: "A", p: -180 }];
  S.stage("Development of the full cone: sector with 8 generators",
    `Draw a sector with centre O, radius l = ${f1(l)} mm and θ = (r / l) × 360° = (30 / ${f1(l)}) × 360° = ${f1(th)}°. Divide the arc into 8 equal parts and name them A, H, G, F, E, D, C, B, A.`);
  S.add("Mark the centre O", [Dot(O), T(O, "O", "W")]);
  S.add(`Draw the arc of radius l = ${f1(l)} mm, angle θ = ${f1(th)}°`, [Arc(O, l, -th / 2, th / 2, "guide"), T(O, `θ = ${f1(th)}°`, "SW", 5, true)]);
  seq.forEach((q, i) => S.add(`Draw generator O${q.n}${i === 8 ? " (last)" : ""}`, [L(O, polar(O, l, al(q.p)), "guide"), Dot(polar(O, l, al(q.p))), T(polar(O, l, al(q.p)), q.n, dirAt(al(q.p)))]));

  const Pd = polar(O, l, al(angP)), Td = polar(O, l, al(-angP));
  S.stage("Mark P, T on the arc",
    "p and t are on the base, between generators: p lies between h and g, one-third of the way from H to G (15° out of 45°); t lies between c and b, one-third of the way from B to C (as in the top view). Mark P and T on the arc and join them to O.");
  S.add("Mark P one-third of the way from H to G, join OP", [L(O, Pd, "guide"), Dot(Pd), T(Pd, "P", "NE")]);
  S.add("Mark T one-third of the way from B to C, join OT", [L(O, Td, "guide"), Dot(Td), T(Td, "T", "SE")]);

  const Qd = polar(O, dQ, al(135)), Sd = polar(O, dQ, al(-135));
  const Rt = polar(O, dR, al(180)), Rb = polar(O, dR, al(-180));
  S.stage("Mark Q, S and R on their generators",
    `On OH mark OQ = ${f1(dQ)}, on OB mark OS = ${f1(dQ)}, on OA (both the first and the last) mark OR = ${f1(dR)}. ⚠ R is marked twice — on the first OA and on the last OA — because the cut curve crosses that generator at the start and end of the sector.`);
  S.add(`Mark Q on OH at ${f1(dQ)} mm`, [Dot(Qd), T(Qd, "Q", "S")]);
  S.add(`Mark S on OB at ${f1(dQ)} mm`, [Dot(Sd), T(Sd, "S", "N")]);
  S.add(`Mark R on the first OA at ${f1(dR)} mm`, [Dot(Rt), T(Rt, "R", "W")]);
  S.add(`Mark R again on the last OA at ${f1(dR)} mm`, [Dot(Rb), T(Rb, "R", "W")]);

  const hyp = (a: number, b: number) => { const out: Pt[] = []; const n = 8; for (let k = 0; k <= n; k++) { const p = a + ((b - a) * k) / n; out.push(polar(O, ((off / (R * Math.abs(Math.cos((p * Math.PI) / 180)))) * l), al(p))); } return out; };
  const up = hyp(180, angP), dn = hyp(-angP, -180);
  S.stage("Join the curve and arc — DEVELOPMENT COMPLETE",
    "Join R-Q-P with a smooth curve, and T-S-R the same way. Darken the arc P…T (through G, F, E, D, C) and the lines OR, OR. Final answer: shape O – R – Q – P – (arc through G, F, E, D, C) – T – S – R – O = the lateral surface of the right portion.");
  S.add("Join R-Q-P with a smooth curve", Curve(up, "result"));
  S.add("Join T-S-R with a smooth curve", Curve(dn, "result"));
  S.add("Darken the arc P … T (through G, F, E, D, C)", Arc(O, l, al(-angP), al(angP), "result"));
  S.add("Darken the lines OR and OR", [L(O, Rt, "result"), L(O, Rb, "result")]);
  S.add("Shade the finished development (the answer)", Tint([O, ...up, ...arcPts(O, l, al(angP), al(-angP), 30), ...dn]));

  return {
    id: 9, name: "Cone cut by a vertical plane", family: "Cone · profile-plane cut",
    text: "A cone of base diameter 60 mm and height 70 mm is resting on its base on HP. It is cut by a plane perpendicular to both HP and VP, at a distance of 15 mm to the left of the axis. Draw the development of the lateral surface of the right portion of the cut cone.",
    twist: "A plane perpendicular to BOTH HP and VP is a vertical profile plane — it shows as a vertical line in both views. The cut is a hyperbola. Points p and t lie on the BASE circle (between two generators), so they are marked on the arc by their angle. The kept (right) part still contains the apex, so in the net the shape includes O and the curve R-Q-P / T-S-R; R appears twice (first and last generator OA). l = 76.2, θ = 141.8°.",
    answer: "The sector piece O – R – Q – P – arc P…T – T – S – R – O, with R appearing on both end generators.",
    facts: [
      { label: "Slant height l", value: `${f1(l)} mm` },
      { label: "Sector angle θ", value: `${f1(th)}°` },
      { label: "OR (on OA)", value: `${f1(dR)} mm` },
      { label: "OQ = OS", value: `${f1(dQ)} mm` },
      { label: "OP = OT", value: `${f1(l)} mm` },
      { label: "Heights r′ / s′(q′)", value: `${f1(zR)} / ${f1(zQ)} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
