import { Circ, Curve, Dm, Dot, L, Poly, T, f1, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { cutPlane, dirAt, hatchPoly, xyLine } from "./common";

/** Module III (Sections) · Q1: Cube (30 mm) vertical face 30° to VP, cut by plane ∥ HP 5 mm below axis centre */
export function m3s1(): Question {
  const S = new Sheet();
  const E = 30, cx = 55, oy = -30;
  const o: Pt = [cx, oy];
  const r = E / Math.SQRT2;
  // Face inclined 30° to VP (sloping down-right -> edge a-b at -30°, b-c at +60°, c-d at +150°, d-a at -120°)
  // Corners relative to centre O:
  const angs = [-165, -75, 15, 105]; // a, b, c, d so edge ab is at -30 deg to XY!
  const V: Pt[] = angs.map((g) => polar(o, r, g));
  const fx = V.map((v) => v[0]);
  const zCut = 10; // 15 - 5 = 10 mm above XY

  S.stage("1. Draw XY & Top View (30 mm Square Tilted 30°)",
    "Fix axis centre O 30 mm below XY and draw the 30 mm square with face ab inclined at 30° to XY.");
  xyLine(S, 15, 110);
  S.add("Locate axis O (30 mm below XY) and draw 30 mm square at 30°", [
    L([cx, -52], [cx, 38], "axis"), Dot(o), T(o, "O", "NE"), Dm([cx, 0], o, -18, "30"),
    L(V[0], V[1]), L(V[1], V[2]), L(V[2], V[3]), L(V[3], V[0]),
    T(V[0], "a(1)", "W"), T(V[1], "b(2)", "S"), T(V[2], "c(3)", "E"), T(V[3], "d(4)", "N"),
  ]);

  S.stage("2. Project Front View & Draw Cutting Plane (∥ HP at 10 mm Height)",
    "Project corners up to height 30 mm (edge d′ is hidden/dashed). Draw horizontal cutting plane V-T at 15 − 5 = 10 mm above XY.");
  S.add("Draw front view and horizontal cutting plane V-T at z = 10 mm", [
    ...V.map((v) => L(v, [v[0], E], "guide")),
    L([fx[0], 0], [fx[2], 0]), L([fx[0], E], [fx[2], E], "guide"),
    L([fx[0], 0], [fx[0], E]), L([fx[1], 0], [fx[1], E]), L([fx[2], 0], [fx[2], E]), L([fx[3], 0], [fx[3], E], "hidden"),
    ...cutPlane([fx[0] - 8, zCut], [fx[2] + 8, zCut], [0, -1], 5),
    T([fx[0] - 10, zCut], "V", "W", 1.8, true), T([fx[2] + 10, zCut], "T", "E", 1.8, true),
    T([fx[0], zCut], "p′", "NW"), T([fx[3], zCut], "q′", "NW"), T([fx[1], zCut], "r′", "NE"), T([fx[2], zCut], "s′", "NE"),
    Dm([fx[2], zCut], [fx[2], 15], -8, "5"),
  ]);

  S.stage("3. Complete Truncated Front View & Hatched Sectional Top View",
    "Darken lower front view (0 to 10 mm) and hatch the full 30 × 30 mm square in the top view (true shape).");
  S.add("Darken retained front view and hatch sectional top view", [
    L([fx[0], 0], [fx[2], 0], "result"), L([fx[0], zCut], [fx[2], zCut], "result"),
    L([fx[0], 0], [fx[0], zCut], "result"), L([fx[1], 0], [fx[1], zCut], "result"), L([fx[2], 0], [fx[2], zCut], "result"),
    L(V[0], V[1], "result"), L(V[1], V[2], "result"), L(V[2], V[3], "result"), L(V[3], V[0], "result"),
    ...hatchPoly(V, 45, 3.5),
    T(V[0], "p", "E"), T(V[3], "q", "S"), T(V[1], "r", "N"), T(V[2], "s", "W"),
  ]);

  return {
    id: 10, name: "Sections Q1: Cube Cut Parallel to HP", family: "Sections · Horizontal Cutting Plane",
    text: "A cube of 30 mm edge rests on HP on its face such that one of its vertical square faces is inclined at 30° to VP. A section plane perpendicular to VP and parallel to HP cuts the cube at a distance of 5 mm below the centre of the axis. Draw its front view and sectional top view. The vertical centre line is 30 mm from the VP.",
    twist: "The cutting plane is parallel to HP at height 15 − 5 = 10 mm, so the sectional top view itself is the true shape (a 30 × 30 mm square).",
    answer: "Front view shows the retained 10 mm lower prism; sectional top view is a 30 × 30 mm hatched square (true shape).",
    facts: [{ label: "Cut Height", value: "10 mm above XY" }, { label: "True Shape", value: "30 × 30 mm square" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module III (Sections) · Q2: Hexagonal prism (base 30, axis 60) face ∥ VP, cut by plane ∥ VP 10 mm from axis */
export function m3s2(): Question {
  const S = new Sheet();
  const E = 30, H = 60, cx = 55, oy = -45;
  const o: Pt = [cx, oy];
  const ang = [180, 240, 300, 0, 60, 120];
  const V: Pt[] = ang.map((g) => polar(o, E, g));
  const yCut = oy - 10;
  // Intersection of y = yCut with edges ab (from (-30,0) to (-15,-25.98)) and cd (from (15,-25.98) to (30,0)):
  const t = 10 / (E * Math.sin(rad(60))); // 10 / 25.98 = 0.3849
  const xL = cx - E + t * (E / 2);
  const xR = cx + E - t * (E / 2);
  const cutW = xR - xL; // 48.45 mm

  S.stage("1. Top View (Hexagon Face bc ∥ XY) & Front View",
    "Draw regular hexagon of side 30 mm with edges bc and fe parallel to XY, and project up the 60 × 60 mm front view.");
  xyLine(S, 15, 105);
  S.add("Draw hexagon top view & rectangle front view", [
    L(V[0], V[1]), L(V[1], V[2]), L(V[2], V[3]), L(V[3], V[4]), L(V[4], V[5]), L(V[5], V[0]),
    T(V[0], "a(1)", "W"), T(V[1], "b(2)", "SW"), T(V[2], "c(3)", "SE"), T(V[3], "d(4)", "E"), T(V[4], "e(5)", "NE"), T(V[5], "f(6)", "NW"),
    L([cx - E, 0], [cx + E, 0]), L([cx - E, H], [cx + E, H]),
    L([cx - E, 0], [cx - E, H]), L([cx - E / 2, 0], [cx - E / 2, H]), L([cx + E / 2, 0], [cx + E / 2, H]), L([cx + E, 0], [cx + E, H]),
    Dm([cx - E, 0], [cx - E, H], 8, "60"),
  ]);

  S.stage("2. Cutting Plane (∥ VP, 10 mm in Front of Axis) & Sectional Front View",
    "Draw cutting plane H-T parallel to XY at 10 mm below centre O, project p(q) and r(s) up to the front view, and hatch the true-shape rectangle.");
  S.add("Draw cutting plane H-T and hatched sectional front view", [
    ...cutPlane([cx - E - 6, yCut], [cx + E + 6, yCut], [0, 1], 5),
    T([cx - E - 8, yCut], "H", "W", 1.8, true), T([cx + E + 8, yCut], "T", "E", 1.8, true),
    Dot([xL, yCut]), T([xL, yCut], "p(q)", "SW"), Dot([xR, yCut]), T([xR, yCut], "r(s)", "SE"),
    Dm([cx - E, oy], [cx - E, yCut], -8, "10"),
    L([xL, yCut], [xL, H], "guide"), L([xR, yCut], [xR, H], "guide"),
    L([xL, 0], [xR, 0], "result"), L([xR, 0], [xR, H], "result"), L([xR, H], [xL, H], "result"), L([xL, H], [xL, 0], "result"),
    L([cx - E / 2, 0], [cx - E / 2, H], "hidden"), L([cx + E / 2, 0], [cx + E / 2, H], "hidden"),
    ...hatchPoly([[xL, 0], [xR, 0], [xR, H], [xL, H]], 45, 3.8),
    T([xL, H], "p′", "N"), T([xL, 0], "q′", "S"), T([xR, H], "r′", "N"), T([xR, 0], "s′", "S"),
  ]);

  return {
    id: 11, name: "Sections Q2: Hexagonal Prism Cut Parallel to VP", family: "Sections · Vertical Parallel Plane",
    text: "A hexagonal prism of base side 30 mm and axis 60 mm long rests with its base on HP such that one of its rectangular faces is parallel to VP. A section plane perpendicular to HP and parallel to VP cuts the prism at a distance of 10 mm from its axis. Draw its top view and sectional front view.",
    twist: "Because the section plane is parallel to VP, the sectional front view p′q′s′r′ (48.5 × 60 mm) is already the true shape; back edges b′(f′) and c′(e′) are dashed.",
    answer: "Sectional front view is a hatched true-shape rectangle 48.5 × 60 mm with dashed hidden edges.",
    facts: [{ label: "Section Width", value: `${f1(cutW)} mm` }, { label: "Section Height", value: "60 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module III (Sections) · Q3: Square prism (30 × 75) diamond plan, cut at 60° to HP 15 mm from top + True Shape */
export function m3s3(): Question {
  const S = new Sheet();
  const E = 30, H = 75, h = E / Math.SQRT2, cx = 50, oy = -32;
  const a: Pt = [cx - h, oy], b: Pt = [cx, oy - h], c: Pt = [cx + h, oy], d: Pt = [cx, oy + h];
  // Cutting plane at 60° sloping down-right through axis at z = 75 - 15 = 60 mm:
  // Line eq: z - 60 = -tan(60)*(x - cx) => x(z) = cx - (z - 60)/tan(60)
  const tan60 = Math.tan(rad(60));
  const xTop = cx - (75 - 60) / tan60; // meets top face at z = 75 -> x = cx - 8.66
  const zRight = 60 - tan60 * h; // meets right edge c' (x = cx + 21.21) at z = 60 - 36.74 = 23.26 mm
  const pTop: Pt = [xTop, 75], pMid: Pt = [cx, 60], pRight: Pt = [cx + h, zRight];

  // Top view section points: p and q on edges ad and ab at x = xTop:
  const dyTop = h - (xTop - (cx - h)); // 21.21 - 12.55 = 8.66 mm
  const pPlan: Pt = [xTop, oy - dyTop], qPlan: Pt = [xTop, oy + dyTop];

  // Auxiliary X1Y1 parallel to cutting plane (angle -60°):
  const ux = Math.cos(rad(-60)), uy = Math.sin(rad(-60));
  const nx = -uy, ny = ux; // outward normal pointing up-right: (sin60, cos60) = (0.866, 0.5)
  const x1Origin: Pt = [cx + 22, 62];
  const x1A: Pt = [x1Origin[0] - ux * 28, x1Origin[1] - uy * 28];
  const x1B: Pt = [x1Origin[0] + ux * 55, x1Origin[1] + uy * 55];

  const projAux = (fPt: Pt, depthBelowXY: number): Pt => {
    // Foot on X1Y1:
    const t0 = (fPt[0] - x1Origin[0]) * ux + (fPt[1] - x1Origin[1]) * uy;
    const foot: Pt = [x1Origin[0] + t0 * ux, x1Origin[1] + t0 * uy];
    return [foot[0] + nx * depthBelowXY, foot[1] + ny * depthBelowXY];
  };
  const auxPts: Pt[] = [
    projAux(pTop, Math.abs(pPlan[1])), // P
    projAux(pTop, Math.abs(qPlan[1])), // Q
    projAux(pMid, Math.abs(d[1])), // S (on edge d)
    projAux(pRight, Math.abs(c[1])), // T (on edge c)
    projAux(pMid, Math.abs(b[1])), // R (on edge b)
  ];
  const Lsec = Math.hypot(pRight[0] - pTop[0], pRight[1] - pTop[1]); // 59.7 mm
  const Wsec = 2 * h; // 42.4 mm

  S.stage("1. Diamond Plan, Front View & 60° Cutting Plane",
    "Draw 30 mm square with diagonal ac parallel to XY, project 75 mm elevation, and draw the 60° cutting plane 15 mm below the top.");
  xyLine(S, 12, 130);
  S.add("Draw diamond plan, front view, and 60° section plane", [
    L(a, b), L(b, c), L(c, d), L(d, a),
    L([cx - h, 0], [cx + h, 0]), L([cx - h, 75], [cx + h, 75], "guide"),
    L([cx - h, 0], [cx - h, 75]), L([cx, 0], [cx, 75]), L([cx + h, 0], [cx + h, 75]),
    L([cx - h, 0], [cx + h, 0], "result"), L([cx - h, 75], pTop, "result"),
    L([cx - h, 0], [cx - h, 75], "result"), L([cx, 0], pMid, "result"), L([cx + h, 0], pRight, "result"),
    L(pTop, pRight, "cut"),
    T(pTop, "p′(q′)", "N"), T(pMid, "r′(s′)", "W"), T(pRight, "t′", "E"),
  ]);

  S.stage("2. Sectional Top View & True Shape on Auxiliary Line X1Y1",
    "Project p′(q′) down to edges ab & ad and hatch pentagon p-q-s-t-r. Draw X1Y1 parallel to the cutting line and transfer depths from XY to get true shape PQSTR.");
  S.add("Hatch sectional top view & construct true shape PQSTR on X1Y1", [
    L(pTop, pPlan, "guide"),
    ...hatchPoly([pPlan, qPlan, d, c, b], 45, 3.2),
    T(pPlan, "p", "SW"), T(qPlan, "q", "NW"), T(d, "s", "N"), T(c, "t", "E"), T(b, "r", "S"),
    L(x1A, x1B, "ref"), T(x1A, "X1", "NW", 2, true), T(x1B, "Y1", "SE", 2, true),
    L(pTop, auxPts[0], "guide"), L(pMid, auxPts[4], "guide"), L(pRight, auxPts[3], "guide"),
    Poly(auxPts, "result", true), ...hatchPoly(auxPts, 30, 3.5),
    T(auxPts[0], "P", "N"), T(auxPts[1], "Q", "W"), T(auxPts[2], "S", "SW"), T(auxPts[3], "T", "E"), T(auxPts[4], "R", "NE"),
  ]);

  return {
    id: 12, name: "Sections Q3: Square Prism Cut at 60° to HP + True Shape", family: "Sections · Inclined Plane & Auxiliary View",
    text: "A square prism of base side 30 mm and height 75 mm rests on the HP on one of its ends with two of its rectangular faces equally inclined to the VP. It is cut by a plane perpendicular to the VP and inclined at 60° to the HP meeting the axis at 15 mm from the top. Draw the elevation, sectional plan and true shape of the section. What are the maximum width W and length L of the section?",
    twist: "Equally inclined faces ⇒ diamond plan (diagonal 42.4 mm ∥ XY). Project true shape onto auxiliary line X1Y1 parallel to the 60° cutting plane.",
    answer: "Sectional plan is pentagon p-q-s-t-r; True shape PQSTR has maximum width W = 42.4 mm (30√2) and maximum length L = 59.7 mm.",
    facts: [{ label: "Max Width (W)", value: `${f1(Wsec)} mm` }, { label: "Max Length (L)", value: `${f1(Lsec)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module III (Sections) · Q4: Cube (30 mm) face 40° to VP, cut by plane ⊥ HP & 50° to VP, 4 mm in front of axis */
export function m3s4(): Question {
  const S = new Sheet();
  const E = 30, cx = 65, oy = -32;
  const o: Pt = [cx, oy];
  const r = E / Math.SQRT2;
  // Face d-c makes 40° down-right with XY -> edges at -40° and +50°:
  const angs = [-175, -85, 5, 95]; // a, b, c, d
  const V: Pt[] = angs.map((g) => polar(o, r, g));
  const fx = V.map((v) => v[0]);

  // Cutting plane at -50° (sloping down-right at 50° to XY) passing through (cx, oy - 4):
  const pPass: Pt = [cx, oy - 4];
  const ux = Math.cos(rad(-50)), uy = Math.sin(rad(-50));
  const lineSegIntersect = (p1: Pt, p2: Pt): Pt => {
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
    const det = ux * (-dy) - uy * (-dx);
    const t = ((p1[0] - pPass[0]) * (-dy) - (p1[1] - pPass[1]) * (-dx)) / det;
    return [pPass[0] + t * ux, pPass[1] + t * uy];
  };
  const pPlan = lineSegIntersect(V[3], V[0]); // on edge d-a
  const rPlan = lineSegIntersect(V[1], V[2]); // on edge b-c

  // Auxiliary X1Y1 parallel to cutting plane to the lower-left:
  const nx = -uy, ny = ux; // (-sin(-50), cos(-50)) = (+0.766, +0.643) -> outward down-left is (-nx, -ny)
  const x1O: Pt = [pPass[0] - nx * 24, pPass[1] - ny * 24];
  const x1A: Pt = [x1O[0] - ux * 26, x1O[1] - uy * 26];
  const x1B: Pt = [x1O[0] + ux * 28, x1O[1] + uy * 28];
  const auxFoot = (pt: Pt): Pt => {
    const t0 = (pt[0] - x1O[0]) * ux + (pt[1] - x1O[1]) * uy;
    return [x1O[0] + t0 * ux, x1O[1] + t0 * uy];
  };
  const Qaux = auxFoot(pPlan), Saux = auxFoot(rPlan);
  const Paux: Pt = [Qaux[0] - nx * E, Qaux[1] - ny * E];
  const Raux: Pt = [Saux[0] - nx * E, Saux[1] - ny * E];
  const cutLen = Math.hypot(rPlan[0] - pPlan[0], rPlan[1] - pPlan[1]);

  S.stage("1. Tilted Cube Top View (40° to VP), Front View & 50° Cutting Plane",
    "Draw 30 mm square with face dc at 40° to XY, project front view, and draw cutting plane H-T at 50° to XY passing 4 mm in front of O.");
  xyLine(S, 15, 115);
  S.add("Draw cube views and 50° cutting plane H-T", [
    L(V[0], V[1]), L(V[1], V[2]), L(V[2], V[3]), L(V[3], V[0]),
    T(V[0], "a(1)", "W"), T(V[1], "b(2)", "S"), T(V[2], "c(3)", "E"), T(V[3], "d(4)", "N"),
    L([fx[0], 0], [fx[2], 0]), L([fx[0], E], [fx[2], E], "guide"),
    L([fx[0], 0], [fx[0], E], "guide"), L([fx[1], 0], [fx[1], E], "guide"),
    L([fx[2], 0], [fx[2], E]), L([fx[3], 0], [fx[3], E], "hidden"),
    ...cutPlane([pPlan[0] - ux * 6, pPlan[1] - uy * 6], [rPlan[0] + ux * 6, rPlan[1] + uy * 6], [nx, ny], 5),
    Dot(pPlan), T(pPlan, "p(q)", "W"), Dot(rPlan), T(rPlan, "r(s)", "E"),
  ]);

  S.stage("2. Sectional Front View & True Shape on Auxiliary Line X1Y1",
    "Project p(q) and r(s) up to hatch sectional front view p′q′s′r′. Draw X1Y1 parallel to H-T and step off height 30 mm to get true-shape rectangle PQSR.");
  S.add("Draw sectional front view & true shape PQSR", [
    L(pPlan, [pPlan[0], E], "guide"), L(rPlan, [rPlan[0], E], "guide"),
    L([pPlan[0], 0], [fx[2], 0], "result"), L([pPlan[0], E], [fx[2], E], "result"),
    L([pPlan[0], 0], [pPlan[0], E], "result"), L([rPlan[0], 0], [rPlan[0], E], "result"),
    ...hatchPoly([[pPlan[0], 0], [rPlan[0], 0], [rPlan[0], E], [pPlan[0], E]], 45, 3.2),
    T([pPlan[0], E], "p′", "N"), T([pPlan[0], 0], "q′", "S"), T([rPlan[0], E], "r′", "N"), T([rPlan[0], 0], "s′", "S"),
    L(x1A, x1B, "ref"), T(x1A, "X1", "NW", 2, true), T(x1B, "Y1", "SE", 2, true),
    L(pPlan, Paux, "guide"), L(rPlan, Raux, "guide"),
    Poly([Paux, Qaux, Saux, Raux], "result", true), ...hatchPoly([Paux, Qaux, Saux, Raux], 20, 3.5),
    T(Paux, "P", "W"), T(Qaux, "Q", "N"), T(Saux, "S", "E"), T(Raux, "R", "S"),
  ]);

  return {
    id: 13, name: "Sections Q4: Cube (40° to VP) Cut at 50° to VP + True Shape", family: "Sections · Vertical Inclined Plane",
    text: "A cube of side 30 mm rests on the HP on one of its faces with a vertical face inclined at 40° to the VP. A plane perpendicular to the HP and inclined at 50° to the VP cuts the cube through a point 4 mm in front of the axis. Draw the top view and the sectional front view. Also draw the true shape.",
    twist: "Keep the two angles distinct: 40° sets the cube's face angle in the top view, while 50° sets the cutting plane H-T in the top view.",
    answer: "Sectional front view p′q′s′r′ hatched; True shape PQSR is a rectangle of 30.5 × 30 mm.",
    facts: [{ label: "True Shape Width", value: `${f1(cutLen)} mm` }, { label: "True Shape Height", value: "30 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module III (Sections) · Q5: Pentagonal pyramid (base 30, height 60) edge ⊥ VP, cut 30° to VP & 5 mm from axis */
export function m3s5(): Question {
  const S = new Sheet();
  const E = 30, H = 60, cx = 60, oy = -36;
  const o: Pt = [cx, oy];
  const R = E / (2 * Math.sin(rad(36))); // 25.52 mm
  const ang = [144, 216, 288, 0, 72]; // a, b vertical on left; d right
  const V: Pt[] = ang.map((g) => polar(o, R, g));
  const ap: Pt = [cx, H];

  // Cutting plane at -30° tangent to 5 mm circle at o (on front-left side of o):
  // Normal pointing front-left (angle -120°): nx = cos(-120) = -0.5, ny = sin(-120) = -0.866
  const nx = Math.cos(rad(-120)), ny = Math.sin(rad(-120));
  const ux = Math.cos(rad(-30)), uy = Math.sin(rad(-30));
  const pTan: Pt = [o[0] + 5 * nx, o[1] + 5 * ny];

  const hitSeg = (p1: Pt, p2: Pt): Pt => {
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
    const det = ux * (-dy) - uy * (-dx);
    const t = ((p1[0] - pTan[0]) * (-dy) - (p1[1] - pTan[1]) * (-dx)) / det;
    return [pTan[0] + t * ux, pTan[1] + t * uy];
  };
  const pPl = hitSeg(V[0], V[1]); // on base edge ab
  const qPl = hitSeg(o, V[1]); // on slant edge ob
  const rPl = hitSeg(o, V[2]); // on slant edge oc
  const sPl = hitSeg(V[2], V[3]); // on base edge cd

  // Front view heights of q' and r':
  const tQ = Math.hypot(qPl[0] - o[0], qPl[1] - o[1]) / R;
  const tR = Math.hypot(rPl[0] - o[0], rPl[1] - o[1]) / R;
  const zQ = H * (1 - tQ), zR = H * (1 - tR);

  // Auxiliary X1Y1 parallel to cutting plane:
  const x1O: Pt = [pTan[0] + 28 * nx, pTan[1] + 28 * ny];
  const x1A: Pt = [x1O[0] - ux * 28, x1O[1] - uy * 28];
  const x1B: Pt = [x1O[0] + ux * 28, x1O[1] + uy * 28];
  const auxFoot = (pt: Pt): Pt => {
    const t0 = (pt[0] - x1O[0]) * ux + (pt[1] - x1O[1]) * uy;
    return [x1O[0] + t0 * ux, x1O[1] + t0 * uy];
  };
  const Paux = auxFoot(pPl), Saux = auxFoot(sPl);
  const qF = auxFoot(qPl), rF = auxFoot(rPl);
  const Qaux: Pt = [qF[0] + nx * zQ, qF[1] + ny * zQ];
  const Raux: Pt = [rF[0] + nx * zR, rF[1] + ny * zR];

  S.stage("1. Pentagon Top View, Front View & Tangent Cutting Plane (R = 5 mm)",
    "Draw pentagon (edge ab ⊥ XY), project 60 mm elevation, draw a 5 mm circle at o, and draw the 30° cutting plane tangent to it.");
  xyLine(S, 15, 115);
  S.add("Draw pyramid views and 30° tangent cutting plane H-T", [
    L(V[0], V[1]), L(V[1], V[2]), L(V[2], V[3]), L(V[3], V[4]), L(V[4], V[0]),
    ...V.map((v) => L(o, v, "guide")),
    L([V[0][0], 0], [V[3][0], 0]), L([cx, 0], ap, "axis"),
    L(ap, [V[0][0], 0]), L(ap, [V[2][0], 0]), L(ap, [V[3][0], 0]),
    Circ(o, 5, "guide"),
    ...cutPlane([pPl[0] - ux * 6, pPl[1] - uy * 6], [sPl[0] + ux * 6, sPl[1] + uy * 6], [-nx, -ny], 5),
    Dot(pPl), T(pPl, "p", "SW"), Dot(qPl), T(qPl, "q", "S"), Dot(rPl), T(rPl, "r", "S"), Dot(sPl), T(sPl, "s", "S"),
  ]);

  S.stage("2. Sectional Front View & True Shape PQRS on X1Y1",
    "Project p, q, r, s up to front view and hatch p′q′r′s′. Project perpendicular to X1Y1 and mark heights zQ, zR to get true shape PQRS.");
  S.add("Hatch sectional front view and draw true shape PQRS", [
    L(pPl, [pPl[0], 0], "guide"), L(qPl, [qPl[0], zQ], "guide"), L(rPl, [rPl[0], zR], "guide"), L(sPl, [sPl[0], 0], "guide"),
    Poly([[pPl[0], 0], [qPl[0], zQ], [rPl[0], zR], [sPl[0], 0]], "result", true),
    ...hatchPoly([[pPl[0], 0], [qPl[0], zQ], [rPl[0], zR], [sPl[0], 0]], 45, 3.2),
    T([pPl[0], 0], "p′", "S"), T([qPl[0], zQ], "q′", "W"), T([rPl[0], zR], "r′", "E"), T([sPl[0], 0], "s′", "S"),
    L(x1A, x1B, "ref"), T(x1A, "X1", "NW", 2, true), T(x1B, "Y1", "SE", 2, true),
    L(pPl, Paux, "guide"), L(qPl, Qaux, "guide"), L(rPl, Raux, "guide"), L(sPl, Saux, "guide"),
    Poly([Paux, Qaux, Raux, Saux], "result", true), ...hatchPoly([Paux, Qaux, Raux, Saux], 25, 3.5),
    T(Paux, "P", "N"), T(Qaux, "Q", "W"), T(Raux, "R", "E"), T(Saux, "S", "N"),
  ]);

  return {
    id: 14, name: "Sections Q5: Pentagonal Pyramid Cut at 30° to VP (5 mm from Axis)", family: "Sections · Tangent Circle Method",
    text: "A pentagonal pyramid of 30 mm edge of base and 60 mm height stands with its base on the ground and an edge of base perpendicular to VP. A section plane perpendicular to HP and inclined at 30° to VP cuts the pyramid at a distance of 5 mm from its axis. Draw its sectional views. Also show the true shape of the section.",
    twist: "Draw a 5 mm radius circle centred at apex o in the top view and make the 30° cutting plane tangent to it.",
    answer: "Sectional front view p′q′r′s′ hatched; True shape PQRS is a quadrilateral with P and S lying on X1Y1.",
    facts: [{ label: "Offset from Axis", value: "5 mm (tangent circle)" }, { label: "Heights zQ / zR", value: `${f1(zQ)} / ${f1(zR)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module III (Sections) · Q6: Cone (Ø50, axis 60) cut by vertical plane 60° to XY & 10 mm from axis -> Hyperbola */
export function m3s6(): Question {
  const S = new Sheet();
  const R = 25, H = 60, cx = 65, oy = -36;
  const o: Pt = [cx, oy];
  const ph = [180, 225, 270, 315, 0, 45, 90, 135];
  const nm = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const G = ph.map((p) => polar(o, R, p));
  const ap: Pt = [cx, H];

  // Cutting plane at -60° (sloping down-right at 60° to XY), tangent to 10 mm circle at o on front-left side:
  // Normal pointing front-left (angle -150°): nx = cos(-150) = -0.866, ny = sin(-150) = -0.5
  const nx = Math.cos(rad(-150)), ny = Math.sin(rad(-150));
  const ux = Math.cos(rad(-60)), uy = Math.sin(rad(-60));
  const pTan: Pt = [o[0] + 10 * nx, o[1] + 10 * ny];
  const halfChord = Math.sqrt(R * R - 100); // 22.91 mm
  const pPl: Pt = [pTan[0] - ux * halfChord, pTan[1] - uy * halfChord];
  const tPl: Pt = [pTan[0] + ux * halfChord, pTan[1] + uy * halfChord];

  // Sample hyperbola curve points along segment pPl -> tPl:
  const hypFront: Pt[] = [];
  const hypAux: Pt[] = [];
  const x1O: Pt = [pTan[0] + 24 * nx, pTan[1] + 24 * ny];
  const x1A: Pt = [x1O[0] - ux * 28, x1O[1] - uy * 28];
  const x1B: Pt = [x1O[0] + ux * 28, x1O[1] + uy * 28];
  const auxFoot = (pt: Pt): Pt => {
    const t0 = (pt[0] - x1O[0]) * ux + (pt[1] - x1O[1]) * uy;
    return [x1O[0] + t0 * ux, x1O[1] + t0 * uy];
  };

  for (let i = 0; i <= 24; i++) {
    const s = -halfChord + (2 * halfChord * i) / 24;
    const pt: Pt = [pTan[0] + s * ux, pTan[1] + s * uy];
    const radDist = Math.hypot(pt[0] - o[0], pt[1] - o[1]);
    const z = H * (1 - radDist / R);
    hypFront.push([pt[0], z]);
    const ft = auxFoot(pt);
    hypAux.push([ft[0] + nx * z, ft[1] + ny * z]);
  }
  const zMax = H * (1 - 10 / R); // 36.0 mm

  S.stage("1. Cone Views & 60° Tangent Cutting Plane (10 mm from Axis)",
    "Draw Ø50 circle with 8 generators, project 60 mm cone elevation, draw 10 mm circle at o, and draw 60° cutting plane H-T tangent to it.");
  xyLine(S, 15, 110);
  S.add("Draw cone views and 60° cutting plane", [
    Circ(o, R), ...G.map((g, i) => [L(o, g, "guide"), T(g, nm[i], dirAt(ph[i]))]).flat(),
    L([cx - R, 0], [cx + R, 0]), L([cx, 0], ap, "axis"), L(ap, [cx - R, 0]), L(ap, [cx + R, 0]),
    Circ(o, 10, "guide"),
    ...cutPlane([pPl[0] - ux * 5, pPl[1] - uy * 5], [tPl[0] + ux * 5, tPl[1] + uy * 5], [-nx, -ny], 5),
    Dot(pPl), T(pPl, "p", "W"), Dot(tPl), T(tPl, "t", "S"),
  ]);

  S.stage("2. Sectional Front View (Hyperbola) & True Shape on X1Y1",
    "Project section points up to form a hyperbolic curve (vertex height 36 mm) and project perpendicular to X1Y1 for the true-shape hyperbola.");
  S.add("Draw hyperbolic sectional front view & true shape", [
    Curve(hypFront, "result", false), L([pPl[0], 0], [tPl[0], 0], "result"),
    ...hatchPoly([...hypFront], 45, 3.2),
    T([pPl[0], 0], "p′", "SW"), T([tPl[0], 0], "t′", "SE"),
    L(x1A, x1B, "ref"), T(x1A, "X1", "NW", 2, true), T(x1B, "Y1", "SE", 2, true),
    L(pPl, hypAux[0], "guide"), L(tPl, hypAux[hypAux.length - 1], "guide"),
    Curve(hypAux, "result", false), L(hypAux[0], hypAux[hypAux.length - 1], "result"),
    ...hatchPoly([...hypAux], 20, 3.5),
    T(hypAux[0], "P", "N"), T(hypAux[12], "R", "W"), T(hypAux[hypAux.length - 1], "T", "S"),
  ]);

  return {
    id: 15, name: "Sections Q6: Cone Cut by Vertical Plane at 60° (Hyperbola)", family: "Sections · Conic Section (Hyperbola)",
    text: "A cone of base 50 mm diameter, axis 60 mm is resting on its base on the HP. It is cut by a vertical section plane, inclined at an angle of 60° with the XY line and is 10 mm away from the top view of the axis. Draw the top view, sectional front view and the true shape of the section.",
    twist: "A vertical section plane parallel to the cone's axis cuts the cone in a HYPERBOLA whose vertex height is H·(1 − 10/25) = 36 mm.",
    answer: "Sectional front view and true shape on X1Y1 both display a hyperbola of maximum height 36 mm.",
    facts: [{ label: "Conic Curve", value: "Hyperbola" }, { label: "Vertex Height", value: `${f1(zMax)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module III (Sections) · Q7: Cone (Ø50, axis 55) cut by profile plane 6 mm from axis -> Sectional Side View */
export function m3s7(): Question {
  const S = new Sheet();
  const R = 25, H = 55, cx = 48, oy = -36, xr = 95;
  const o: Pt = [cx, oy];
  const ph = [180, 225, 270, 315, 0, 45, 90, 135];
  const nm = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const G = ph.map((p) => polar(o, R, p));
  const ap: Pt = [cx, H];

  const px = cx - 6; // 6 mm left of axis
  const halfC = Math.sqrt(R * R - 36); // 24.27 mm
  const pPl: Pt = [px, oy + halfC], tPl: Pt = [px, oy - halfC];
  const zH = H * (1 - 6 / R); // 41.8 mm

  // Side view centred at sx = xr + 42:
  const sx = xr + 42;
  const hypSide: Pt[] = [];
  for (let i = 0; i <= 24; i++) {
    const yOff = -halfC + (2 * halfC * i) / 24; // depth relative to centre
    const radD = Math.hypot(6, yOff);
    const z = H * (1 - radD / R);
    hypSide.push([sx + yOff, z]);
  }

  S.stage("1. Reference Lines XY, X_R Y_R & Cone Views",
    "Draw XY and vertical profile reference line X_R Y_R. Draw Ø50 circle and 55 mm cone elevation.");
  xyLine(S, 12, sx + 38);
  S.add("Draw X_R Y_R, cone top view, and cone front view", [
    L([xr, -68], [xr, 62], "ref"), T([xr, 62], "X_R", "N", 2, true), T([xr, -68], "Y_R", "S", 2, true),
    Circ(o, R), ...G.map((g, i) => [L(o, g, "guide"), T(g, nm[i], dirAt(ph[i]))]).flat(),
    L([cx - R, 0], [cx + R, 0]), L([cx, 0], ap, "axis"), L(ap, [cx - R, 0]), L(ap, [cx + R, 0]),
  ]);

  S.stage("2. Profile Cutting Plane (6 mm from Axis) & Sectional Side View",
    "Draw vertical cutting plane 6 mm left of the axis in both views. Project depths across to the side view to trace the hyperbola of height H = 41.8 mm.");
  S.add("Draw profile cutting plane and hatched hyperbolic sectional side view", [
    ...cutPlane([px, oy - R - 5], [px, H + 5], [1, 0], 5),
    T([px, zH], "r′", "W"), Dm([px, 0], [px, zH], 14, `H = ${f1(zH)}`),
    // Side view cone triangle & hyperbola
    L([sx - R, 0], [sx + R, 0], "result"), L([sx - R, 0], [sx, H], "result"), L([sx + R, 0], [sx, H], "result"),
    L([sx, 0], [sx, H], "axis"),
    Curve(hypSide, "result", false), ...hatchPoly([...hypSide], 45, 3.2),
    T([sx - halfC, 0], "p″", "SW"), T([sx, zH], "r″", "N"), T([sx + halfC, 0], "t″", "SE"), T([sx, H], "o″", "N"),
  ]);

  return {
    id: 16, name: "Sections Q7: Cone Cut by Profile Plane (Sectional Side View)", family: "Sections · Profile Plane & Side View",
    text: "A cone of base 50 mm diameter and axis 55 mm long is resting on the ground on its base. It is cut by a section plane perpendicular to both HP and VP and 6 mm away from the axis. Show the sectional side view. Mark the height of the section H.",
    twist: "A plane perpendicular to both HP and VP is a vertical profile plane, so the true-shape hyperbola appears directly in the Side View with height H = 55 × (1 − 6/25) = 41.8 mm.",
    answer: "Sectional side view shows a hatched hyperbola inside triangle o″g″c″ with maximum height H = 41.8 mm.",
    facts: [{ label: "Section Height (H)", value: `${f1(zH)} mm` }, { label: "True Shape View", value: "Sectional Side View" }],
    stages: S.stages, steps: S.steps,
  };
}

export function module3SectionQuestions(): Question[] {
  return [m3s1(), m3s2(), m3s3(), m3s4(), m3s5(), m3s6(), m3s7()];
}
