import type { Question } from "../engine/types";
import { compile, type Compiled } from "../engine/nodes";
import { module1Questions } from "./m1";
import { module2Questions } from "./m2";
import { q1 } from "./q1";
import { q2 } from "./q2";
import { q3 } from "./q3";
import { q4 } from "./q4";
import { q5 } from "./q5";
import { q6 } from "./q6";
import { q7 } from "./q7";
import { q8 } from "./q8";
import { q9 } from "./q9";
import { module3SectionQuestions } from "./m3_sections";
import { module4Questions } from "./m4";

export interface QItem extends Question { uid: string; module: number; num: number }
export interface ModuleInfo {
  id: number; title: string; short: string; blurb: string; icon: string;
  questions: QItem[]; soon?: string;
}

const wrap = (m: number, list: Question[]): QItem[] => list.map((q) => ({ ...q, uid: `m${m}-${q.id}`, module: m, num: q.id }));

/** Complete 4-Module Engineering Graphics Question Bank */
export const modules: ModuleInfo[] = [
  {
    id: 1, title: "Projections of Points and Lines", short: "Points & Lines", icon: "·—",
    blurb: "Points in all four quadrants and reference planes, lines in every position, true length, inclinations & traces (21 problems).",
    questions: wrap(1, module1Questions()),
  },
  {
    id: 2, title: "Projections of Solids", short: "Solids", icon: "△",
    blurb: "Prisms, pyramids, cubes, cylinders and cones — resting on edges, corners, faces, generators & freely suspended (15 problems).",
    questions: wrap(2, module2Questions()),
  },
  {
    id: 3, title: "Development & Sections of Surfaces", short: "Dev & Sections", icon: "◠",
    blurb: "Development of prisms, pyramids, cylinders & cones (9 problems) plus Sections of Solids & True Shapes (7 problems).",
    questions: wrap(3, [q1(), q2(), q3(), q4(), q5(), q6(), q7(), q8(), q9(), ...module3SectionQuestions()]),
  },
  {
    id: 4, title: "Isometric Projection", short: "Isometric", icon: "⬡",
    blurb: "Isometric scale, plane laminae, four-centre ellipses, prisms, pyramids, spheres, frustums & composite solids (14 problems).",
    questions: wrap(4, module4Questions()),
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
export const difficulty = (q: QItem) => (q.steps.length < 12 ? "Easy" : q.steps.length < 28 ? "Medium" : "Hard");
export const minutes = (q: QItem) => Math.max(3, Math.round(q.steps.length * 0.35));
