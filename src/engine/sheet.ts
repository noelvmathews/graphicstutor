import type { Prim, Stage, Step } from "./types";

/** Small builder: declare a stage (with its reasoning), then add one drawing action per click. */
export class Sheet {
  stages: Stage[] = [];
  steps: Step[] = [];
  private cur = -1;

  stage(title: string, why: string) {
    this.cur = this.stages.length;
    this.stages.push({ title, why });
    return this;
  }

  add(title: string, prims: Prim | Prim[], note?: string) {
    this.steps.push({
      stage: this.cur,
      title,
      note,
      prims: Array.isArray(prims) ? prims : [prims],
    });
    return this;
  }
}
