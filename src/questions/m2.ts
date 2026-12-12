import { Arc, Circ, Curve, Dm, Dot, L, Poly, T, f1, mid, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { dirAt, xyLine } from "./common";

/** Module II · Q1(i): Square pyramid (base 30, axis 60) resting on slant edge with axis ∥ VP */
export function m2q1_1(): Question {
  const S = new Sheet();
  const B = 30, H = 60, h = B / Math.SQRT2, diag = 2 * h, TL = Math.hypot(H, h);
  const cx = 50, oy = -40;
  const o: Pt = [cx, oy], a: Pt = [cx - h, oy], c: Pt = [cx + h, oy], b: Pt = [cx, oy - h], d: Pt = [cx, oy + h];
  const ap: Pt = [cx, H];
  const X0 = 190;
  const c1: Pt = [X0, 0], o1: Pt = [X0 + TL, 0];
  const ax = diag ** 2 / (2 * TL), ay = Math.sqrt(diag ** 2 - ax ** 2);
  const a1: Pt = [X0 + ax, ay], p1 = mid(c1, a1);
  const angA = (Math.atan2(ay, ax) * 180) / Math.PI;
  const angO = 180 - (Math.atan2(ay, TL - ax) * 180) / Math.PI;
  const tilt = (Math.atan(h / H) * 180) / Math.PI;
  const fo: Pt = [X0 + TL, oy], fc: Pt = [X0, oy], fa: Pt = [X0 + ax, oy], fp: Pt = [p1[0], oy];
  const fd: Pt = [p1[0], oy + h], fb: Pt = [p1[0], oy - h];

  S.stage("1. Simple Position: Plan (Diagonal ac ∥ XY) & Elevation",
    "Keep diagonal ac parallel to XY so slant edge oc is parallel to VP and shows true length (63.6 mm) in elevation.");
  xyLine(S, 15, 285);
  S.add("Draw square base abcd (side 30, diagonal ac ∥ XY)", [
    L(a, c), L(b, d), L(a, b), L(b, c), L(c, d), L(d, a),
    T(a, "a", "W"), T(b, "b", "S"), T(c, "c", "E"), T(d, "d", "N"), Dot(o), T(o, "o(p)", "NE"), Dm(a, b, -6, "30"),
  ]);
  S.add("Project up and draw initial elevation (altitude 60 mm)", [
    L(a, [a[0], 0], "guide"), L(c, [c[0], 0], "guide"), L(b, [b[0], 0], "guide"),
    L([a[0], 0], [c[0], 0]), L([cx, 0], ap, "axis"), Dot(ap), T(ap, "o′", "N"),
    L(ap, [a[0], 0]), L(ap, [c[0], 0]), Dm([a[0], 0], [a[0], H], 8, "60"),
    T([a[0], 0], "a′", "SW"), T([cx, 0], "b′(d′)", "S"), T([c[0], 0], "c′", "SE"),
  ]);

  S.stage("2. Second Stage: Tilt Elevation so Slant Edge o′c′ Lies on XY",
    "Redraw triangle c′a′o′ with true-length slant edge o′c′ = 63.6 mm lying directly on XY.");
  S.add("Place c′o′ = 63.6 mm on XY and construct tilted triangle c′a′o′", [
    Dot(c1), T(c1, "c′", "SW"), Dot(o1), T(o1, "o′", "SE"), L(c1, o1, "result"),
    Arc(c1, diag, angA - 12, angA + 12), Arc(o1, TL, angO - 12, angO + 12),
    Dot(a1), T(a1, "a′", "N"), L(c1, a1, "result"), L(a1, o1, "result"),
    Dot(p1), T(p1, "b′(d′)", "NW"), L(p1, o1, "axis"),
  ]);

  S.stage("3. Final Plan: Project Down & Mark Hidden Diagonal ca",
    "Intersect horizontal loci from the first plan with vertical projectors from the tilted elevation; draw hidden base diagonal ca dashed.");
  S.add("Project down and draw final plan rhombus with hidden edge ca", [
    L([c[0] + 8, oy], [o1[0] + 10, oy], "guide"), L([d[0] + 8, oy + h], [o1[0] + 10, oy + h], "guide"), L([b[0] + 8, oy - h], [o1[0] + 10, oy - h], "guide"),
    L(c1, fc, "guide"), L(a1, fa, "guide"), L(p1, fb, "guide"), L(o1, fo, "guide"),
    L(fc, fd, "result"), L(fd, fa, "result"), L(fc, fb, "result"), L(fb, fa, "result"),
    L(fo, fd, "result"), L(fo, fb, "result"), L(fo, fa, "result"), L(fc, fa, "hidden"),
    T(fc, "c", "W"), T(fa, "a", "NE"), T(fo, "o", "E"), T(fd, "d", "N"), T(fb, "b", "S"),
  ]);

  return {
    id: 1, name: "Solids Q1(i): Square Pyramid on Slant Edge", family: "Pyramid · Resting on Slant Edge",
    text: "Draw the projections of a square pyramid of base side 30 mm and altitude 60 mm when: (i) it lies on the ground on one of its slant edges with the axis parallel to the VP.",
    twist: "Orient diagonal ac ∥ XY in the first plan so slant edge o′c′ is true length (63.6 mm), then tilt o′c′ onto XY and project the final plan.",
    answer: "Tilted elevation c′a′o′ with o′c′ on XY; plan rhombus c-d-a-b with hidden diagonal ca dashed. Axis inclination to HP = 19.5°.",
    facts: [{ label: "True Slant Edge", value: `${f1(TL)} mm` }, { label: "Diagonal ac", value: `${f1(diag)} mm` }, { label: "Axis to HP", value: `${f1(tilt)}°` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module II · Q1(ii): Square pyramid resting on base edge cd ⊥ VP, triangular face ocd ⊥ HP & VP */
export function m2q1_2(): Question {
  const S = new Sheet();
  const B = 30, H = 60, h = B / 2;
  const cx = 50, oy = -40;
  // Simple position: base edges ad, bc ∥ XY; ab, cd ⊥ XY
  const a: Pt = [cx - h, oy + h], b: Pt = [cx - h, oy - h], c: Pt = [cx + h, oy - h], d: Pt = [cx + h, oy + h], o: Pt = [cx, oy];
  const ap: Pt = [cx, H];
  // Slant height of face ocd = sqrt(60^2 + 15^2) = 61.85 mm.
  // Face o'c'(d') must be vertical (⊥ HP and ⊥ VP)! So in stage 2, c'(d') is on XY and o' is vertically above c'(d')!
  const SH = Math.hypot(H, h); // 61.85 mm
  const X0 = 160;
  const cd2: Pt = [X0, 0], o2: Pt = [X0, SH];
  // Angle at c'(d') in triangle b'(a')-c'(d')-o': cos(gamma) = h / SH -> angle from vertical = 90 - gamma
  const sinPsi = h / SH, cosPsi = H / SH;
  const ab2: Pt = [X0 - B * cosPsi, B * sinPsi];
  const p2 = mid(cd2, ab2);

  const fa: Pt = [ab2[0], oy + h], fb: Pt = [ab2[0], oy - h], fc: Pt = [X0, oy - h], fd: Pt = [X0, oy + h], fo: Pt = [X0, oy], fp: Pt = [p2[0], oy];

  S.stage("1. Simple Position: Square Plan (Edges ab, cd ⊥ XY) & Elevation",
    "Place base edge cd perpendicular to XY so triangular face o′c′(d′) appears as an edge in the front view.");
  xyLine(S, 15, 210);
  S.add("Draw square base abcd (side 30) and initial elevation", [
    L(a, b), L(b, c), L(c, d), L(d, a), L(a, c), L(b, d),
    T(a, "a", "NW"), T(b, "b", "SW"), T(c, "c", "SE"), T(d, "d", "NE"), T(o, "o(p)", "S"), Dm(b, c, -6, "30"),
    L(a, [cx - h, 0], "guide"), L(d, [cx + h, 0], "guide"), L(o, [cx, 0], "guide"),
    L([cx - h, 0], [cx + h, 0]), L([cx, 0], ap, "axis"),
    L(ap, [cx - h, 0]), L(ap, [cx + h, 0]), Dm([cx - h, 0], [cx - h, H], 8, "60"),
    T([cx - h, 0], "b′(a′)", "SW"), T([cx + h, 0], "c′(d′)", "SE"), T(ap, "o′", "N"),
  ]);

  S.stage("2. Tilt Elevation: Face o′c′(d′) Vertical (⊥ HP & ⊥ VP)",
    "Since face ocd is perpendicular to both HP and VP while resting on edge cd, edge o′c′(d′) stands vertically (90° to XY) at c′(d′) on XY.");
  S.add("Redraw elevation with o′c′(d′) vertical (61.8 mm) on XY", [
    Dot(cd2), T(cd2, "c′(d′)", "SE"), Dot(o2), T(o2, "o′", "N"),
    L(cd2, o2, "result"), L(cd2, ab2, "result"), L(ab2, o2, "result"),
    Dot(ab2), T(ab2, "b′(a′)", "NW"), L(p2, o2, "axis"), T(p2, "p′", "SW"),
  ]);

  S.stage("3. Project Down Final Plan",
    "Drop projectors from b′(a′) and o′c′(d′) to intersect horizontal lines from the first plan; axis po is hidden under the solid (dashed).");
  S.add("Draw final plan with hidden axis segment po dashed", [
    L(d, fd, "guide"), L(c, fc, "guide"), L(o, fo, "guide"),
    L(ab2, fb, "guide"), L(o2, fc, "guide"),
    L(fa, fb, "result"), L(fb, fc, "result"), L(fc, fd, "result"), L(fd, fa, "result"),
    L(fo, fa, "result"), L(fo, fb, "result"), L(fp, fo, "hidden"),
    T(fa, "a", "NW"), T(fb, "b", "SW"), T(fc, "c", "SE"), T(fd, "d", "NE"), T(fo, "o", "E"), T(fp, "p", "SW"),
  ]);

  return {
    id: 2, name: "Solids Q1(ii): Square Pyramid on Base Edge (Face Vertical)", family: "Pyramid · Triangular Face Vertical",
    text: "Draw the projections of a square pyramid of base side 30 mm and altitude 60 mm when: (ii) it rests on the ground on one of its base edges perpendicular to the VP and the triangular face containing the resting edge perpendicular to the VP and HP.",
    twist: "A triangular face perpendicular to both HP and VP appears as a vertical line o′c′(d′) in the front view, with c′(d′) resting on XY.",
    answer: "Front view shows face o′c′(d′) vertical (61.8 mm) on XY; Top view shows foreshortened base abcd with apex o on edge cd and hidden axis po dashed.",
    facts: [{ label: "Slant Face Height", value: `${f1(SH)} mm` }, { label: "Base Side", value: "30 mm" }, { label: "Axis to HP", value: "76.0°" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Helper for Cube on Corner with Solid Diagonal Vertical (Q2) or Parallel to HP & ⊥ VP (Q3, Q4) */
function cubeSolidDiag(cfg: {
  id: number; name: string; family: string; text: string; twist: string; answer: string;
  edge: number; threeStage: boolean; diagLabel?: string;
}): Question {
  const S = new Sheet();
  const E = cfg.edge;
  const h = E / Math.SQRT2;
  const SD = E * Math.sqrt(3); // solid diagonal
  const cx = 48, oy = -42;

  // Stage 1: plan diamond a(1), b(2), c(3), d(4)
  const a: Pt = [cx - h, oy], c: Pt = [cx + h, oy], b: Pt = [cx, oy - h], d: Pt = [cx, oy + h], o: Pt = [cx, oy];
  S.stage("1. Simple Position: Cube Resting on Base (Diagonal ac ∥ XY)",
    "Draw the top view as a square of side " + f1(E) + " mm with diagonal ac parallel to XY so solid diagonal 1′c′ appears in true length in the front view.");
  xyLine(S, 12, cfg.threeStage ? 330 : 230);
  S.add("Draw square plan & front view rectangle", [
    L(a, b), L(b, c), L(c, d), L(d, a),
    T(a, "a(1)", "W"), T(b, "b(2)", "S"), T(c, "c(3)", "E"), T(d, "d(4)", "N"),
    Dm(a, b, -6, cfg.diagLabel ? "" : `${f1(E)}`),
    L(a, [cx - h, 0], "guide"), L(c, [cx + h, 0], "guide"), L(b, [cx, 0], "guide"),
    L([cx - h, 0], [cx + h, 0]), L([cx - h, E], [cx + h, E]),
    L([cx - h, 0], [cx - h, E]), L([cx, 0], [cx, E]), L([cx + h, 0], [cx + h, E]),
    L([cx - h, 0], [cx + h, E], "axis"),
    T([cx - h, 0], "1′", "SW"), T([cx, 0], "2′(4′)", "S"), T([cx + h, 0], "3′", "SE"),
    T([cx - h, E], "a′", "NW"), T([cx, E], "b′(d′)", "N"), T([cx + h, E], "c′", "NE"),
    ...(cfg.diagLabel ? [Dm([cx - h, 0], [cx + h, E], 6, cfg.diagLabel)] : [Dm([cx - h, 0], [cx - h, E], 8, `${f1(E)}`)]),
  ]);

  // Stage 2: tilt elevation so solid diagonal 1'-c' is VERTICAL!
  // In triangle 1'-3'-c': 1'3' = 2h, 3'c' = E, 1'c' = SD.
  // With 1' at (X2, 0) and c' vertically above at (X2, SD):
  // Angle of 1'3' from vertical = alpha where cos(alpha) = (2h)/SD = sqrt(2/3), sin(alpha) = E/SD = 1/sqrt(3)
  const X2 = 155;
  const cosA = (2 * h) / SD, sinA = E / SD;
  const p1: Pt = [X2, 0];
  const pc: Pt = [X2, SD];
  const p3: Pt = [X2 + (2 * h) * sinA, (2 * h) * cosA];
  const pa: Pt = [X2 - E * cosA, E * sinA];
  const p24 = mid(p1, p3);
  const pbd = mid(pa, pc);

  S.stage("2. Tilt Elevation: Solid Diagonal 1′c′ Vertical",
    "Tilt the front view about corner 1′ until solid diagonal 1′c′ stands perpendicular to XY (vertical).");
  S.add("Draw tilted front view with 1′c′ vertical", [
    Dot(p1), T(p1, "1′", "S"), Dot(pc), T(pc, "c′", "N"), L(p1, pc, "axis"),
    L(p1, p3, "result"), L(p3, pc, "result"), L(pc, pa, "result"), L(pa, p1, "result"), L(p24, pbd, "result"),
    T(p3, "3′", "E"), T(pa, "a′", "W"), T(p24, "2′(4′)", "SE"), T(pbd, "b′(d′)", "NW"),
  ]);

  // Stage 2 Plan (Regular Hexagon!)
  const fa: Pt = [pa[0], oy], f1p: Pt = [p1[0], oy], f3: Pt = [p3[0], oy];
  const fb: Pt = [p24[0], oy - h], fd: Pt = [p24[0], oy + h];
  const fbp: Pt = [pbd[0], oy - h], fdp: Pt = [pbd[0], oy + h];

  S.stage("3. Project Stage 2 Plan (Regular Hexagon)",
    "Project down from the tilted elevation to obtain a regular hexagon in the top view; bottom edges meeting at corner 1 are hidden (dashed).");
  S.add("Project down to form regular hexagon plan", [
    L([c[0] + 6, oy], [f3[0] + 8, oy], "guide"),
    L([d[0] + 6, oy + h], [f3[0] + 8, oy + h], "guide"),
    L([b[0] + 6, oy - h], [f3[0] + 8, oy - h], "guide"),
    L(pa, fa, "guide"), L(pbd, fbp, "guide"), L(p24, fb, "guide"), L(p3, f3, "guide"),
    Poly([fa, fb, f3, fdp, fbp, f1p], "guide"), // outer hex: fa -> fb -> f3 -> f3? Wait: outer corners are fa, fb, f3(bottom-right), f3(top-right)? Let's list exact 6 outer corners:
    // Top row (y = oy + h): fdp (left-top) and fd (right-top)
    // Middle row (y = oy): fa (far left) and f3 (far right)
    // Bottom row (y = oy - h): fbp (left-bottom) and fb (right-bottom)
    L(fa, fdp, "result"), L(fdp, fd, "result"), L(fd, f3, "result"),
    L(f3, fb, "result"), L(fb, fbp, "result"), L(fbp, fa, "result"),
    L(f1p, fbp, "result"), L(f1p, fdp, "result"), L(f1p, f3, "result"),
    L(f1p, fa, "hidden"), L(f1p, fb, "hidden"), L(f1p, fd, "hidden"),
    T(fa, "a", "W"), T(fdp, "d", "N"), T(fd, "4", "N"), T(f3, "3", "E"), T(fb, "2", "S"), T(fbp, "b", "S"), T(f1p, "c(1)", "NE"),
  ]);

  if (cfg.threeStage) {
    // Stage 3: Rotate plan by 90° so solid diagonal 1-c (currently vertical in stage 2) becomes horizontal (∥ XY) so it is ⊥ VP in front view?
    // Wait: "solid diagonal parallel to HP and perpendicular to VP" -> in Stage 2, 1'c' is vertical (⊥ HP); if instead 1'c' is HORIZONTAL (∥ HP) in Stage 2, then rotating plan by 90° makes it ⊥ VP!
    // Look at M2 PDF P5/P6: in Stage 2, 1'c' is drawn HORIZONTAL (parallel to XY, with corner 3' on XY and a' at top!), then Stage 3 rotates plan by 90° so 1-c is vertical (⊥ XY) in plan and projects a regular hexagon in front view!
    const X3 = 275;
    const h3 = SD / 2;
    const hexPts: Pt[] = [
      [X3, h3 + h], [X3 + (E * cosA + (2 * h) * sinA) / 2, h3 + h / 2],
      [X3 + (E * cosA + (2 * h) * sinA) / 2, h3 - h / 2], [X3, h3 - h],
      [X3 - (E * cosA + (2 * h) * sinA) / 2, h3 - h / 2], [X3 - (E * cosA + (2 * h) * sinA) / 2, h3 + h / 2],
    ];
    S.stage("4. Final Stage: Rotate Plan 90° (Diagonal ⊥ VP) & Project Front View",
      "With solid diagonal parallel to HP and perpendicular to VP, the final front view projects as a regular hexagon.");
    S.add("Draw final front view hexagon (diagonal ⊥ VP)", [
      L(hexPts[0], hexPts[1], "result"), L(hexPts[1], hexPts[2], "result"), L(hexPts[2], hexPts[3], "result"),
      L(hexPts[3], hexPts[4], "result"), L(hexPts[4], hexPts[5], "result"), L(hexPts[5], hexPts[0], "result"),
      L([X3, h3], hexPts[0], "result"), L([X3, h3], hexPts[2], "result"), L([X3, h3], hexPts[4], "result"),
      L([X3, h3], hexPts[1], "hidden"), L([X3, h3], hexPts[3], "hidden"), L([X3, h3], hexPts[5], "hidden"),
      T(hexPts[0], "a′", "N"), T(hexPts[1], "d′", "NE"), T(hexPts[2], "4′", "SE"),
      T(hexPts[3], "3′", "S"), T(hexPts[4], "2′", "SW"), T(hexPts[5], "b′", "NW"), T([X3, h3], "1′(c′)", "E"),
    ]);
  }

  return {
    id: cfg.id, name: cfg.name, family: cfg.family, text: cfg.text,
    twist: cfg.twist, answer: cfg.answer,
    facts: [
      { label: "Cube Edge", value: `${f1(E)} mm` },
      { label: "Face Diagonal", value: `${f1(2 * h)} mm` },
      { label: "Solid Diagonal", value: `${f1(SD)} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}

export function m2q2(): Question {
  return cubeSolidDiag({
    id: 3, name: "Solids Q2: Cube on Corner (Solid Diagonal Vertical)", family: "Cube · Solid Diagonal Vertical",
    text: "Draw the projections of a cube of 40 mm edge resting on HP on one of its corners with a solid diagonal vertical.",
    twist: "Start with diagonal ac ∥ XY so solid diagonal 1′c′ is true length (69.3 mm), then tilt 1′c′ vertical; the top view becomes a regular hexagon.",
    answer: "Tilted front view with 1′c′ vertical (69.3 mm); top view is a regular hexagon of side 32.7 mm.",
    edge: 40, threeStage: false,
  });
}

export function m2q3(): Question {
  return cubeSolidDiag({
    id: 4, name: "Solids Q3: Cube (Solid Diagonal ∥ HP & ⊥ VP)", family: "Cube · Three-Stage Projection",
    text: "A cube of side 40 mm has one of its solid diagonals parallel to HP and perpendicular to VP. Draw its projections when it rests on HP.",
    twist: "Place solid diagonal parallel to HP first, then rotate the plan by 90° so the solid diagonal becomes perpendicular to VP—producing a regular hexagon in the final front view.",
    answer: "Three-stage projection ending with a regular hexagon in the final front view (solid diagonal 69.3 mm ∥ HP and ⊥ VP).",
    edge: 40, threeStage: true,
  });
}

export function m2q4(): Question {
  const E = 60 / Math.sqrt(3); // 34.64 mm
  return cubeSolidDiag({
    id: 5, name: "Solids Q4: Cube of Solid Diagonal 60 mm (Find Edge)", family: "Cube · Reverse Dimension",
    text: "A cube of solid diagonal 60 mm has one of its solid diagonals parallel to HP and perpendicular to VP. Draw its projections when it rests on HP. Find the length of the cube's side.",
    twist: "Since solid diagonal SD = a√3 = 60 mm, the cube edge is a = 60 / √3 = 34.6 mm. Follow the three-stage solid-diagonal construction.",
    answer: "Cube side length a = 60 / √3 = 34.6 mm; final front view is a regular hexagon.",
    edge: E, threeStage: true, diagLabel: "60",
  });
}

/** Module II · Q5: Square pyramid (base 30, axis 60) resting on triangular face, plane of axis at 45° to VP */
export function m2q5(): Question {
  const S = new Sheet();
  const B = 30, H = 60, h = B / 2;
  const cx = 42, oy = -40;
  const a: Pt = [cx - h, oy + h], b: Pt = [cx - h, oy - h], c: Pt = [cx + h, oy - h], d: Pt = [cx + h, oy + h], o: Pt = [cx, oy];
  const ap: Pt = [cx, H];
  const SH = Math.hypot(H, h); // slant face length o'c'(d') = 61.85 mm

  // Stage 2: triangular face o'c'(d') lies ON XY!
  const X2 = 105;
  const cd2: Pt = [X2, 0], o2: Pt = [X2 + SH, 0];
  // Height of b'(a') above XY: area of triangle = 0.5 * B * H = 0.5 * SH * y_ab => y_ab = (B * H) / SH = 29.10 mm
  const y_ab = (B * H) / SH;
  const x_ab = Math.sqrt(B * B - y_ab * y_ab); // 7.28 mm
  const ab2: Pt = [X2 + x_ab, y_ab];
  const p2 = mid(cd2, ab2);

  // Stage 2 plan
  const fa: Pt = [ab2[0], oy + h], fb: Pt = [ab2[0], oy - h], fc: Pt = [X2, oy - h], fd: Pt = [X2, oy + h], fo: Pt = [X2 + SH, oy], fp: Pt = [p2[0], oy];

  // Stage 3: rotate Stage 2 plan so axis po makes 45° with XY (beta = 45°)
  const rotC: Pt = [245, -45];
  const rot = (pt: Pt): Pt => {
    const dx = pt[0] - fo[0], dy = pt[1] - fo[1];
    const ang = rad(45);
    return [rotC[0] + dx * Math.cos(ang) - dy * Math.sin(ang), rotC[1] + dx * Math.sin(ang) + dy * Math.cos(ang)];
  };
  const ra = rot(fa), rb = rot(fb), rc = rot(fc), rd = rot(fd), ro = rot(fo), rp = rot(fp);
  const f3a: Pt = [ra[0], y_ab], f3b: Pt = [rb[0], y_ab], f3c: Pt = [rc[0], 0], f3d: Pt = [rd[0], 0], f3o: Pt = [ro[0], 0], f3p: Pt = [rp[0], p2[1]];

  S.stage("1. Simple Position & Stage 2 (Triangular Face ocd on XY)",
    "Draw square plan (edge cd ⊥ XY), project elevation, then tilt elevation so triangular face o′c′(d′) lies directly on XY.");
  xyLine(S, 12, 295);
  S.add("Draw Stage 1 plan & elevation", [
    L(a, b), L(b, c), L(c, d), L(d, a), L(a, c), L(b, d),
    L([cx - h, 0], [cx + h, 0]), L([cx, 0], ap, "axis"), L(ap, [cx - h, 0]), L(ap, [cx + h, 0]),
    T([cx - h, 0], "b′(a′)", "SW"), T([cx + h, 0], "c′(d′)", "SE"), T(ap, "o′", "N"),
  ]);
  S.add("Tilt elevation so face o′c′(d′) lies on XY and project Stage 2 plan", [
    L(cd2, o2, "result"), L(cd2, ab2, "result"), L(ab2, o2, "result"), L(p2, o2, "axis"),
    T(cd2, "c′(d′)", "S"), T(o2, "o′", "SE"), T(ab2, "b′(a′)", "N"),
    L(fa, fb, "result"), L(fb, fc, "result"), L(fc, fd, "result"), L(fd, fa, "result"),
    L(fo, fa, "result"), L(fo, fb, "result"), L(fo, fc, "hidden"), L(fo, fd, "hidden"), L(fp, fo, "axis"),
  ]);

  S.stage("2. Stage 3: Rotate Plan (Axis at 45° to VP) & Project Final Elevation",
    "Rotate the Stage 2 plan so the vertical plane containing the axis po makes 45° with XY, then project up to heights from Stage 2.");
  S.add("Draw rotated plan (β = 45°) and final front view", [
    L(ra, rb, "result"), L(rb, rc, "result"), L(rc, rd, "result"), L(rd, ra, "result"),
    L(ro, ra, "result"), L(ro, rb, "result"), L(ro, rc, "hidden"), L(ro, rd, "hidden"), L(rp, ro, "axis"),
    L(ra, f3a, "guide"), L(rb, f3b, "guide"), L(rc, f3c, "guide"), L(rd, f3d, "guide"), L(ro, f3o, "guide"),
    L(f3a, f3b, "result"), L(f3b, f3c, "result"), L(f3c, f3d, "result"), L(f3d, f3a, "result"),
    L(f3o, f3a, "result"), L(f3o, f3b, "result"), L(f3o, f3c, "result"), L(f3o, f3d, "hidden"), L(f3p, f3o, "axis"),
    T(f3a, "a′", "N"), T(f3b, "b′", "NW"), T(f3c, "c′", "S"), T(f3d, "d′", "SE"), T(f3o, "o′", "E"),
  ]);

  return {
    id: 6, name: "Solids Q5: Square Pyramid on Triangular Face (Axis 45° to VP)", family: "Pyramid · Resting on Face",
    text: "A square pyramid, base 30 mm side and axis 60 mm long has a triangular face on the ground and the vertical plane containing the axis makes an angle of 45° with the VP. Draw its projections.",
    twist: "Place triangular face o′c′(d′) on XY in Stage 2, then rotate the plan so the axis po makes 45° with XY (no apparent-angle conversion needed because the question specifies 'the vertical plane containing the axis makes 45° with VP').",
    answer: "Three-stage projection: triangular face ocd on HP, plan axis po inclined 45° to XY, and final front view projected from Stage 2 heights.",
    facts: [{ label: "Base Side", value: "30 mm" }, { label: "Axis Length", value: "60 mm" }, { label: "Plan Axis Angle β", value: "45°" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module II · Q6: Pentagonal pyramid (base 30, height 30) on triangular face, axis 45° to VP */
export function m2q6(): Question {
  const S = new Sheet();
  const E = 30, H = 30;
  const R = E / (2 * Math.sin(rad(36))); // 25.52 mm
  const cx = 42, oy = -42;
  const ang = [180, 252, 324, 36, 108]; // a left, cd vertical on right
  const V: Pt[] = ang.map((g) => polar([cx, oy], R, g));
  const o: Pt = [cx, oy];
  const ap: Pt = [cx, H];

  // Stage 2: triangular face ocd lies on XY
  const X2 = 100;
  const dx_cd = V[2][0] - cx; // R*cos(36) = 20.65 mm
  const SH = Math.hypot(H, dx_cd); // 36.42 mm
  const cd2: Pt = [X2, 0], o2: Pt = [X2 + SH, 0];
  const baseW = V[2][0] - V[0][0]; // 46.17 mm
  const sinT = H / SH, cosT = dx_cd / SH;
  const a2: Pt = [X2 + baseW * cosT, baseW * sinT];
  const beX = V[1][0] - V[2][0]; // negative
  const be2: Pt = [X2 - beX * cosT, -beX * sinT];
  const p2: Pt = [X2 + dx_cd * cosT, dx_cd * sinT];

  // Stage 3: apparent angle beta for true axis inclination phi = 45° to VP
  const axisPlanLen = Math.hypot(o2[0] - p2[0], p2[1]);
  const cosBeta = (H * Math.cos(rad(45))) / axisPlanLen;
  const beta = (Math.acos(Math.min(1, cosBeta)) * 180) / Math.PI;

  S.stage("1. Simple Position & Stage 2 (Triangular Face ocd on XY)",
    "Draw regular pentagon (edge cd ⊥ XY), project elevation, then tilt elevation so triangular face o′c′(d′) lies on XY.");
  xyLine(S, 12, 290);
  S.add("Draw Stage 1 pentagon plan & elevation", [
    L(V[0], V[1]), L(V[1], V[2]), L(V[2], V[3]), L(V[3], V[4]), L(V[4], V[0]),
    ...V.map((v) => L(o, v)),
    L([V[0][0], 0], [V[2][0], 0]), L([cx, 0], ap, "axis"),
    L(ap, [V[0][0], 0]), L(ap, [V[1][0], 0]), L(ap, [V[2][0], 0]),
    T([V[0][0], 0], "a′", "SW"), T([V[1][0], 0], "b′(e′)", "S"), T([V[2][0], 0], "c′(d′)", "SE"), T(ap, "o′", "N"),
  ]);
  S.add("Tilt elevation so face o′c′(d′) lies on XY & project Stage 2 plan", [
    L(cd2, o2, "result"), L(cd2, a2, "result"), L(a2, o2, "result"), L(be2, o2, "result"), L(p2, o2, "axis"),
    T(cd2, "c′(d′)", "S"), T(o2, "o′", "SE"), T(a2, "a′", "N"), T(be2, "b′(e′)", "NW"),
    // Stage 2 plan pentagon
    L([a2[0], oy], [be2[0], V[1][1]], "result"), L([be2[0], V[1][1]], [X2, V[2][1]], "result"),
    L([X2, V[2][1]], [X2, V[3][1]], "result"), L([X2, V[3][1]], [be2[0], V[4][1]], "result"),
    L([be2[0], V[4][1]], [a2[0], oy], "result"),
    L([o2[0], oy], [a2[0], oy], "result"), L([o2[0], oy], [be2[0], V[1][1]], "result"), L([o2[0], oy], [be2[0], V[4][1]], "result"),
    L([o2[0], oy], [X2, V[2][1]], "hidden"), L([o2[0], oy], [X2, V[3][1]], "hidden"),
  ]);

  S.stage("2. Stage 3: Apparent Axis Angle β & Final Elevation",
    "Since the true axis (30 mm) is foreshortened in Stage 2 plan, find apparent angle β from φ = 45° and project the final front view.");
  const rC: Pt = [245, -45];
  const s2Pts: Pt[] = [[a2[0], oy], [be2[0], V[1][1]], [X2, V[2][1]], [X2, V[3][1]], [be2[0], V[4][1]]];
  const rot = (pt: Pt): Pt => {
    const dx = pt[0] - o2[0], dy = pt[1] - oy;
    const angR = rad(beta);
    return [rC[0] + dx * Math.cos(angR) - dy * Math.sin(angR), rC[1] + dx * Math.sin(angR) + dy * Math.cos(angR)];
  };
  const rV = s2Pts.map(rot);
  const ro = rC;
  const fH = [a2[1], be2[1], 0, 0, be2[1]];
  const fV: Pt[] = rV.map((v, i) => [v[0], fH[i]]);
  S.add(`Rotate plan to apparent angle β = ${f1(beta)}° and project final front view`, [
    L(rV[0], rV[1], "result"), L(rV[1], rV[2], "result"), L(rV[2], rV[3], "result"), L(rV[3], rV[4], "result"), L(rV[4], rV[0], "result"),
    L(ro, rV[0], "result"), L(ro, rV[1], "result"), L(ro, rV[4], "result"), L(ro, rV[2], "hidden"), L(ro, rV[3], "hidden"),
    L(fV[0], fV[1], "result"), L(fV[1], fV[2], "result"), L(fV[2], fV[3], "result"), L(fV[3], fV[4], "result"), L(fV[4], fV[0], "result"),
    L([ro[0], 0], fV[0], "result"), L([ro[0], 0], fV[1], "result"), L([ro[0], 0], fV[2], "result"), L([ro[0], 0], fV[3], "hidden"), L([ro[0], 0], fV[4], "hidden"),
    T(fV[0], "a′", "N"), T(fV[1], "b′", "W"), T(fV[4], "e′", "E"), T([ro[0], 0], "o′", "S"),
  ]);

  return {
    id: 7, name: "Solids Q6: Pentagonal Pyramid on Triangular Face (Axis 45° to VP)", family: "Pyramid · Apparent Angle β",
    text: "A pentagonal pyramid side of base 30 mm and height 30 mm lies on the HP on a triangular face. Draw its projection when its axis makes 45° with the VP.",
    twist: "Because the axis itself (not the vertical plane containing it) makes φ = 45° with VP, find the apparent plan inclination β before rotating Stage 2 plan.",
    answer: "Three-stage projection with face ocd on HP and axis inclined at true angle 45° to VP.",
    facts: [{ label: "Base Side / Height", value: "30 mm / 30 mm" }, { label: "True Axis Angle φ", value: "45° to VP" }, { label: "Apparent Angle β", value: `${f1(beta)}°` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module II · Q7: Triangular prism (side 40, height 60) axis ∥ HP & VP -> Front, Top & Side views */
export function m2q7(): Question {
  const S = new Sheet();
  const E = 40, Lprism = 60;
  const hTri = (E * Math.sqrt(3)) / 2; // 34.64 mm
  const x0 = 30, x1 = x0 + Lprism, xr = 125;

  S.stage("1. Reference Lines XY and X_R Y_R",
    "When a prism's axis is parallel to both HP and VP, its true triangular cross-section appears in the Profile (Side) View.");
  xyLine(S, 12, 190);
  S.add("Draw profile reference line X_R Y_R", [
    L([xr, -65], [xr, 55], "ref"), T([xr, 55], "X_R", "N", 2, true), T([xr, -65], "Y_R", "S", 2, true),
  ]);

  S.stage("2. Draw Side View (Equilateral Triangle of Side 40 mm)",
    "Draw equilateral triangle a″(1″)-b″(2″)-c″(3″) of side 40 mm with base b″c″ on XY to the right of X_R Y_R.");
  const b2: Pt = [xr + 18, 0], c2: Pt = [xr + 18 + E, 0], a2: Pt = [xr + 18 + E / 2, hTri];
  S.add("Draw side view triangle and label corners", [
    L(b2, c2, "result"), L(c2, a2, "result"), L(a2, b2, "result"),
    T(a2, "a″(1″)", "N"), T(b2, "b″(2″)", "SW"), T(c2, "c″(3″)", "SE"), Dm(b2, c2, -7, "40"),
  ]);

  S.stage("3. Project Front View & Top View (Length 60 mm)",
    "Project heights horizontally to the Front View (rectangle 60 × 34.6 mm) and transfer depths via 45° miter / arcs to the Top View (60 × 40 mm).");
  S.add("Draw Front View & Top View rectangles", [
    L(a2, [x0, hTri], "guide"),
    L([x0, 0], [x1, 0], "result"), L([x1, 0], [x1, hTri], "result"), L([x1, hTri], [x0, hTri], "result"), L([x0, hTri], [x0, 0], "result"),
    T([x0, hTri], "a′", "NW"), T([x1, hTri], "1′", "NE"), T([x0, 0], "c′(b′)", "SW"), T([x1, 0], "3′(2′)", "SE"),
    Dm([x0, 0], [x1, 0], 7, "60"),
    L([x0, -18], [x1, -18], "result"), L([x1, -18], [x1, -18 - E], "result"), L([x1, -18 - E], [x0, -18 - E], "result"), L([x0, -18 - E], [x0, -18], "result"),
    L([x0, -18 - E / 2], [x1, -18 - E / 2], "result"),
    T([x0, -18], "c", "NW"), T([x1, -18], "3", "NE"), T([x0, -18 - E / 2], "a", "W"), T([x1, -18 - E / 2], "1", "E"),
    T([x0, -18 - E], "b", "SW"), T([x1, -18 - E], "2", "SE"),
  ]);

  return {
    id: 8, name: "Solids Q7: Triangular Prism (Axis ∥ HP & VP — 3 Views)", family: "Prism · Three Views",
    text: "A triangular prism of side 40 mm, has its axis parallel to both HP and VP. Draw its front view, top view and side view. (Assume height of the prism as 60 mm).",
    twist: "Start with the Side View (true equilateral triangle of side 40 mm), then project horizontally for the Front View and transfer depths for the Top View.",
    answer: "Side view: equilateral triangle of side 40 mm; Front view: 60 × 34.6 mm rectangle; Top view: 60 × 40 mm rectangle with central ridge a-1.",
    facts: [{ label: "Triangle Side", value: "40 mm" }, { label: "Prism Length", value: "60 mm" }, { label: "Front View Height", value: `${f1(hTri)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module II · Q8: Hexagonal prism (base 30, height 70) base inclined 60° to HP, two faces ∥ VP */
export function m2q8(): Question {
  const S = new Sheet();
  const E = 30, H = 70, cx = 48, oy = -42;
  const ang = [180, 240, 300, 0, 60, 120];
  const V: Pt[] = ang.map((g) => polar([cx, oy], E, g));
  const hy = E * Math.sin(rad(60)); // 25.98 mm

  // Stage 2: tilt front view so base 1'-4' makes 60° with XY (corner 4' on XY)
  const X2 = 155;
  const p4: Pt = [X2, 0];
  const p1: Pt = [X2 - 2 * E * Math.cos(rad(60)), 2 * E * Math.sin(rad(60))];
  const p35 = lerpPt(p4, p1, 0.25);
  const p26 = lerpPt(p4, p1, 0.75);
  const axVec: Pt = [H * Math.sin(rad(60)), H * Math.cos(rad(60))];
  const pd: Pt = [p4[0] + axVec[0], p4[1] + axVec[1]];
  const pa: Pt = [p1[0] + axVec[0], p1[1] + axVec[1]];
  const pce: Pt = [p35[0] + axVec[0], p35[1] + axVec[1]];
  const pbf: Pt = [p26[0] + axVec[0], p26[1] + axVec[1]];

  function lerpPt(p: Pt, q: Pt, t: number): Pt { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }

  S.stage("1. Simple Position: Hexagon Plan (Faces bc, fe ∥ XY) & Elevation",
    "Draw regular hexagon of side 30 mm with two opposite edges parallel to XY, and project the 60 × 70 mm elevation.");
  xyLine(S, 12, 240);
  S.add("Draw Stage 1 hexagon plan & elevation", [
    L(V[0], V[1]), L(V[1], V[2]), L(V[2], V[3]), L(V[3], V[4]), L(V[4], V[5]), L(V[5], V[0]),
    T(V[0], "a(1)", "W"), T(V[1], "b(2)", "SW"), T(V[2], "c(3)", "SE"), T(V[3], "d(4)", "E"), T(V[4], "e(5)", "NE"), T(V[5], "f(6)", "NW"),
    Dm(V[0], V[1], -6, "30"),
    L([cx - E, 0], [cx + E, 0]), L([cx - E, H], [cx + E, H]),
    L([cx - E, 0], [cx - E, H]), L([cx - E / 2, 0], [cx - E / 2, H]), L([cx + E / 2, 0], [cx + E / 2, H]), L([cx + E, 0], [cx + E, H]),
    Dm([cx - E, 0], [cx - E, H], 8, "70"),
  ]);

  S.stage("2. Tilt Elevation (Base at 60° to HP) & Project Final Plan",
    "Redraw the elevation with base 1′4′ inclined at 60° to XY (axis at 30° to HP), then project down to complete the final plan with hidden bottom edges dashed.");
  S.add("Draw tilted elevation & final plan", [
    L(p4, p1, "result"), L(p1, pa, "result"), L(pa, pd, "result"), L(pd, p4, "result"),
    L(p35, pce, "result"), L(p26, pbf, "result"),
    T(p4, "4′", "S"), T(p1, "1′", "W"), T(pa, "a′", "N"), T(pd, "d′", "E"),
    // Final plan points
    L([pa[0], oy], [pbf[0], oy - hy], "result"), L([pbf[0], oy - hy], [pce[0], oy - hy], "result"),
    L([pce[0], oy - hy], [pd[0], oy], "result"), L([pd[0], oy], [pce[0], oy + hy], "result"),
    L([pce[0], oy + hy], [pbf[0], oy + hy], "result"), L([pbf[0], oy + hy], [pa[0], oy], "result"),
    L([p1[0], oy], [p26[0], oy - hy], "result"), L([p26[0], oy - hy], [p35[0], oy - hy], "result"),
    L([p1[0], oy], [p26[0], oy + hy], "result"), L([p26[0], oy + hy], [p35[0], oy + hy], "result"),
    L([p35[0], oy - hy], [p4[0], oy], "hidden"), L([p35[0], oy + hy], [p4[0], oy], "hidden"), L([p4[0], oy], [pa[0], oy], "hidden"),
    L([p1[0], oy], [pa[0], oy], "result"), L([p26[0], oy - hy], [pbf[0], oy - hy], "result"), L([p26[0], oy + hy], [pbf[0], oy + hy], "result"),
  ]);

  return {
    id: 9, name: "Solids Q8: Hexagonal Prism (Base 60° to HP, Two Faces ∥ VP)", family: "Prism · Inclined to HP",
    text: "A hexagonal prism of 30 mm side of base, height 70 mm rests on HP such that the base is inclined at an angle of 60° to HP. Two of the parallel rectangular faces are parallel to VP. Draw its projections.",
    twist: "Base inclined at 60° to HP means the axis is inclined at 30° to HP. Keep two hexagon edges parallel to XY in Stage 1.",
    answer: "Tilted front view with base at 60° to XY; final plan shows both hexagonal ends and hidden bottom edges meeting at corner 4.",
    facts: [{ label: "Base Side / Height", value: "30 mm / 70 mm" }, { label: "Base to HP", value: "60° (Axis 30°)" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Helper for Cone on Generator (Q9 & Q10) */
function coneOnGenerator(withThirdStage: boolean): Question {
  const S = new Sheet();
  const R = 25, H = 60, cx = 42, oy = -42;
  const o: Pt = [cx, oy];
  const ph = [180, 225, 270, 315, 0, 45, 90, 135];
  const nm = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const G = ph.map((p) => polar(o, R, p));
  const ap: Pt = [cx, H];
  const l = Math.hypot(R, H); // 65 mm

  // Stage 2: generator o'e' lies on XY!
  const X2 = 105;
  const e2: Pt = [X2, 0], o2: Pt = [X2 + l, 0];
  const sinA = (2 * R) / l, cosA = H / l; // angle at e' in triangle a'-e'-o': sin = 50/65? Wait: base a'e' = 50, slant = 65 -> cos(gamma) = 25/65!
  const cosG = R / l, sinG = H / l;
  const a2: Pt = [X2 + 2 * R * cosG, 2 * R * sinG];
  const p2 = mid(e2, a2);

  S.stage("1. Simple Position & Stage 2 (Generator o′e′ on XY)",
    "Divide base circle (Ø50) into 8 generators, project elevation, then tilt elevation so extreme generator o′e′ = 65 mm lies on XY.");
  xyLine(S, 12, withThirdStage ? 310 : 210);
  S.add("Draw Stage 1 circle & triangle elevation", [
    Circ(o, R), ...G.map((g, i) => [L(o, g, "guide"), T(g, nm[i], dirAt(ph[i]))]).flat(),
    L([cx - R, 0], [cx + R, 0]), L([cx, 0], ap, "axis"), L(ap, [cx - R, 0]), L(ap, [cx + R, 0]),
    Dm([cx - R, 0], [cx - R, H], 8, "60"), Dm([cx - R, oy], [cx + R, oy], -R - 6, "50"),
  ]);
  S.add("Tilt elevation so generator o′e′ lies on XY & project Stage 2 elliptical plan", [
    L(e2, o2, "result"), L(e2, a2, "result"), L(a2, o2, "result"), L(p2, o2, "axis"),
    T(e2, "e′", "S"), T(o2, "o′", "SE"), T(a2, "a′", "N"),
    Curve(Array.from({ length: 33 }, (_, k) => {
      const ang = (k * 360) / 32;
      const u = R * (1 + Math.cos(rad(ang)));
      return [X2 + u * cosG, oy + R * Math.sin(rad(ang))] as Pt;
    }), "result", true),
    L([X2 + R * cosG, oy + R], [X2 + l, oy], "result"),
    L([X2 + R * cosG, oy - R], [X2 + l, oy], "result"),
    L([p2[0], oy], [X2 + l, oy], "axis"),
  ]);

  if (withThirdStage) {
    // Stage 3: apparent angle beta for true axis inclination phi = 50° to VP
    const axisPlan = l - R * cosG; // 55.38 mm
    const cosB = (H * Math.cos(rad(50))) / axisPlan;
    const beta = (Math.acos(Math.min(1, cosB)) * 180) / Math.PI;
    const rC: Pt = [265, -52];
    const rot = (pt: Pt): Pt => {
      const dx = pt[0] - (X2 + l), dy = pt[1] - oy;
      const aR = rad(-beta);
      return [rC[0] + dx * Math.cos(aR) - dy * Math.sin(aR), rC[1] + dx * Math.sin(aR) + dy * Math.cos(aR)];
    };
    const ellPlan = Array.from({ length: 33 }, (_, k) => {
      const ang = (k * 360) / 32;
      const u = R * (1 + Math.cos(rad(ang)));
      return rot([X2 + u * cosG, oy + R * Math.sin(rad(ang))]);
    });
    const ellFront = Array.from({ length: 33 }, (_, k) => {
      const ang = (k * 360) / 32;
      const u = R * (1 + Math.cos(rad(ang)));
      const pPlan = rot([X2 + u * cosG, oy + R * Math.sin(rad(ang))]);
      return [pPlan[0], u * sinG] as Pt;
    });
    S.stage("2. Stage 3: Rotate Plan (Apparent β) & Project Final Elliptical Elevation",
      "Find apparent angle β for true axis inclination φ = 50° to VP (apex pointing toward observer), rotate Stage 2 plan, and project up the final elevation.");
    S.add(`Draw Stage 3 rotated plan (β = ${f1(beta)}°) & final elevation`, [
      Curve(ellPlan, "result", true),
      L(rot([X2 + R * cosG, oy + R]), rC, "result"),
      L(rot([X2 + R * cosG, oy - R]), rC, "result"),
      Curve(ellFront, "result", true),
      L([rC[0], 0], ellFront[8], "result"),
      L([rC[0], 0], ellFront[24], "result"),
      T([rC[0], 0], "o′", "SE"), T(rC, "o", "SE"),
    ]);
  }

  return {
    id: withThirdStage ? 11 : 10,
    name: withThirdStage ? "Solids Q10: Cone on Generator (Axis 50° to VP)" : "Solids Q9: Cone on Generator (Axis ∥ VP)",
    family: withThirdStage ? "Cone · Inclined to Both Planes" : "Cone · Resting on Generator",
    text: withThirdStage
      ? "A cone of base diameter 50 mm and height 60 mm has one of its generators on HP. If the axis of the cone is inclined at 50° to the VP and the apex is pointing to the observer, draw its projections."
      : "A cone of base 50 mm diameter and axis 60 mm long has one of its generators on HP. If the axis is parallel to VP, draw its projections.",
    twist: withThirdStage
      ? "Slant generator l = 65 mm lies on XY in Stage 2; compute apparent angle β = 45.9° from true axis angle φ = 50° and rotate apex o toward the observer."
      : "Tilt the front-view triangle so generator o′e′ = 65 mm rests on XY, then project the elliptical top view from 8 generators.",
    answer: withThirdStage
      ? "Three-stage projection of cone on generator with apex toward observer and axis at 50° to VP (β = 45.9°)."
      : "Front view triangle resting on generator o′e′ (65 mm) on XY; top view shows elliptical base and tangent generators.",
    facts: [{ label: "Base Ø / Axis", value: "50 mm / 60 mm" }, { label: "Generator Length", value: `${f1(l)} mm` }, ...(withThirdStage ? [{ label: "Apparent Angle β", value: "45.9°" }] : [])],
    stages: S.stages, steps: S.steps,
  };
}

export function m2q9(): Question { return coneOnGenerator(false); }
export function m2q10(): Question { return coneOnGenerator(true); }

/** Helper for Square Prism on Base Edge (Q11 & Q12) */
function squarePrismOnEdge(mode: "axis_vp" | "edge_vp"): Question {
  const S = new Sheet();
  const B = 30, H = 60, cx = 38, oy = -40;
  // Simple position: base edges ad, bc ∥ XY; ab, cd ⊥ XY
  const a: Pt = [cx - B / 2, oy + B / 2], b: Pt = [cx - B / 2, oy - B / 2], c: Pt = [cx + B / 2, oy - B / 2], d: Pt = [cx + B / 2, oy + B / 2];

  // Stage 2: tilt front view so axis is 45° to HP (base 1'4'-2'3' is also at 45° to XY, resting on edge 2'(3'))
  const X2 = 95;
  const e23: Pt = [X2, 0];
  const e14: Pt = [X2 - B * Math.cos(rad(45)), B * Math.sin(rad(45))];
  const ebc: Pt = [X2 + H * Math.cos(rad(45)), H * Math.sin(rad(45))];
  const ead: Pt = [e14[0] + H * Math.cos(rad(45)), e14[1] + H * Math.sin(rad(45))];

  // Stage 3: rotate plan
  const beta = mode === "axis_vp"
    ? 35 // the vertical plane containing the axis is at 35° to VP, so the plan turns by exactly 35°
    : 60; // resting edge 2-3 makes 30° with XY => plan axis (⊥ resting edge) makes 60° with XY!

  S.stage("1. Simple Position & Stage 2 (Axis at 45° to HP on Base Edge)",
    "Draw square plan (edge bc ⊥ XY), project elevation, then tilt elevation by 45° so the prism rests on base edge 2′(3′).");
  xyLine(S, 12, 295);
  S.add("Draw Stage 1 & Stage 2 views", [
    L(a, b), L(b, c), L(c, d), L(d, a),
    L([cx - B / 2, 0], [cx + B / 2, 0]), L([cx - B / 2, H], [cx + B / 2, H]),
    L([cx - B / 2, 0], [cx - B / 2, H]), L([cx + B / 2, 0], [cx + B / 2, H]),
    L(e23, e14, "result"), L(e14, ead, "result"), L(ead, ebc, "result"), L(ebc, e23, "result"),
    T(e23, "2′(3′)", "S"), T(e14, "1′(4′)", "W"), T(ead, "a′(d′)", "N"), T(ebc, "b′(c′)", "E"),
    // Stage 2 plan
    L([ead[0], oy + B / 2], [ebc[0], oy + B / 2], "result"), L([ebc[0], oy + B / 2], [ebc[0], oy - B / 2], "result"),
    L([ebc[0], oy - B / 2], [ead[0], oy - B / 2], "result"), L([ead[0], oy - B / 2], [ead[0], oy + B / 2], "result"),
    L([e14[0], oy + B / 2], [ead[0], oy + B / 2], "result"), L([e14[0], oy - B / 2], [ead[0], oy - B / 2], "result"),
    L([e14[0], oy + B / 2], [e14[0], oy - B / 2], "result"),
    L([X2, oy + B / 2], [X2, oy - B / 2], "hidden"), L([X2, oy + B / 2], [ebc[0], oy + B / 2], "hidden"), L([X2, oy - B / 2], [ebc[0], oy - B / 2], "hidden"),
  ]);

  S.stage(`2. Stage 3: Rotate Plan (${mode === "axis_vp" ? "Axis Plane at 35° to VP" : "Resting Edge at 30° to VP"}) & Final Elevation`,
    mode === "axis_vp"
      ? "Rotate Stage 2 plan so the vertical plane containing the axis makes 35° with XY, then project up the final front view."
      : "Rotate Stage 2 plan so the resting base edge 2-3 makes 30° with XY (axis at 60° to XY), then project up the final front view.");
  const rC: Pt = [245, -45];
  const s2Corners: Pt[] = [
    [ead[0], oy + B / 2], [ead[0], oy - B / 2], [ebc[0], oy - B / 2], [ebc[0], oy + B / 2], // d, a, b, c
    [e14[0], oy + B / 2], [e14[0], oy - B / 2], [X2, oy - B / 2], [X2, oy + B / 2], // 4, 1, 2, 3
  ];
  const hStage2 = [ead[1], ead[1], ebc[1], ebc[1], e14[1], e14[1], 0, 0];
  const rot = (pt: Pt): Pt => {
    const dx = pt[0] - X2, dy = pt[1] - oy;
    const aR = rad(-beta);
    return [rC[0] + dx * Math.cos(aR) - dy * Math.sin(aR), rC[1] + dx * Math.sin(aR) + dy * Math.cos(aR)];
  };
  const rP = s2Corners.map(rot);
  const fP: Pt[] = rP.map((p, i) => [p[0], hStage2[i]]);

  S.add("Draw Stage 3 rotated plan & final front view", [
    L(rP[0], rP[1], "result"), L(rP[1], rP[2], "result"), L(rP[2], rP[3], "result"), L(rP[3], rP[0], "result"),
    L(rP[4], rP[5], "result"), L(rP[4], rP[0], "result"), L(rP[5], rP[1], "result"),
    L(rP[6], rP[7], "hidden"), L(rP[6], rP[2], "hidden"), L(rP[7], rP[3], "hidden"),
    L(fP[0], fP[1], "result"), L(fP[1], fP[2], "result"), L(fP[2], fP[3], "result"), L(fP[3], fP[0], "result"),
    L(fP[4], fP[5], "result"), L(fP[5], fP[6], "result"), L(fP[6], fP[7], "result"), L(fP[7], fP[4], "result"),
    L(fP[0], fP[4], "result"), L(fP[1], fP[5], "result"), L(fP[2], fP[6], "result"), L(fP[3], fP[7], "hidden"),
  ]);

  return {
    id: mode === "axis_vp" ? 12 : 13,
    name: mode === "axis_vp" ? "Solids Q11: Square Prism (Axis 45° HP, Axis Plane 35° VP)" : "Solids Q12: Square Prism (Axis 45° HP, Resting Edge 30° VP)",
    family: "Prism · Inclined to Both Planes",
    text: mode === "axis_vp"
      ? "A square prism of base side 30 mm and axis length 60 mm is resting on HP on one of its base edges with the axis inclined at 45° to HP. The vertical plane containing its axis is inclined at 35° to VP. Draw its projections."
      : "Draw the projections of a square prism of 30 mm base side and 60 mm height which is resting on its base edge on the ground such that its axis is inclined at 45° to HP and the resting base edge at 30° to VP.",
    twist: mode === "axis_vp"
      ? "Tilt elevation so axis makes 45° with HP, then rotate Stage 2 plan directly by 35° (since the vertical plane containing the axis is inclined at 35° to VP)."
      : "Tilt elevation so axis makes 45° with HP, then rotate Stage 2 plan so resting edge 2-3 makes 30° with XY (axis makes 60° with XY).",
    answer: "Three-stage projection of square prism resting on base edge 2-3 with axis at 45° to HP.",
    facts: [{ label: "Base / Height", value: "30 mm / 60 mm" }, { label: "Axis to HP", value: "45°" }, { label: "Plan Rotation", value: mode === "axis_vp" ? "35° (axis plane)" : "30° (resting edge)" }],
    stages: S.stages, steps: S.steps,
  };
}

export function m2q11(): Question { return squarePrismOnEdge("axis_vp"); }
export function m2q12(): Question { return squarePrismOnEdge("edge_vp"); }

/** Module II · Q13: Cylinder (Ø40, height 60) axis 35° to HP and 50° to VP */
export function m2q13(): Question {
  const S = new Sheet();
  const R = 20, H = 60, cx = 38, oy = -40;
  const o: Pt = [cx, oy];

  // Stage 2: axis inclined 35° to HP -> base inclined 55° to XY, point 5' on XY
  const X2 = 95;
  const b5: Pt = [X2, 0];
  const b1: Pt = [X2 - 2 * R * Math.cos(rad(55)), 2 * R * Math.sin(rad(55))];
  const axVec: Pt = [H * Math.cos(rad(35)), H * Math.sin(rad(35))];
  const te: Pt = [b5[0] + axVec[0], b5[1] + axVec[1]];
  const ta: Pt = [b1[0] + axVec[0], b1[1] + axVec[1]];

  // Stage 3: apparent angle beta for true axis inclination phi = 50° to VP
  const planAx = H * Math.cos(rad(35)); // 49.15 mm
  const beta = (Math.acos((H * Math.cos(rad(50))) / planAx) * 180) / Math.PI; // 38.3°

  S.stage("1. Simple Position & Stage 2 (Axis at 35° to HP)",
    "Draw Ø40 circle & 40 × 60 rectangle, then tilt elevation so axis makes 35° with XY (base at 55° to XY) and project Stage 2 plan.");
  xyLine(S, 12, 305);
  S.add("Draw Stage 1 & Stage 2 views", [
    Circ(o, R), L([cx - R, 0], [cx + R, 0]), L([cx - R, H], [cx + R, H]), L([cx - R, 0], [cx - R, H]), L([cx + R, 0], [cx + R, H]),
    L(b5, b1, "result"), L(b1, ta, "result"), L(ta, te, "result"), L(te, b5, "result"),
    Curve(Array.from({ length: 33 }, (_, k) => {
      const ang = (k * 360) / 32;
      const u = R * (1 + Math.cos(rad(ang)));
      return [ta[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))] as Pt;
    }), "result", true),
    Curve(Array.from({ length: 17 }, (_, k) => {
      const ang = -90 + (k * 180) / 16;
      const u = R * (1 + Math.cos(rad(ang)));
      return [b1[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))] as Pt;
    }), "result"),
    Curve(Array.from({ length: 17 }, (_, k) => {
      const ang = 90 + (k * 180) / 16;
      const u = R * (1 + Math.cos(rad(ang)));
      return [b1[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))] as Pt;
    }), "hidden"),
    L([b1[0] + R * Math.cos(rad(55)), oy + R], [ta[0] + R * Math.cos(rad(55)), oy + R], "result"),
    L([b1[0] + R * Math.cos(rad(55)), oy - R], [ta[0] + R * Math.cos(rad(55)), oy - R], "result"),
  ]);

  S.stage(`2. Stage 3: Rotate Plan (Apparent β = ${f1(beta)}°) & Final Elevation`,
    "Compute apparent angle β from φ = 50° to VP, rotate Stage 2 plan, and project up the top and bottom ellipses.");
  const rC: Pt = [245, -42];
  const rot = (pt: Pt): Pt => {
    const dx = pt[0] - (b1[0] + R * Math.cos(rad(55))), dy = pt[1] - oy;
    const aR = rad(-beta);
    return [rC[0] + dx * Math.cos(aR) - dy * Math.sin(aR), rC[1] + dx * Math.sin(aR) + dy * Math.cos(aR)];
  };
  const topPlan = Array.from({ length: 33 }, (_, k) => {
    const ang = (k * 360) / 32;
    const u = R * (1 + Math.cos(rad(ang)));
    return rot([ta[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))]);
  });
  const botPlan = Array.from({ length: 33 }, (_, k) => {
    const ang = (k * 360) / 32;
    const u = R * (1 + Math.cos(rad(ang)));
    return rot([b1[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))]);
  });
  const topFront: Pt[] = Array.from({ length: 33 }, (_, k) => {
    const ang = (k * 360) / 32;
    const u = R * (1 + Math.cos(rad(ang)));
    const pPl = rot([ta[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))]);
    return [pPl[0], te[1] + (2 * R - u) * Math.sin(rad(55))];
  });
  const botFront: Pt[] = Array.from({ length: 33 }, (_, k) => {
    const ang = (k * 360) / 32;
    const u = R * (1 + Math.cos(rad(ang)));
    const pPl = rot([b1[0] + u * Math.cos(rad(55)), oy + R * Math.sin(rad(ang))]);
    return [pPl[0], (2 * R - u) * Math.sin(rad(55))];
  });

  S.add("Draw Stage 3 rotated plan & final elliptical elevation", [
    Curve(topPlan, "result", true), Curve(botPlan, "result", true),
    ...planSides(topPlan, botPlan),
    Curve(topFront, "result", true), Curve(botFront, "result", true),
    ...planSides(topFront, botFront),
  ]);

  return {
    id: 14, name: "Solids Q13: Cylinder (Axis 35° to HP & 50° to VP)", family: "Cylinder · Inclined to Both Planes",
    text: "A cylinder of 40 mm base diameter and 60 mm height is resting on HP such that its axis is inclined 35° to HP and 50° to VP. Draw its projections.",
    twist: "Tilt elevation so axis makes 35° with HP, compute apparent angle β = 38.3° from φ = 50° to VP, and project both circular ends as ellipses.",
    answer: "Three-stage projection of Ø40 × 60 mm cylinder with axis at 35° to HP and 50° to VP (β = 38.3°).",
    facts: [{ label: "Diameter / Height", value: "40 mm / 60 mm" }, { label: "Axis to HP / VP", value: "35° / 50°" }, { label: "Apparent Angle β", value: `${f1(beta)}°` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module II · Q14: Triangular pyramid (base 40, axis 56) freely suspended from a base corner, axis 30° to VP */
export function m2q14(): Question {
  const S = new Sheet();
  const E = 40, H = 56;
  const R = E / Math.sqrt(3); // 23.09 mm
  const cx = 38, oy = -40;
  const o: Pt = [cx, oy];
  const a: Pt = [cx - R, oy], b: Pt = [cx + R / 2, oy - E / 2], c: Pt = [cx + R / 2, oy + E / 2];
  const ap: Pt = [cx, H];
  // Centre of gravity g' lies on axis at height H/4 = 14 mm above base!
  const gp: Pt = [cx, H / 4];

  // Stage 2: freely suspended from corner a' -> line joining a' and g' is VERTICAL!
  const agLen = Math.hypot(R, H / 4); // sqrt(23.09^2 + 14^2) = 27.01 mm
  const X2 = 100;
  const a2: Pt = [X2, H + 8];
  const g2: Pt = [X2, H + 8 - agLen];
  // Angle between a'g' and base a'b'(c'): tan(psi) = (H/4) / R = 14 / 23.09 = 0.6062 -> psi = 31.2°
  const psi = Math.atan2(H / 4, R);
  const bcLen = R + R / 2; // 34.64 mm
  const bc2: Pt = [X2 + bcLen * Math.sin(psi), a2[1] - bcLen * Math.cos(psi)];
  const p2 = lerp(a2, bc2, R / bcLen);
  const o2: Pt = [p2[0] + H * Math.cos(psi), p2[1] + H * Math.sin(psi)];

  function lerp(p: Pt, q: Pt, t: number): Pt { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }

  // Stage 3: axis inclined at 30° to VP
  const axisPlan = Math.hypot(o2[0] - p2[0], o2[1] - p2[1]); // H * cos(psi) = 47.90 mm
  const beta = (Math.acos((H * Math.cos(rad(30))) / axisPlan) * 180) / Math.PI; // or direct 30° if axis plan > H*cos30: here 47.90 < 48.50, so use 30° directly!
  const rotAng = Number.isFinite(beta) ? beta : 30;

  S.stage("1. Simple Position & Stage 2 (Freely Suspended from Corner a′)",
    "Locate Centre of Gravity g′ on the axis at H/4 = 14 mm above the base. When suspended from a′, line a′g′ hangs vertically.");
  xyLine(S, 12, 290);
  S.add("Draw Stage 1 & Stage 2 (a′g′ vertical)", [
    L(a, b), L(b, c), L(c, a), L(o, a), L(o, b), L(o, c),
    L([a[0], 0], [b[0], 0]), L([cx, 0], ap, "axis"), L(ap, [a[0], 0]), L(ap, [b[0], 0]),
    Dot(gp), T(gp, "g′", "E"),
    L(a2, g2, "axis"), L(a2, bc2, "result"), L(bc2, o2, "result"), L(o2, a2, "result"), L(p2, o2, "axis"),
    T(a2, "a′", "N"), T(g2, "g′", "W"), T(bc2, "b′(c′)", "S"), T(o2, "o′", "E"),
    // Stage 2 plan
    L([a2[0], oy], [bc2[0], oy - E / 2], "result"), L([bc2[0], oy - E / 2], [bc2[0], oy + E / 2], "result"), L([bc2[0], oy + E / 2], [a2[0], oy], "result"),
    L([o2[0], oy], [a2[0], oy], "result"), L([o2[0], oy], [bc2[0], oy - E / 2], "result"), L([o2[0], oy], [bc2[0], oy + E / 2], "result"),
  ]);

  S.stage("2. Stage 3: Rotate Plan (Axis at 30° to VP) & Final Elevation",
    "Rotate Stage 2 plan so the axis po makes 30° with XY, then project up to heights from Stage 2.");
  const rC: Pt = [245, -45];
  const s2Pts: Pt[] = [[a2[0], oy], [bc2[0], oy - E / 2], [bc2[0], oy + E / 2], [o2[0], oy]];
  const hPts = [a2[1], bc2[1], bc2[1], o2[1]];
  const rot = (pt: Pt): Pt => {
    const dx = pt[0] - o2[0], dy = pt[1] - oy;
    const aR = rad(-rotAng);
    return [rC[0] + dx * Math.cos(aR) - dy * Math.sin(aR), rC[1] + dx * Math.sin(aR) + dy * Math.cos(aR)];
  };
  const rP = s2Pts.map(rot);
  const fP: Pt[] = rP.map((p, i) => [p[0], hPts[i]]);
  S.add("Draw Stage 3 rotated plan & final front view", [
    L(rP[0], rP[1], "result"), L(rP[1], rP[2], "result"), L(rP[2], rP[0], "result"),
    L(rP[3], rP[0], "result"), L(rP[3], rP[1], "result"), L(rP[3], rP[2], "result"),
    L(fP[0], fP[1], "result"), L(fP[1], fP[2], "result"), L(fP[2], fP[0], "result"),
    L(fP[3], fP[0], "result"), L(fP[3], fP[1], "result"), L(fP[3], fP[2], "hidden"),
    T(fP[0], "a′", "N"), T(fP[3], "o′", "E"),
  ]);

  return {
    id: 15, name: "Solids Q14: Triangular Pyramid Freely Suspended (Axis 30° to VP)", family: "Pyramid · Freely Suspended",
    text: "A triangular pyramid of base side 40 mm and axis 56 mm long is freely suspended from one of the corners of its base. Draw its projections, if the axis is inclined 30° to VP.",
    twist: "For a freely suspended pyramid, the line joining the suspension corner a′ to the Centre of Gravity g′ (located at H/4 = 14 mm from the base along the axis) hangs vertically.",
    answer: "Stage 2 hangs with a′g′ vertical (g′ at 14 mm from base); Stage 3 rotates the axis to 30° with VP.",
    facts: [{ label: "Base / Axis", value: "40 mm / 56 mm" }, { label: "CG Height (H/4)", value: "14 mm from base" }, { label: "Axis to VP", value: "30°" }],
    stages: S.stages, steps: S.steps,
  };
}

export function module2Questions(): Question[] {
  return [
    m2q1_1(), m2q1_2(), m2q2(), m2q3(), m2q4(),
    m2q5(), m2q6(), m2q7(), m2q8(), m2q9(),
    m2q10(), m2q11(), m2q12(), m2q13(), m2q14(),
  ];
}

/** tangent generators joining two equal end ellipses, taken on the points farthest to each side of the axis */
function planSides(top: Pt[], bot: Pt[]) {
  const mean = (l: Pt[], k: 0 | 1) => l.reduce((t, q) => t + q[k], 0) / l.length;
  const ax = mean(top, 0) - mean(bot, 0), ay = mean(top, 1) - mean(bot, 1);
  const far = (l: Pt[], s: number) => l.reduce((a, b) => (s * (b[0] * ay - b[1] * ax) > s * (a[0] * ay - a[1] * ax) ? b : a));
  return [1, -1].map((s) => L(far(top, s), far(bot, s), "result"));
}
