import { Arc, Circ, Curve, Dm, Dot, L, T, Tint, arcPts, f1, polar, rad } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { dirAt, xyLine } from "./common";

export function q6(): Question {
  const S = new Sheet();
  const R = 17.5, H = 50, ZC = 25, cx = 50, o: Pt = [cx, -42.5];
  const l = Math.hypot(R, H), th = (R / l) * 360;
  const nm = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ph = nm.map((_, i) => 180 + 45 * i);
  const cap = ["P", "Q", "S", "U", "W", "V", "T", "R"];
  const lo = cap.map((c) => c.toLowerCase());
  const G = ph.map((p) => polar(o, R, p));
  const apex: Pt = [cx, H];

  /** where the 45° plane (through the axis mid-point) meets the generator at plan angle p */
  const sec = (p: number) => {
    const Rc = R * Math.cos(rad(p));
    const xp = (Rc * (1 - ZC / H)) / (1 + Rc / H);
    const z = ZC + xp, t = 1 - z / H;
    return {
      z, t, d: t * l,
      F: [cx + xp, z] as Pt,
      Pp: [o[0] + t * R * Math.cos(rad(p)), o[1] + t * R * Math.sin(rad(p))] as Pt,
    };
  };
  const sc = ph.map(sec);
  const grp = [[0], [1, 7], [2, 6], [3, 5], [4]];
  const baseLab = ["a′", "b′(h′)", "c′(g′)", "d′(f′)", "e′"];
  const secLab = ["p′", "q′(r′)", "s′(t′)", "u′(v′)", "w′"];
  const landX = (z: number) => cx + R * (1 - z / H);

  /* ---- 1 top view ---- */
  S.stage("Draw XY, the TOP VIEW and divide it in 8 parts",
    "Draw XY. Below it draw a circle of diameter 35 mm. Divide it into 8 equal parts (45° each) and name the points a, b, c, d, e, f, g, h. Join all points to the centre o — these are the 8 generators seen from above.");
  xyLine(S, 15, 105);
  S.add("Draw the circle of diameter 35 mm", [Circ(o, R), Dot(o), T(o, "o", "NE")]);
  S.add("Divide the circle into 8 equal parts (45°) — a to h", G.flatMap((g, i) => [Dot(g), T(g, nm[i], dirAt(ph[i]))]));
  G.forEach((g, i) => S.add(`Join o to ${nm[i]} (generator ${nm[i]})`, L(o, g)));

  /* ---- 2 front view ---- */
  S.stage("Project up — FRONT VIEW of the cone",
    "Project every point up to XY: a′, b′(h′), c′(g′), d′(f′), e′. Mark the apex o′ at 50 mm and join it to all base points. Only the outer lines o′a′ and o′e′ are true-length generators.");
  grp.forEach((g, k) => S.add(`Project ${nm[g[0]]}${g.length > 1 ? `, ${nm[g[1]]}` : ""} up to XY as ${baseLab[k]}`, L(G[g[0]], [G[g[0]][0], 0], "guide")));
  S.add("Draw the base of the cone on XY", L([cx - R, 0], [cx + R, 0]));
  S.add("Mark the apex o′ at 50 mm", [L([cx, 0], apex, "axis"), Dot(apex), T(apex, "o′", "N"), Dm([cx - R, 0], [cx - R, H], 9, "50")]);
  grp.forEach((g, k) => S.add(`Join o′ to ${baseLab[k]}`, L(apex, [G[g[0]][0], 0])));
  S.add("Label the base points", grp.map((g, k) => T([G[g[0]][0], 0], baseLab[k], "S")));

  /* ---- 3 cutting plane ---- */
  S.stage("Draw the CUTTING PLANE at 45° through the mid-point of the axis",
    "Mark the mid-point of the axis (25 mm high). Through it draw a line making 45° with XY — this is the section plane (it shows as a line in the front view). Where it meets the generators mark p′, q′(r′), s′(t′), u′(v′), w′. The part above the plane is removed.");
  S.add("Mark the mid-point of the axis (25 mm)", [Dot([cx, ZC]), T([cx, ZC], "25", "W")]);
  S.add("Draw the 45° section plane through it", L([cx - 24, ZC - 24], [cx + 24, ZC + 24], "cut"));
  S.add("Mark p′, q′(r′), s′(t′), u′(v′), w′ where it cuts the generators", grp.flatMap((g, k) => [Dot(sc[g[0]].F), T(sc[g[0]].F, secLab[k], (["W", "W", "SE", "SE", "NE"] as const)[k])]));

  /* ---- 4 plan of section ---- */
  S.stage("Project the points down to get the TOP VIEW of the section",
    "Draw vertical projectors from p′, q′(r′), s′(t′), u′(v′), w′ down to the matching generators in the top view (p on oa, q on ob, r on oh, …) to get p, q, r, s, t, u, v, w. Join them with a smooth curve — an ellipse (the cut surface).");
  grp.forEach((g, k) => S.add(`Project ${secLab[k]} down to the top view`, L(sc[g[0]].F, sc[g[0]].Pp, "guide")));
  S.add("Mark p, q, r, s, t, u, v, w on their generators", sc.flatMap((s, i) => [Dot(s.Pp), T(s.Pp, lo[i], dirAt(ph[i] + 180))]));
  S.add("Join them with a smooth curve — the ellipse of the cut",
    Curve(Array.from({ length: 32 }, (_, k) => sec(180 + k * 11.25).Pp), "object", true));

  /* ---- 5 true lengths ---- */
  S.stage("True lengths: project horizontally to o′e′",
    "From each section point draw a horizontal line to the extreme generator o′e′. The distance from o′ to where it lands is the TRUE distance of that point from the apex. ⚠ Only o′e′ (or o′a′) is a true-length generator — that is why we rotate the points onto it.");
  for (let k = 0; k < 4; k++) {
    const s = sc[grp[k][0]];
    S.add(`Project ${secLab[k]} horizontally onto o′e′`, [L(s.F, [landX(s.z), s.z], "guide"), Dot([landX(s.z), s.z])]);
  }
  S.add("Read the true distances from o′",
    ["p", "q", "s", "u", "w"].map((nme, k) => T([80, 44 - k * 5], `o${nme} = ${f1(sc[grp[k][0]].d)} mm`, "E", 0)));

  /* ---- 6 sector ---- */
  const O: Pt = [128, 30];
  const seq = [{ n: "A", p: 180 }, { n: "H", p: 135 }, { n: "G", p: 90 }, { n: "F", p: 45 }, { n: "E", p: 0 }, { n: "D", p: -45 }, { n: "C", p: -90 }, { n: "B", p: -135 }, { n: "A", p: -180 }];
  const al = (p: number) => (p * th) / 360;
  const capOf: Record<string, string> = { A: "P", H: "R", G: "T", F: "V", E: "W", D: "U", C: "S", B: "Q" };
  S.stage("Development of the cone: sector with 8 generators",
    `Draw a sector with centre O, radius l = ${f1(l)} mm and θ = (r / l) × 360° = (17.5 / ${f1(l)}) × 360° = ${f1(th)}°. Divide the arc into 8 equal parts and join to O. Name the lines A, H, G, F, E, D, C, B, A (same order as the top view).`);
  S.add("Mark the centre O", [Dot(O), T(O, "O", "W")]);
  S.add(`Draw the arc of radius l = ${f1(l)} mm, angle θ = ${f1(th)}°`, [Arc(O, l, -th / 2, th / 2, "guide"), T(O, `θ = ${f1(th)}°`, "SW", 5, true)]);
  seq.forEach((q, i) => S.add(`Draw generator O${q.n}${i === 8 ? " (last)" : ""}`, [L(O, polar(O, l, al(q.p)), "guide"), Dot(polar(O, l, al(q.p))), T(polar(O, l, al(q.p)), q.n, dirAt(al(q.p)))]));

  /* ---- 7 mark lengths ---- */
  S.stage("Mark the true lengths on each generator",
    "On each generator measure from O the true length found earlier and mark the point: P on OA, R on OH, T on OG, V on OF, W on OE, U on OD, S on OC, Q on OB, and P again on the last OA. Because of symmetry the lengths repeat on both sides of OE.");
  seq.forEach((q) => {
    const d = sec(q.p).d, pp = polar(O, d, al(q.p));
    S.add(`Mark ${capOf[q.n]} on O${q.n} at ${f1(d)} mm`, [Dot(pp), T(pp, capOf[q.n], dirAt(al(q.p) + 180))]);
  });

  /* ---- 8 curve ---- */
  const curve: Pt[] = Array.from({ length: 33 }, (_, k) => { const p = 180 - k * 11.25; return polar(O, sec(p).d, al(p)); });
  S.stage("Join with a smooth curve — DEVELOPMENT COMPLETE",
    "Join P-R-T-V-W-U-S-Q-P with a smooth curve. Darken the arc and the two end lines AP. Final answer: the area between the arc and the curve is the lateral surface of the truncated cone.");
  S.add("Join P-R-T-V-W-U-S-Q-P with a smooth curve", Curve(curve, "result"));
  S.add("Darken the arc A…A", Arc(O, l, -th / 2, th / 2, "result"));
  S.add("Darken the end lines AP", [L(polar(O, sec(180).d, al(180)), polar(O, l, al(180)), "result"), L(polar(O, sec(-180).d, al(-180)), polar(O, l, al(-180)), "result")]);
  S.add("Shade the finished development (the answer)", Tint([...arcPts(O, l, th / 2, -th / 2, 40), ...[...curve].reverse()]));

  return {
    id: 6, name: "Truncated cone (45° cut)", family: "Cone · cut by a 45° plane",
    text: "A vertical cone of 35 mm diameter and axis 50 mm is cut by a section plane which makes 45° to HP and bisects the axis of the cone. Draw the development of the lateral surface of the truncated cone.",
    twist: "The cut makes every generator a different length. Divide the base into 8 equal parts (generators), find where the 45° plane meets each generator, and get its TRUE distance from the apex by drawing a HORIZONTAL line to the extreme generator o′e′ (only the extreme generators show true length). Then mark these lengths on the 8 generators of the sector (l = 53.0, θ = 118.9°). “Bisects the axis” = the plane passes through the mid-point of the axis (25 mm high).",
    answer: "The area of the sector (R 53.0, θ 118.9°) lying between the arc A…A and the smooth curve P-R-T-V-W-U-S-Q-P.",
    facts: [
      { label: "Slant height l", value: `${f1(l)} mm` },
      { label: "Sector angle θ", value: `${f1(th)}°` },
      { label: "oP (on OA)", value: `${f1(sc[0].d)} mm` },
      { label: "oQ = oR", value: `${f1(sc[1].d)} mm` },
      { label: "oS = oT", value: `${f1(sc[2].d)} mm` },
      { label: "oU = oV", value: `${f1(sc[3].d)} mm` },
      { label: "oW (on OE)", value: `${f1(sc[4].d)} mm` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
