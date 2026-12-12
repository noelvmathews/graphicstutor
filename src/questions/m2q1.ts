import { Arc, Dm, Dot, L, T, f1, mid } from "../engine/geo";
import { Sheet } from "../engine/sheet";
import type { Pt, Question } from "../engine/types";
import { xyLine } from "./common";

/** Module II · Q1(i): square pyramid, base 30, altitude 60, resting on a slant edge with the axis ∥ VP */
export function m2q1(): Question {
  const S = new Sheet();
  const B = 30, H = 60, h = B / Math.SQRT2, diag = 2 * h;
  const TL = Math.hypot(H, h);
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

  S.stage("Draw XY and the PLAN in the simple position",
    "Start with the pyramid standing on its base (axis ⊥ HP). The plan is a square abcd of 30 mm. Keep the diagonal ac PARALLEL to XY — then the slant edge oc will be parallel to the VP and will show in its true length in the elevation.");
  xyLine(S, 15, 285);
  S.add("Draw the diagonal ac parallel to XY (42.4 mm)", L(a, c));
  S.add("Draw the diagonal bd perpendicular to XY", L(b, d));
  S.add("Join ab, bc, cd, da — the square base of side 30", [L(a, b), L(b, c), L(c, d), L(d, a)]);
  S.add("Label a, b, c, d and the centre o(p)", [T(a, "a", "W"), T(b, "b", "S"), T(c, "c", "E"), T(d, "d", "N"), Dot(o), T(o, "o(p)", "NE")]);
  S.add("Dimension the side 30", Dm(a, b, -6, "30"));

  S.stage("Project up — ELEVATION in the simple position",
    "Project a, c and the centre line up to XY: a′, c′ and b′(d′) (b and d are one behind the other). The apex o′ is 60 mm above the centre. Join o′ to a′ and c′ — the standard triangle.");
  S.add("Project a up to XY as a′", L(a, [a[0], 0], "guide"));
  S.add("Project c up to XY as c′", L(c, [c[0], 0], "guide"));
  S.add("Project b, d up to XY as b′(d′)", L(b, [b[0], 0], "guide"));
  S.add("Draw the base a′c′ on XY", L([a[0], 0], [c[0], 0]));
  S.add("Mark the apex o′ at 60 mm", [L([cx, 0], ap, "axis"), Dot(ap), T(ap, "o′", "N"), Dm([a[0], 0], [a[0], H], 8, "60")]);
  S.add("Join o′ to a′ and c′", [L(ap, [a[0], 0]), L(ap, [c[0], 0])]);
  S.add("Label a′, b′(d′), c′", [T([a[0], 0], "a′", "SW"), T([cx, 0], "b′(d′)", "S"), T([c[0], 0], "c′", "SE")]);

  S.stage("Tilt: redraw the elevation with o′c′ lying on XY",
    "The solid must rest on the slant edge oc, so o′c′ must lie ON XY. Since ac ∥ XY the edge o′c′ is in TRUE length: o′c′ = √(60² + 21.2²) = 63.6 mm. Redraw the triangle with o′c′ on XY, keeping every length the same: a′c′ = 42.4, a′o′ = 63.6.");
  S.add(`Note o′c′ = ${f1(TL)} mm (true length)`, [L(ap, [c[0], 0], "result"), T(mid(ap, [c[0], 0]), `${f1(TL)}`, "E", 1.8, true)]);
  S.add("Mark c′ on XY, to the right", [Dot(c1), T(c1, "c′", "SW")]);
  S.add(`With centre c′ and radius o′c′ = ${f1(TL)} cut XY at o′`, [Arc(c1, TL, -12, 12), Dot(o1), T(o1, "o′", "SE")]);
  S.add("Draw o′c′ on XY — the resting edge", L(c1, o1, "result"));
  S.add(`Arc about c′ with radius a′c′ = ${f1(diag)}`, Arc(c1, diag, angA - 14, angA + 14));
  S.add(`Arc about o′ with radius o′a′ = ${f1(TL)} — they cross at a′`, [Arc(o1, TL, angO - 14, angO + 14), Dot(a1), T(a1, "a′", "N")]);
  S.add("Join c′a′", L(c1, a1, "result"));
  S.add("Join a′o′", L(a1, o1, "result"));
  S.add("Mark b′(d′) and p′ at the mid-point of c′a′", [Dot(p1), T(p1, "b′(d′)", "NW"), T(p1, "p′", "SE")]);
  S.add("Join p′o′ — the axis, tilted", L(p1, o1, "result"));

  S.stage("Project down — the final PLAN",
    "A tilt about an axis perpendicular to VP does not change how far each point is from XY in the plan. So draw horizontal lines through the old plan points (o, a, c on the centre line; d and b above and below), drop projectors from the new elevation, and mark where they cross.");
  S.add("Horizontal line through a, o, c", L([c[0] + 8, oy], [o1[0] + 12, oy], "guide"));
  S.add("Horizontal line through d", L([d[0] + 8, oy + h], [o1[0] + 12, oy + h], "guide"));
  S.add("Horizontal line through b", L([b[0] + 8, oy - h], [o1[0] + 12, oy - h], "guide"));
  S.add("Project c′ down", L(c1, fc, "guide"));
  S.add("Project a′ down", L(a1, fa, "guide"));
  S.add("Project b′(d′) down through d and b", L(p1, fb, "guide"));
  S.add("Project o′ down", L(o1, fo, "guide"));
  S.add("Mark c, a, o, d, b and p", [Dot(fc), T(fc, "c", "W"), Dot(fa), T(fa, "a", "NE"), Dot(fo), T(fo, "o", "E"), Dot(fd), T(fd, "d", "N"), Dot(fb), T(fb, "b", "S"), T(fp, "p", "SW")]);

  S.stage("Join the plan — visible and hidden edges",
    "Join the base rhombus c-d-a-b, then the slant edges od, ob and oa. The edge oc lies on the ground and the base diagonal ca is hidden under the solid, so draw c-a DASHED. This completes both required views.");
  S.add("Join c-d and d-a", [L(fc, fd, "result"), L(fd, fa, "result")]);
  S.add("Join c-b and b-a", [L(fc, fb, "result"), L(fb, fa, "result")]);
  S.add("Join o to d and b", [L(fo, fd, "result"), L(fo, fb, "result")]);
  S.add("Join o to a", L(fo, fa, "result"));
  S.add("Draw the hidden line c-a dashed", L(fc, fa, "hidden"));

  return {
    id: 1, name: "Square pyramid on a slant edge", family: "Pyramid · resting on an edge",
    text: "Draw the projections of a square pyramid of base side 30 mm and altitude 60 mm when it lies on the ground on one of its slant edges with the axis parallel to the VP.",
    twist: "Two stages: (1) draw the simple position — plan square with diagonal ac ∥ XY, elevation triangle; (2) tilt so the slant edge o′c′ lies on XY (it is true length = 63.6 mm because it is ∥ VP), redraw the triangle using the same lengths (a′c′ = 42.4, a′o′ = 63.6), then project the final plan keeping all depths from the first plan.",
    answer: "Final elevation: triangle c′a′o′ with o′c′ on XY and b′(d′) at the mid-point of c′a′. Final plan: rhombus c-d-a-b with o on the centre line and ca dashed.",
    facts: [
      { label: "True length o′c′", value: `${f1(TL)} mm` },
      { label: "Base diagonal a′c′", value: `${f1(diag)} mm` },
      { label: "a′ above XY", value: `${f1(ay)} mm` },
      { label: "Axis inclination to HP", value: `${f1(tilt)}°` },
    ],
    stages: S.stages, steps: S.steps,
  };
}
