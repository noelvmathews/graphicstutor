import { Circ, Curve, Dm, Dot, L, Poly, T, Tint, f1, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { dirAt, xyLine } from "./common";

export function q8(): Question {
  const S = new Sheet();
  const D = 50, H = 70, cx = 50, r = D / 2, c: Pt = [cx, -45];
  const len = Math.PI * D, s0 = 110, s1 = s0 + len, step = len / 8;
  const nm = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const num = ["1", "2", "3", "4", "5", "6", "7", "8"];
  const ph = nm.map((_, i) => 180 + 45 * i);
  const G = ph.map((p) => polar(c, r, p));
  const zAt = (p: number) => 35 + r * Math.cos(rad(p)); // plane: 10 mm on the left edge, rising 45°
  const fx = (p: number) => cx + r * Math.cos(rad(p));
  const grp = [[0], [1, 7], [2, 6], [3, 5], [4]];
  const baseLab = ["1′", "2′(8′)", "3′(7′)", "4′(6′)", "5′"];
  const secLab = ["p′", "q′(r′)", "s′(t′)", "u′(v′)", "w′"];
  const lo = ["p", "q", "s", "u", "w", "v", "t", "r"];
  const cap = ["P", "Q", "S", "U", "W", "V", "T", "R", "P"];
  const gn = ["A", "B", "C", "D", "E", "F", "G", "H", "A"];

  S.stage("Draw XY, the TOP VIEW and divide it in 8 parts",
    "Draw XY. Below it draw a circle of diameter 50 mm. Divide it into 8 equal parts and number the points a(1), b(2), c(3), d(4), e(5), f(6), g(7), h(8). They are the 8 generators of the cylinder seen end-on.");
  xyLine(S, 15, 105);
  S.add("Draw the circle of diameter 50 mm", [Circ(c, r), Dot(c)]);
  S.add("Divide the circle into 8 equal parts — a(1) … h(8)", G.flatMap((g, i) => [Dot(g), T(g, `${nm[i]}(${num[i]})`, dirAt(ph[i]))]));

  S.stage("Project up — FRONT VIEW rectangle",
    "Project all points up. Draw the top line at 70 mm. The front view is a rectangle 50 × 70 with 5 distinct vertical lines 1′, 2′(8′), 3′(7′), 4′(6′), 5′.");
  grp.forEach((g, k) => S.add(`Project ${nm[g[0]]}${g.length > 1 ? `, ${nm[g[1]]}` : ""} up as ${baseLab[k]}`, L(G[g[0]], [G[g[0]][0], H], "guide")));
  S.add("Draw the base of the front view on XY", L([cx - r, 0], [cx + r, 0]));
  S.add("Draw the left edge 1′", L([cx - r, 0], [cx - r, H]));
  S.add("Draw the right edge 5′", L([cx + r, 0], [cx + r, H]));
  S.add("Draw the top line at 70 mm", [L([cx - r, H], [cx + r, H]), Dm([cx - r, 0], [cx - r, H], 9, "70")]);
  S.add("Label 1′ … 5′", grp.map((g, k) => T([G[g[0]][0], 0], baseLab[k], "S")));

  S.stage("Draw the cutting plane at 45° to XY",
    "The plane is ⊥ VP, so it shows as a straight line at 45° to XY in the front view. Draw it from p′ (10 mm above XY on the left edge) up to w′ (60 mm on the right edge). Where it crosses each vertical line mark p′, q′(r′), s′(t′), u′(v′), w′. Remove everything above this line.");
  S.add("Mark p′ 10 mm above XY on the left edge", [Dot([cx - r, 10]), T([cx - r, 10], "p′", "W"), Dm([cx - r, 0], [cx - r, 10], 18, "10")]);
  S.add("Draw the 45° line from p′ to w′ (60 mm)", L([cx - r, 10], [cx + r, 60], "cut"));
  S.add("Mark q′(r′), s′(t′), u′(v′), w′ on the verticals", grp.slice(1).flatMap((g, k) => { const p: Pt = [fx(ph[g[0]]), zAt(ph[g[0]])]; return [Dot(p), T(p, secLab[k + 1], k === 3 ? "E" : "NW")]; }));
  S.add("Keep the lower part", Poly([[cx - r, 0], [cx + r, 0], [cx + r, 60], [cx - r, 10]], "result", true));

  S.stage("Mark the section points in the TOP VIEW",
    "For a vertical cylinder the cut face lies exactly on the circle: every point p, q, r, s, t, u, v, w falls on a, b, h, c, g, d, f, e. (The cut surface is the whole disc inside the circle.)");
  S.add("Name p, q, r, s, t, u, v, w on a, b, h, c, g, d, f, e", G.map((g, i) => T(g, lo[i], dirAt(ph[i] + 180))));

  const dx = (i: number) => s0 + i * step;
  S.stage("Stretch-out line: 50π, divided into 8 equal parts",
    "Draw a line parallel to XY of length πD = 50π = 157.1 mm. Divide it into 8 equal parts (each 19.63 mm) and number 1, 2, 3, 4, 5, 6, 7, 8, 1. ⚠ Same order as in the top view, starting at 1 (= a).");
  S.add("Draw the stretch-out line πD = 157.1 mm", [L([s0, 0], [s1, 0], "result"), Dm([s0, 0], [s1, 0], -10, "50π = 157.1")]);
  S.add("Divide it into 8 equal parts (19.63 mm each)", Array.from({ length: 9 }, (_, i) => [Dot([dx(i), 0]), T([dx(i), 0], num[i % 8], "S")]).flat());

  S.stage("Erect perpendiculars (generators)",
    "At every division draw a vertical line of 70 mm (full height) and join the tops. Name the lines A, B, C, D, E, F, G, H, A.");
  for (let i = 0; i < 9; i++) S.add(`Erect generator ${gn[i]} (70 mm)${i === 8 ? " — last" : ""}`, L([dx(i), 0], [dx(i), H], "guide"));
  S.add("Join the tops and name A … H, A", [L([s0, H], [s1, H], "guide"), ...gn.map((g, i) => T([dx(i), H], g, "N"))]);

  S.stage("Transfer the heights from the front view",
    "From p′, q′(r′), s′(t′), u′(v′), w′ draw horizontal lines across to the development. Where each line meets its generator mark the point: P on A, Q on B, S on C, U on D, W on E, V on F, T on G, R on H, P on the last A. Heights: P = 10, Q = R = 17.3, S = T = 35, U = V = 52.7, W = 60 (mm).");
  grp.forEach((g, k) => {
    const z = zAt(ph[g[0]]);
    const farI = g.length > 1 ? g[1] : g[0];
    const idxs = k === 0 ? [0, 8] : g;
    const far = k === 0 ? 8 : farI;
    S.add(`Transfer ${secLab[k]} (${f1(z)} mm) across to the generators`, [
      L([fx(ph[g[0]]), z], [dx(far), z], "guide"),
      ...idxs.flatMap((i) => [Dot([dx(i), z]), T([dx(i), z], cap[i], "NW")]),
    ]);
  });

  const curve: Pt[] = Array.from({ length: 33 }, (_, k) => { const p = 180 + k * 11.25; return [s0 + ((p - 180) / 360) * len, zAt(p)] as Pt; });
  S.stage("Join with a smooth curve — DEVELOPMENT COMPLETE",
    "Join the points P-Q-S-U-W-V-T-R-P with a smooth curve. Darken the base line and the two end lines (10 mm high). Final answer: the area below the curve is the lateral surface of the remaining cylinder.");
  S.add("Join P-Q-S-U-W-V-T-R-P with a smooth curve", Curve(curve, "result"));
  S.add("Darken the two end lines (10 mm high)", [L([s0, 0], [s0, 10], "result"), L([s1, 0], [s1, 10], "result")]);
  S.add("Shade the finished development (the answer)", Tint([[s0, 0], ...curve, [s1, 0]]));

  return {
    id: 8, name: "Cut cylinder (45° plane)", family: "Cylinder · cut by a 45° plane",
    text: "A cylinder of 50 mm diameter and 70 mm height is cut by a plane which is perpendicular to VP and at an angle of 45° to HP. The upper portion of the cylinder is removed. Draw the development of the remaining portion of the cylinder.",
    twist: "The base of the net is the straight line πD = 50π = 157.1 mm and the cut edge becomes a SINE-LIKE CURVE. Divide the circle into 8 equal parts, give each generator its own height from the 45° line and plot those heights on the 8 equal strips of the net. (The question does not say where the plane starts — here it is taken to meet the left edge 10 mm above the base, so it rises 50 mm across the 50 mm diameter. If your sir gave another starting height, just use that.)",
    answer: "A strip 157.1 mm long whose top edge is the smooth curve P-Q-S-U-W-V-T-R-P (heights 10 → 60 → 10 mm).",
    facts: [
      { label: "Stretch-out πD", value: `${f1(len)} mm` },
      { label: "Strip width (8 parts)", value: `${f1(step)} mm` },
      { label: "P (on A)", value: `${f1(zAt(180))} mm` },
      { label: "Q = R", value: `${f1(zAt(225))} mm` },
      { label: "S = T", value: `${f1(zAt(270))} mm` },
      { label: "U = V", value: `${f1(zAt(315))} mm` },
      { label: "W (on E)", value: `${f1(zAt(0))} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
