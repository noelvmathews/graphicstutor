import type { Kind } from "./types";

export const PAPER = "#F6F2E8";
export const INK = "#2A363B";
export const SAGE = "#99B898";
export const PEACH = "#FECEA8";
export const CORAL = "#FF847C";
export const RED = "#E84A5F";
export const RESULT = "#4E8B5F";
export const DIM = "#B98255";
export const LABEL_FONT = "'Georgia', 'Times New Roman', serif";

/** line style per kind: colour, width in screen px, optional dash pattern in screen px */
export const STROKE: Record<Kind, { c: string; w: number; dash?: number[] }> = {
  ref: { c: INK, w: 1.7 },
  guide: { c: "#86A985", w: 1 },
  object: { c: INK, w: 2.2 },
  hidden: { c: INK, w: 1.7, dash: [7, 5] },
  axis: { c: "#7B8F94", w: 1, dash: [16, 3, 2, 3] },
  cut: { c: "#F0766E", w: 1.9, dash: [12, 3, 2, 3] },
  result: { c: RESULT, w: 2.7 },
  dim: { c: DIM, w: 1 },
  tint: { c: SAGE, w: 0 },
};
