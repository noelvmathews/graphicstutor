import { Arc, Circ, Curve, Dm, Dot, L, Poly, T, f1, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { ISO_SCALE, isoCirclePts, isoPt, xyLine } from "./common";

/** Helper to draw isometric scale 0–maxLen on the left */
function drawIsoScale(S: Sheet, origin: Pt, maxLen: number) {
  const pEndTrue = polar(origin, maxLen, 45);
  const pEndIso = polar(origin, maxLen * ISO_SCALE, 30);
  S.add(`Draw Isometric Scale (45° true length vs 30° isometric length up to ${maxLen} mm)`, [
    L(origin, [origin[0] + maxLen + 8, origin[1]], "ref"),
    L(origin, pEndTrue, "guide"),
    L(origin, pEndIso, "object"),
    L(pEndTrue, pEndIso, "guide"),
    T(pEndTrue, `${maxLen} (45°)`, "NE", 1.5),
    T(pEndIso, `Iso ${maxLen} (30°)`, "SE", 1.5),
  ]);
}

/** Module IV · Q1(a): Square lamina (40 mm) Vertical — Isometric View & Isometric Projection */
export function m4q1_a(): Question {
  const S = new Sheet();
  const E = 40;
  const oV: Pt = [45, -10], oP: Pt = [115, -10];

  S.stage("1. Orthographic Projection & Isometric Scale",
    "Draw the 40 × 40 mm vertical square in elevation and construct the 30°/45° isometric scale (Iso 40 = 32.7 mm).");
  xyLine(S, 10, 165);
  S.add("Draw orthographic square (40 mm) & baseline", [
    L([15, 0], [35, 0], "object"), L([35, 0], [35, 40], "object"), L([35, 40], [15, 40], "object"), L([15, 40], [15, 0], "object"),
    L([15, -12], [35, -12], "object"), Dm([15, 0], [15, 40], 6, "40"),
  ]);
  drawIsoScale(S, [15, 52], 40);

  S.stage("2. Isometric View (True Scale 40 mm) & Isometric Projection (Iso 40 = 32.7 mm)",
    "Draw vertical edges AD, BC vertically and horizontal edges AB, DC inclined at 30° to the baseline.");
  const vA = isoPt(oV, 0, 0, 0, 1), vB = isoPt(oV, E, 0, 0, 1), vC = isoPt(oV, E, 0, E, 1), vD = isoPt(oV, 0, 0, E, 1);
  const pA = isoPt(oP, 0, 0, 0, ISO_SCALE), pB = isoPt(oP, E, 0, 0, ISO_SCALE), pC = isoPt(oP, E, 0, E, ISO_SCALE), pD = isoPt(oP, 0, 0, E, ISO_SCALE);
  S.add("Draw Isometric View (40 mm) and Isometric Projection (Iso 40)", [
    L([oV[0] - 15, oV[1]], [oP[0] + 45, oP[1]], "ref"),
    L(vA, vB, "result"), L(vB, vC, "result"), L(vC, vD, "result"), L(vD, vA, "result"),
    T(vA, "A", "S"), T(vB, "B", "E"), T(vC, "C", "NE"), T(vD, "D", "NW"), Dm(vD, vC, 6, "40"),
    L(pA, pB, "result"), L(pB, pC, "result"), L(pC, pD, "result"), L(pD, pA, "result"),
    T(pA, "A", "S"), T(pB, "B", "E"), T(pC, "C", "NE"), T(pD, "D", "NW"), Dm(pD, vC[0] > pC[0] ? pC : pC, 6, "Iso 40"),
  ]);

  return {
    id: 1, name: "Isometric Q1(a): Vertical Square Lamina (View & Projection)", family: "Isometric · Plane Figures",
    text: "Draw the isometric view and isometric projection of a square lamina of 40 mm side when it is placed with its surface: (a) Vertical.",
    twist: "For a vertical square lamina, one pair of edges is vertical and the other pair is inclined at 30° to the horizontal baseline. Isometric View uses true 40 mm; Isometric Projection uses Iso 40 = 40 × 0.8165 = 32.7 mm.",
    answer: "Rhombus with vertical sides (40 mm / 32.7 mm) and 30°-inclined top/bottom edges.",
    facts: [{ label: "True Side (View)", value: "40 mm" }, { label: "Iso Side (Projection)", value: `${f1(40 * ISO_SCALE)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q1(b): Square lamina (40 mm) Horizontal — Isometric View & Isometric Projection */
export function m4q1_b(): Question {
  const S = new Sheet();
  const E = 40;
  const oV: Pt = [55, -15], oP: Pt = [130, -15];

  S.stage("1. Orthographic Projection & Isometric Scale",
    "Draw the 40 × 40 mm horizontal square in top view and construct the isometric scale.");
  xyLine(S, 10, 175);
  S.add("Draw orthographic horizontal square (40 mm)", [
    L([15, 0], [35, 0], "object"), L([15, -8], [35, -8], "object"), L([35, -8], [35, -28], "object"),
    L([35, -28], [15, -28], "object"), L([15, -28], [15, -8], "object"),
  ]);
  drawIsoScale(S, [15, 45], 40);

  S.stage("2. Isometric View & Isometric Projection (Horizontal Rhombus)",
    "Draw both pairs of edges inclined at 30° to the left and right of the horizontal baseline.");
  const vA = isoPt(oV, 0, 0, 0, 1), vB = isoPt(oV, E, 0, 0, 1), vC = isoPt(oV, E, E, 0, 1), vD = isoPt(oV, 0, E, 0, 1);
  const pA = isoPt(oP, 0, 0, 0, ISO_SCALE), pB = isoPt(oP, E, 0, 0, ISO_SCALE), pC = isoPt(oP, E, E, 0, ISO_SCALE), pD = isoPt(oP, 0, E, 0, ISO_SCALE);
  S.add("Draw Horizontal Isometric View (40 mm) & Isometric Projection (Iso 40)", [
    L([oV[0] - 40, oV[1]], [oP[0] + 40, oP[1]], "ref"),
    L(vA, vB, "result"), L(vB, vC, "result"), L(vC, vD, "result"), L(vD, vA, "result"),
    T(vA, "A", "S"), T(vB, "B", "E"), T(vC, "C", "N"), T(vD, "D", "W"), Dm(vD, vC, 6, "40"),
    L(pA, pB, "result"), L(pB, pC, "result"), L(pC, pD, "result"), L(pD, pA, "result"),
    T(pA, "A", "S"), T(pB, "B", "E"), T(pC, "C", "N"), T(pD, "D", "W"), Dm(pD, pC, 6, "Iso 40"),
  ]);

  return {
    id: 2, name: "Isometric Q1(b): Horizontal Square Lamina (View & Projection)", family: "Isometric · Plane Figures",
    text: "Draw the isometric view and isometric projection of a square lamina of 40 mm side when it is placed with its surface: (b) Horizontal.",
    twist: "Both edges AB and AD are drawn at 30° to the horizontal baseline (true 40 mm for Isometric View; 32.7 mm for Isometric Projection).",
    answer: "Horizontal isometric rhombus with all four edges at 30° to the baseline.",
    facts: [{ label: "True Side (View)", value: "40 mm" }, { label: "Iso Side (Projection)", value: `${f1(40 * ISO_SCALE)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q2: 30°-60° Set Square (hypotenuse 80 mm) placed Horizontal — Isometric View & Projection */
export function m4q2(): Question {
  const S = new Sheet();
  // Hypotenuse AB = 80 mm -> AC = 40 mm (opposite 30°), BC = 80*cos(30°) = 69.28 mm (opposite 60°)
  const shortE = 40, longE = 80 * Math.cos(rad(30));
  // Enclose triangle ABC in rectangle of width 80 (along x) and height 40*sin(60°) = 34.64 (along y):
  // Corner C is at x_C = 40 * cos(60°) = 20 mm from A along AB, y_C = 34.64 mm!
  const boxW = 80, boxH = 40 * Math.sin(rad(60));
  const oV: Pt = [70, -18], oP: Pt = [165, -18];

  S.stage("1. Enclosing Rectangle Method & Isometric Scale",
    "Enclose the 30°-60° set square (hypotenuse AB = 80 mm, sides 40 mm & 69.3 mm) inside an 80 × 34.6 mm bounding rectangle.");
  xyLine(S, 10, 235);
  S.add("Draw orthographic set square & bounding box (80 × 34.6 mm)", [
    L([15, -10], [55, -10], "object"), L([55, -10], [25, -10 - boxH / 2], "object"), L([25, -10 - boxH / 2], [15, -10], "object"),
    Dm([15, -10], [55, -10], 5, "80"),
  ]);
  drawIsoScale(S, [15, 42], 80);

  S.stage("2. Isometric View & Isometric Projection of Set Square",
    "Construct the isometric enclosing parallelogram (80 × 34.6 mm), locate vertex C at 20 mm along the rear edge, and join ABC.");
  const drawSetSq = (org: Pt, sc: number, lbl: string) => {
    const p0 = isoPt(org, 0, 0, 0, sc);
    const p1 = isoPt(org, boxW, 0, 0, sc);
    const p2 = isoPt(org, boxW, boxH, 0, sc);
    const p3 = isoPt(org, 0, boxH, 0, sc);
    const pC = isoPt(org, 20, boxH, 0, sc);
    return [
      Poly([p0, p1, p2, p3], "guide", true),
      L(p0, p1, "result"), L(p1, pC, "result"), L(pC, p0, "result"),
      T(p0, "A", "S"), T(p1, "B", "E"), T(pC, "C", "N"), Dm(p3, p2, 6, lbl),
    ];
  };
  S.add("Draw Isometric View (80 mm) and Isometric Projection (Iso 80)", [
    L([oV[0] - 40, oV[1]], [oP[0] + 75, oP[1]], "ref"),
    ...drawSetSq(oV, 1, "80"),
    ...drawSetSq(oP, ISO_SCALE, "Iso 80"),
  ]);

  return {
    id: 3, name: "Isometric Q2: 30°-60° Set Square Horizontal (View & Projection)", family: "Isometric · Non-Isometric Lines",
    text: "Draw the isometric view and isometric projection of a 30°-60° set square whose length of longer edge is 80 mm when the set square is placed horizontal.",
    twist: "Because sides AC (40 mm) and BC (69.3 mm) are non-isometric lines, enclose the triangle in an 80 × 34.6 mm box and locate C at 20 mm along the back edge.",
    answer: "Horizontal isometric view (AB = 80 mm) and isometric projection (AB = Iso 80 = 65.3 mm) constructed via bounding box.",
    facts: [{ label: "Hypotenuse AB", value: "80 mm (Iso 65.3 mm)" }, { label: "Short / Long Legs", value: `${shortE} mm / ${f1(longE)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q3: Circular lamina (Ø50 mm) by Four-Centre Method — (a) Vertical & (b) Horizontal */
export function m4q3(): Question {
  const S = new Sheet();
  const D = 50, r = 25;
  const oVert: Pt = [55, 8], oHoriz: Pt = [145, 5];

  S.stage("1. Four-Centre Isometric Ellipse — (a) Vertical Circle (Ø50 mm)",
    "Enclose the 50 mm circle in a 50 × 50 mm isometric rhombus (one vertical edge, one 30° edge). Join the obtuse corners to the opposite midpoints to obtain the 4 arc centres.");
  xyLine(S, 10, 200);
  const vBox = [isoPt(oVert, 0, 0, 0), isoPt(oVert, D, 0, 0), isoPt(oVert, D, 0, D), isoPt(oVert, 0, 0, D)];
  const vMids = [isoPt(oVert, r, 0, 0), isoPt(oVert, D, 0, r), isoPt(oVert, r, 0, D), isoPt(oVert, 0, 0, r)];
  S.add("Draw vertical isometric rhombus, four-centre construction lines, and ellipse", [
    Poly(vBox, "guide", true),
    L(vBox[1], vMids[2], "guide"), L(vBox[1], vMids[3], "guide"),
    L(vBox[3], vMids[0], "guide"), L(vBox[3], vMids[1], "guide"),
    Curve(isoCirclePts([oVert[0] + r * Math.cos(rad(30)), oVert[1] + r * Math.sin(rad(30)) + r], D, "FR"), "result", true),
    T(vMids[3], "A", "W"), T(vMids[0], "B", "S"), T(vMids[1], "C", "E"), T(vMids[2], "D", "N"), Dm(vBox[3], vBox[2], 6, "50"),
  ]);

  S.stage("2. Four-Centre Isometric Ellipse — (b) Horizontal Circle (Ø50 mm)",
    "Draw a horizontal 50 × 50 mm isometric rhombus (both edges at 30° to baseline), join obtuse corners to opposite midpoints, and draw the horizontal isometric ellipse.");
  const hBox = [isoPt(oHoriz, 0, 0, 0), isoPt(oHoriz, D, 0, 0), isoPt(oHoriz, D, D, 0), isoPt(oHoriz, 0, D, 0)];
  const hMids = [isoPt(oHoriz, r, 0, 0), isoPt(oHoriz, D, r, 0), isoPt(oHoriz, r, D, 0), isoPt(oHoriz, 0, r, 0)];
  S.add("Draw horizontal isometric rhombus, four-centre lines, and ellipse", [
    Poly(hBox, "guide", true),
    L(hBox[1], hMids[2], "guide"), L(hBox[1], hMids[3], "guide"),
    L(hBox[3], hMids[0], "guide"), L(hBox[3], hMids[1], "guide"),
    Curve(isoCirclePts([oHoriz[0], oHoriz[1] + D * Math.sin(rad(30))], D, "H"), "result", true),
    T(hMids[3], "A", "W"), T(hMids[0], "B", "S"), T(hMids[1], "C", "E"), T(hMids[2], "D", "N"), Dm(hBox[3], hBox[2], 6, "50"),
  ]);

  return {
    id: 4, name: "Isometric Q3: Circular Lamina Ø50 mm (Vertical & Horizontal)", family: "Isometric · Four-Centre Method",
    text: "Draw the isometric view of a circular lamina of diameter 50 mm by four centre method if its surface is: (a) Vertical, (b) Horizontal.",
    twist: "In the four-centre method, join the two obtuse corners (120°) of the 50 mm isometric rhombus to the midpoints of the opposite sides to locate all four arc centres.",
    answer: "Two isometric ellipses of major axis 61.2 mm and minor axis 35.4 mm oriented vertically (a) and horizontally (b).",
    facts: [{ label: "Circle Diameter", value: "50 mm" }, { label: "Major / Minor Axes", value: "61.2 mm / 35.4 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q4: Sphere (R = 15 mm) resting centrally on square plate (50 mm) — Isometric View & Projection */
export function m4q4(): Question {
  const S = new Sheet();
  const side = 50, R = 15;
  const oV: Pt = [60, -15], oP: Pt = [155, -15];

  S.stage("1. Orthographic Views & Isometric Scale (True R15 vs Iso R15)",
    "A sphere always projects as a circle of its TRUE radius R = 15 mm in Isometric Projection, and an enlarged radius 1.22 × R = 18.3 mm in Isometric View!");
  xyLine(S, 10, 210);
  drawIsoScale(S, [15, 42], 50);

  S.stage("2. Isometric View (Plate 50 mm, Sphere R = 1.22×15 = 18.3 mm) & Isometric Projection (Plate Iso 50, Sphere R = 15 mm)",
    "Locate the centre P of the top plate, step vertically up by 15 mm (View) or Iso 15 mm (Projection) to sphere centre O, and draw the sphere circle.");
  const drawSpherePlate = (org: Pt, plateSide: number, hCenter: number, sphereR: number, lblSide: string, lblR: string) => {
    const pA = isoPt(org, 0, 0, 0), pB = isoPt(org, plateSide, 0, 0), pC = isoPt(org, plateSide, plateSide, 0), pD = isoPt(org, 0, plateSide, 0);
    const pP = isoPt(org, plateSide / 2, plateSide / 2, 0);
    const pO: Pt = [pP[0], pP[1] + hCenter];
    return [
      Poly([pA, pB, pC, pD], "result", true),
      L(pA, pC, "guide"), L(pB, pD, "guide"),
      L(pP, pO, "axis"), Dot(pP), T(pP, "P", "W"), Dot(pO), T(pO, "O", "NW"),
      Circ(pO, sphereR, "result"),
      T(pA, "B", "S"), T(pB, "C", "E"), T(pC, "D", "N"), T(pD, "A", "W"),
      Dm(pA, pB, -6, lblSide), T([pO[0] + sphereR, pO[1] + 5], lblR, "NE", 1.5),
    ];
  };
  S.add("Draw Isometric View and Isometric Projection of Sphere on Square Plate", [
    L([oV[0] - 45, oV[1]], [oP[0] + 45, oP[1]], "ref"),
    ...drawSpherePlate(oV, side, R, 1.22 * R, "50", "1.22 R15 (18.3)"),
    ...drawSpherePlate(oP, side * ISO_SCALE, R * ISO_SCALE, R, "Iso 50", "R15"),
  ]);

  return {
    id: 5, name: "Isometric Q4: Sphere (R15) on Square Plate (50 mm)", family: "Isometric · Sphere Rule",
    text: "A sphere of radius 15 mm is resting centrally on the top surface of a square plate of side 50 mm and of negligible thickness. Draw the isometric projection and isometric view.",
    twist: "Crucial sphere rule: in Isometric Projection, the sphere's centre height is Iso 15 (12.2 mm) while its apparent circle radius is TRUE R = 15 mm. In Isometric View, centre height is 15 mm and radius is 1.22 × 15 = 18.3 mm.",
    answer: "Isometric Projection: plate Iso 50 (40.8 mm), centre height 12.2 mm, circle radius 15 mm. Isometric View: plate 50 mm, centre height 15 mm, circle radius 18.3 mm.",
    facts: [{ label: "Isometric Projection Radius", value: "True R = 15 mm" }, { label: "Isometric View Radius", value: "1.22 R = 18.3 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q5: Square prism (base 30, length 60) — (a) Axis Vertical & (b) Axis Horizontal */
export function m4q5(): Question {
  const S = new Sheet();
  const B = 30, H = 60;
  const oVert: Pt = [55, -20], oHoriz: Pt = [150, -20];

  S.stage("1. Isometric View — (a) Axis Vertical (30 × 30 × 60 mm)",
    "Draw the horizontal 30 × 30 mm base rhombus (edges at 30° to baseline), erect vertical edges of 60 mm, and join the top rhombus.");
  xyLine(S, 10, 215);
  const b1 = isoPt(oVert, 0, 0, 0), b2 = isoPt(oVert, B, 0, 0), b3 = isoPt(oVert, B, B, 0), b4 = isoPt(oVert, 0, B, 0);
  const tA = isoPt(oVert, 0, 0, H), tB = isoPt(oVert, B, 0, H), tC = isoPt(oVert, B, B, H), tD = isoPt(oVert, 0, B, H);
  S.add("Draw vertical square prism isometric view", [
    L(b1, b2, "result"), L(b2, b3, "guide"), L(b3, b4, "guide"), L(b4, b1, "result"),
    L(tA, tB, "result"), L(tB, tC, "result"), L(tC, tD, "result"), L(tD, tA, "result"),
    L(b1, tA, "result"), L(b2, tB, "result"), L(b4, tD, "result"), L(b3, tC, "guide"),
    T(b1, "1", "S"), T(b2, "2", "E"), T(b4, "4", "W"), T(tA, "A", "S"), T(tB, "B", "E"), T(tC, "C", "N"), T(tD, "D", "W"),
    Dm(b1, b2, -6, "30"), Dm(b2, tB, -7, "60"),
  ]);

  S.stage("2. Isometric View — (b) Axis Horizontal (Length 60 mm along 30° Axis)",
    "Place the 30 × 30 mm square end vertically on the front-right (edges vertical and at +30°) and extend the 60 mm length along the 150° axis.");
  const h1 = isoPt(oHoriz, 0, 0, 0), h2 = isoPt(oHoriz, B, 0, 0), hB = isoPt(oHoriz, B, 0, B), hA = isoPt(oHoriz, 0, 0, B);
  const h4 = isoPt(oHoriz, 0, H, 0), h3 = isoPt(oHoriz, B, H, 0), hC = isoPt(oHoriz, B, H, B), hD = isoPt(oHoriz, 0, H, B);
  S.add("Draw horizontal square prism isometric view", [
    L(h1, h2, "result"), L(h2, hB, "result"), L(hB, hA, "result"), L(hA, h1, "result"),
    L(h1, h4, "result"), L(hA, hD, "result"), L(hB, hC, "result"), L(h4, hD, "result"), L(hD, hC, "result"),
    L(h2, h3, "guide"), L(h4, h3, "guide"), L(h3, hC, "guide"),
    T(h1, "1", "S"), T(h2, "2", "E"), T(hA, "A", "W"), T(hB, "B", "E"), T(hC, "C", "N"), T(hD, "D", "W"), T(h4, "4", "W"),
    Dm(h1, h2, -6, "30"), Dm(hB, hC, 6, "60"),
  ]);

  return {
    id: 6, name: "Isometric Q5: Square Prism (Vertical & Horizontal Axis)", family: "Isometric · Prisms",
    text: "Draw the isometric view of a square prism, side of base 30 mm and 60 mm long when the axis of the prism is: (a) Vertical, (b) Horizontal.",
    twist: "Use true dimensions (30 mm and 60 mm) because Isometric VIEW is asked, not Isometric Projection.",
    answer: "Vertical prism (30 × 30 base, 60 height) and horizontal prism (30 × 30 vertical end, 60 length along 30° axis).",
    facts: [{ label: "Base / Length", value: "30 mm / 60 mm" }, { label: "Scale Used", value: "True Scale (1:1)" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q6: Pentagonal prism (base 20, height 70) resting on base with vertical face ⊥ VP */
export function m4q6(): Question {
  const S = new Sheet();
  const E = 20, H = 70;
  const R = E / (2 * Math.sin(rad(36))); // 17.01 mm
  // Pentagon enclosed in rectangle: width W = R*(1 + cos36) = 30.78 mm, depth D = 2*R*sin72 = 32.36 mm
  const boxW = R * (1 + Math.cos(rad(36)));
  const boxD = 2 * R * Math.sin(rad(72));
  const yOff = (boxD - E) / 2; // offset of a and b along y
  const xCE = R * Math.cos(rad(36)); // x of c and e
  const pts2D: [number, number][] = [
    [0, boxD - yOff], // a(1)
    [0, yOff], // b(2)
    [xCE, 0], // c(3)
    [boxW, boxD / 2], // d(4)
    [xCE, boxD], // e(5)
  ];
  const oI: Pt = [70, -25];

  S.stage("1. Enclose Regular Pentagon (Side 20 mm) in Bounding Box",
    "Since pentagon edges are non-isometric lines, enclose the 20 mm pentagon in a 30.8 × 32.4 mm rectangle and transfer corner offsets to the isometric base box.");
  xyLine(S, 10, 125);
  const bot = pts2D.map(([x, y]) => isoPt(oI, x, y, 0));
  const top = pts2D.map(([x, y]) => isoPt(oI, x, y, H));
  const boxB = [isoPt(oI, 0, 0, 0), isoPt(oI, boxW, 0, 0), isoPt(oI, boxW, boxD, 0), isoPt(oI, 0, boxD, 0)];
  const boxT = [isoPt(oI, 0, 0, H), isoPt(oI, boxW, 0, H), isoPt(oI, boxW, boxD, H), isoPt(oI, 0, boxD, H)];

  S.add("Construct isometric bounding box (30.8 × 32.4 × 70 mm) & pentagonal ends", [
    Poly(boxB, "guide", true), Poly(boxT, "guide", true),
    ...Array.from({ length: 4 }, (_, i) => L(boxB[i], boxT[i], "guide")),
    Poly(top, "result", true),
    L(bot[0], bot[1], "result"), L(bot[1], bot[2], "result"), L(bot[2], bot[3], "result"),
    L(bot[3], bot[4], "guide"), L(bot[4], bot[0], "guide"),
    L(bot[0], top[0], "result"), L(bot[1], top[1], "result"), L(bot[2], top[2], "result"), L(bot[3], top[3], "result"),
    L(bot[4], top[4], "guide"),
    T(top[0], "A", "W"), T(top[1], "B", "SW"), T(top[2], "C", "S"), T(top[3], "D", "E"), T(top[4], "E", "N"),
    Dm(bot[1], bot[2], -6, "20"), Dm(bot[3], top[3], -7, "70"),
  ]);

  return {
    id: 7, name: "Isometric Q6: Pentagonal Prism (Base 20 mm, Height 70 mm)", family: "Isometric · Box / Offset Method",
    text: "Draw the isometric view of pentagonal prism of base 20 mm side and height 70 mm which is resting on its base with a vertical face perpendicular to VP.",
    twist: "Enclose the regular pentagon in a 30.8 × 32.4 mm rectangle, build the isometric box of height 70 mm, and locate all 5 vertices by coordinate offsets.",
    answer: "Isometric view of vertical pentagonal prism (base 20 mm, height 70 mm) constructed using the enclosing box method.",
    facts: [{ label: "Base Side / Height", value: "20 mm / 70 mm" }, { label: "Bounding Box", value: `${f1(boxW)} × ${f1(boxD)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q7: Cylinder (Ø40 mm, length 60 mm) resting on circular base */
export function m4q7(): Question {
  const S = new Sheet();
  const D = 40, H = 60, oI: Pt = [65, -20];

  S.stage("1. Bottom & Top Isometric Rhombi (40 × 40 mm) + Height 60 mm",
    "Construct the bottom 40 × 40 mm isometric rhombus, erect 60 mm vertical edges to form the top rhombus, and draw both ellipses via the four-centre method.");
  xyLine(S, 10, 120);
  const bBox = [isoPt(oI, 0, 0, 0), isoPt(oI, D, 0, 0), isoPt(oI, D, D, 0), isoPt(oI, 0, D, 0)];
  const tBox = [isoPt(oI, 0, 0, H), isoPt(oI, D, 0, H), isoPt(oI, D, D, H), isoPt(oI, 0, D, H)];
  const botEll = isoCirclePts([oI[0], oI[1] + D * Math.sin(rad(30))], D, "H");
  const topEll = isoCirclePts([oI[0], oI[1] + D * Math.sin(rad(30)) + H], D, "H");
  // Extreme left & right generators:
  const leftGenX = oI[0] - (D / 2) * Math.sqrt(3 / 2);
  const rightGenX = oI[0] + (D / 2) * Math.sqrt(3 / 2);
  const genY0 = oI[1] + D * Math.sin(rad(30));

  S.add("Draw isometric cylinder (Ø40 × 60 mm) with four-centre ellipses & tangent generators", [
    Poly(bBox, "guide", true), Poly(tBox, "guide", true),
    ...Array.from({ length: 4 }, (_, i) => L(bBox[i], tBox[i], "guide")),
    Curve(topEll, "result", true),
    Curve(botEll.slice(24, 49), "result", false),
    Curve(botEll.slice(0, 25), "guide", false),
    L([leftGenX, genY0], [leftGenX, genY0 + H], "result"),
    L([rightGenX, genY0], [rightGenX, genY0 + H], "result"),
    Dm(bBox[0], bBox[1], -6, "40"), Dm(bBox[1], tBox[1], -8, "60"),
  ]);

  return {
    id: 8, name: "Isometric Q7: Cylinder (Ø40 mm, Height 60 mm)", family: "Isometric · Curved Solids",
    text: "Draw the isometric view of a cylinder of diameter 40 mm and length 60 mm, if it is resting on one of its circular bases.",
    twist: "Draw both top and bottom 40 × 40 mm isometric ellipses by the four-centre method and join them with two vertical extreme generators; keep the rear half of the bottom ellipse light.",
    answer: "Isometric view of Ø40 × 60 mm vertical cylinder with visible front base arc and full top ellipse.",
    facts: [{ label: "Diameter / Height", value: "40 mm / 60 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q8: Pentagonal pyramid (base 40 mm, height 80 mm) resting on HP with base edge ⊥ VP */
export function m4q8(): Question {
  const S = new Sheet();
  const E = 40, H = 80;
  const R = E / (2 * Math.sin(rad(36))); // 34.03 mm
  const boxW = R * (1 + Math.cos(rad(36))); // 61.55 mm
  const boxD = 2 * R * Math.sin(rad(72)); // 64.72 mm
  const yOff = (boxD - E) / 2;
  const xCE = R * Math.cos(rad(36));
  const pts2D: [number, number][] = [
    [0, boxD - yOff], [0, yOff], [xCE, 0], [boxW, boxD / 2], [xCE, boxD],
  ];
  const oI: Pt = [70, -25];

  S.stage("1. Enclosing Box (61.6 × 64.7 mm) & Base Pentagon",
    "Construct the horizontal isometric bounding rectangle, plot the 5 base corners A–E, and locate base centre o.");
  xyLine(S, 10, 145);
  const boxB = [isoPt(oI, 0, 0, 0), isoPt(oI, boxW, 0, 0), isoPt(oI, boxW, boxD, 0), isoPt(oI, 0, boxD, 0)];
  const bot = pts2D.map(([x, y]) => isoPt(oI, x, y, 0));
  const baseC = isoPt(oI, R, boxD / 2, 0);
  const apex = isoPt(oI, R, boxD / 2, H);

  S.add("Locate base pentagon, project apex O (80 mm high), and join slant edges", [
    Poly(boxB, "guide", true),
    L(baseC, apex, "axis"), Dot(apex), T(apex, "O", "N"),
    L(bot[0], bot[1], "result"), L(bot[1], bot[2], "result"), L(bot[2], bot[3], "result"),
    L(bot[3], bot[4], "guide"), L(bot[4], bot[0], "guide"),
    L(apex, bot[0], "result"), L(apex, bot[1], "result"), L(apex, bot[2], "result"), L(apex, bot[3], "result"),
    L(apex, bot[4], "guide"),
    T(bot[0], "A", "W"), T(bot[1], "B", "SW"), T(bot[2], "C", "SE"), T(bot[3], "D", "E"), T(bot[4], "E", "NW"),
    Dm(bot[1], bot[2], -6, "40"), Dm([apex[0] + 35, baseC[1]], [apex[0] + 35, apex[1]], -6, "80"),
  ]);

  return {
    id: 9, name: "Isometric Q8: Pentagonal Pyramid (Base 40 mm, Height 80 mm)", family: "Isometric · Pyramids",
    text: "A pentagonal pyramid of side 40 mm and height 80 mm is resting on HP with one of its base side perpendicular to VP. Draw its isometric view.",
    twist: "Locate the base centre o inside the 61.6 × 64.7 mm isometric box, raise a vertical axis of 80 mm to apex O, and join O to all five base corners.",
    answer: "Isometric view of pentagonal pyramid (base 40 mm, height 80 mm) with front slant edges OA, OB, OC, OD visible and OE hidden.",
    facts: [{ label: "Base Side / Height", value: "40 mm / 80 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q9: Truncated cone (base Ø60, top Ø30, axis 40) surmounted by hemisphere (Ø40, flat face up) */
export function m4q9(): Question {
  const S = new Sheet();
  const D1 = 60, D2 = 30, H = 40, R_hemi = 20;
  const oI: Pt = [75, -25];

  S.stage("1. Frustum of Cone (Ø60 bottom, Ø30 top, Height 40 mm)",
    "Draw the bottom Ø60 isometric ellipse and the concentric top Ø30 isometric ellipse at height 40 mm, joined by tangent slant generators.");
  xyLine(S, 10, 145);
  const cBot: Pt = [oI[0], oI[1] + (D1 / 2) * Math.sin(rad(30)) * 2];
  const cTop: Pt = [cBot[0], cBot[1] + H];
  const ellBot = isoCirclePts(cBot, D1, "H");
  const ellTop = isoCirclePts(cTop, D2, "H");

  S.add("Draw frustum of cone (Ø60 to Ø30, height 40 mm)", [
    ...halves(ellBot),
    Curve(ellTop, "result", true),
    L(ext(ellBot, -1), ext(ellTop, -1), "result"), L(ext(ellBot, 1), ext(ellTop, 1), "result"),
    L(cBot, cTop, "axis"),
  ]);

  S.stage("2. Hemisphere (Ø40, Flat Face Up) Centrally on Top",
    "Since the hemisphere rests on its curved pole with its flat face upward, its centre O lies R = 20 mm above the top face of the frustum, and its spherical profile has radius 1.22 × R20 = 24.4 mm.");
  const cHemi: Pt = [cTop[0], cTop[1] + R_hemi];
  const ellHemi = isoCirclePts(cHemi, 2 * R_hemi, "H");
  const appR = 1.22 * R_hemi;
  S.add("Draw hemisphere (flat Ø40 ellipse at top + 1.22 R20 spherical arc)", [
    Dot(cHemi), T(cHemi, "O", "N"),
    Curve(ellHemi, "result", true),
    Arc(cHemi, appR, 180, 360, "result"),
    T([cHemi[0] - appR, cHemi[1] - 6], "1.22 R20", "W", 1.5),
  ]);

  return {
    id: 10, name: "Isometric Q9: Frustum of Cone + Inverted Hemisphere", family: "Isometric · Composite Solids",
    text: "A truncated cone is having base diameter 60 mm, top diameter 30 mm and axis 40 mm. A hemisphere 40 mm in diameter is resting centrally on top of this, with its flat face facing upward. Draw the isometric view of the combination of solids.",
    twist: "In Isometric View, the hemisphere's curved boundary is drawn with true radius 1.22 × R20 = 24.4 mm centred at O (20 mm above the frustum), while its flat top face is an isometric ellipse of Ø40 mm.",
    answer: "Composite isometric view of Ø60/Ø30 × 40 mm cone frustum surmounted by Ø40 mm hemisphere (flat face up).",
    facts: [{ label: "Frustum Ø / Height", value: "60 → 30 mm / 40 mm" }, { label: "Hemisphere View R", value: "1.22 × 20 = 24.4 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q10: Cylinder (Ø50, height 70) surmounted centrally by sphere (Ø30) — Isometric Projection */
export function m4q10(): Question {
  const S = new Sheet();
  const D = 50, H = 70, R = 15;
  const oI: Pt = [75, -35];

  S.stage("1. Isometric Scale & Cylinder (Iso Ø50, Iso 70)",
    "Because Isometric PROJECTION is asked, scale the cylinder to Iso 50 (40.8 mm) and Iso 70 (57.2 mm), while keeping the sphere at TRUE radius R = 15 mm.");
  xyLine(S, 10, 145);
  drawIsoScale(S, [15, 45], 70);

  const dIso = D * ISO_SCALE, hIso = H * ISO_SCALE, rIso = R * ISO_SCALE;
  const cBot: Pt = [oI[0], oI[1] + dIso * Math.sin(rad(30))];
  const cTop: Pt = [cBot[0], cBot[1] + hIso];
  const cSph: Pt = [cTop[0], cTop[1] + rIso];
  const ellBot = isoCirclePts(cBot, dIso, "H");
  const ellTop = isoCirclePts(cTop, dIso, "H");

  S.add("Draw Isometric Projection of Cylinder (Iso 50 × Iso 70) + Sphere (True R15)", [
    ...halves(ellBot),
    Curve(ellTop, "result", true),
    L(ext(ellBot, -1), ext(ellTop, -1), "result"), L(ext(ellBot, 1), ext(ellTop, 1), "result"),
    L(cBot, cSph, "axis"), Dot(cSph), T(cSph, "O", "NW"),
    Circ(cSph, R, "result"),
    T([cSph[0] + R, cSph[1] + 4], "R15", "NE", 1.5),
  ]);

  return {
    id: 11, name: "Isometric Q10: Cylinder + Sphere (Isometric Projection)", family: "Isometric · Composite Projection",
    text: "A cylinder 50 mm base diameter and 70 mm high is resting on its base on the HP. It is surmounted centrally by a sphere of 30 mm diameter. Draw the isometric projection of the solids.",
    twist: "Use Isometric Scale (0.8165) for the cylinder (Iso 50 × Iso 70) and the sphere's centre offset (Iso 15 = 12.2 mm), but draw the sphere's outline with its TRUE radius R = 15 mm.",
    answer: "Isometric projection of cylinder (Iso 50 × Iso 70) surmounted centrally by sphere of true radius R15.",
    facts: [{ label: "Cylinder Iso Ø / H", value: `${f1(dIso)} / ${f1(hIso)} mm` }, { label: "Sphere Radius", value: "True R = 15 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q11: Funnel (Cylinder Ø20 × 40 + Frustum Ø20 to Ø70 × 40) — Isometric View */
export function m4q11(): Question {
  const S = new Sheet();
  const D1 = 20, D2 = 70, H1 = 40, H2 = 40;
  const oI: Pt = [75, -35];

  S.stage("1. Lower Cylindrical Spout (Ø20 × 40 mm) & Upper Conical Frustum (Ø20 to Ø70 × 40 mm)",
    "Construct concentric isometric ellipses at z = 0 (Ø20), z = 40 mm (Ø20), and z = 80 mm (Ø70), joined by vertical and slant tangent generators.");
  xyLine(S, 10, 145);
  const c0: Pt = [oI[0], oI[1] + D2 * Math.sin(rad(30))];
  const c1: Pt = [c0[0], c0[1] + H1];
  const c2: Pt = [c1[0], c1[1] + H2];
  const e0 = isoCirclePts(c0, D1, "H");
  const e1 = isoCirclePts(c1, D1, "H");
  const e2 = isoCirclePts(c2, D2, "H");

  S.add("Draw isometric view of funnel (cylinder + frustum of cone)", [
    L(c0, c2, "axis"),
    ...halves(e0),
    ...halves(e1),
    Curve(e2, "result", true),
    L(ext(e0, -1), ext(e1, -1), "result"), L(ext(e0, 1), ext(e1, 1), "result"),
    L(ext(e1, -1), ext(e2, -1), "result"), L(ext(e1, 1), ext(e2, 1), "result"),
    Dm([c2[0] + 45, c0[1]], [c2[0] + 45, c1[1]], -5, "40"),
    Dm([c2[0] + 45, c1[1]], [c2[0] + 45, c2[1]], -5, "40"),
  ]);

  return {
    id: 12, name: "Isometric Q11: Funnel (Cylinder + Frustum of Cone)", family: "Isometric · Composite Solids",
    text: "Draw the isometric view of a funnel consisting of cylinder and a frustum of a cone. The diameter of the cylinder is 20 mm and top diameter of the frustum is 70 mm. The height of the frustum and cylinder are each equal to 40 mm.",
    twist: "Align all three concentric ellipses (Ø20 at z = 0, Ø20 at z = 40, Ø70 at z = 80) along the common vertical axis.",
    answer: "Isometric view of funnel of total height 80 mm (Ø20 cylindrical stem + Ø20-to-Ø70 conical rim).",
    facts: [{ label: "Stem Ø / Height", value: "20 mm / 40 mm" }, { label: "Top Ø / Height", value: "70 mm / 40 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q12: Square pyramid (base 30, axis 50) resting centrally on top of cube (50 mm) */
export function m4q12(): Question {
  const S = new Sheet();
  const C = 50, B = 30, H = 50, off = (C - B) / 2;
  const oI: Pt = [75, -35];

  S.stage("1. Bottom Cube (50 mm) & Centrally Placed Pyramid Base (30 mm)",
    "Draw the 50 mm isometric cube, locate the concentric 30 × 30 mm square on its top face (10 mm inset from each edge), and raise the 50 mm pyramid axis.");
  xyLine(S, 10, 145);
  const cB = [isoPt(oI, 0, 0, 0), isoPt(oI, C, 0, 0), isoPt(oI, C, C, 0), isoPt(oI, 0, C, 0)];
  const cT = [isoPt(oI, 0, 0, C), isoPt(oI, C, 0, C), isoPt(oI, C, C, C), isoPt(oI, 0, C, C)];
  const pB = [isoPt(oI, off, off, C), isoPt(oI, off + B, off, C), isoPt(oI, off + B, off + B, C), isoPt(oI, off, off + B, C)];
  const baseC = isoPt(oI, C / 2, C / 2, C);
  const apex = isoPt(oI, C / 2, C / 2, C + H);

  S.add("Draw isometric view of square pyramid on cube", [
    L(cB[0], cB[1], "result"), L(cB[1], cB[2], "guide"), L(cB[2], cB[3], "guide"), L(cB[3], cB[0], "result"),
    Poly(cT, "result", true),
    L(cB[0], cT[0], "result"), L(cB[1], cT[1], "result"), L(cB[3], cT[3], "result"), L(cB[2], cT[2], "guide"),
    L(pB[0], pB[1], "result"), L(pB[1], pB[2], "result"), L(pB[2], pB[3], "guide"), L(pB[3], pB[0], "result"),
    L(baseC, apex, "axis"),
    L(apex, pB[0], "result"), L(apex, pB[1], "result"), L(apex, pB[3], "result"), L(apex, pB[2], "guide"),
    Dm(cB[0], cB[1], -6, "50"), Dm(pB[3], pB[2], 6, "30"),
  ]);

  return {
    id: 13, name: "Isometric Q12: Square Pyramid (30 × 50) on Cube (50 mm)", family: "Isometric · Composite Solids",
    text: "A square pyramid of side 30 mm and axis length 50 mm is resting centrally on the top of a cube of side 50 mm. Draw the isometric view of the solids.",
    twist: "Inset the 30 × 30 mm pyramid base by (50 − 30)/2 = 10 mm from all four edges of the cube's top face, then erect the 50 mm vertical axis.",
    answer: "Isometric view of 50 mm cube surmounted centrally by 30 × 50 mm square pyramid (total height 100 mm).",
    facts: [{ label: "Cube Edge", value: "50 mm" }, { label: "Pyramid Base / Axis", value: "30 mm / 50 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module IV · Q13: Hexagonal prism (base 20, height 50) with co-axial Ø20 mm through-hole */
export function m4q13(): Question {
  const S = new Sheet();
  const E = 20, H = 50, holeD = 20;
  const boxW = 2 * E, boxD = 2 * E * Math.sin(rad(60));
  const pts2D: [number, number][] = [
    [0, boxD / 2], [E / 2, 0], [1.5 * E, 0], [2 * E, boxD / 2], [1.5 * E, boxD], [E / 2, boxD],
  ];
  const oI: Pt = [70, -25];

  S.stage("1. Hexagonal Prism (Base 20 mm, Height 50 mm) & Co-Axial Ø20 Hole",
    "Construct the hexagonal prism inside a 40 × 34.6 × 50 mm isometric box and draw the top Ø20 mm isometric ellipse (plus the visible bottom hole arc) via the four-centre method.");
  xyLine(S, 10, 145);
  const bot = pts2D.map(([x, y]) => isoPt(oI, x, y, 0));
  const top = pts2D.map(([x, y]) => isoPt(oI, x, y, H));
  const cTop = isoPt(oI, E, boxD / 2, H);
  const cBot = isoPt(oI, E, boxD / 2, 0);
  const holeTop = isoCirclePts(cTop, holeD, "H");
  const holeBot = isoCirclePts(cBot, holeD, "H");

  S.add("Draw hexagonal prism with co-axial Ø20 mm hole", [
    Poly(top, "result", true),
    L(bot[0], bot[1], "result"), L(bot[1], bot[2], "result"), L(bot[2], bot[3], "result"),
    L(bot[3], bot[4], "guide"), L(bot[4], bot[5], "guide"), L(bot[5], bot[0], "guide"),
    L(bot[0], top[0], "result"), L(bot[1], top[1], "result"), L(bot[2], top[2], "result"), L(bot[3], top[3], "result"),
    L(bot[4], top[4], "guide"), L(bot[5], top[5], "guide"),
    Curve(holeTop, "result", true),
    Curve(holeBot.slice(30, 44), "result", false),
    L(cBot, cTop, "axis"),
    Dm(bot[1], bot[2], -6, "20"), Dm(bot[3], top[3], -7, "50"),
  ]);

  return {
    id: 14, name: "Isometric Q13: Hexagonal Prism with Co-Axial Ø20 Hole", family: "Isometric · Solids with Holes",
    text: "A right regular hexagonal prism of base edge 20 mm and height 50 mm has a co-axial hole of 20 mm diameter. Draw its isometric view.",
    twist: "Construct the Ø20 mm isometric ellipse at the centre of the top face, and shift its lower arc down by 50 mm to show the visible portion of the bottom exit of the through-hole.",
    answer: "Isometric view of hexagonal prism (side 20, height 50) showing the top Ø20 isometric ellipse and the visible bottom inner hole arc.",
    facts: [{ label: "Hexagon Edge / Height", value: "20 mm / 50 mm" }, { label: "Co-Axial Hole Ø", value: "20 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

export function module4Questions(): Question[] {
  return [
    m4q1_a(), m4q1_b(), m4q2(), m4q3(), m4q4(),
    m4q5(), m4q6(), m4q7(), m4q8(), m4q9(),
    m4q10(), m4q11(), m4q12(), m4q13(),
  ];
}

/** leftmost (-1) or rightmost (1) point of an isometric ellipse: where the side generators touch it */
function ext(e: [number, number][], side: 1 | -1) {
  return e.reduce((a, b) => (b[0] * side > a[0] * side ? b : a));
}
/** a base ellipse split at its extreme points: near half visible, far half drawn faint */
function halves(e: [number, number][]) {
  const pts = e.slice(0, -1), i = pts.indexOf(ext(pts, -1)), j = pts.indexOf(ext(pts, 1));
  const arc = (a: number, b: number) => Array.from({ length: ((b - a + pts.length) % pts.length) + 1 }, (_, k) => pts[(a + k) % pts.length]);
  const y = (l: [number, number][]) => l.reduce((t, q) => t + q[1], 0) / l.length;
  const [front, back] = [arc(i, j), arc(j, i)].sort((a, b) => y(a) - y(b));
  return [Curve(front, "result", false), Curve(back, "guide", false)];
}
