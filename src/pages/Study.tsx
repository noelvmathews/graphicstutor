import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen, Box, Check, ChevronLeft, ChevronRight, Crosshair, Download, Eye, GraduationCap, HelpCircle,
  Image as ImageIcon, Lightbulb, NotebookPen, Pause, Play, RotateCcw, SkipForward, Star,
} from "lucide-react";
import Canvas, { type ZoomMode } from "../components/Canvas";
import Viewer3D from "../components/Viewer3D";
import { byUid, compiledOf, difficulty, minutes, modules } from "../questions";
import { quizzes } from "../data/quizzes";
import { actions, dailyUid, today, useStore } from "../state/store";
import { downloadPng, downloadSvg } from "../engine/export";

type Speed = "slow" | "normal" | "fast";
const DELAY: Record<Speed, number> = { slow: 3600, normal: 2200, fast: 1300 };
type Tab = "idea" | "view3d" | "quiz" | "notes" | "export";

export default function Study({ uid, go }: { uid: string; go: (h: string) => void }) {
  const q = byUid(uid);
  if (!q) return <div className="empty">Question not found. <button className="link-btn" onClick={() => go("#/library")}>Back to the library</button></div>;
  return <StudyInner key={uid} uid={uid} go={go} />;
}

function StudyInner({ uid, go }: { uid: string; go: (h: string) => void }) {
  const q = byUid(uid)!;
  const cp = useMemo(() => compiledOf(q), [q]);
  const st = useStore();
  const p = st.progress[uid];
  const mod = modules.find((m) => m.id === q.module)!;
  const idx = mod.questions.findIndex((x) => x.uid === uid);
  const prevQ = mod.questions[idx - 1], nextQ = mod.questions[idx + 1];
  const total = q.steps.length;

  const [step, setStep] = useState(0);
  const [follow, setFollow] = useState(true);
  const [zoomMode, setZoomMode] = useState<ZoomMode>("medium");
  const [grid, setGrid] = useState(true);
  const [ghost, setGhost] = useState(false);
  const [practice, setPractice] = useState(false);
  const [hint, setHint] = useState(false);
  const [revealAll, setRevealAll] = useState(false);
  const [speed, setSpeed] = useState<Speed>("normal");
  const [playing, setPlaying] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [tab, setTab] = useState<Tab>("idea");
  const bench = useRef<HTMLDivElement>(null);
  const lastAct = useRef(Date.now());

  const cur = step > 0 ? q.steps[step - 1] : null;
  const shown = practice ? q.steps[step] ?? null : cur;
  const stageNow = cur ? cur.stage : -1;
  const finished = step >= total;
  const showAnswer = !practice || revealAll || finished;
  const isDaily = dailyUid() === uid && !st.dailyDone[today()];

  const jump = useCallback((n: number) => setStep(Math.max(0, Math.min(total, n))), [total]);
  const next = useCallback(() => setStep((s) => Math.min(total, s + 1)), [total]);
  const prev = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const togglePlay = useCallback(() => { if (!playing && step >= total) setStep(0); setPlaying((x) => !x); }, [playing, step, total]);
  const toggleFs = useCallback(() => { if (document.fullscreenElement) void document.exitFullscreen(); else void bench.current?.requestFullscreen?.(); }, []);

  useEffect(() => { setHint(false); lastAct.current = Date.now(); }, [step]);
  useEffect(() => { if (step > 0) actions.visitStep(uid, step, total, practice); }, [step]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setStep((s) => Math.min(total, s + 1)), DELAY[speed]);
    return () => clearInterval(id);
  }, [playing, speed, total]);
  useEffect(() => { if (playing && step >= total) setPlaying(false); }, [playing, step, total]);
  useEffect(() => {
    const f = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);
  // study-time tracker: counts only while the tab is visible and the student is active
  useEffect(() => {
    const act = () => { lastAct.current = Date.now(); };
    window.addEventListener("pointerdown", act); window.addEventListener("keydown", act);
    const id = setInterval(() => { if (document.visibilityState === "visible" && Date.now() - lastAct.current < 90000) actions.addTime(uid, 15); }, 15000);
    return () => { clearInterval(id); window.removeEventListener("pointerdown", act); window.removeEventListener("keydown", act); };
  }, [uid]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.matches("input,select,textarea")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === " ") { e.preventDefault(); togglePlay(); }
      else if (e.key === "Home") jump(0);
      else if (e.key === "End") jump(total);
      else if (e.key.toLowerCase() === "g") setGrid((g) => !g);
      else if (e.key.toLowerCase() === "f") toggleFs();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, togglePlay, jump, total, toggleFs]);

  const stageRange = q.stages.map((_, i) => {
    const first = q.steps.findIndex((s) => s.stage === i) + 1;
    let last = first;
    q.steps.forEach((s, k) => { if (s.stage === i) last = k + 1; });
    return { first, last };
  });
  const showStage = shown ? q.stages[shown.stage] : null;
  const maxStep = p?.max ?? 0;
  const file = `orthos-m${q.module}-q${q.num}`;

  return (
    <div className="study">
      <div className="crumbs">
        <button className="link-btn" onClick={() => go("#/library")}><ChevronLeft size={15} /> Library</button>
        <span>/</span><span>Module {q.module}</span><span>/</span><b>Question {q.num}</b>
        <div className="crumb-end">
          {isDaily && <span className="chip daily">⚡ Daily challenge · +40 XP</span>}
          <span className="chip">{difficulty(q)}</span><span className="chip">≈ {minutes(q)} min</span>
          <button className={"icon-btn" + (p?.fav ? " fav" : "")} onClick={() => actions.toggleFav(uid)} aria-label="Star this question" title="Star this question"><Star size={16} fill={p?.fav ? "currentColor" : "none"} /></button>
        </div>
      </div>

      <header className="top">
        <div>
          <div className="crumb">{mod.title.toUpperCase()} <span>/</span> QUESTION {q.num}</div>
          <h1>{q.name}</h1>
        </div>
        <span className="family">{q.family}</span>
      </header>

      <section className="problem">
        <div className="problem-no">{q.num}</div>
        <div>
          <div className="overline">THE QUESTION</div>
          <p className="problem-text">{q.text}</p>
          {practice && !showAnswer ? (
            <button className="link-btn" onClick={() => setRevealAll(true)}><Lightbulb size={15} /> Reveal the key idea &amp; final answer</button>
          ) : (
            <details className="twist" open={!practice}><summary><Lightbulb size={15} /> Key idea before you draw</summary><p>{q.twist}</p></details>
          )}
        </div>
      </section>

      <div className={"bench" + (isFs ? " fs" : "")} ref={bench}>
        <Canvas compiled={cp} resetKey={q.module * 100 + q.num} step={step} follow={follow} zoomMode={zoomMode} grid={grid} ghost={ghost && !practice}
          isFullscreen={isFs} onFullscreen={toggleFs} onGrid={() => setGrid((g) => !g)} title={`M${q.module} · Q${q.num} · STEP ${step} / ${total}`} />

        <div className="panel">
          <div className="panel-head">
            <div className="overline">{practice ? "PRACTICE · TRY IT ON PAPER FIRST" : "GUIDED CONSTRUCTION"}</div>
            <span className="count">{step}/{total}</span>
          </div>
          <div className="track"><i style={{ width: (step / total) * 100 + "%" }} /></div>

          <div className="now">
            {practice && !hint && !finished ? (
              <>
                <div className="stage-chip">NEXT LINE</div>
                <h3>What would you draw next?</h3>
                <p className="why">Think it through (or draw it on paper), then ask for a hint — or press <b>Next line</b> to see it drawn.</p>
                <button className="link-btn" onClick={() => setHint(true)}><Lightbulb size={15} /> Show hint</button>
              </>
            ) : shown && showStage ? (
              <>
                <div className="stage-chip">STAGE {shown.stage + 1} / {q.stages.length} · {showStage.title.toUpperCase()}</div>
                <h3>{shown.title}</h3>
                {shown.note && <p className="why note">{shown.note}</p>}
                <p className="why"><b>Why? </b>{showStage.why}</p>
              </>
            ) : finished ? (
              <>
                <div className="stage-chip done">COMPLETE</div>
                <h3>Every line is drawn.</h3>
                <p className="why">{q.answer}</p>
              </>
            ) : (
              <>
                <div className="stage-chip">READY</div>
                <h3>Begin with the reference line</h3>
                <p className="why">The first click draws the reference line XY. Earn 1 XP for each new line, +30 XP for finishing{practice ? "" : ", and +25 XP more in Practice mode"}.</p>
              </>
            )}
          </div>

          <div className="controls">
            <button className="ctl" onClick={() => jump(0)} title="Start again (Home)" aria-label="Restart"><RotateCcw size={17} /></button>
            <button className="ctl" onClick={prev} disabled={step === 0} title="Previous line (←)" aria-label="Previous line"><ChevronLeft size={19} /></button>
            <button className="ctl play" onClick={togglePlay} title="Play / pause (Space)" aria-label="Play or pause">{playing ? <Pause size={18} /> : <Play size={18} />}</button>
            <button className="ctl primary" onClick={next} disabled={finished} title="Next line (→)" aria-label="Next line">Next line <ChevronRight size={18} /></button>
            <button className="ctl" onClick={() => jump(total)} title="Show the complete drawing (End)" aria-label="Complete drawing"><SkipForward size={17} /></button>
          </div>

          <div className="stages">
            {q.stages.map((s, i) => {
              const r = stageRange[i];
              const state = step >= r.last ? "done" : stageNow === i ? "active" : "";
              return (
                <button key={i} className={"stage " + state} onClick={() => jump(r.first)} title={s.title}>
                  <span className="st-n">{state === "done" ? <Check size={12} /> : i + 1}</span>
                  <span className="st-t">{s.title}</span><span className="st-c">{r.last - r.first + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="all-steps-box">
            <div className="panel-head">
              <div className="overline">ALL STEP-BY-STEP DETAILS ({total})</div>
              <button className="link-btn" onClick={() => jump(finished ? 0 : total)}>{finished ? "Reset" : "Show all"}</button>
            </div>
            <div className="all-steps-list">
              {q.steps.map((stItem, idxStep) => {
                const nStep = idxStep + 1;
                const isCur = step === nStep;
                const isDone = step > nStep;
                return (
                  <button key={nStep} className={"step-row" + (isCur ? " active" : isDone ? " done" : "")} onClick={() => jump(nStep)}>
                    <span className="sr-n">{nStep}</span>
                    <span>
                      <b>{stItem.title}</b>
                      {stItem.note && <small>{stItem.note}</small>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="opts">
            <button className={"opt" + (follow ? " on" : "")} onClick={() => setFollow((f) => !f)}><Crosshair size={14} /> Zoom to each new line</button>
            {follow && (
              <div className="seg" role="group" aria-label="Zoom level">
                {(["close", "medium", "wide"] as ZoomMode[]).map((m) => <button key={m} className={zoomMode === m ? "on" : ""} onClick={() => setZoomMode(m)}>{m}</button>)}
              </div>
            )}
            <button className={"opt" + (ghost && !practice ? " on" : "")} onClick={() => setGhost((g) => !g)} disabled={practice}><Eye size={14} /> Faint finished drawing</button>
            <button className={"opt" + (practice ? " on" : "")} onClick={() => { setPractice((x) => !x); setRevealAll(false); }}><GraduationCap size={14} /> Practice mode · +25 XP</button>
            <label className="speed">Auto-play pace
              <select value={speed} onChange={(e) => setSpeed(e.target.value as Speed)}><option value="slow">Slow</option><option value="normal">Normal</option><option value="fast">Quick</option></select>
            </label>
          </div>
        </div>
      </div>

      <div className="tabs" role="tablist">
        {([["idea", "Answer & numbers", BookOpen], ["view3d", "3D View", Box], ["quiz", "Quick quiz · +10 XP each", HelpCircle], ["notes", "My notes", NotebookPen], ["export", "Download", Download]] as const).map(([id, label, Icon]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={"tab" + (tab === id ? " on" : "")} onClick={() => setTab(id)}><Icon size={15} /> {label}</button>
        ))}
      </div>

      <section className="tabpane">
        {tab === "idea" && (showAnswer ? (
          <div className="answer">
            <div className="answer-main"><div className="overline">THE FINAL ANSWER</div><p>{q.answer}</p></div>
            <div className="facts">{q.facts.map((f) => <div className="fact" key={f.label}><small>{f.label}</small><b>{f.value}</b></div>)}</div>
          </div>
        ) : <p className="muted">Practice mode is on — finish the construction (or reveal the answer above) to see the final numbers.</p>)}
        {tab === "view3d" && <Viewer3D q={q} />}
        {tab === "quiz" && <Quiz uid={uid} />}
        {tab === "notes" && <Notes uid={uid} initial={p?.note ?? ""} />}
        {tab === "export" && (
          <div className="export">
            <p className="muted">Download the finished drawing at 1:1 scale — handy for revision, or to compare with your own sheet.</p>
            <div className="row">
              <button className="btn primary" onClick={() => downloadSvg(cp, `${q.name} · M${q.module} Q${q.num}`, file)}><Download size={16} /> SVG (vector)</button>
              <button className="btn" onClick={() => downloadPng(cp, `${q.name} · M${q.module} Q${q.num}`, file)}><ImageIcon size={16} /> PNG image</button>
              <button className="btn ghost" onClick={() => window.print()}>Print this page</button>
            </div>
          </div>
        )}
      </section>

      <div className="qnav">
        {prevQ ? <button className="btn" onClick={() => go(`#/study/${prevQ.uid}`)}><ChevronLeft size={16} /> Q{prevQ.num} · {prevQ.name}</button> : <span />}
        <span className="muted tiny">{maxStep > 0 ? `Furthest line reached: ${maxStep}/${total}` : "Not started"} · ← → step · Space play · F fullscreen · G grid</span>
        {nextQ ? <button className="btn primary" onClick={() => go(`#/study/${nextQ.uid}`)}>Q{nextQ.num} · {nextQ.name} <ChevronRight size={16} /></button> : <span />}
      </div>
    </div>
  );
}

function Quiz({ uid }: { uid: string }) {
  const list = quizzes[uid] ?? [];
  const st = useStore();
  const [picked, setPicked] = useState<Record<number, number>>({});
  if (!list.length) return <p className="muted">No quiz for this question yet.</p>;
  return (
    <div className="quiz">
      {list.map((m, i) => {
        const pi = picked[i];
        const earned = st.progress[uid]?.quiz[i];
        return (
          <div className="mcq" key={i}>
            <b>{i + 1}. {m.q}</b>
            <div className="opts-col">
              {m.options.map((o, k) => {
                const cls = pi === undefined ? "" : k === m.answer ? " right" : k === pi ? " wrong" : "";
                return <button key={k} className={"mcq-opt" + cls} disabled={pi !== undefined} onClick={() => { setPicked((x) => ({ ...x, [i]: k })); actions.answerQuiz(uid, i, k === m.answer); }}>{o}</button>;
              })}
            </div>
            {pi !== undefined && <p className={"why-line " + (pi === m.answer ? "ok" : "no")}>{pi === m.answer ? "Correct. " : "Not quite. "}{m.why}</p>}
            {pi === undefined && earned !== undefined && <p className="muted tiny">{earned ? "✓ You answered this correctly before." : "Answered before."}</p>}
          </div>
        );
      })}
    </div>
  );
}

function Notes({ uid, initial }: { uid: string; initial: string }) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    if (saved) return;
    const id = setTimeout(() => { actions.setNote(uid, text); setSaved(true); }, 600);
    return () => clearTimeout(id);
  }, [text, saved, uid]);
  return (
    <div>
      <textarea className="field notes" placeholder="Write your own tips, mistakes to avoid, instructor's conventions…" value={text} onChange={(e) => { setText(e.target.value); setSaved(false); }} />
      <p className="muted tiny">{saved ? "Saved on this device." : "Saving…"}</p>
    </div>
  );
}
