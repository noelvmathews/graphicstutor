import { Dm, Dot, L, T, Tint, f1 } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { xyLine } from "./common";

export function q1(): Question {
  const S = new Sheet();
  const x0 = 40, x1 = 70, H = 60;
  const a: Pt = [x0, -25], b: Pt = [x0, -70], c: Pt = [x1, -70], d: Pt = [x1, -25];
  const sx = [110, 140, 185, 215, 260]; // 2,3,4,1,2 on the stretch-out line
  const low = ["2", "3", "4", "1", "2"], up = ["B", "C", "D", "A", "B"];

  S.stage("Draw XY and the TOP VIEW",
    "Draw the reference line XY. Below it draw the top view: a rectangle abcd of 30 × 45 mm. Keep the 30 mm edges (bc and da) parallel to XY — that is exactly what “shorter edge of the base parallel to the VP” means.");
  xyLine(S, 15, 105);
  S.add("Draw edge ab (45 mm)", L(a, b));
  S.add("Draw edge bc (30 mm, ∥ XY)", L(b, c));
  S.add("Draw edge cd (45 mm)", L(c, d));
  S.add("Draw edge da (30 mm, ∥ XY)", L(d, a));
  S.add("Label the corners a(1), b(2), c(3), d(4)", [T(a, "a(1)", "NW"), T(b, "b(2)", "SW"), T(c, "c(3)", "SE"), T(d, "d(4)", "NE")]);
  S.add("Dimension the base 30 × 45", [Dm(b, c, -8, "30"), Dm(c, d, -8, "45")]);

  S.stage("Project up and draw the FRONT VIEW",
    "Every point of the front view lies vertically above the same point of the top view, so draw vertical projectors up from the top view. On XY the width is 30 mm; going up 60 mm (the axis) gives a rectangle 30 wide × 60 high.");
  S.add("Project the left edge (a, b) upwards", L([x0, -70], [x0, 72], "guide"));
  S.add("Project the right edge (c, d) upwards", L([x1, -70], [x1, 72], "guide"));
  S.add("Mark 2′(1′) and 3′(4′) where the projectors meet XY", [Dot([x0, 0]), Dot([x1, 0]), T([x0, 0], "2′(1′)", "SW"), T([x1, 0], "3′(4′)", "SE")]);
  S.add("Draw the base of the front view on XY", L([x0, 0], [x1, 0]));
  S.add("Erect the left edge 60 mm", L([x0, 0], [x0, H]));
  S.add("Erect the right edge 60 mm", L([x1, 0], [x1, H]));
  S.add("Join the tops — front view complete", L([x0, H], [x1, H]));
  S.add("Label b′(a′), c′(d′) and dimension the height", [T([x0, H], "b′(a′)", "NW"), T([x1, H], "c′(d′)", "NE"), Dm([x0, 0], [x0, H], 9, "60")]);

  S.stage("Stretch-out line (the base of the development)",
    "Draw a line parallel to XY and mark 2, 3, 4, 1, 2 on it using the TRUE base edges from the top view: 30, 45, 30, 45. Total length = perimeter = 2 × (30 + 45) = 150 mm. Start at 2 (= b) and keep the order of the top view.");
  S.add("Draw the stretch-out line, 150 mm long", [L([sx[0], 0], [sx[4], 0], "result"), Dm([sx[0], 0], [sx[4], 0], -42, "150 = 2 × (30 + 45)")]);
  for (let i = 0; i < 5; i++) {
    const seg = i === 0 ? "" : ` (${[30, 45, 30, 45][i - 1]} mm from the previous point)`;
    S.add(`Mark point ${low[i]}${seg}`, [Dot([sx[i], 0]), T([sx[i], 0], low[i], "S")]);
  }

  S.stage("Erect 60 mm lines — lateral surface done",
    "At every marked point draw a perpendicular of 60 mm (the height of the prism) and join the tops with a line parallel to the stretch-out line. This 150 × 60 rectangle is the lateral surface (the 4 side faces).");
  for (let i = 0; i < 5; i++) S.add(`Erect 60 mm at ${low[i]}`, L([sx[i], 0], [sx[i], H], "result"));
  S.add("Join the tops, name them B, C, D, A, B", [L([sx[0], H], [sx[4], H], "result"), ...up.map((u, i) => T([sx[i], H], u, "N"))]);

  S.stage("Attach the TOP face",
    "FULL development means the top and bottom faces are needed too. The top face is a 30 × 45 rectangle: hang it on the edge BC (the top of the 30 mm face 2-3) and draw it 45 mm upward.");
  S.add("Draw the left side of the top face (45 mm)", L([110, H], [110, H + 45], "result"));
  S.add("Draw the far side (30 mm)", L([110, H + 45], [140, H + 45], "result"));
  S.add("Draw the right side — label A and D", [L([140, H + 45], [140, H], "result"), T([110, H + 45], "A", "NW"), T([140, H + 45], "D", "NE")]);

  S.stage("Attach the BOTTOM face — FULL development complete",
    "The bottom face is also 30 × 45. Hang it on the 45 mm face 3-4 (its lower edge) and draw it 30 mm downward. Final answer: a cross-shaped net of 6 faces — 4 lateral + top + bottom.");
  S.add("Draw the left side of the bottom face (30 mm)", L([140, 0], [140, -30], "result"));
  S.add("Draw the far side (45 mm)", L([140, -30], [185, -30], "result"));
  S.add("Draw the right side — label corners 2 and 1", [L([185, -30], [185, 0], "result"), T([140, -30], "2", "SW"), T([185, -30], "1", "SE")]);
  S.add("Shade the finished net (the answer)", Tint([[110, 0], [110, 105], [140, 105], [140, 60], [260, 60], [260, 0], [185, 0], [185, -30], [140, -30], [140, 0]]));

  return {
    id: 1, name: "Rectangular prism", family: "Prism · full development",
    text: "Draw the full development of the surface of a rectangular prism of base 30 mm × 45 mm and axis 60 mm, having a shorter edge of base parallel to VP.",
    twist: "It says FULL development, so draw the 4 lateral faces AND the top AND the bottom (6 faces). The 30 mm edge is parallel to the VP, so the stretch-out reads 30 – 45 – 30 – 45 = 150 mm. The top face hangs on a 30 mm face (grows 45 mm up); the bottom face hangs on a 45 mm face (grows 30 mm down).",
    answer: "A cross-shaped net: lateral rectangle 150 × 60, top face 30 × 45 on edge BC, bottom face 45 × 30 on edge CD.",
    facts: [
      { label: "Stretch-out length", value: "150 mm" },
      { label: "Lateral rectangle", value: "150 × 60 mm" },
      { label: "Top / bottom faces", value: "30 × 45 mm each" },
      { label: "Total surface area", value: `${f1(2 * 30 * 45 + 150 * 60)} mm²` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
