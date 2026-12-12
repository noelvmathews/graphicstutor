import { Arc, Dm, Dot, L, T, f1, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { xyLine } from "./common";

/** Module I · Q1: Projections of Points (i) to (ix) across all four quadrants & reference planes */
export function m1p1(): Question {
  const S = new Sheet();
  const pts: { name: string; label: string; vp: string; x: number; yFront: number; yTop: number; desc: string }[] = [
    { name: "A", label: "a", vp: "a′", x: 30, yFront: 20, yTop: -15, desc: "(i) Point A: 20 mm above HP, 15 mm in front of VP (1st Quadrant)" },
    { name: "B", label: "b", vp: "b′", x: 65, yFront: 20, yTop: 15, desc: "(ii) Point B: 20 mm above HP, 15 mm behind VP (2nd Quadrant)" },
    { name: "C", label: "c", vp: "c′", x: 100, yFront: -20, yTop: -15, desc: "(iii) Point C: 20 mm below HP, 15 mm in front of VP (4th Quadrant)" },
    { name: "D", label: "d", vp: "d′", x: 135, yFront: -20, yTop: 15, desc: "(iv) Point D: 20 mm below HP, 15 mm behind VP (3rd Quadrant)" },
    { name: "E", label: "e", vp: "e′", x: 170, yFront: 0, yTop: -15, desc: "(v) Point E: on HP, 15 mm in front of VP" },
    { name: "F", label: "f", vp: "f′", x: 205, yFront: 0, yTop: 15, desc: "(vi) Point F: on HP, 15 mm behind VP" },
    { name: "G", label: "g", vp: "g′", x: 240, yFront: 15, yTop: 0, desc: "(vii) Point G: on VP, 15 mm above HP" },
    { name: "H", label: "h", vp: "h′", x: 275, yFront: -15, yTop: 0, desc: "(viii) Point H: on VP, 15 mm below HP" },
    { name: "I", label: "i", vp: "i′", x: 310, yFront: 0, yTop: 0, desc: "(ix) Point I: on the line of intersection of both HP and VP (on XY)" },
  ];

  S.stage("Reference Line XY", "Draw the horizontal reference line XY separating HP and VP projections.");
  xyLine(S, 12, 332);

  S.stage("Points in Quadrants I–IV (A, B, C, D)",
    "Above HP → front view above XY; Below HP → front view below XY. In front of VP → top view below XY; Behind VP → top view above XY.");
  for (const pt of pts.slice(0, 4)) {
    const fPt: Pt = [pt.x, pt.yFront], tPt: Pt = [pt.x, pt.yTop];
    const yMin = Math.min(0, pt.yFront, pt.yTop), yMax = Math.max(0, pt.yFront, pt.yTop);
    S.add(pt.desc, [
      L([pt.x, yMin], [pt.x, yMax], "guide"),
      Dot(fPt), T(fPt, pt.vp, pt.yFront >= 0 ? "NE" : "SE"),
      Dot(tPt), T(tPt, pt.label, pt.yTop >= 0 ? "NW" : "SW"),
      Dm([pt.x, 0], fPt, -5, `${Math.abs(pt.yFront)}`),
      Dm([pt.x, 0], tPt, 5, `${Math.abs(pt.yTop)}`),
    ]);
  }

  S.stage("Points on HP, VP & XY (E, F, G, H, I)",
    "A point on HP has its front view on XY; a point on VP has its top view on XY; a point on both has both views coincident on XY.");
  for (const pt of pts.slice(4)) {
    const fPt: Pt = [pt.x, pt.yFront], tPt: Pt = [pt.x, pt.yTop];
    const yMin = Math.min(0, pt.yFront, pt.yTop), yMax = Math.max(0, pt.yFront, pt.yTop);
    const prims = [
      ...(yMax > yMin ? [L([pt.x, yMin], [pt.x, yMax], "guide")] : []),
      Dot(fPt), T(fPt, pt.vp, pt.yFront > 0 ? "N" : pt.yFront < 0 ? "S" : "NW"),
      Dot(tPt), T(tPt, pt.label, pt.yTop > 0 ? "N" : pt.yTop < 0 ? "S" : "SE"),
    ];
    if (pt.yFront !== 0) prims.push(Dm([pt.x, 0], fPt, -5, `${Math.abs(pt.yFront)}`));
    if (pt.yTop !== 0) prims.push(Dm([pt.x, 0], tPt, 5, `${Math.abs(pt.yTop)}`));
    S.add(pt.desc, prims);
  }

  return {
    id: 1, name: "Projections of Points (All 9 Cases)", family: "Points · Quadrants & Reference Planes",
    text: "Draw the orthographic projections of points: (i) A: 20 mm above HP, 15 mm in front of VP; (ii) B: 20 mm above HP, 15 mm behind VP; (iii) C: 20 mm below HP, 15 mm in front of VP; (iv) D: 20 mm below HP, 15 mm behind VP; (v) E: on HP, 15 mm in front of VP; (vi) F: on HP, 15 mm behind VP; (vii) G: on VP, 15 mm above HP; (viii) H: on VP, 15 mm below HP; (ix) I: on intersection of HP & VP.",
    twist: "Memorize the quadrant rule: Q1 (a′ above, a below), Q2 (both b′, b above), Q3 (d above, d′ below), Q4 (both c′, c below). On HP ⇒ front view on XY; on VP ⇒ top view on XY.",
    answer: "All 9 points projected along vertical projectors relative to XY: A (Q1), B (Q2), C (Q4), D (Q3), E & F on HP, G & H on VP, I on XY.",
    facts: [
      { label: "1st Quadrant (A)", value: "a′ 20 above, a 15 below" },
      { label: "2nd Quadrant (B)", value: "b′ 20 above, b 15 above" },
      { label: "4th Quadrant (C)", value: "c′ 20 below, c 15 below" },
      { label: "3rd Quadrant (D)", value: "d′ 20 below, d 15 above" },
    ],
    stages: S.stages, steps: S.steps,
  };
}

/** Helper for simple lines parallel to one or both reference planes (Lines Q1–Q8) */
function simpleLine(cfg: {
  id: number; name: string; family: string; text: string; twist: string; answer: string;
  facts: { label: string; value: string }[];
  ap: Pt; bp: Pt; a: Pt; b: Pt;
  dims: { p1: Pt; p2: Pt; off: number; s: string }[];
  angleArc?: { c: Pt; r: number; a0: number; a1: number; label: string; dir: "E" | "NE" | "SE" };
  trace?: { vt?: Pt; v?: Pt; ht?: Pt; hp?: Pt };
}): Question {
  const S = new Sheet();
  const xMin = Math.min(cfg.ap[0], cfg.bp[0], cfg.a[0], cfg.b[0], cfg.trace?.v?.[0] ?? 999, cfg.trace?.hp?.[0] ?? 999) - 25;
  const xMax = Math.max(cfg.ap[0], cfg.bp[0], cfg.a[0], cfg.b[0], cfg.trace?.v?.[0] ?? -999, cfg.trace?.hp?.[0] ?? -999) + 30;

  S.stage("1. Draw Reference Line XY & Locate End A",
    "Draw XY and plot the front view and top view of the starting endpoint on a single vertical projector.");
  xyLine(S, xMin, xMax);
  S.add("Project and mark starting endpoint views", [
    L([cfg.ap[0], Math.min(0, cfg.ap[1], cfg.a[1])], [cfg.ap[0], Math.max(0, cfg.ap[1], cfg.a[1])], "guide"),
    Dot(cfg.ap), T(cfg.ap, cfg.id === 2 ? "b′" : cfg.id === 3 ? "c′" : cfg.id === 4 ? "d′" : cfg.id === 5 ? "e′" : "a′", "NW"),
    Dot(cfg.a), T(cfg.a, cfg.id === 2 ? "b" : cfg.id === 3 ? "c" : cfg.id === 4 ? "d" : cfg.id === 5 ? "e" : "a", "SW"),
  ]);

  S.stage("2. Draw Front View & Top View of the Line",
    "A line parallel to a reference plane shows its True Length (TL) and true inclination in that plane's view, while the other view is parallel to XY (or a point if perpendicular).");
  const endF = cfg.id === 2 ? "c′" : cfg.id === 3 ? "d′" : cfg.id === 4 ? "e′" : cfg.id === 5 ? "f′" : "b′";
  const endT = cfg.id === 2 ? "c" : cfg.id === 3 ? "d" : cfg.id === 4 ? "e" : cfg.id === 5 ? "f" : "b";
  S.add(`Draw Front View (${endF})`, [
    L(cfg.ap, cfg.bp, "result"),
    Dot(cfg.bp), T(cfg.bp, cfg.ap[0] === cfg.bp[0] && cfg.ap[1] === cfg.bp[1] ? `${endF}(${cfg.id === 3 ? "c′" : "b′"})` : endF, "NE"),
  ]);
  S.add(`Draw Top View (${endT})`, [
    L(cfg.a, cfg.b, "result"),
    Dot(cfg.b), T(cfg.b, cfg.a[0] === cfg.b[0] && cfg.a[1] === cfg.b[1] ? `${endT}(${cfg.id === 2 ? "b" : "a"})` : endT, "SE"),
  ]);
  if (cfg.bp[0] !== cfg.ap[0] || cfg.b[0] !== cfg.a[0]) {
    S.add("Draw end projector & dimensions", [
      L(cfg.bp, cfg.b, "guide"),
      ...cfg.dims.map((d) => Dm(d.p1, d.p2, d.off, d.s)),
      ...(cfg.angleArc ? [
        L(cfg.angleArc.c, [cfg.angleArc.c[0] + 22, cfg.angleArc.c[1]], "guide"),
        Arc(cfg.angleArc.c, cfg.angleArc.r, cfg.angleArc.a0, cfg.angleArc.a1, "dim"),
        T([cfg.angleArc.c[0] + cfg.angleArc.r + 3, cfg.angleArc.c[1] + (cfg.angleArc.a1 > 0 ? 4 : -4)], cfg.angleArc.label, cfg.angleArc.dir, 1.5),
      ] : []),
    ]);
  }

  if (cfg.trace) {
    S.stage("3. Locate Traces (HT / VT)",
      "Extend the inclined view to meet XY and project perpendicularly to intersect the other view (or its extension) at the Horizontal Trace (HT) or Vertical Trace (VT).");
    if (cfg.trace.hp && cfg.trace.ht) {
      S.add("Extend front view to XY (h′) and project down to HT", [
        L(cfg.ap, cfg.trace.hp, "guide"), Dot(cfg.trace.hp), T(cfg.trace.hp, "h′", "NW"),
        L(cfg.trace.hp, cfg.trace.ht, "guide"), L(cfg.a, cfg.trace.ht, "guide"),
        Dot(cfg.trace.ht), T(cfg.trace.ht, "HT", "SW", 2, true),
      ]);
    }
    if (cfg.trace.v && cfg.trace.vt) {
      S.add("Extend top view to XY (v) and project up to VT", [
        L(cfg.a, cfg.trace.v, "guide"), Dot(cfg.trace.v), T(cfg.trace.v, "v", "SW"),
        L(cfg.trace.v, cfg.trace.vt, "guide"), L(cfg.ap, cfg.trace.vt, "guide"),
        Dot(cfg.trace.vt), T(cfg.trace.vt, "VT", "NW", 2, true),
      ]);
    }
  }

  return {
    id: cfg.id, name: cfg.name, family: cfg.family, text: cfg.text,
    twist: cfg.twist, answer: cfg.answer, facts: cfg.facts,
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q1 */
export function m1l1(): Question {
  return simpleLine({
    id: 2, name: "Lines Q1: Parallel to Both HP & VP", family: "Lines · Parallel to Planes",
    text: "A line AB, 50 mm long is parallel to both HP and VP. The end A is 20 mm above HP and 15 mm in front of VP. Draw its projections.",
    twist: "Parallel to both HP and VP means BOTH the front view a′b′ (20 mm above XY) and top view ab (15 mm below XY) are horizontal lines equal to the true length of 50 mm.",
    answer: "Front view a′b′ = 50 mm parallel to XY at 20 mm above XY; Top view ab = 50 mm parallel to XY at 15 mm below XY.",
    facts: [{ label: "True Length", value: "50 mm" }, { label: "Front View a′b′", value: "50 mm (20 above XY)" }, { label: "Top View ab", value: "50 mm (15 below XY)" }],
    ap: [40, 20], bp: [90, 20], a: [40, -15], b: [90, -15],
    dims: [{ p1: [40, 0], p2: [40, 20], off: 8, s: "20" }, { p1: [40, 0], p2: [40, -15], off: -8, s: "15" }, { p1: [40, -15], p2: [90, -15], off: -8, s: "50" }],
  });
}

/** Module I · Lines Q2 */
export function m1l2(): Question {
  const S = new Sheet();
  S.stage("1. Case (a): First Quadrant (B in HP, 20 mm in front of VP)",
    "B is in HP (b′ on XY) and 20 mm in front of VP (b is 20 mm below XY). Since BC is ⊥ HP, the top view is a single point c(b) and the front view b′c′ is vertical (50 mm above XY).");
  xyLine(S, 15, 165);
  S.add("Draw Case (a) in 1st Quadrant: b′ on XY, c′ 50 mm above, top view point c(b)", [
    L([45, 0], [45, -20], "guide"),
    L([45, 0], [45, 50], "result"),
    Dot([45, 0]), T([45, 0], "b′", "SE"),
    Dot([45, 50]), T([45, 50], "c′", "NE"),
    Dot([45, -20]), T([45, -20], "c(b)", "SE"),
    Dm([45, 0], [45, 50], 10, "50"),
    Dm([45, 0], [45, -20], -10, "20"),
  ]);

  S.stage("2. Case (b): Fourth Quadrant (Line extends below HP)",
    "When the line lies in the fourth quadrant, C is 50 mm below HP, so c′ projects 50 mm vertically BELOW XY while the top view b(c) remains 20 mm below XY.");
  S.add("Draw Case (b) in 4th Quadrant: b′ on XY, c′ 50 mm below XY", [
    L([115, 0], [115, -50], "result"),
    Dot([115, 0]), T([115, 0], "b′", "NE"),
    Dot([115, -20]), T([115, -20], "b(c)", "E"),
    Dot([115, -50]), T([115, -50], "c′", "SE"),
    Dm([115, 0], [115, -20], -10, "20"),
    Dm([115, 0], [115, -50], -22, "50"),
  ]);

  return {
    id: 3, name: "Lines Q2: Perpendicular to HP (Q1 & Q4)", family: "Lines · Perpendicular to Plane",
    text: "A line BC, 50 mm long is parallel to VP and perpendicular to HP. Draw the projection if the end B is in the HP and 20 mm in front of VP and the line lies in the first quadrant (and also if in the fourth quadrant).",
    twist: "A line perpendicular to HP appears as a point in the top view and a vertical true-length line (50 mm) in the front view—above XY in Q1, below XY in Q4.",
    answer: "Top view is a point c(b) 20 mm below XY; Front view b′c′ is a 50 mm vertical line from XY upward (Q1) or downward (Q4).",
    facts: [{ label: "True Length", value: "50 mm" }, { label: "Top View", value: "Point c(b)" }, { label: "Front View", value: "Vertical 50 mm" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q3 */
export function m1l3(): Question {
  const S = new Sheet();
  S.stage("1. Case (a): First Quadrant (C 10 mm in front of VP, 15 mm above HP)",
    "Since CD is perpendicular to VP, the front view is a single point d′(c′) 15 mm above XY, and the top view cd is a vertical line of 50 mm starting 10 mm below XY.");
  xyLine(S, 15, 165);
  S.add("Draw Case (a) in 1st Quadrant: front view point d′(c′), top view cd = 50 mm below XY", [
    L([45, 15], [45, -10], "guide"),
    L([45, -10], [45, -60], "result"),
    Dot([45, 15]), T([45, 15], "d′(c′)", "NE"),
    Dot([45, -10]), T([45, -10], "c", "E"),
    Dot([45, -60]), T([45, -60], "d", "SE"),
    Dm([45, 0], [45, 15], 10, "15"),
    Dm([45, 0], [45, -10], -10, "10"),
    Dm([45, -10], [45, -60], -10, "50"),
  ]);

  S.stage("2. Case (b): Extending into Second Quadrant (D behind VP)",
    "If D extends behind the VP (40 mm behind VP), the top view cd crosses XY upward to d while front view c′(d′) remains 15 mm above XY.");
  S.add("Draw Case (b): top view cd crosses XY up to d (40 mm above XY)", [
    L([115, -10], [115, 40], "result"),
    Dot([115, 15]), T([115, 15], "c′(d′)", "E"),
    Dot([115, -10]), T([115, -10], "c", "SE"),
    Dot([115, 40]), T([115, 40], "d", "NE"),
    Dm([115, 0], [115, 15], 10, "15"),
    Dm([115, 0], [115, -10], -10, "10"),
    Dm([115, -10], [115, 40], -22, "50"),
  ]);

  return {
    id: 4, name: "Lines Q3: Perpendicular to VP", family: "Lines · Perpendicular to Plane",
    text: "A line CD, 50 mm long is perpendicular to VP and parallel to HP. Draw the projection if the end C is 10 mm in front of VP, 15 mm above HP and the line lies in the first quadrant.",
    twist: "Perpendicular to VP ⇒ front view is a point d′(c′) 15 mm above XY, and top view cd is a 50 mm line perpendicular to XY.",
    answer: "Front view is point d′(c′) 15 mm above XY; Top view cd is a 50 mm line perpendicular to XY starting 10 mm below XY.",
    facts: [{ label: "True Length", value: "50 mm" }, { label: "Front View", value: "Point d′(c′)" }, { label: "Top View", value: "50 mm ⊥ XY" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q4 */
export function m1l4(): Question {
  const dx = 60 * Math.cos(rad(45));
  const dy = 60 * Math.sin(rad(45));
  return simpleLine({
    id: 5, name: "Lines Q4: Parallel to VP, Inclined 45° to HP + Trace", family: "Lines · Inclined to One Plane",
    text: "A line DE, 60 mm long is parallel to VP and inclined 45° to HP. Draw the projection of the line if D is 10 mm above HP and 25 mm in front of VP. Mark its trace.",
    twist: "Parallel to VP ⇒ front view d′e′ shows true length 60 mm at θ = 45° to XY, while top view de is parallel to XY (length 60·cos45° = 42.4 mm). Extending d′e′ down to XY gives h′ and projects to HT.",
    answer: "Front view d′e′ = 60 mm at 45° to XY; Top view de = 42.4 mm parallel to XY; HT is 10 mm to the left of d on the line de.",
    facts: [{ label: "True Length", value: "60 mm" }, { label: "Inclination θ (HP)", value: "45°" }, { label: "Top View Length", value: `${f1(dx)} mm` }, { label: "Horizontal Trace", value: "HT (no VT)" }],
    ap: [45, 10], bp: [45 + dx, 10 + dy], a: [45, -25], b: [45 + dx, -25],
    dims: [{ p1: [45, 0], p2: [45, 10], off: 8, s: "10" }, { p1: [45, 0], p2: [45, -25], off: -8, s: "25" }, { p1: [45, 10], p2: [45 + dx, 10 + dy], off: 8, s: "60" }],
    angleArc: { c: [45, 10], r: 14, a0: 0, a1: 45, label: "θ = 45°", dir: "E" },
    trace: { hp: [35, 0], ht: [35, -25] },
  });
}

/** Module I · Lines Q5 */
export function m1l5(): Question {
  const dx = 60 * Math.cos(rad(45));
  const dy = 60 * Math.sin(rad(45));
  return simpleLine({
    id: 6, name: "Lines Q5: Parallel to HP, Inclined 45° to VP + Trace", family: "Lines · Inclined to One Plane",
    text: "A line EF, 60 mm long is parallel to HP and inclined 45° to VP. Draw the projection of the line if E is 15 mm above HP and 10 mm in front of VP. Mark its trace.",
    twist: "Parallel to HP ⇒ top view ef shows true length 60 mm at φ = 45° to XY, while front view e′f′ is parallel to XY (length 42.4 mm). Extending ef up to XY gives v and projects to VT.",
    answer: "Top view ef = 60 mm at 45° to XY; Front view e′f′ = 42.4 mm parallel to XY; VT is 10 mm to the left of e′ on e′f′.",
    facts: [{ label: "True Length", value: "60 mm" }, { label: "Inclination φ (VP)", value: "45°" }, { label: "Front View Length", value: `${f1(dx)} mm` }, { label: "Vertical Trace", value: "VT (no HT)" }],
    ap: [45, 15], bp: [45 + dx, 15], a: [45, -10], b: [45 + dx, -10 - dy],
    dims: [{ p1: [45, 0], p2: [45, 15], off: 8, s: "15" }, { p1: [45, 0], p2: [45, -10], off: -8, s: "10" }, { p1: [45, -10], p2: [45 + dx, -10 - dy], off: -8, s: "60" }],
    angleArc: { c: [45, -10], r: 14, a0: -45, a1: 0, label: "φ = 45°", dir: "E" },
    trace: { v: [35, 0], vt: [35, 15] },
  });
}

/** Module I · Lines Q6 */
export function m1l6(): Question {
  return simpleLine({
    id: 7, name: "Lines Q6: Parallel to Both Planes (2nd Quadrant)", family: "Lines · Second Quadrant",
    text: "Draw the projections of line AB of length 60 mm, parallel to both the planes and with end A, 30 mm above HP and 20 mm behind VP.",
    twist: "End A is in the second quadrant (above HP and behind VP), so BOTH front view a′b′ (30 mm) and top view ab (20 mm) lie ABOVE XY, each 60 mm long.",
    answer: "Both a′b′ (30 mm above XY) and ab (20 mm above XY) are horizontal lines 60 mm long above XY.",
    facts: [{ label: "Quadrant", value: "2nd Quadrant" }, { label: "Front View a′b′", value: "60 mm (30 above XY)" }, { label: "Top View ab", value: "60 mm (20 above XY)" }],
    ap: [40, 30], bp: [100, 30], a: [40, 20], b: [100, 20],
    dims: [{ p1: [40, 0], p2: [40, 30], off: 14, s: "30" }, { p1: [40, 0], p2: [40, 20], off: 6, s: "20" }, { p1: [40, 30], p2: [100, 30], off: 8, s: "60" }],
  });
}

/** Module I · Lines Q7 */
export function m1l7(): Question {
  const dx = 50 * Math.cos(rad(35));
  const dy = 50 * Math.sin(rad(35));
  return simpleLine({
    id: 8, name: "Lines Q7: Parallel to VP, Inclined 35° to HP (Below HP)", family: "Lines · Inclined to One Plane",
    text: "Draw the projections of line AB, 50 mm long parallel to VP and inclined at 35° with HP. Point A is 15 mm below HP and 20 mm in front of VP.",
    twist: "Point A is in the 4th quadrant (a′ is 15 mm below XY, a is 20 mm below XY). Front view a′b′ is 50 mm at 35° rising across XY; top view ab is 41.0 mm parallel to XY.",
    answer: "Front view a′b′ = 50 mm at 35° to XY starting 15 mm below XY; Top view ab = 41.0 mm horizontal at 20 mm below XY.",
    facts: [{ label: "True Length", value: "50 mm" }, { label: "Inclination θ", value: "35° to HP" }, { label: "Top View ab", value: `${f1(dx)} mm` }],
    ap: [45, -15], bp: [45 + dx, -15 + dy], a: [45, -20], b: [45 + dx, -20],
    dims: [{ p1: [45, 0], p2: [45, -15], off: -8, s: "15" }, { p1: [45, 0], p2: [45, -20], off: -16, s: "20" }, { p1: [45, -15], p2: [45 + dx, -15 + dy], off: 8, s: "50" }],
    angleArc: { c: [45, -15], r: 14, a0: 0, a1: 35, label: "θ = 35°", dir: "E" },
  });
}

/** Module I · Lines Q8 */
export function m1l8(): Question {
  const dx = 50 * Math.cos(rad(45));
  const dy = 50 * Math.sin(rad(45));
  return simpleLine({
    id: 9, name: "Lines Q8: Parallel to HP, Inclined 45° to VP (On HP)", family: "Lines · Inclined to One Plane",
    text: "Draw the projections of line AB, 50 mm long parallel to HP and inclined at 45° with VP. Point A is on HP and 15 mm behind VP.",
    twist: "Point A is on HP (a′ on XY) and 15 mm behind VP (a is 15 mm above XY). Top view ab is 50 mm at 45° sloping down across XY; front view a′b′ lies along XY (35.4 mm).",
    answer: "Top view ab = 50 mm at 45° to XY starting 15 mm above XY; Front view a′b′ = 35.4 mm on XY.",
    facts: [{ label: "True Length", value: "50 mm" }, { label: "Inclination φ", value: "45° to VP" }, { label: "Front View a′b′", value: `${f1(dx)} mm (on XY)` }],
    ap: [45, 0], bp: [45 + dx, 0], a: [45, 15], b: [45 + dx, 15 - dy],
    dims: [{ p1: [45, 0], p2: [45, 15], off: 10, s: "15" }, { p1: [45, 15], p2: [45 + dx, 15 - dy], off: -8, s: "50" }],
    angleArc: { c: [45, 15], r: 14, a0: -45, a1: 0, label: "φ = 45°", dir: "E" },
  });
}

/** Generic Rotating-Line Method builder for Lines Q9, Q10, Q11, Q12, Q15, Q16, Q17 */
function rotatingLineEndA(cfg: {
  id: number; name: string; family: string; text: string; twist: string;
  pName: string; qName: string;
  yA_front: number; yA_top: number;
  mode: "endpoints" | "tl_angles" | "views_tl";
  // mode endpoints:
  dx?: number; yB_front?: number; yB_top?: number;
  // mode tl_angles:
  TL?: number; thetaDeg?: number; phiDeg?: number;
  // mode views_tl:
  TVL?: number; FVL?: number; topDir?: 1 | -1; frontDir?: 1 | -1;
  showTraces?: boolean;
}): Question {
  const S = new Sheet();
  const p = cfg.pName, q = cfg.qName;
  const ax = 50;
  const ap: Pt = [ax, cfg.yA_front];
  const a: Pt = [ax, cfg.yA_top];

  let TL = 0, FVL = 0, TVL = 0, theta = 0, phi = 0, alpha = 0, beta = 0;
  let bp: Pt = [0, 0], b: Pt = [0, 0], b1p: Pt = [0, 0], b1: Pt = [0, 0], b2p: Pt = [0, 0], b2: Pt = [0, 0];

  if (cfg.mode === "endpoints") {
    const dx = cfg.dx!;
    bp = [ax + dx, cfg.yB_front!];
    b = [ax + dx, cfg.yB_top!];
    FVL = Math.hypot(dx, bp[1] - ap[1]);
    TVL = Math.hypot(dx, b[1] - a[1]);
    // Rotate ab parallel to XY -> b1 at (ax + TVL, a[1]), project up to locus of b' -> b1'
    b1 = [ax + TVL, a[1]];
    b1p = [ax + TVL, bp[1]];
    TL = Math.hypot(TVL, bp[1] - ap[1]);
    // Rotate a'b' parallel to XY -> b2' at (ax + FVL, ap[1]), project down to locus of b -> b2
    b2p = [ax + FVL, ap[1]];
    b2 = [ax + FVL, b[1]];
    theta = (Math.atan2(Math.abs(b1p[1] - ap[1]), TVL) * 180) / Math.PI;
    phi = (Math.atan2(Math.abs(b2[1] - a[1]), FVL) * 180) / Math.PI;
    alpha = (Math.atan2(Math.abs(bp[1] - ap[1]), dx) * 180) / Math.PI;
    beta = (Math.atan2(Math.abs(b[1] - a[1]), dx) * 180) / Math.PI;
  } else if (cfg.mode === "tl_angles") {
    TL = cfg.TL!;
    theta = cfg.thetaDeg!;
    phi = cfg.phiDeg!;
    const fDir = cfg.frontDir ?? 1;
    const tDir = cfg.topDir ?? -1;
    b1p = [ax + TL * Math.cos(rad(theta)), ap[1] + fDir * TL * Math.sin(rad(theta))];
    b1 = [b1p[0], a[1]];
    b2 = [ax + TL * Math.cos(rad(phi)), a[1] + tDir * TL * Math.sin(rad(phi))];
    b2p = [b2[0], ap[1]];
    TVL = TL * Math.cos(rad(theta));
    FVL = TL * Math.cos(rad(phi));
    const dyF = Math.abs(b1p[1] - ap[1]);
    const dyT = Math.abs(b2[1] - a[1]);
    const dx = Math.sqrt(Math.max(0, TVL * TVL - dyT * dyT));
    bp = [ax + dx, b1p[1]];
    b = [ax + dx, b2[1]];
    alpha = (Math.atan2(dyF, dx) * 180) / Math.PI;
    beta = (Math.atan2(dyT, dx) * 180) / Math.PI;
  } else {
    TL = cfg.TL!;
    TVL = cfg.TVL!;
    FVL = cfg.FVL!;
    const fDir = cfg.frontDir ?? -1;
    const tDir = cfg.topDir ?? 1;
    theta = (Math.acos(TVL / TL) * 180) / Math.PI;
    phi = (Math.acos(FVL / TL) * 180) / Math.PI;
    const dz = Math.sqrt(TL * TL - TVL * TVL);
    const dy = Math.sqrt(TL * TL - FVL * FVL);
    b1 = [ax + TVL, a[1]];
    b1p = [ax + TVL, ap[1] + fDir * dz];
    b2p = [ax + FVL, ap[1]];
    b2 = [ax + FVL, a[1] + tDir * dy];
    const dx = Math.sqrt(Math.max(0, TVL * TVL - dy * dy));
    b = [ax + dx, b2[1]];
    bp = [ax + dx, b1p[1]];
    alpha = (Math.atan2(dz, dx) * 180) / Math.PI;
    beta = (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  const maxRight = Math.max(bp[0], b1p[0], b2p[0]) + 22;
  const locusX0 = ax - 10;

  S.stage(`1. Draw Reference Line XY & Locate End ${p.toUpperCase()}`,
    `Plot ${p}′ (front view) and ${p} (top view) on the same vertical projector according to end ${p.toUpperCase()}'s distances from HP and VP.`);
  xyLine(S, 15, maxRight + 10);
  S.add(`Locate ${p}′ and ${p}`, [
    ...(ap[1] !== a[1] ? [L(ap, a, "guide")] : []),
    Dot(ap), T(ap, `${p}′`, "NW"),
    Dot(a), T(a, p, "SW"),
    ...(ap[1] !== 0 ? [Dm([ax, 0], ap, 7, `${Math.abs(ap[1])}`)] : []),
    ...(a[1] !== 0 ? [Dm([ax, 0], a, -7, `${Math.abs(a[1])}`)] : []),
  ]);

  if (cfg.mode === "endpoints") {
    S.stage(`2. Draw Front View (${p}′${q}′), Top View (${p}${q}) & Loci`,
      `Using the distance between end projectors (${cfg.dx} mm) and end ${q.toUpperCase()}'s distances from HP and VP, plot ${q}′ and ${q}, join ${p}′${q}′ and ${p}${q}, and draw horizontal loci through ${q}′ and ${q}.`);
    S.add(`Draw end projector at ${cfg.dx} mm and mark ${q}′, ${q}`, [
      L([bp[0], Math.min(0, bp[1], b[1])], [bp[0], Math.max(0, bp[1], b[1])], "guide"),
      Dot(bp), T(bp, `${q}′`, "NW"),
      Dot(b), T(b, q, "SW"),
      Dm([ax, 0], [bp[0], 0], 5, `${cfg.dx}`),
    ]);
    S.add(`Join final views ${p}′${q}′ (FVL) and ${p}${q} (TVL), and draw Locus of ${q}′ & Locus of ${q}`, [
      L(ap, bp, "result"), L(a, b, "result"),
      L([locusX0, bp[1]], [maxRight, bp[1]], "axis"), T([locusX0, bp[1]], `Locus of ${q}′`, "N"),
      L([locusX0, b[1]], [maxRight, b[1]], "axis"), T([locusX0, b[1]], `Locus of ${q}`, "S"),
    ]);

    S.stage("3. Rotate Views to Find True Length (TL) & True Inclinations (θ, φ)",
      `Swing ${p}${q} horizontal to ${p}${q}₁ and project up to Locus of ${q}′ at ${q}₁′ to get TL and θ. Swing ${p}′${q}′ horizontal to ${p}′${q}₂′ and project down to Locus of ${q} at ${q}₂ to get TL and φ.`);
    S.add(`Rotate ${p}${q} → ${p}${q}₁ and project to ${q}₁′ for TL & θ`, [
      L(a, b1, "guide"), Dot(b1), T(b1, `${q}₁`, "E"),
      L(b1, b1p, "guide"), Dot(b1p), T(b1p, `${q}₁′`, "NE"),
      L(ap, b1p, "object"), T([ax + (b1p[0] - ax) * 0.65, ap[1] + (b1p[1] - ap[1]) * 0.65], "TL", "SE", 1.8),
    ]);
    S.add(`Rotate ${p}′${q}′ → ${p}′${q}₂′ and project to ${q}₂ for TL & φ`, [
      L(ap, b2p, "guide"), Dot(b2p), T(b2p, `${q}₂′`, "E"),
      L(b2p, b2, "guide"), Dot(b2), T(b2, `${q}₂`, "SE"),
      L(a, b2, "object"), T([ax + (b2[0] - ax) * 0.65, a[1] + (b2[1] - a[1]) * 0.65], "TL", "NE", 1.8),
      Arc(ap, 18, b1p[1] >= ap[1] ? 0 : -theta, b1p[1] >= ap[1] ? theta : 0, "dim"),
      T([ax + 21, ap[1] + (b1p[1] >= ap[1] ? 5 : -5)], `θ=${theta.toFixed(1)}°`, "E", 1.5),
      Arc(a, 18, b2[1] >= a[1] ? 0 : -phi, b2[1] >= a[1] ? phi : 0, "dim"),
      T([ax + 21, a[1] + (b2[1] >= a[1] ? 5 : -5)], `φ=${phi.toFixed(1)}°`, "E", 1.5),
    ]);

    if (cfg.showTraces) {
      // HT & VT for Q10
      const mF = (bp[1] - ap[1]) / (bp[0] - ap[0]);
      const xH = ap[0] - ap[1] / mF;
      const mT = (b[1] - a[1]) / (b[0] - a[0]);
      const yHT = a[1] + mT * (xH - a[0]);
      const xV = a[0] - a[1] / mT;
      const yVT = ap[1] + mF * (xV - ap[0]);
      S.stage("4. Locate Horizontal Trace (HT) & Vertical Trace (VT)",
        "Front view meets XY at h′ ⇒ project to top view for HT; top view meets XY at v ⇒ project to front view for VT.");
      S.add("Mark HT and VT", [
        Dot([xH, 0]), T([xH, 0], "h′", "NW"), Dot([xH, yHT]), T([xH, yHT], "HT", "SW", 2, true),
        Dot([xV, 0]), T([xV, 0], "v", "SW"), Dot([xV, yVT]), T([xV, yVT], "VT", "NW", 2, true),
      ]);
    }
  } else if (cfg.mode === "tl_angles") {
    S.stage("2. Draw True Length Lines at θ & φ to Establish Loci",
      `From ${p}′ draw TL = ${TL} mm at θ = ${theta}° to get ${q}₁′ and Locus of ${q}′. From ${p} draw TL = ${TL} mm at φ = ${phi}° to get ${q}₂ and Locus of ${q}.`);
    S.add(`Draw ${p}′${q}₁′ = ${TL} mm at θ = ${theta}° and horizontal Locus of ${q}′`, [
      L(ap, [maxRight, ap[1]], "guide"),
      L(ap, b1p, "object"), Dot(b1p), T(b1p, `${q}₁′`, "NE"),
      L([locusX0, b1p[1]], [maxRight, b1p[1]], "axis"), T([locusX0, b1p[1]], `Locus of ${q}′`, "N"),
    ]);
    S.add(`Draw ${p}${q}₂ = ${TL} mm at φ = ${phi}° and horizontal Locus of ${q}`, [
      L(a, [maxRight, a[1]], "guide"),
      L(a, b2, "object"), Dot(b2), T(b2, `${q}₂`, "SE"),
      L([locusX0, b2[1]], [maxRight, b2[1]], "axis"), T([locusX0, b2[1]], `Locus of ${q}`, "S"),
    ]);

    S.stage("3. Project & Swing Arcs to Obtain Final Front & Top Views",
      `Project ${q}₁′ to ${q}₁ and swing onto Locus of ${q} to locate ${q}. Project ${q}₂ to ${q}₂′ and swing onto Locus of ${q}′ to locate ${q}′.`);
    S.add(`Project ${q}₁′ → ${q}₁ and swing arc to ${q}; join ${p}${q} (TVL)`, [
      L(b1p, b1, "guide"), Dot(b1), T(b1, `${q}₁`, "E"),
      Arc(a, TVL, Math.min(0, -beta - 8), Math.max(0, -beta + 8), "guide"),
      Dot(b), T(b, q, "SW"), L(a, b, "result"),
    ]);
    S.add(`Project ${q}₂ → ${q}₂′ and swing arc to ${q}′; join ${p}′${q}′ (FVL) & verify projector`, [
      L(b2, b2p, "guide"), Dot(b2p), T(b2p, `${q}₂′`, "E"),
      Arc(ap, FVL, Math.min(0, alpha - 8), Math.max(0, alpha + 8), "guide"),
      Dot(bp), T(bp, `${q}′`, "NW"), L(ap, bp, "result"),
      L(bp, b, "guide"),
    ]);
  } else {
    // views_tl
    S.stage(`2. Find Locus of ${q}′ and Locus of ${q} from TVL, FVL & TL`,
      `Lay off TVL = ${TVL} mm parallel to XY from ${p} to ${q}₁, project vertically and cut TL = ${TL} mm from ${p}′ to get ${q}₁′ and Locus of ${q}′. Lay off FVL = ${FVL} mm parallel to XY from ${p}′ to ${q}₂′, project vertically and cut TL = ${TL} mm from ${p} to get ${q}₂ and Locus of ${q}.`);
    S.add(`Locate ${q}₁, ${q}₁′ and draw Locus of ${q}′`, [
      L(a, b1, "guide"), Dot(b1), T(b1, `${q}₁`, "NE"),
      L(b1, [b1[0], b1p[1] + (b1p[1] < 0 ? -6 : 6)], "guide"),
      Dot(b1p), T(b1p, `${q}₁′`, "E"),
      L([locusX0, b1p[1]], [maxRight, b1p[1]], "axis"), T([locusX0, b1p[1]], `Locus of ${q}′`, "W"),
    ]);
    S.add(`Locate ${q}₂′, ${q}₂ and draw Locus of ${q}`, [
      L(ap, b2p, "guide"), Dot(b2p), T(b2p, `${q}₂′`, "SE"),
      L(b2p, [b2p[0], b2[1] + (b2[1] < 0 ? -6 : 6)], "guide"),
      Dot(b2), T(b2, `${q}₂`, "E"),
      L([locusX0, b2[1]], [maxRight, b2[1]], "axis"), T([locusX0, b2[1]], `Locus of ${q}`, "W"),
    ]);

    S.stage("3. Swing TVL & FVL to Complete Final Views & True Length Lines",
      `Swing TVL = ${TVL} mm from ${p} onto Locus of ${q} at ${q}, and FVL = ${FVL} mm from ${p}′ onto Locus of ${q}′ at ${q}′. Join ${p}${q}, ${p}′${q}′, ${p}${q}₂ (TL) and ${p}′${q}₁′ (TL).`);
    S.add(`Draw final Top View ${p}${q} (TVL = ${TVL} mm) & Front View ${p}′${q}′ (FVL = ${FVL} mm)`, [
      Dot(b), T(b, q, "NW"), L(a, b, "result"),
      Dot(bp), T(bp, `${q}′`, "SW"), L(ap, bp, "result"),
      L(b, bp, "guide"),
    ]);
    const tSign = b2[1] >= a[1] ? 1 : -1;
    const fSign = b1p[1] >= ap[1] ? 1 : -1;
    const phiA0 = tSign > 0 ? 0 : -phi;
    const phiA1 = tSign > 0 ? phi : 0;
    const thA0 = fSign > 0 ? 0 : -theta;
    const thA1 = fSign > 0 ? theta : 0;
    S.add(`Join True Length lines ${p}${q}₂ and ${p}′${q}₁′ (TL = ${TL} mm) & mark θ = ${theta.toFixed(1)}°, φ = ${phi.toFixed(1)}°`, [
      L(a, b2, "object"), L(ap, b1p, "object"),
      L(a, [a[0] + 24, a[1]], "guide"), L(ap, [ap[0] + 24, ap[1]], "guide"),
      Arc(a, 18, phiA0, phiA1, "dim"),
      T([a[0] + 21 * Math.cos(rad((phiA0 + phiA1) / 2)), a[1] + 21 * Math.sin(rad((phiA0 + phiA1) / 2))], `φ=${phi.toFixed(1)}°`, "E", 1.5),
      Arc(ap, 18, thA0, thA1, "dim"),
      T([ap[0] + 21 * Math.cos(rad((thA0 + thA1) / 2)), ap[1] + 21 * Math.sin(rad((thA0 + thA1) / 2))], `θ=${theta.toFixed(1)}°`, "E", 1.5),
    ]);
  }

  return {
    id: cfg.id, name: cfg.name, family: cfg.family, text: cfg.text, twist: cfg.twist,
    answer: `True Length TL = ${f1(TL)} mm; Inclination with HP θ = ${theta.toFixed(1)}° (apparent α = ${alpha.toFixed(1)}°); Inclination with VP φ = ${phi.toFixed(1)}° (apparent β = ${beta.toFixed(1)}°); FVL = ${f1(FVL)} mm, TVL = ${f1(TVL)} mm.`,
    facts: [
      { label: "True Length (TL)", value: `${f1(TL)} mm` },
      { label: "Inclination with HP (θ)", value: `${theta.toFixed(1)}°` },
      { label: "Inclination with VP (φ)", value: `${phi.toFixed(1)}°` },
      { label: "Front View Length (FVL)", value: `${f1(FVL)} mm` },
      { label: "Top View Length (TVL)", value: `${f1(TVL)} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q9 */
export function m1l9(): Question {
  return rotatingLineEndA({
    id: 10, name: "Lines Q9: Endpoints & Projector Distance Given", family: "Lines · Rotating Line Method",
    text: "A line AB has its end A 20 mm above HP and 25 mm in front of VP. The other end B is 45 mm above HP and 55 mm in front of VP. The distance between the end projectors is 60 mm. Draw its projections. Also find the true length and true inclinations of the line with HP and VP.",
    twist: "Plot both views directly from the coordinates (Δx = 60, Δz = 25, Δy = 30), then rotate ab and a′b′ horizontal to find TL = 71.6 mm, θ = 20.4°, and φ = 24.8°.",
    pName: "a", qName: "b", yA_front: 20, yA_top: -25,
    mode: "endpoints", dx: 60, yB_front: 45, yB_top: -55,
  });
}

/** Module I · Lines Q10 */
export function m1l10(): Question {
  return rotatingLineEndA({
    id: 11, name: "Lines Q10: End A in HP, End B in VP + Traces", family: "Lines · Rotating Line Method",
    text: "A line AB has its point A in HP and 30 mm in front of VP and point B is in VP and 60 mm above HP. The distance between the end projectors is 70 mm. Draw its projections. Find the true length of the line and its inclinations with HP and VP. Also find its traces.",
    twist: "A in HP ⇒ a′ is on XY; B in VP ⇒ b is on XY. Therefore b coincides with v (and VT coincides with b′), while a coincides with HT (and h′ coincides with a′). TL = √(70² + 60² + 30²) = 97.0 mm.",
    pName: "a", qName: "b", yA_front: 0, yA_top: -30,
    mode: "endpoints", dx: 70, yB_front: 60, yB_top: 0, showTraces: true,
  });
}

/** Module I · Lines Q11 */
export function m1l11(): Question {
  return rotatingLineEndA({
    id: 12, name: "Lines Q11: TL = 80 mm, θ = 45° to HP, φ = 35° to VP", family: "Lines · Rotating Line Method",
    text: "A line 80 mm long has its end A 20 mm above HP and 25 mm in front of VP. The line is inclined at 45° to HP and 35° to VP. Draw its projections.",
    twist: "Draw TL = 80 mm at θ = 45° in front view and φ = 35° in top view to fix Locus of b′ and Locus of b, then project & swing arcs to get FVL = 65.5 mm and TVL = 56.6 mm.",
    pName: "a", qName: "b", yA_front: 20, yA_top: -25,
    mode: "tl_angles", TL: 80, thetaDeg: 45, phiDeg: 35,
  });
}

/** Module I · Lines Q12 */
export function m1l12(): Question {
  return rotatingLineEndA({
    id: 13, name: "Lines Q12: TL = 45 mm, θ = 30° to HP, φ = 45° to VP", family: "Lines · Rotating Line Method",
    text: "A straight-line AB 45 mm long makes an angle of 45° to VP and 30° to HP. The end A is 20 mm in front of VP and 10 mm above HP. Draw the projections of the line AB.",
    twist: "Draw TL = 45 mm at θ = 30° above XY and φ = 45° below XY to fix the loci of b′ and b, then project and swing arcs to get FVL = 31.8 mm and TVL = 39.0 mm.",
    pName: "a", qName: "b", yA_front: 10, yA_top: -20,
    mode: "tl_angles", TL: 45, thetaDeg: 30, phiDeg: 45,
  });
}

/** Module I · Lines Q13: Mid-point M given (TL = 90 mm, θ = 30°, φ = 45°) */
export function m1l13(): Question {
  const S = new Sheet();
  const TL = 90, half = 45, theta = 30, phi = 45;
  const mx = 75, mp: Pt = [mx, 60], m: Pt = [mx, -50];
  const TVL_half = half * Math.cos(rad(theta));
  const FVL_half = half * Math.cos(rad(phi));
  const dz = half * Math.sin(rad(theta));
  const dy = half * Math.sin(rad(phi));
  const dx = Math.sqrt(TVL_half * TVL_half - dy * dy);

  const b1p: Pt = [mx + TVL_half, 60 + dz], b1: Pt = [mx + TVL_half, -50];
  const b2: Pt = [mx + FVL_half, -50 - dy], b2p: Pt = [mx + FVL_half, 60];
  const bp: Pt = [mx + dx, 60 + dz], b: Pt = [mx + dx, -50 - dy];
  const ap: Pt = [mx - dx, 60 - dz], a: Pt = [mx - dx, -50 + dy];
  const a1p: Pt = [mx - TVL_half, 60 - dz], a2: Pt = [mx - FVL_half, -50 + dy];

  S.stage("1. Locate Mid-Point M (m′ 60 mm above XY, m 50 mm below XY)",
    "Start from the mid-point M and construct the half-segment MB (45 mm) using the rotating line method.");
  xyLine(S, 15, 145);
  S.add("Plot mid-point views m′ and m", [
    L(mp, m, "guide"), Dot(mp), T(mp, "m′", "NW"), Dot(m), T(m, "m", "SW"),
    Dm([mx, 0], mp, 8, "60"), Dm([mx, 0], m, -8, "50"),
  ]);

  S.stage("2. Construct Half-Segment MB (45 mm) at θ = 30° & φ = 45°",
    "Draw m′b₁′ = 45 mm at 30° and mb₂ = 45 mm at 45° to establish Locus of b′ and Locus of b, then project & swing to get b′ and b.");
  S.add("Draw m′b₁′ = 45 mm (30°), mb₂ = 45 mm (45°), and loci of b′, b", [
    L(mp, [130, 60], "guide"), L(mp, b1p, "object"), Dot(b1p), T(b1p, "b₁′", "NE"),
    L([25, b1p[1]], [130, b1p[1]], "axis"), T([130, b1p[1]], "Locus of b′", "E"),
    L(m, [130, -50], "guide"), L(m, b2, "object"), Dot(b2), T(b2, "b₂", "SE"),
    L([25, b2[1]], [130, b2[1]], "axis"), T([130, b2[1]], "Locus of b", "E"),
  ]);
  S.add("Project and swing arcs to locate b′ and b", [
    L(b1p, b1, "guide"), L(b2, b2p, "guide"),
    Dot(bp), T(bp, "b′", "NW"), Dot(b), T(b, "b", "SW"),
    L(bp, b, "guide"),
  ]);

  S.stage("3. Extend Past M to Locate End A (a′, a) & Complete AB",
    "Since M is the mid-point, extend b′m′ to a′ (a′m′ = m′b′) and bm to a (am = mb) on a common vertical projector.");
  S.add("Extend views through m′ and m to a′ and a; draw final views a′b′ and ab", [
    L(a1p, b1p, "object"), L(a2, b2, "object"),
    L([25, ap[1]], [130, ap[1]], "axis"), T([25, ap[1]], "Locus of a′", "W"),
    L([25, a[1]], [130, a[1]], "axis"), T([25, a[1]], "Locus of a", "W"),
    Dot(ap), T(ap, "a′", "SW"), Dot(a), T(a, "a", "NW"),
    L(ap, a, "guide"),
    L(ap, bp, "result"), L(a, b, "result"),
  ]);

  return {
    id: 14, name: "Lines Q13: Mid-Point M Given (TL = 90 mm)", family: "Lines · Point Division / Mid-Point",
    text: "The mid-point of a line AB is 60 mm above HP and 50 mm in front of VP. The line measures 90 mm and is inclined at 30° to HP and 45° to VP. Draw its projections.",
    twist: "Construct half the line MB = 45 mm from mid-point M (m′, m) using θ = 30° and φ = 45°, then extend b′m′ and bm by equal lengths past M to locate a′ and a.",
    answer: "Front view a′b′ = 63.6 mm (a′ 37.5 mm above XY, b′ 82.5 mm above XY); Top view ab = 77.9 mm (a 18.2 mm below XY, b 81.8 mm below XY).",
    facts: [{ label: "True Length", value: "90 mm (2 × 45 mm)" }, { label: "Front View Length", value: `${f1(2 * FVL_half)} mm` }, { label: "Top View Length", value: `${f1(2 * TVL_half)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q14: Point M dividing AB in 30:50 ratio */
export function m1l14(): Question {
  const S = new Sheet();
  const theta = 30, phi = 45, lenMB = 50, lenMA = 30;
  const mx = 65, mp: Pt = [mx, 35], m: Pt = [mx, -40];
  const TVL_B = lenMB * Math.cos(rad(theta)), FVL_B = lenMB * Math.cos(rad(phi));
  const dzB = lenMB * Math.sin(rad(theta)), dyB = lenMB * Math.sin(rad(phi));
  const dxB = Math.sqrt(TVL_B * TVL_B - dyB * dyB);

  const TVL_A = lenMA * Math.cos(rad(theta)), FVL_A = lenMA * Math.cos(rad(phi));
  const dzA = lenMA * Math.sin(rad(theta)), dyA = lenMA * Math.sin(rad(phi));
  const dxA = Math.sqrt(TVL_A * TVL_A - dyA * dyA);

  const b1p: Pt = [mx + TVL_B, 35 + dzB], b1: Pt = [mx + TVL_B, -40];
  const b2: Pt = [mx + FVL_B, -40 - dyB], b2p: Pt = [mx + FVL_B, 35];
  const bp: Pt = [mx + dxB, 35 + dzB], b: Pt = [mx + dxB, -40 - dyB];

  const a1p: Pt = [mx - TVL_A, 35 - dzA], a2: Pt = [mx - FVL_A, -40 + dyA];
  const ap: Pt = [mx - dxA, 35 - dzA], a: Pt = [mx - dxA, -40 + dyA];

  S.stage("1. Locate Dividing Point M (35 mm above HP, 40 mm in front of VP)",
    "Point M lies 30 mm from A and 50 mm from B along the 80 mm line. Plot m′ and m first.");
  xyLine(S, 15, 140);
  S.add("Plot m′ (35 mm above XY) and m (40 mm below XY)", [
    L(mp, m, "guide"), Dot(mp), T(mp, "m′", "NW"), Dot(m), T(m, "m", "SW"),
    Dm([mx, 0], mp, 8, "35"), Dm([mx, 0], m, -8, "40"),
  ]);

  S.stage("2. Construct Segment MB (50 mm) at θ = 30° & φ = 45°",
    "Using TL = 50 mm from m′ and m, find Locus of b′, Locus of b, and endpoints b′, b.");
  S.add("Draw m′b₁′ = 50 mm (30°), mb₂ = 50 mm (45°), and loci of b′, b", [
    L(mp, [125, 35], "guide"), L(mp, b1p, "object"), Dot(b1p), T(b1p, "b₁′", "NE"),
    L([25, b1p[1]], [125, b1p[1]], "axis"), T([125, b1p[1]], "Locus of b′", "E"),
    L(m, [125, -40], "guide"), L(m, b2, "object"), Dot(b2), T(b2, "b₂", "SE"),
    L([25, b2[1]], [125, b2[1]], "axis"), T([125, b2[1]], "Locus of b", "E"),
  ]);
  S.add("Project and swing arcs to locate b′ and b", [
    L(b1p, b1, "guide"), L(b2, b2p, "guide"),
    Dot(bp), T(bp, "b′", "NW"), Dot(b), T(b, "b", "SW"), L(bp, b, "guide"),
  ]);

  S.stage("3. Extend Opposite Direction for MA (30 mm) to Locate A",
    "Extend b′m′ by 30 mm of true length (a′m′ = 3/5 of m′b′) to a′, and bm to a, verifying vertical alignment.");
  S.add("Locate a′ and a; draw complete Front View a′b′ & Top View ab", [
    L(a1p, b1p, "object"), L(a2, b2, "object"),
    L([25, ap[1]], [125, ap[1]], "axis"), T([25, ap[1]], "Locus of a′", "W"),
    L([25, a[1]], [125, a[1]], "axis"), T([25, a[1]], "Locus of a", "W"),
    Dot(ap), T(ap, "a′", "SW"), Dot(a), T(a, "a", "NW"), L(ap, a, "guide"),
    L(ap, bp, "result"), L(a, b, "result"),
  ]);

  return {
    id: 15, name: "Lines Q14: Point M Dividing AB (30 mm : 50 mm)", family: "Lines · Point Division",
    text: "Draw the projections of line AB of length 80 mm, inclined at 30° with HP and 45° with VP. A point M on AB, 30 mm from A is at a distance of 35 mm above HP and 40 mm in front of VP.",
    twist: "Solve segment MB = 50 mm from M(m′, m) using θ = 30° and φ = 45°, then extend the views past M in the 30:50 ratio to fix a′ and a.",
    answer: "Front view a′b′ = 56.6 mm (a′ 20 mm above XY, b′ 60 mm above XY); Top view ab = 69.3 mm (a 18.8 mm below XY, b 75.4 mm below XY).",
    facts: [{ label: "Total TL", value: "80 mm (30 + 50)" }, { label: "Front View a′b′", value: `${f1(FVL_A + FVL_B)} mm` }, { label: "Top View ab", value: `${f1(TVL_A + TVL_B)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q15: Mid-point M (28, 41), B (47, 70), projector diff = 29 mm */
export function m1l15(): Question {
  // End A height = 2*28 - 47 = 9 mm above HP; distance in front of VP = 2*41 - 70 = 12 mm; total projector distance = 2*29 = 58 mm
  return rotatingLineEndA({
    id: 16, name: "Lines Q15: Mid-Point M & End B Given", family: "Lines · Mid-Point & Loci",
    text: "The mid-point of line AB is 28 mm above HP and 41 mm in front of VP. The end B is 47 mm above HP and 70 mm in front of VP. The distance between these points measured parallel to both HP and VP is 29 mm. Draw the projections and find the position of end A. Also find the inclinations of line AB.",
    twist: "By mid-point symmetry: A is 2(28) − 47 = 9 mm above HP and 2(41) − 70 = 12 mm in front of VP, while total projector distance between A and B is 2 × 29 = 58 mm. Then apply the rotating-line method to find TL = 90.4 mm, θ = 24.9°, and φ = 39.9°.",
    pName: "a", qName: "b", yA_front: 9, yA_top: -12,
    mode: "endpoints", dx: 58, yB_front: 47, yB_top: -70,
  });
}

/** Module I · Lines Q16: Line PQ (TL = 60, TVL = 50, FVL = 39, P in VP & 10 mm below HP) */
export function m1l16(): Question {
  return rotatingLineEndA({
    id: 17, name: "Lines Q16: Line PQ in 4th Quadrant (TL, TVL, FVL Given)", family: "Lines · True Length & Inclinations",
    text: "The top view of a line PQ = 60 mm long measures 50 mm, while the length of its front view is 39 mm. Its end P is in the VP and is 10 mm below the HP. Draw the projections of the line and find its inclination with HP and VP.",
    twist: "End P lies in the VP (p on XY) and 10 mm below the HP (p′ is 10 mm below XY), placing both views in the fourth quadrant (top view above XY, front view below XY). Lay off TVL = 50 mm along XY and cut TL = 60 mm from p′ for Locus of q′ (θ = 33.6°); lay off FVL = 39 mm from p′ and cut TL = 60 mm from p for Locus of q (φ = 49.5°).",
    pName: "p", qName: "q", yA_front: -10, yA_top: 0,
    mode: "views_tl", TL: 60, TVL: 50, FVL: 39, frontDir: -1, topDir: 1,
  });
}

/** Module I · Lines Q17: Line PQ (TL = 80, TVL = 65, FVL = 60, P in HP & 15 mm in front of VP) */
export function m1l17(): Question {
  return rotatingLineEndA({
    id: 18, name: "Lines Q17: Line PQ in 1st Quadrant (TL = 80, TVL = 65, FVL = 60)", family: "Lines · True Length & Inclinations",
    text: "The top view of a line PQ = 80 mm long measures 65 mm, while the length of its front view is 60 mm. Its end P is in the HP and is 15 mm in front of VP. Draw the projection of the line and find its inclination with HP and VP.",
    twist: "End P is in HP (p′ on XY) and 15 mm in front of VP (p is 15 mm below XY). Cut TL = 80 mm from p′ on projector from q₁ (65 mm) for Locus of q′ (θ = cos⁻¹(65/80) = 35.7°), and cut TL = 80 mm from p on projector from q₂′ (60 mm) for Locus of q (φ = cos⁻¹(60/80) = 41.4°).",
    pName: "p", qName: "q", yA_front: 0, yA_top: -15,
    mode: "views_tl", TL: 80, TVL: 65, FVL: 60, frontDir: 1, topDir: -1,
  });
}

/** Module I · Lines Q18: Line 75 mm long, A in HP, B in VP, θ = 30°, φ = 45° */
export function m1l18(): Question {
  const S = new Sheet();
  const TL = 75, theta = 30, phi = 45;
  const ax = 45, ap: Pt = [ax, 0];
  const b1p: Pt = [ax + TL * Math.cos(rad(theta)), TL * Math.sin(rad(theta))];
  const TVL = TL * Math.cos(rad(theta));
  const FVL = TL * Math.cos(rad(phi));
  const yA_top = -TL * Math.sin(rad(phi)); // since B is in VP (b on XY), A is TL*sin(phi) in front of VP
  const a: Pt = [ax, yA_top];
  const dx = Math.sqrt(TVL * TVL - yA_top * yA_top);
  const bp: Pt = [ax + dx, b1p[1]];
  const b: Pt = [ax + dx, 0];

  S.stage("1. Locate a′ on XY & Find Locus of b′ (θ = 30°)",
    "Since end A is in HP, a′ lies on XY. Draw a′b₁′ = 75 mm at θ = 30° to fix Locus of b′.");
  xyLine(S, 15, 135);
  S.add("Draw a′b₁′ = 75 mm at θ = 30° and Locus of b′", [
    Dot(ap), T(ap, "a′", "SW"),
    L(ap, b1p, "object"), Dot(b1p), T(b1p, "b₁′", "NE"),
    L([25, b1p[1]], [125, b1p[1]], "axis"), T([125, b1p[1]], "Locus of b′", "E"),
  ]);

  S.stage("2. Locate b on XY & Find Locus of a (φ = 45°)",
    "Since end B is in VP, b lies on XY. Draw FVL = 75·cos45° = 53.0 mm from a′ onto Locus of b′ to get b′, project down to b on XY, and cut TL = 75 mm at φ = 45° to get a.");
  S.add("Swing FVL = 53.0 mm from a′ to locate b′ and project down to b on XY", [
    Arc(ap, FVL, 35, 65, "guide"), Dot(bp), T(bp, "b′", "NW"),
    L(ap, bp, "result"), L(bp, b, "guide"), Dot(b), T(b, "b", "NE"),
  ]);
  S.add("Cut TL = 75 mm from b on projector from a′ to locate a and complete ab", [
    L(ap, a, "guide"), Dot(a), T(a, "a", "SW"),
    L(a, b, "result"),
    L([25, a[1]], [125, a[1]], "axis"), T([125, a[1]], "Locus of a", "E"),
  ]);

  return {
    id: 19, name: "Lines Q18: End A in HP, End B in VP (TL = 75 mm)", family: "Lines · Endpoints on Reference Planes",
    text: "A line 75 mm long is in the first quadrant with the end A in the HP and the end B in the VP. The line is inclined at 30° to the HP and 45° to the VP. Draw the projections of AB.",
    twist: "A in HP ⇒ a′ on XY; B in VP ⇒ b on XY. Thus B is 75·sin30° = 37.5 mm above HP, and A is 75·sin45° = 53.0 mm in front of VP.",
    answer: "Front view a′b′ = 53.0 mm (b′ 37.5 mm above XY); Top view ab = 65.0 mm (a 53.0 mm below XY); apparent angles α = 45.0°, β = 54.7°.",
    facts: [{ label: "True Length", value: "75 mm" }, { label: "FVL (a′b′)", value: `${f1(FVL)} mm` }, { label: "TVL (ab)", value: `${f1(TVL)} mm` }, { label: "Apparent α / β", value: "45.0° / 54.7°" }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q19: Line 65 mm long, A in VP, B in HP, θ = 45°, φ = 30° */
export function m1l19(): Question {
  const S = new Sheet();
  const TL = 65, theta = 45, phi = 30;
  const ax = 45, a: Pt = [ax, 0];
  const b1: Pt = [ax + TL * Math.cos(rad(phi)), -TL * Math.sin(rad(phi))];
  const TVL = TL * Math.cos(rad(theta));
  const FVL = TL * Math.cos(rad(phi));
  const yA_front = TL * Math.sin(rad(theta)); // since B is in HP (b' on XY), A is TL*sin(theta) above HP
  const ap: Pt = [ax, yA_front];
  const dx = Math.sqrt(FVL * FVL - yA_front * yA_front);
  const b: Pt = [ax + dx, b1[1]];
  const bp: Pt = [ax + dx, 0];
  const alpha = (Math.atan2(yA_front, dx) * 180) / Math.PI;
  const beta = (Math.atan2(Math.abs(b1[1]), dx) * 180) / Math.PI;

  S.stage("1. Locate a on XY & Find Locus of b (φ = 30°)",
    "Since end A is in VP, a lies on XY. Draw ab₁ = 65 mm at φ = 30° below XY to fix Locus of b.");
  xyLine(S, 15, 130);
  S.add("Draw ab₁ = 65 mm at φ = 30° and Locus of b", [
    Dot(a), T(a, "a", "NW"),
    L(a, b1, "object"), Dot(b1), T(b1, "b₁", "SE"),
    L([25, b1[1]], [120, b1[1]], "axis"), T([120, b1[1]], "Locus of b", "E"),
  ]);

  S.stage("2. Locate b′ on XY & Find a′ (θ = 45°)",
    "Since end B is in HP, b′ lies on XY. Swing TVL = 65·cos45° = 46.0 mm from a onto Locus of b to get b, project up to b′ on XY, and cut TL = 65 mm from b′ to locate a′.");
  S.add("Swing TVL = 46.0 mm from a to locate b and project up to b′ on XY", [
    Arc(a, TVL, -60, -30, "guide"), Dot(b), T(b, "b", "SW"),
    L(a, b, "result"), L(b, bp, "guide"), Dot(bp), T(bp, "b′", "SE"),
  ]);
  S.add("Locate a′ (46.0 mm above XY) and complete Front View a′b′", [
    L(a, ap, "guide"), Dot(ap), T(ap, "a′", "NW"),
    L(ap, bp, "result"),
    L([25, ap[1]], [120, ap[1]], "axis"), T([120, ap[1]], "Locus of a′", "E"),
  ]);

  return {
    id: 20, name: "Lines Q19: End A in VP, End B in HP (TL = 65 mm)", family: "Lines · Apparent Inclinations",
    text: "A straight line AB 65 mm long has its end A in VP and end B in HP. The line is inclined at 30° to VP and 45° to HP. Draw its projections and determine its apparent inclinations with HP and VP.",
    twist: "A in VP ⇒ a on XY; B in HP ⇒ b′ on XY. End A is 65·sin45° = 46.0 mm above HP, and end B is 65·sin30° = 32.5 mm in front of VP. Apparent angles are α = 54.7° and β = 45.0°.",
    answer: "Apparent inclination with HP α = 54.7°; Apparent inclination with VP β = 45.0°; FVL = 56.3 mm, TVL = 46.0 mm.",
    facts: [{ label: "True Length", value: "65 mm" }, { label: "Apparent α (HP)", value: `${alpha.toFixed(1)}°` }, { label: "Apparent β (VP)", value: `${beta.toFixed(1)}°` }, { label: "FVL / TVL", value: `${f1(FVL)} / ${f1(TVL)} mm` }],
    stages: S.stages, steps: S.steps,
  };
}

/** Module I · Lines Q20: Plan pq = 70 mm at β = 45°, P in VP & 15 mm above HP, Q 30 mm above HP */
export function m1l20(): Question {
  const S = new Sheet();
  const TVL = 70, beta = 45, yP = 15, yQ = 30, dz = yQ - yP;
  const px = 65, p: Pt = [px, 0], pp: Pt = [px, yP];
  const q: Pt = [px + TVL * Math.cos(rad(beta)), -TVL * Math.sin(rad(beta))];
  const qp: Pt = [q[0], yQ];
  const FVL = Math.hypot(qp[0] - pp[0], dz);
  const TL = Math.hypot(TVL, dz);
  const theta = (Math.atan2(dz, TVL) * 180) / Math.PI;
  const phi = (Math.asin(Math.abs(q[1]) / TL) * 180) / Math.PI;
  const q1: Pt = [px + TVL, 0], q1p: Pt = [px + TVL, yQ];
  const q2p: Pt = [px + FVL, yP], q2: Pt = [px + FVL, q[1]];
  // Traces: p is on XY (so v = p, VT = p'), and front view extended left meets XY at h'
  const mF = dz / (qp[0] - pp[0]);
  const xH = px - yP / mF;
  const yHT = -Math.tan(rad(beta)) * (xH - px);

  S.stage("1. Draw Top View pq (70 mm at β = 45°) & Front View p′q′",
    "End P is in VP (p on XY) and 15 mm above HP (p′ 15 mm above XY). Draw pq = 70 mm at 45° below XY, and project q up to 30 mm above XY for q′.");
  xyLine(S, 10, 155);
  S.add("Plot p, p′, draw pq = 70 mm at 45°, and project up to q′ (30 mm above XY)", [
    L(p, pp, "guide"), Dot(p), T(p, "p", "SW"), Dot(pp), T(pp, "p′", "NW"),
    L(p, q, "result"), Dot(q), T(q, "q", "SW"),
    L(q, qp, "guide"), Dot(qp), T(qp, "q′", "NW"), L(pp, qp, "result"),
    L([px - 10, yQ], [px + 80, yQ], "axis"), T([px + 80, yQ], "Locus of q′", "E"),
    L([px - 10, q[1]], [px + 80, q[1]], "axis"), T([px + 80, q[1]], "Locus of q", "E"),
  ]);

  S.stage("2. Rotate Views to Find True Length (TL) & Inclinations (θ, φ)",
    "Swing pq onto XY at q₁ and project up to Locus of q′ at q₁′ to read TL = 71.6 mm and θ = 12.1°. Swing p′q′ horizontal to q₂′ and project down to Locus of q at q₂ to read φ = 43.7°.");
  S.add("Locate q₁, q₁′ and q₂′, q₂; draw True Length lines p′q₁′ and pq₂", [
    Dot(q1), T(q1, "q₁", "NE"), L(q1, q1p, "guide"), Dot(q1p), T(q1p, "q₁′", "NE"), L(pp, q1p, "object"),
    L(pp, q2p, "guide"), Dot(q2p), T(q2p, "q₂′", "E"), L(q2p, q2, "guide"), Dot(q2), T(q2, "q₂", "SE"), L(p, q2, "object"),
  ]);

  S.stage("3. Locate Vertical Trace (VT) & Horizontal Trace (HT)",
    "Since p lies on XY, v coincides with p and VT coincides with p′. Extending q′p′ left to XY gives h′, projecting vertically up to the extension of qp at HT.");
  S.add("Mark VT (at p′) and extend to h′ & HT", [
    T(pp, "VT", "E", 2.2, true), T(p, "v", "SE"),
    L(pp, [xH, 0], "guide"), Dot([xH, 0]), T([xH, 0], "h′", "SW"),
    L([xH, 0], [xH, yHT], "guide"), L(q, [xH, yHT], "guide"),
    Dot([xH, yHT]), T([xH, yHT], "HT", "NW", 2, true),
  ]);

  return {
    id: 21, name: "Lines Q20: Plan pq = 70 mm at 45° + All 4 Outputs", family: "Lines · Complete Analysis & Traces",
    text: "The plan pq of a straight line PQ is 70 mm long and makes an angle of 45° with XY. The end P is in VP and 15 mm above HP. The end Q is 30 mm above HP and the whole line lies in the first quadrant. Draw the projections and obtain: (i) True length, (ii) Elevation length, (iii) Inclination to reference planes, (iv) Traces.",
    twist: "Since Δz = 30 − 15 = 15 mm and plan length pq = 70 mm, TL = √(70² + 15²) = 71.6 mm and θ = tan⁻¹(15/70) = 12.1°. Because P is in VP, VT coincides with p′ (15 mm above XY), while HT lies 49.5 mm behind VP.",
    answer: "(i) TL = 71.6 mm; (ii) Elevation length p′q′ = 51.7 mm; (iii) θ = 12.1° to HP, φ = 43.7° to VP; (iv) VT at 15 mm above XY, HT at 49.5 mm behind VP.",
    facts: [
      { label: "(i) True Length", value: `${f1(TL)} mm` },
      { label: "(ii) Elevation Length", value: `${f1(FVL)} mm` },
      { label: "(iii) θ (HP) / φ (VP)", value: `${theta.toFixed(1)}° / ${phi.toFixed(1)}°` },
      { label: "(iv) VT / HT", value: "VT 15 above XY · HT 49.5 behind VP" },
    ],
    stages: S.stages, steps: S.steps,
  };
}

export function module1Questions(): Question[] {
  return [
    m1p1(),
    m1l1(), m1l2(), m1l3(), m1l4(), m1l5(),
    m1l6(), m1l7(), m1l8(), m1l9(), m1l10(),
    m1l11(), m1l12(), m1l13(), m1l14(), m1l15(),
    m1l16(), m1l17(), m1l18(), m1l19(), m1l20(),
  ];
}
