import { useState } from "react";
import { CheckCircle2, Clock, Lock, Search, Star } from "lucide-react";
import Ring from "../components/Ring";
import { difficulty, minutes, modules } from "../questions";
import { dailyUid, today, useStore } from "../state/store";

type Filter = "all" | "todo" | "progress" | "done" | "fav";

export default function Library({ go }: { go: (h: string) => void }) {
  const st = useStore();
  const [mod, setMod] = useState(() => { const saved = Number(localStorage.getItem("orthos-mod")); return modules.some((x) => x.id === saved) ? saved : (modules[0]?.id ?? 1); });
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filter>("all");
  const m = modules.find((x) => x.id === mod) ?? modules[0];
  const daily = dailyUid();

  const pick = (id: number) => { setMod(id); localStorage.setItem("orthos-mod", String(id)); };
  const list = m.questions.filter((it) => {
    const p = st.progress[it.uid];
    const text = `${it.name} ${it.family} ${it.text}`.toLowerCase();
    if (q && !text.includes(q.toLowerCase())) return false;
    if (f === "todo") return !p || p.max === 0;
    if (f === "progress") return !!p && p.max > 0 && !p.done;
    if (f === "done") return !!p?.done;
    if (f === "fav") return !!p?.fav;
    return true;
  });

  return (
    <div className="library">
      <header className="top"><div><div className="crumb">LIBRARY</div><h1>Choose a module, then a question</h1></div></header>

      <div className="mod-select">
        {modules.map((x) => {
          const d = x.questions.filter((it) => st.progress[it.uid]?.done).length;
          return (
            <button key={x.id} className={"mod-tab" + (x.id === mod ? " on" : "")} onClick={() => pick(x.id)}>
              <Ring pct={x.questions.length ? d / x.questions.length : 0} size={46} stroke={5}><span className="ring-n">{x.id}</span></Ring>
              <span><b>{x.short}</b><small>{x.questions.length ? `${d}/${x.questions.length} done` : "Coming soon"}</small></span>
            </button>
          );
        })}
      </div>

      <div className="mod-head"><h2>Module {m.id} · {m.title}</h2><p className="muted">{m.blurb}</p></div>

      {m.questions.length > 0 ? (
        <>
          <div className="filters">
            <label className="search"><Search size={15} /><input placeholder="Search by shape or keyword…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
            <div className="seg">
              {([["all", "All"], ["todo", "Not started"], ["progress", "In progress"], ["done", "Done"], ["fav", "Starred"]] as [Filter, string][]).map(([id, label]) => <button key={id} className={f === id ? "on" : ""} onClick={() => setF(id)}>{label}</button>)}
            </div>
          </div>
          <div className="qgrid">
            {list.map((it) => {
              const p = st.progress[it.uid];
              const pct = p ? Math.min(100, (p.max / it.steps.length) * 100) : 0;
              return (
                <button key={it.uid} className={"qcard" + (p?.done ? " done" : "")} onClick={() => go(`#/study/${it.uid}`)}>
                  <div className="qc-top"><span className="qc-no">{it.num}</span>
                    <span className="qc-chips">
                      {it.uid === daily && !st.dailyDone[today()] && <span className="chip daily">⚡ Daily</span>}
                      {p?.fav && <Star size={14} fill="currentColor" className="fav-ic" />}
                      {p?.done && <CheckCircle2 size={16} className="done-ic" />}
                    </span>
                  </div>
                  <h3>{it.name}</h3>
                  <p className="muted">{it.family}</p>
                  <p className="qc-text">{it.text}</p>
                  <div className="bar thin"><em style={{ width: pct + "%" }} /></div>
                  <div className="qc-foot"><span className={"chip lvl " + difficulty(it).toLowerCase()}>{difficulty(it)}</span><span className="muted tiny"><Clock size={12} /> ≈ {minutes(it)} min · {it.steps.length} lines</span></div>
                </button>
              );
            })}
            {!list.length && <p className="muted">Nothing matches — try another filter.</p>}
          </div>
        </>
      ) : (
        <div className="soon"><Lock size={22} /><h3>{m.soon}</h3><p className="muted">This module's solved questions are being added. In the meantime, Module 3 and the Module 2 pyramid are fully playable.</p><button className="btn" onClick={() => pick(modules[0]?.id ?? 1)}>Go to Module 1</button></div>
      )}
    </div>
  );
}
