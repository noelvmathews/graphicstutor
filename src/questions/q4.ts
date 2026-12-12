import { Circ, Dm, Dot, L, Tint } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { xyLine } from "./common";

export function q4(): Question {
  const S = new Sheet();
  const D = 55, H = 80, cx = 50, r = D / 2, c: Pt = [cx, -50];
  const len = Math.PI * D;
  const s0 = 110, s1 = s0 + len;

  S.stage("Draw XY and the TOP VIEW (circle)",
    "Draw XY. Below it draw a circle of diameter 55 mm — the top view of the drum.");
  xyLine(S, 15, 105);
  S.add("Draw the circle of diameter 55 mm", [Circ(c, r), Dot(c)]);
  S.add("Dimension the diameter", Dm([cx - r, c[1]], [cx + r, c[1]], -r - 8, "Ø55"));

  S.stage("Project up and draw the FRONT VIEW",
    "Project the left and right ends of the circle up to XY, then go up 80 mm. The front view is a rectangle 55 wide × 80 high.");
  S.add("Project the left end of the circle upwards", L([cx - r, c[1]], [cx - r, H + 8], "guide"));
  S.add("Project the right end of the circle upwards", L([cx + r, c[1]], [cx + r, H + 8], "guide"));
  S.add("Draw the base of the front view on XY", L([cx - r, 0], [cx + r, 0]));
  S.add("Erect the left edge 80 mm", L([cx - r, 0], [cx - r, H]));
  S.add("Erect the right edge 80 mm", L([cx + r, 0], [cx + r, H]));
  S.add("Join the tops — front view complete", [L([cx - r, H], [cx + r, H]), Dm([cx - r, 0], [cx - r, H], 9, "80")]);

  S.stage("Stretch-out line of length πD",
    "Nothing to rotate or project: the lateral surface is just a rectangle. Its length is the circumference πD = π × 55 = 172.8 mm. Use the DIAMETER (55), not the radius — a very common slip.");
  S.add("Draw the stretch-out line πD = 172.8 mm", [L([s0, 0], [s1, 0], "result"), Dm([s0, 0], [s1, 0], -10, "πD = π × 55 = 172.8")]);

  S.stage("Erect 80 mm lines — DEVELOPMENT COMPLETE",
    "At both ends of the line draw perpendiculars of 80 mm (the height of the drum) and join the tops. Final answer: a rectangle 172.8 × 80 mm.");
  S.add("Erect 80 mm at the left end", L([s0, 0], [s0, H], "result"));
  S.add("Erect 80 mm at the right end", L([s1, 0], [s1, H], "result"));
  S.add("Join the tops — rectangle complete", [L([s0, H], [s1, H], "result"), Dm([s0, 0], [s0, H], 9, "80")]);
  S.add("Shade the finished development (the answer)", Tint([[s0, 0], [s1, 0], [s1, H], [s0, H]]));

  return {
    id: 4, name: "Cylinder (oil drum)", family: "Cylinder · lateral surface",
    text: "Draw the development of the lateral surface of a cylindrical oil drum. The drum diameter is 55 mm and height is 80 mm.",
    twist: "Nothing to rotate or project — the lateral surface is just a RECTANGLE: length = circumference = πD = π × 55 = 172.8 mm, width = height = 80 mm. The only thing to calculate is πD (use the DIAMETER, not the radius).",
    answer: "A rectangle 172.8 × 80 mm.",
    facts: [
      { label: "Circumference πD", value: `${len.toFixed(1)} mm` },
      { label: "Height", value: "80 mm" },
      { label: "Lateral area", value: `${(len * H).toFixed(0)} mm²` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
