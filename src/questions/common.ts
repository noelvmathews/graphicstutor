import { L, T } from "../engine/geo";
import type { Dir } from "../engine/geo";
import type { Pt } from "../engine/types";
import type { Sheet } from "../engine/sheet";

/** the reference line XY and its labels (2 clicks) */
export function xyLine(S: Sheet, x0: number, x1: number) {
  S.add("Draw the reference line XY", L([x0, 0], [x1, 0], "ref"),
    "XY is the hinge between the two views: the front view (elevation) sits above it, the top view (plan) below it.");
  S.add("Label the ends X and Y", [T([x0, 0], "X", "W", 2.2, true), T([x1, 0], "Y", "E", 2.2, true)]);
}

/** draw the sides of a closed outline one by one (one click per side) */
export function sides(S: Sheet, names: string[], pts: Pt[], k: "object" | "result" = "object", labelPrefix = "Draw side") {
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    S.add(`${labelPrefix} ${names[i]}${names[j]}`, L(pts[i], pts[j], k));
  }
}

/** compass direction that points away from the centre at polar angle `d` (degrees) */
export const dirAt = (d: number): Dir => {
  const dirs: Dir[] = ["E", "NE", "N", "NW", "W", "SW", "S", "SE"];
  return dirs[Math.round((((d % 360) + 360) % 360) / 45) % 8];
};
