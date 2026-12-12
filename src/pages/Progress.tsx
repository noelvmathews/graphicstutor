import { BADGES, dayKey, levelInfo, questionsDone, totalMinutes, useStore } from "../state/store";
import { allQuestions } from "../questions";

export default function Progress() {
  const st = useStore();
  const li = levelInfo(st.xp);
  // last 14 days
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); return { k: dayKey(d), label: d.toLocaleDateString(undefined, { weekday: "narrow" }), xp: st.log[dayKey(d)]?.xp ?? 0 }; });
  const maxXp = Math.max(30, ...days.map((d) => d.xp));
  // heatmap: 16 weeks, Monday-first columns
  const weeks = 16;
  const end = new Date(); end.setDate(end.getDate() + (6 - ((end.getDay() + 6) % 7)));
  const cells: { k: string; xp: number; future: boolean }[][] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const col = [];
    for (let d = 0; d < 7; d++) { const t = new Date(end); t.setDate(end.getDate() - w * 7 - (6 - d)); col.push({ k: dayKey(t), xp: st.log[dayKey(t)]?.xp ?? 0, future: t > new Date() }); }
    cells.push(col);
  }
  const level = (x: number) => (x === 0 ? 0 : x < 20 ? 1 : x < 50 ? 2 : x < 100 ? 3 : 4);
  const lines = Object.values(st.log).reduce((a, d) => a + d.steps, 0);
  const activeDays = Object.values(st.log).filter((d) => d.xp > 0 || d.steps > 0).length;
  const earned = BADGES.filter((b) => st.badges[b.id]).length;

  return (
    <div className="progress-page">
      <header className="top"><div><div className="crumb">PROGRESS</div><h1>Your practice, in numbers</h1></div></header>
      <div className="stat-row">
        <div className="stat"><small>TOTAL XP</small><b>{st.xp}</b><span>Level {li.level} · {li.title}</span></div>
        <div className="stat"><small>QUESTIONS DONE</small><b>{questionsDone(st)} <em>/ {allQuestions.length}</em></b><span>{lines} lines drawn</span></div>
        <div className="stat"><small>STUDY TIME</small><b>{totalMinutes(st)} <em>min</em></b><span>{activeDays} active days</span></div>
        <div className="stat"><small>BEST STREAK</small><b>{st.streak.best} <em>days</em></b><span>{earned} / {BADGES.length} badges</span></div>
      </div>

      <div className="card">
        <div className="overline">XP — LAST 14 DAYS</div>
        <div className="bars">{days.map((d) => (
          <div key={d.k} className="bcol" title={`${d.k}: ${d.xp} XP`}><div className="bfill"><i style={{ height: (d.xp / maxXp) * 100 + "%" }} /></div><small>{d.label}</small></div>
        ))}</div>
      </div>

      <div className="card">
        <div className="overline">CONSISTENCY — LAST {weeks} WEEKS</div>
        <div className="heat">{cells.map((col, i) => <div key={i} className="hcol">{col.map((c) => <i key={c.k} className={"h" + (c.future ? "x" : level(c.xp))} title={`${c.k}: ${c.xp} XP`} />)}</div>)}</div>
        <div className="heat-legend muted tiny">Less <i className="h0" /><i className="h1" /><i className="h2" /><i className="h3" /><i className="h4" /> More</div>
      </div>

      <div className="card">
        <div className="overline">BADGES</div>
        <div className="badge-grid">
          {BADGES.map((b) => {
            const t = st.badges[b.id];
            return (
              <div key={b.id} className={"badge" + (t ? " on" : "")}>
                <span className="b-ic">{t ? b.icon : "🔒"}</span><b>{b.name}</b><small>{b.desc}</small>
                {t && <em>{new Date(t).toLocaleDateString()}</em>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
