import { ArrowRight, BookOpen, Brain, Download, Flame, GraduationCap, Layers, Play, Trophy, Zap } from "lucide-react";
import Ring from "../components/Ring";
import { BRAND, TAGLINE } from "../brand";
import { allQuestions, byUid, difficulty, modules } from "../questions";
import { BADGES, currentStreak, dailyUid, levelInfo, questionsDone, today, todayXp, useStore } from "../state/store";

const TIPS = [
  "Keep construction lines light and thin; make the final outline dark and thick.",
  "Label every point as you draw it — it is the first thing examiners check.",
  "A line parallel to the VP shows true length in the front view. Look for it first.",
  "For developments, always write down the stretch-out length before you draw anything.",
  "Slant height (cone) ≠ altitude. The sector radius is the slant height.",
  "Hidden edges are dashed. Decide visible vs hidden at the very end, view by view.",
  "Use a sharp 2H pencil for projectors and HB for the final lines.",
  "When a cut is involved, divide the base into 8 or 12 equal parts — more parts, smoother curve.",
];

function HeroArt() {
  const L = (d: string, i: number, cls = "") => <path key={i} d={d} pathLength={1} className={"hero-line " + cls} style={{ animationDelay: `${i * 0.55}s` }} />;
  return (
    <svg className="hero-art" viewBox="0 0 460 300" aria-hidden>
      {L("M20 150H440", 0, "ref")}
      {L("M70 150 110 40 150 150", 1)}
      {L("M110 40V150", 2, "axis")}
      {L("M110 175a40 40 0 1 0 .01 0Z", 3)}
      {L("M260 150 391 242", 4, "res")}
      {L("M391 242A160 160 0 0 0 391 58", 5, "res")}
      {L("M391 58 260 150", 6, "res")}
      <g className="hero-labels"><text x="104" y="32">o′</text><text x="52" y="168">a′</text><text x="152" y="168">c′</text><text x="250" y="150" textAnchor="end">O</text><text x="398" y="252">A</text><text x="398" y="56">B</text></g>
    </svg>
  );
}

