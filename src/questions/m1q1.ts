import { Arc, Dm, Dot, L, T, f1, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { xyLine } from "./common";

/** Module I · Q1: Line PQ in 4th quadrant (P in VP and 10 mm below HP), TL = 60, TVL = 50, FVL = 39 */
export function m1q1(): Question {
  const S = new Sheet();

  const TL = 60;
  const TVL = 50;
  const FVL = 39;
  const pDepth = 10; // P is 10 mm below HP -> p' is 10 mm below XY; P is in VP -> p lies on XY

  // Reference coordinates (x: left-to-right, y: up from XY)
  const px = 65;
  const p: Pt = [px, 0];
  const pp: Pt = [px, -pDepth];

  // Phase 2: Locus of q' (Lower Locus)
  const q1: Pt = [px + TVL, 0];
  const dz = Math.sqrt(TL * TL - TVL * TVL); // vertical drop from p' to Locus of q' = sqrt(3600 - 2500) = sqrt(1100) ≈ 33.166 mm
  const q1p: Pt = [px + TVL, -pDepth - dz];
  const theta = (Math.acos(TVL / TL) * 180) / Math.PI; // ≈ 33.557°

  // Phase 3: Locus of q (Upper Locus)
  const q2p: Pt = [px + FVL, -pDepth];
  const dy = Math.sqrt(TL * TL - FVL * FVL); // vertical rise from p (XY) to Locus of q = sqrt(3600 - 1521) = sqrt(2079) ≈ 45.596 mm
  const q2: Pt = [px + FVL, dy];
  const phi = (Math.acos(FVL / TL) * 180) / Math.PI; // ≈ 49.458°

  // Phase 4: Final Views (q and q' lie on the exact same vertical projector)
  // Top view pq: radius TVL = 50 from p(px, 0) intersecting y = dy => x_q - px = sqrt(TVL^2 - dy^2) = sqrt(2500 - 2079) = sqrt(421) ≈ 20.518 mm
  const dx = Math.sqrt(TVL * TVL - dy * dy);
  const q: Pt = [px + dx, dy];
  const qp: Pt = [px + dx, -pDepth - dz];

  const xLeft = 20;
  const xRight = 155;
  const locusX0 = px - 8;
  const locusX1 = px + 66;

  // Angles for clean construction arcs
  const angQ1p = (Math.atan2(q1p[1] - pp[1], q1p[0] - pp[0]) * 180) / Math.PI; // -33.56°
  const angQ2 = (Math.atan2(q2[1] - p[1], q2[0] - p[0]) * 180) / Math.PI; // +49.46°
  const angQ = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI; // +65.77°
  const angQp = (Math.atan2(qp[1] - pp[1], qp[0] - pp[0]) * 180) / Math.PI; // -58.26°

  // Phase 1: Reference Line & End P
  S.stage(
    "Phase 1: Reference Line & End P",
    "Draw the thin horizontal reference line XY. Since end P lies in the VP, its top view p has zero distance from XY and sits directly on XY. Since P is 10 mm below the HP, its front view p′ lies 10 mm vertically below XY."
  );
  xyLine(S, xLeft, xRight);
  S.add(
    "Locate top view p on XY",
    [Dot(p), T(p, "p", "NW")],
    "End P lies in the VP, so its top view p sits directly on the reference line XY."
  );
  S.add(
    "Project vertically downwards from p",
    L(p, [px, -22], "guide"),
    "Front and top views of the same point always lie on a single vertical projector."
  );
  S.add(
    "Locate front view p′ 10 mm below XY",
    [Dot(pp), T(pp, "p′", "SW")],
    "End P is 10 mm below the HP, placing p′ 10 mm below XY in the fourth quadrant."
  );

  // Phase 2: Finding the Locus of q' (Lower Locus)
  S.stage(
    "Phase 2: Finding the Locus of q′ (Lower Locus)",
    "Rotate the top view pq parallel to XY (length TVL = 50 mm to q₁) and project vertically down. Cutting that projector from p′ with radius equal to True Length (TL = 60 mm) locates q₁′, fixing the horizontal Locus of q′ and the true inclination θ with the HP."
  );
  S.add(
    "Mark q₁ 50 mm (TVL) to the right of p along XY",
    [Dot(q1), T(q1, "q₁", "NE"), Dm(p, q1, 6, "TVL = 50")],
    "Laying off TVL = 50 mm along XY represents the top view rotated parallel to the VP."
  );
  S.add(
    "Project q₁ vertically downwards below XY",
    L(q1, [q1[0], q1p[1] - 8], "guide"),
    "The true-length front view endpoint q₁′ must lie directly below q₁."
  );
  S.add(
    "With centre p′ and radius TL = 60 mm, cut the projector at q₁′",
    [Arc(pp, TL, angQ1p - 12, angQ1p + 12, "guide"), Dot(q1p), T(q1p, "q₁′", "SE")],
    "Because pq₁ is parallel to XY, p′q₁′ appears in true length (60 mm)."
  );
  S.add(
    "Draw the horizontal Locus of q′ through q₁′",
    [L([locusX0, q1p[1]], [locusX1, q1p[1]], "axis"), T([locusX1, q1p[1]], "Locus of q′", "E")],
    "Every valid front view position of end Q must lie on this horizontal locus line."
  );

  // Phase 3: Finding the Locus of q (Upper Locus)
  S.stage(
    "Phase 3: Finding the Locus of q (Upper Locus)",
    "Draw a horizontal line through p′, mark q₂′ at FVL = 39 mm, and project vertically upwards above XY. Cutting that projector from p with radius TL = 60 mm locates q₂, fixing the horizontal Locus of q and the true inclination φ with the VP."
  );
  S.add(
    "Draw a thin horizontal reference line to the right from p′",
    L(pp, [locusX1, pp[1]], "guide"),
    "Provides the horizontal baseline through p′ to measure the Front View Length and angle θ."
  );
  S.add(
    "Mark q₂′ 39 mm (FVL) to the right of p′",
    [Dot(q2p), T(q2p, "q₂′", "SE"), Dm(pp, q2p, -6, "FVL = 39")],
    "Laying off FVL = 39 mm parallel to XY represents the front view rotated parallel to the HP."
  );
  S.add(
    "Project q₂′ vertically upwards above XY",
    L(q2p, [q2p[0], q2[1] + 8], "guide"),
    "The true-length top view endpoint q₂ must lie vertically above q₂′."
  );
  S.add(
    "With centre p and radius TL = 60 mm, cut the projector at q₂",
    [Arc(p, TL, angQ2 - 12, angQ2 + 12, "guide"), Dot(q2), T(q2, "q₂", "NE")],
    "Because p′q₂′ is parallel to XY, pq₂ appears in true length (60 mm)."
  );
  S.add(
    "Draw the horizontal Locus of q through q₂",
    [L([locusX0, q2[1]], [locusX1, q2[1]], "axis"), T([locusX1, q2[1]], "Locus of q", "E")],
    "Every valid top view position of end Q must lie on this horizontal locus line."
  );

  // Phase 4: Constructing the Final Views
  S.stage(
    "Phase 4: Constructing the Final Views",
    "Swing the Top View Length (50 mm) from p onto the Locus of q to get q, and swing the Front View Length (39 mm) from p′ onto the Locus of q′ to get q′. Both final endpoints q and q′ must align on the exact same vertical projector."
  );
  S.add(
    "With centre p and radius TVL = 50 mm, cut the Locus of q at q",
    [Arc(p, TVL, 0, angQ + 10, "guide"), Dot(q), T(q, "q", "NW")],
    "Swinging pq₁ (50 mm) upwards onto the Locus of q locates the final top view end q."
  );
  S.add(
    "Join p to q — final Top View (TVL = 50 mm)",
    [L(p, q, "result"), T([p[0] + (q[0] - p[0]) * 0.55, p[1] + (q[1] - p[1]) * 0.55], "TVL", "NW", 2)],
    "Dark continuous line representing the final top view pq above XY."
  );
  S.add(
    "With centre p′ and radius FVL = 39 mm, cut the Locus of q′ at q′",
    [Arc(pp, FVL, angQp - 10, 0, "guide"), Dot(qp), T(qp, "q′", "SW")],
    "Swinging p′q₂′ (39 mm) downwards onto the Locus of q′ locates the final front view end q′."
  );
  S.add(
    "Join p′ to q′ — final Front View (FVL = 39 mm)",
    [L(pp, qp, "result"), T([pp[0] + (qp[0] - pp[0]) * 0.55, pp[1] + (qp[1] - pp[1]) * 0.55], "FVL", "SW", 2)],
    "Dark continuous line representing the final front view p′q′ below XY."
  );
  S.add(
    "Verify alignment: q and q′ lie on the same vertical projector",
    L(q, qp, "guide"),
    "Accuracy check: q (top view) and q′ (front view) align vertically on x = +20.5 mm from p."
  );

  // Phase 5: True Lengths, Angles & Dimensioning
  S.stage(
    "Phase 5: True Lengths, Angles & Dimensioning",
    "Join pq₂ and p′q₁′ to display the True Length lines (60 mm), mark the true inclinations θ ≈ 33.56° (with HP) and φ ≈ 49.46° (with VP), and dimension the 10 mm position of end P below the HP."
  );
  S.add(
    "Join p to q₂ (True Length in top view, TL = 60 mm)",
    [L(p, q2, "object"), T([p[0] + (q2[0] - p[0]) * 0.62, p[1] + (q2[1] - p[1]) * 0.62], "TL", "SE", 2)],
    "pq₂ shows the true length (60 mm) and makes true inclination φ with XY."
  );
  S.add(
    "Join p′ to q₁′ (True Length in front view, TL = 60 mm)",
    [L(pp, q1p, "object"), T([pp[0] + (q1p[0] - pp[0]) * 0.62, pp[1] + (q1p[1] - pp[1]) * 0.62], "TL", "NE", 2)],
    "p′q₁′ shows the true length (60 mm) and makes true inclination θ with the horizontal."
  );
  S.add(
    `Mark true inclinations θ = ${theta.toFixed(2)}° (HP) and φ = ${phi.toFixed(2)}° (VP)`,
    [
      Arc(pp, 16, -theta, 0, "dim"),
      T([pp[0] + 18 * Math.cos(rad(-theta / 2)), pp[1] + 18 * Math.sin(rad(-theta / 2))], `θ=${theta.toFixed(1)}°`, "E", 1.5),
      Arc(p, 15, 0, phi, "dim"),
      T([p[0] + 17 * Math.cos(rad(phi / 2)), p[1] + 17 * Math.sin(rad(phi / 2))], `φ=${phi.toFixed(1)}°`, "E", 1.5),
    ],
    "cos θ = 50/60 ⇒ θ ≈ 33.56° (33°33′); cos φ = 39/60 ⇒ φ ≈ 49.46° (49°27′)."
  );
  S.add(
    "Dimension 10 mm distance of p′ below XY",
    Dm(p, pp, 8, "10"),
    "Completes all required dimensions and annotations for the projection of line PQ."
  );

  return {
    id: 1,
    name: "Line PQ inclined to both HP & VP (4th Quadrant)",
    family: "Lines · true length & inclinations",
    text: "A line PQ has a true length of 60 mm, top view length of 50 mm, and front view length of 39 mm. End P lies in the VP and 10 mm below the HP, with the line extending into the fourth quadrant. Draw the projections of line PQ and determine its true inclinations with the HP (θ) and VP (φ).",
    twist: "End P lies in the VP (p on XY) and 10 mm below the HP (p′ is 10 mm below XY), placing both views in the fourth quadrant (top view above XY, front view below XY). Lay off TVL = 50 mm along XY and cut TL = 60 mm from p′ to get the Locus of q′ (θ = cos⁻¹(50/60) ≈ 33.56°); lay off FVL = 39 mm horizontally from p′ and cut TL = 60 mm from p to get the Locus of q (φ = cos⁻¹(39/60) ≈ 49.46°). Finally, swing TVL onto Locus of q and FVL onto Locus of q′ so q and q′ align on the same vertical projector.",
    answer: "Inclination with HP: θ = cos⁻¹(50/60) ≈ 33.56° (33° 33′). Inclination with VP: φ = cos⁻¹(39/60) ≈ 49.46° (49° 27′). Top view pq (50 mm) lies above XY and front view p′q′ (39 mm) lies below XY on a common vertical projector.",
    facts: [
      { label: "True Length (TL)", value: "60 mm" },
      { label: "Top View Length (TVL)", value: "50 mm" },
      { label: "Front View Length (FVL)", value: "39 mm" },
      { label: "Inclination with HP (θ)", value: "33.56° (33°33′)" },
      { label: "Inclination with VP (φ)", value: "49.46° (49°27′)" },
    ],
    stages: S.stages,
    steps: S.steps,
  };
}
