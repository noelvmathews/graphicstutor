/** All geometry is in millimetres, x → right, y → UP (like paper). The renderer flips y. */
export type Pt = [number, number];

export type Kind =
  | "ref" // XY reference line
  | "guide" // projectors / construction lines
  | "object" // visible outline of the given solid
  | "hidden" // hidden edges (dashed)
  | "axis" // centre lines
  | "cut" // cutting plane
  | "result" // the development (answer)
  | "dim" // dimensions
  | "tint"; // shaded final answer (fill only)

export type Anchor = "start" | "middle" | "end";
export type Base = "above" | "below" | "mid";

export type Prim =
  | { t: "line"; a: Pt; b: Pt; k: Kind }
  | { t: "poly"; pts: Pt[]; k: Kind; close?: boolean }
  | { t: "curve"; pts: Pt[]; k: Kind; close?: boolean }
  | { t: "arc"; c: Pt; r: number; a0: number; a1: number; k: Kind }
  | { t: "circle"; c: Pt; r: number; k: Kind }
  | { t: "dot"; p: Pt }
  | { t: "text"; p: Pt; s: string; anchor: Anchor; base: Base; rot: number; em?: boolean }
  | { t: "dim"; a: Pt; b: Pt; off: number; s: string };

export interface Step {
  stage: number;
  title: string; // what is drawn in this click
  note?: string; // optional extra "why"
  prims: Prim[];
}

export interface Stage {
  title: string;
  why: string; // the reasoning shown to the student
}

export interface Fact {
  label: string;
  value: string;
}

export interface Question {
  id: number;
  name: string;
  family: string;
  text: string;
  twist: string;
  answer: string;
  facts: Fact[];
  stages: Stage[];
  steps: Step[];
}
