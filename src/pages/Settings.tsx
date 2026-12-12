import { useRef, useState } from "react";
import { Download, Trash2, Upload } from "lucide-react";
import { download } from "../engine/export";
import { actions, pushToast, useStore } from "../state/store";

export default function Settings() {
  const st = useStore();
  const file = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(st.profile.name);
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="settings">
      <header className="top"><div><div className="crumb">SETTINGS</div><h1>Make it yours</h1></div></header>

      <div className="card form">
        <label><span>Your name</span><input className="field" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} onBlur={() => actions.setProfile({ name: name.trim() || "Drafter" })} /></label>
        <label><span>Daily goal</span>
          <select className="field" value={st.profile.goal} onChange={(e) => actions.setProfile({ goal: Number(e.target.value) })}>
            <option value={20}>Casual — 20 XP</option><option value={50}>Regular — 50 XP</option><option value={100}>Serious — 100 XP</option><option value={200}>Intense — 200 XP</option>
          </select>
        </label>
        <label className="check"><input type="checkbox" checked={st.profile.theme === "light"} onChange={(e) => actions.setProfile({ theme: e.target.checked ? "light" : "dark" })} /><span>Light theme</span></label>
        <label className="check"><input type="checkbox" checked={st.profile.calm} onChange={(e) => actions.setProfile({ calm: e.target.checked })} /><span>Calm mode — no confetti, minimal animation</span></label>
      </div>

      <div className="card">
        <h3>Back up your progress</h3>
        <p className="muted">Progress lives on this device. Export it to move to a new phone or laptop, or to keep a safety copy.</p>
        <div className="row">
          <button className="btn" onClick={() => download("orthos-progress.json", new Blob([actions.exportJson()], { type: "application/json" }))}><Download size={16} /> Export</button>
          <button className="btn" onClick={() => file.current?.click()}><Upload size={16} /> Import</button>
          <input ref={file} type="file" accept="application/json" hidden onChange={async (e) => {
            const t = await e.target.files?.[0]?.text();
            pushToast(t && actions.importJson(t) ? { kind: "info", title: "Progress imported" } : { kind: "info", title: "That file couldn't be read" });
            e.target.value = "";
          }} />
        </div>
      </div>

      <div className="card danger">
        <h3>Start over</h3>
        <p className="muted">Deletes XP, streaks, badges, notes and progress on this device.</p>
        {confirm ? (
          <div className="row"><button className="btn danger-b" onClick={() => { actions.resetAll(); setConfirm(false); }}><Trash2 size={16} /> Yes, delete everything</button><button className="btn ghost" onClick={() => setConfirm(false)}>Cancel</button></div>
        ) : <button className="btn" onClick={() => setConfirm(true)}><Trash2 size={16} /> Reset progress</button>}
      </div>
    </div>
  );
}