export default function Home({ go, onStart }: { go: (h: string) => void; onStart: () => void }) {
  const st = useStore();
  const li = levelInfo(st.xp);
  const done = questionsDone(st);
  const streak = currentStreak(st);
  const tx = todayXp(st);
  const goalPct = tx / st.profile.goal;
  const last = byUid(st.lastUid);
  const lastProg = last ? st.progress[last.uid] : undefined;
  const daily = byUid(dailyUid());
  const dailyDone = !!st.dailyDone[today()];
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const totalQ = allQuestions.length;
  const earned = BADGES.filter((b) => st.badges[b.id]).sort((a, b) => st.badges[b.id] - st.badges[a.id]);
  const nextBadge = BADGES.find((b) => !st.badges[b.id]);

  /* ---------------- first visit: landing page ---------------- */
  if (!st.profile.onboarded) {
    return (
      <div className="landing">
        <section className="hero">
          <div className="hero-copy">
            <div className="overline">{BRAND} · ENGINEERING GRAPHICS</div>
            <h1>Don't memorise the answer.<br /><em>Watch it being drawn.</em></h1>
            <p>{TAGLINE} Every question from your course, constructed one line at a time — with the camera following the pencil and a reason for every line.</p>
            <div className="hero-cta">
              <button className="btn primary big" onClick={onStart}>Start free <ArrowRight size={18} /></button>
              <button className="btn big" onClick={() => go("#/library")}>Browse questions</button>
            </div>
            <div className="hero-stats"><span><b>{totalQ}</b> solved questions</span><span><b>{allQuestions.reduce((a, q) => a + q.steps.length, 0)}</b> guided lines</span><span><b>0</b> sign-ups</span></div>
          </div>
          <div className="hero-visual"><HeroArt /><span className="hero-cap">LIVE CONSTRUCTION · CONE &amp; ITS DEVELOPMENT</span></div>
        </section>

        <section className="band">
          <div className="overline">WHY IT STICKS</div>
          <h2>Built for how drawing is actually learnt</h2>
          <div className="features">
            {[
              [Play, "One line per click", "Each step draws a single line and the camera glides to it — you never lose your place."],
              [Brain, "A reason for every stage", "Not just what to draw, but why: true lengths, projectors, stretch-out lines."],
              [GraduationCap, "Practice mode", "Hide the answer, draw on paper first, ask for a hint only when you're stuck."],
              [Zap, "XP, levels & streaks", "Earn XP for every line, beat the daily challenge, collect badges, keep your streak."],
              [Layers, "Quick quizzes", "Two-minute concept checks catch the classic mistakes before the exam does."],
              [Download, "Yours to keep", "Download any finished drawing as SVG or PNG. Works offline once installed."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Play;
              return <div className="feature" key={t as string}><div className="f-icon"><I size={20} /></div><b>{t as string}</b><p>{d as string}</p></div>;
            })}
          </div>
        </section>

        <section className="band">
          <div className="overline">MODULES</div>
          <h2>Pick up where your syllabus is</h2>
          <div className="mod-cards">
            {modules.map((m) => (
              <button key={m.id} className="mod-card" onClick={() => go("#/library")}>
                <span className="mod-ic">{m.icon}</span>
                <b>Module {m.id}</b><h3>{m.title}</h3><p>{m.blurb}</p>
                <span className="chip">{m.questions.length ? `${m.questions.length} question${m.questions.length > 1 ? "s" : ""}` : m.soon}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <h2>Ready for your first construction?</h2>
          <p>Takes 10 seconds to set up. No account, no email — progress is saved on your device.</p>
          <button className="btn primary big" onClick={onStart}>Start free <ArrowRight size={18} /></button>
        </section>
      </div>
    );
  }

  /* ---------------- returning student: dashboard ---------------- */
  return (
    <div className="dash">
      <header className="greet">
        <div>
          <div className="overline">{new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }).toUpperCase()}</div>
          <h1>Welcome back, {st.profile.name}.</h1>
          <p className="muted">{streak > 0 ? `You're on a ${streak}-day streak — ` : "Start a streak today — "}{tx >= st.profile.goal ? "daily goal done. Anything more is a bonus." : `${st.profile.goal - tx} XP to your daily goal.`}</p>
        </div>
        <button className="btn primary" onClick={() => go(last ? `#/study/${last.uid}` : "#/library")}>{last ? "Continue drawing" : "Start your first question"} <ArrowRight size={16} /></button>
      </header>

      <div className="stat-row">
        <div className="stat"><small>LEVEL {li.level}</small><b>{li.title}</b><div className="bar"><i style={{ width: li.pct * 100 + "%" }} /></div><span>{st.xp} XP · {li.toNext} to level {li.level + 1}</span></div>
        <div className="stat flame"><small>STREAK</small><b><Flame size={22} /> {streak} <em>day{streak === 1 ? "" : "s"}</em></b><span>Best: {st.streak.best} · {streak > 0 && st.streak.last !== today() ? "study today to keep it" : streak > 0 ? "kept for today ✓" : "begin one now"}</span></div>
        <div className="stat ringstat"><Ring pct={goalPct} size={70}><b>{Math.min(100, Math.round(goalPct * 100))}%</b></Ring><div><small>TODAY'S GOAL</small><b>{tx} / {st.profile.goal} XP</b><span>{tx >= st.profile.goal ? "Goal reached 🎉" : "Keep going"}</span></div></div>
        <div className="stat"><small>COMPLETED</small><b>{done} <em>/ {totalQ}</em></b><div className="bar"><i style={{ width: (done / totalQ) * 100 + "%" }} /></div><span>{BADGES.filter((b) => st.badges[b.id]).length} / {BADGES.length} badges</span></div>
      </div>

      <div className="two">
        <div className="card">
          <div className="overline"><Play size={12} /> CONTINUE</div>
          {last ? (
            <>
              <h3>{last.name}</h3>
              <p className="muted">Module {last.module} · Question {last.num} · {difficulty(last)}</p>
              <div className="bar"><i style={{ width: ((lastProg?.max ?? 0) / last.steps.length) * 100 + "%" }} /></div>
              <p className="muted tiny">{lastProg?.done ? "Completed — replay it in Practice mode for +25 XP" : `Line ${lastProg?.max ?? 0} of ${last.steps.length}`}</p>
              <button className="btn" onClick={() => go(`#/study/${last.uid}`)}>{lastProg?.done ? "Replay" : "Resume"} <ArrowRight size={15} /></button>
            </>
          ) : (<><h3>Nothing started yet</h3><p className="muted">Start with Line PQ inclined to both HP and VP.</p><button className="btn" onClick={() => go("#/study/m1-1")}>Try Question 1 <ArrowRight size={15} /></button></>)}
        </div>

        <div className={"card daily" + (dailyDone ? " done" : "")}>
          <div className="overline"><Zap size={12} /> DAILY CHALLENGE · +40 XP</div>
          {daily && (<>
            <h3>{daily.name}</h3>
            <p className="muted">Module {daily.module} · Question {daily.num} · {difficulty(daily)}</p>
            <p className="muted tiny">{dailyDone ? "Beaten today ✓ — a new one tomorrow." : "Draw it through to the last line today to earn the bonus."}</p>
            <button className="btn primary" onClick={() => go(`#/study/${daily.uid}`)} disabled={dailyDone}>{dailyDone ? "Done for today" : "Take the challenge"} <ArrowRight size={15} /></button>
          </>)}
        </div>
      </div>

      <div className="two">
        <div className="card">
          <div className="overline"><Layers size={12} /> YOUR MODULES</div>
          {modules.map((m) => {
            const d = m.questions.filter((q) => st.progress[q.uid]?.done).length;
            return (
              <button key={m.id} className="mod-row" onClick={() => go("#/library")}>
                <span className="mod-ic sm">{m.icon}</span>
                <span className="grow"><b>Module {m.id} · {m.short}</b><i className="bar thin"><em style={{ width: m.questions.length ? (d / m.questions.length) * 100 + "%" : "0%" }} /></i></span>
                <span className="muted tiny">{m.questions.length ? `${d}/${m.questions.length}` : "soon"}</span>
              </button>
            );
          })}
        </div>
        <div className="card">
          <div className="overline"><Trophy size={12} /> BADGES</div>
          <div className="mini-badges">
            {earned.slice(0, 6).map((b) => <span key={b.id} className="mb" title={b.desc}>{b.icon}<small>{b.name}</small></span>)}
            {!earned.length && <p className="muted">Draw your first line to earn <b>First Line</b>.</p>}
          </div>
          {nextBadge && <p className="muted tiny">Next up: <b>{nextBadge.name}</b> — {nextBadge.desc}</p>}
          <button className="link-btn" onClick={() => go("#/progress")}>All badges &amp; stats →</button>
        </div>
      </div>

      <div className="tip"><BookOpen size={16} /><span><b>Drawing tip.</b> {tip}</span></div>
    </div>
  );
}
