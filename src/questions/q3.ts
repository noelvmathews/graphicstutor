import { Arc, Dm, Dot, L, T, Tint, f1, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { sides, xyLine } from "./common";

export function q3(): Question {
  const S = new Sheet();
  const R = 25, H = 60, cx = 50, o: Pt = [cx, -40];
  const names = ["a", "b", "c", "d", "e", "f"];
  const ang = [150, 210, 270, 330, 30, 90];
  const V = ang.map((g) => polar(o, R, g));
  const wx = R * Math.cos(rad(30));
  const apex: Pt = [cx, H];
  const TL = Math.hypot(H, R);
  const dirs = ["NW", "SW", "S", "SE", "NE", "N"] as const;

  S.stage("Draw XY and the TOP VIEW (hexagon)",
    "Draw XY. Below it draw a regular hexagon of side 25 mm with two sides (ab and de) perpendicular to XY (vertical on the paper). Join the centre o to all six corners — these are the six slant edges seen from above.");
  xyLine(S, 15, 105);
  sides(S, names, V);
  V.forEach((v, i) => S.add(`Join o to ${names[i]}`, L(o, v)));
  S.add("Label a to f and the centre o", [...V.map((v, i) => T(v, names[i], dirs[i])), Dot(o), T(o, "o", "NE")]);
  S.add("Dimension the base side 25", Dm(V[1], V[0], 7, "25"));

  S.stage("Project up and draw the FRONT VIEW",
    "Project the corners up to XY: b′(a′), c′(f′), d′(e′). Mark the apex o′ 60 mm above the centre and join it to the base points. The edge o′c′(f′) is vertical, but o′b′ and o′d′ are NOT true length — the slant edges are inclined to the VP.");
  for (const x of [-wx, 0, wx]) S.add(`Project the corners at x = ${x === 0 ? "0" : x < 0 ? "−" : "+"}${f1(Math.abs(x))} up to XY`, L([cx + x, o[1] - (x === 0 ? R : R / 2)], [cx + x, 0], "guide"));
  S.add("Draw the base of the front view on XY", L([cx - wx, 0], [cx + wx, 0]));
  S.add("Mark the apex o′, 60 mm above the centre", [L([cx, 0], apex, "axis"), Dot(apex), T(apex, "o′", "N"), Dm([cx - wx, 0], [cx - wx, H], 8, "60")]);
  S.add("Join o′ to b′(a′)", L(apex, [cx - wx, 0]));
  S.add("Join o′ to d′(e′)", L(apex, [cx + wx, 0]));
  S.add("Join o′ to c′(f′) — the vertical edge", L(apex, [cx, 0]));
  S.add("Label the base points", [T([cx - wx, 0], "b′(a′)", "SW"), T([cx, 0], "c′(f′)", "S"), T([cx + wx, 0], "d′(e′)", "SE")]);

  S.stage("Find the TRUE LENGTH (TL) of a slant edge",
    `In the top view, with centre o and radius oe draw an arc from e until it is horizontal (parallel to XY) — point e₁. Project e₁ up to XY (e₁′) and join o′e₁′. This line is the TRUE LENGTH of every slant edge: TL = √(60² + 25²) = ${f1(TL)} mm.`);
  const e1: Pt = [o[0] + R, o[1]];
  S.add("Swing e about o until oe is horizontal", Arc(o, R, 30, 0));
  S.add("Mark e₁ on the horizontal through o", [L(o, e1, "guide"), Dot(e1), T(e1, "e₁", "SE")]);
  S.add("Project e₁ up to XY as e₁′", [L(e1, [e1[0], 0], "guide"), Dot([e1[0], 0]), T([e1[0], 0], "e₁′", "E")]);
  S.add(`Join o′e₁′ — TRUE LENGTH = ${f1(TL)} mm`, [L(apex, [e1[0], 0], "result"), T([cx + 14, H / 2 - 6], `TL = ${f1(TL)}`, "E", 1.8, true)]);

  const O: Pt = [135, 30];
  const phi = 2 * (Math.asin(25 / (2 * TL)) * 180) / Math.PI;
  const a0 = -3 * phi;
  const D = Array.from({ length: 7 }, (_, k) => polar(O, TL, a0 + k * phi));
  const dn = ["A", "B", "C", "D", "E", "F", "A"];

  S.stage("Development: centre O and arc of radius TL",
    "Choose a point O. With radius TL = 65 mm draw a long arc. Take any point A on it and join OA. Reason: for a pyramid every lateral face is a triangle with two sides equal to TL, so all the corners lie on this arc.");
  S.add("Mark the centre O", [Dot(O), T(O, "O", "W")]);
  S.add(`Draw an arc of radius TL = ${f1(TL)}`, Arc(O, TL, a0 - 8, a0 + 6 * phi + 8, "guide"));
  S.add("Take A on the arc and join OA", [L(O, D[0], "guide"), ...[Dot(D[0]), T(D[0], "A", "SE")]]);

  S.stage("Step off six chords of 25 mm: B, C, D, E, F, A",
    "From A, with the compass set to the base edge 25 mm, cut the arc successively to get B, C, D, E, F and A (6 steps). This is exact for a pyramid because each face is a flat triangle, so the chord is the real base edge.");
  for (let k = 1; k <= 6; k++) S.add(`Step off chord ${dn[k - 1]}${dn[k]} = 25 mm`, [L(D[k - 1], D[k], "result"), Dot(D[k]), T(D[k], dn[k], k === 6 ? "NE" : "E")]);

  S.stage("Join O to each point — DEVELOPMENT COMPLETE",
    "Join O to B, C, D, E, F and A. The 6 triangles are the 6 lateral faces. Final answer: 6 congruent isosceles triangles, slant edge 65, base 25.");
  for (let k = 1; k <= 6; k++) S.add(`Join O to ${dn[k]}`, L(O, D[k], "result"));
  S.add("Shade the finished development (the answer)", Tint([O, ...D]));

  return {
    id: 3, name: "Hexagonal pyramid", family: "Pyramid · lateral surface",
    text: "Draw the development of the lateral surfaces of the hexagonal pyramid of base side 25 mm and altitude 60 mm which is resting vertically on its base on the ground with two of the sides of the base perpendicular to the VP.",
    twist: "The slant edges are NOT parallel to the VP, so the front view shows them shorter than real. Find the TRUE LENGTH by rotating one edge (oe) until it is parallel to XY: TL = √(60² + 25²) = 65 mm. In the net every face is a triangle with two sides = TL (65) and base = 25: draw an arc of radius TL, then step off six chords of 25 mm.",
    answer: "Six congruent isosceles triangles: slant edge 65 mm, base 25 mm, fanned out from O.",
    facts: [
      { label: "True length of slant edge", value: `${f1(TL)} mm` },
      { label: "Chord (base edge)", value: "25 mm × 6" },
      { label: "Angle between neighbouring edges", value: `${f1(phi)}°` },
      { label: "Triangle height (slant height)", value: `${f1(Math.sqrt(TL * TL - 12.5 * 12.5))} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
