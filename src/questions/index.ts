import type { Question } from "../engine/types";
import { compile, type Compiled } from "../engine/nodes";
import { m1q1 } from "./m1q1";

export interface QItem extends Question { uid: string; module: number; num: number }
export interface ModuleInfo {
  id: number; title: string; short: string; blurb: string; icon: string;
  questions: QItem[]; soon?: string;
}

const wrap = (m: number, list: Question[]): QItem[] => list.map((q) => ({ ...q, uid: `m${m}-${q.id}`, module: m, num: q.id }));

/** Every drawing is built by code from its dimensions. */
export const modules: ModuleInfo[] = [
  {
    id: 1, title: "Projections of Points and Lines", short: "Points & Lines", icon: "·—",
    blurb: "Points in the four quadrants, lines inclined to both HP and VP, true length and inclinations.",
    questions: wrap(1, [m1q1()]),
  },
];

export const allQuestions: QItem[] = modules.flatMap((m) => m.questions);
export const byUid = (uid: string | undefined) => allQuestions.find((q) => q.uid === uid);

const cache = new Map<string, Compiled>();
export const compiledOf = (q: QItem): Compiled => {
  let c = cache.get(q.uid);
  if (!c) { c = compile(q.steps); cache.set(q.uid, c); }
  return c;
};

/** rough difficulty from the number of constructions */
export const difficulty = (q: QItem) => (q.steps.length < 28 ? "Easy" : q.steps.length < 48 ? "Medium" : "Hard");
export const minutes = (q: QItem) => Math.max(3, Math.round(q.steps.length * 0.35));
