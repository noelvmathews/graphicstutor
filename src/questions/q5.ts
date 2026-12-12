import { Arc, Circ, Dm, Dot, L, T, Tint, arcPts, f1, polar } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { xyLine } from "./common";

export function q5(): Question {
  const S = new Sheet();
  const r = 25, H = 70, cx = 50, c: Pt = [cx, -45];
  const l = Math.hypot(r, H);
  const th = (r / l) * 360;
  const apex: Pt = [cx, H];
  const O: Pt = [118, 35];
  const A = polar(O, l, -th / 2), B = polar(O, l, th / 2);

  S.stage("Draw XY and the TOP VIEW (circle)", "Draw XY. Below it draw a circle of diameter 50 mm (the base of the cone).");
  xyLine(S, 15, 105);
  S.add("Draw the circle of diameter 50 mm", [Circ(c, r), Dot(c)]);
  S.add("Dimension the diameter", Dm([cx - r, c[1]], [cx + r, c[1]], -r - 8, "Ø50"));

  S.stage("Draw the FRONT VIEW (triangle)",
    "Project the ends of the circle up to XY — this is the base 50 mm. Mark the apex 70 mm above the centre and join it to the base ends to get the triangle.");
  S.add("Project the left end of the circle up to XY", L([cx - r, c[1]], [cx - r, 0], "guide"));
  S.add("Project the right end of the circle up to XY", L([cx + r, c[1]], [cx + r, 0], "guide"));
  S.add("Draw the base of the triangle on XY", L([cx - r, 0], [cx + r, 0]));
  S.add("Mark the apex 70 mm above the centre", [L([cx, 0], apex, "axis"), Dot(apex), T(apex, "o′", "N"), Dm([cx - r, 0], [cx - r, H], 9, "70")]);
  S.add("Join the apex to the left end", L(apex, [cx - r, 0]));
  S.add("Join the apex to the right end", L(apex, [cx + r, 0]));

  S.stage("Find the slant height l (true length)",
    `The slanting side of the triangle is a generator and it is in true length: l = √(r² + h²) = √(25² + 70²) = ${f1(l)} mm. Measure it on the drawing and check it with the formula.`);
  S.add(`Mark the true length l = ${f1(l)} mm`, [L(apex, [cx + r, 0], "result"), Dm(apex, [cx + r, 0], 9, `l = ${f1(l)}`)]);

  S.stage("Development: centre O, radius l",
    "Mark a point O. With radius l = 74.3 mm draw an arc — it will contain the whole base edge of the cone. Radius of the arc = slant height, not the axis (70) and not the base radius.");
  S.add("Mark the centre O", [Dot(O), T(O, "O", "W")]);
  S.add(`Draw an arc of radius l = ${f1(l)} mm`, Arc(O, l, -th / 2 - 12, th / 2 + 12, "guide"));

  S.stage("Mark the sector angle θ",
    `Calculate θ = (r / l) × 360° = (25 / ${f1(l)}) × 360° = ${f1(th)}°. Draw a line OA to the arc, then use a protractor to draw OB at angle θ from OA.`);
  S.add("Draw OA to the arc", [L(O, A, "result"), Dot(A), T(A, "A", "SE")]);
  S.add(`Measure θ = ${f1(th)}° with a protractor`, [Arc(O, 22, -th / 2, th / 2, "dim"), T(polar(O, 22, 0), `θ = ${f1(th)}°`, "E", 1.8, true)]);
  S.add("Draw OB at θ from OA", [L(O, B, "result"), Dot(B), T(B, "B", "NE")]);

  S.stage("Darken the arc AB — DEVELOPMENT COMPLETE",
    "Draw the arc AB (part of the arc of radius l between the two lines). Final answer: a sector of radius 74.3 mm and angle 121.1°. Arc length AB = base circumference = π × 50 = 157.1 mm.");
  S.add("Darken the arc AB", Arc(O, l, -th / 2, th / 2, "result"));
  S.add("Shade the finished sector (the answer)", Tint([O, ...arcPts(O, l, -th / 2, th / 2, 40)]));

  return {
    id: 5, name: "Cone", family: "Cone · lateral surface",
    text: "Draw the development of a cone of base diameter 50 mm and height 70 mm.",
    twist: "The development of a cone is a SECTOR of a circle. Its radius is the SLANT HEIGHT l = √(25² + 70²) = 74.3 mm (NOT 70) and its angle is θ = (r / l) × 360° = (25 / 74.3) × 360° = 121.1° (r = radius 25, NOT diameter 50).",
    answer: "A sector of radius 74.3 mm and angle 121.1°; its arc length is 157.1 mm.",
    facts: [
      { label: "Slant height l", value: `${f1(l)} mm` },
      { label: "Sector angle θ", value: `${f1(th)}°` },
      { label: "Arc length AB", value: `${f1(Math.PI * 50)} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
