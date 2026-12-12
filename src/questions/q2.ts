import { Dm, Dot, L, T, Tint, f1, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { sides, xyLine } from "./common";

export function q2(): Question {
  const S = new Sheet();
  const E = 20, H = 75, cx = 50;
  const R = E / (2 * Math.sin(rad(36)));
  const names = ["a", "b", "c", "d", "e"], num = ["1", "2", "3", "4", "5"];
  const ang = [126, 198, 270, 342, 54];
  const cy = -25 - R * Math.sin(rad(126));
  const V: Pt[] = ang.map((g) => polar([cx, cy], R, g));
  const fx = V.map((v) => v[0]);
  const hidden = [true, false, false, false, true]; // a′ and e′ are on the back faces
  const sx = [110, 130, 150, 170, 190, 210];
  const dn = ["a", "b", "c", "d", "e", "a"].map((s) => s.toUpperCase());

  S.stage("Draw XY and the TOP VIEW (regular pentagon)",
    "Draw XY. Below it draw a regular pentagon of side 20 mm with one side (ae) parallel to XY and nearest to it; the opposite corner c points away from XY. This orientation is what “one base edge parallel to the VP” fixes.");
  xyLine(S, 15, 105);
  sides(S, names, V);
  S.add("Label a(1), b(2), c(3), d(4), e(5)", [T(V[0], "a(1)", "NW"), T(V[1], "b(2)", "W"), T(V[2], "c(3)", "S"), T(V[3], "d(4)", "E"), T(V[4], "e(5)", "NE")]);
  S.add("Dimension the side 20", Dm(V[1], V[2], -5, "20"));

  S.stage("Project every vertex up to XY",
    "From each vertex of the top view draw a vertical projector up to XY and mark 2′, 1′, 3′, 5′, 4′ (left to right). These are the positions of the vertical edges in the front view.");
  const order = [1, 0, 2, 4, 3];
  for (const i of order) S.add(`Project ${names[i]} up to XY`, L(V[i], [fx[i], 0], "guide"));
  S.add("Mark 2′, 1′, 3′, 5′, 4′ on XY", order.flatMap((i) => [Dot([fx[i], 0]), T([fx[i], 0], `${num[i]}′`, "S")]));

  S.stage("Raise the height 75 mm — FRONT VIEW",
    "Draw the top line 75 mm above XY and extend each projector to it. Edges a′ and e′ belong to the BACK faces, so they are dashed (hidden); b′, c′, d′ are in front and solid. Vertical edges are parallel to the VP, so their front-view length is already the TRUE length.");
  S.add("Draw the base of the front view on XY", L([fx[1], 0], [fx[3], 0]));
  for (const i of order) S.add(`Erect ${names[i]}′ ${hidden[i] ? "(dashed — hidden)" : ""}`.trim(), L([fx[i], 0], [fx[i], H], hidden[i] ? "hidden" : "object"));
  S.add("Draw the top line at 75 mm", [L([fx[1], H], [fx[3], H]), Dm([fx[1], 0], [fx[1], H], 8, "75")]);
  S.add("Label b′ a′ c′ e′ d′", order.map((i) => T([fx[i], H], `${names[i]}′`, "N")));

  S.stage("Stretch-out line: 5 × 20 = 100 mm",
    "Draw a line parallel to XY and mark 1, 2, 3, 4, 5, 1 at equal 20 mm intervals (the true base edge). Total length = perimeter = 5 × 20 = 100 mm. Start at 1 (= a) as in the top view.");
  S.add("Draw the stretch-out line, 100 mm long", [L([sx[0], 0], [sx[5], 0], "result"), Dm([sx[0], 0], [sx[5], 0], -10, "100 = 5 × 20")]);
  for (let i = 0; i < 6; i++) S.add(`Mark point ${num[i % 5]}${i ? " (20 mm further)" : ""}`, [Dot([sx[i], 0]), T([sx[i], 0], num[i % 5], "S")]);

  S.stage("Erect 75 mm lines and complete the rectangle",
    "At each point draw a perpendicular of 75 mm (all lateral edges are vertical, so they are shown true length). Join the tops and label A B C D E A. Final answer: one rectangle 100 × 75 divided into 5 equal strips.");
  for (let i = 0; i < 6; i++) S.add(`Erect 75 mm at ${num[i % 5]}`, L([sx[i], 0], [sx[i], H], "result"));
  S.add("Join the tops, label A B C D E A", [L([sx[0], H], [sx[5], H], "result"), ...dn.map((s, i) => T([sx[i], H], s, "N"))]);
  S.add("Shade the finished development (the answer)", Tint([[110, 0], [210, 0], [210, H], [110, H]]));

  return {
    id: 2, name: "Pentagonal prism", family: "Prism · lateral surface",
    text: "Draw the development of the lateral surface of a pentagonal prism of 20 mm base edge and 75 mm height, resting on the ground with one of its base edges parallel to VP.",
    twist: "Only the LATERAL surface is asked, so NO pentagon top/bottom. “Edge parallel to VP” just fixes the top-view orientation (edge ae ∥ XY, corner c pointing towards you). All 5 lateral faces are 20 × 75 rectangles, so the net is simply 5 × 20 = 100 mm long and 75 mm high.",
    answer: "One rectangle 100 × 75 mm divided into five 20 × 75 strips (A B C D E A).",
    facts: [
      { label: "Stretch-out length", value: "5 × 20 = 100 mm" },
      { label: "Height", value: "75 mm" },
      { label: "Circumradius of pentagon", value: `${f1(R)} mm` },
      { label: "Lateral area", value: `${f1(100 * 75)} mm²` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
