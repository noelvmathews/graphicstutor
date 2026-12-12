import { useState } from "react";
import { formulas } from "../data/formulas";

const n = (v: string) => (v === "" ? NaN : Number(v));
const f = (x: number, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : "—");

function Field({ label, v, set }: { label: string; v: string; set: (s: string) => void }) {
  return <label className="calc-f"><span>{label}</span><input type="number" inputMode="decimal" value={v} onChange={(e) => set(e.target.value)} /></label>;
}

function ConeCalc() {
  const [d, setD] = useState("50"), [h, setH] = useState("70");
  const r = n(d) / 2, l = Math.hypot(r, n(h)), th = (r / l) * 360;
  return (
    <div className="card calc"><h3>Cone development</h3>
      <div className="calc-in"><Field label="Base diameter (mm)" v={d} set={setD} /><Field label="Altitude (mm)" v={h} set={setH} /></div>
      <div className="calc-out"><div><small>Slant height l</small><b>{f(l)} mm</b></div><div><small>Sector angle θ</small><b>{f(th)}°</b></div><div><small>Arc length</small><b>{f(Math.PI * n(d))} mm</b></div></div>
    </div>
  );
}
function CylCalc() {
  const [d, setD] = useState("55"), [h, setH] = useState("80");
  return (
    <div className="card calc"><h3>Cylinder development</h3>
      <div className="calc-in"><Field label="Diameter (mm)" v={d} set={setD} /><Field label="Height (mm)" v={h} set={setH} /></div>
      <div className="calc-out"><div><small>Length πD</small><b>{f(Math.PI * n(d))} mm</b></div><div><small>Width</small><b>{f(n(h))} mm</b></div><div><small>Lateral area</small><b>{f(Math.PI * n(d) * n(h), 0)} mm²</b></div></div>
    </div>
  );
}
function PyrCalc() {
  const [sides, setSides] = useState("6"), [s, setS] = useState("25"), [h, setH] = useState("60");
  const R = n(s) / (2 * Math.sin(Math.PI / n(sides)));
  const tl = Math.hypot(R, n(h));
  const phi = (2 * Math.asin(n(s) / (2 * tl)) * 180) / Math.PI;
  return (
    <div className="card calc"><h3>Pyramid true length &amp; net</h3>
      <div className="calc-in"><Field label="Sides of base" v={sides} set={setSides} /><Field label="Base side (mm)" v={s} set={setS} /><Field label="Altitude (mm)" v={h} set={setH} /></div>
      <div className="calc-out"><div><small>Circumradius R</small><b>{f(R)} mm</b></div><div><small>True length TL</small><b>{f(tl)} mm</b></div><div><small>Chord angle at O</small><b>{f(phi)}°</b></div></div>
    </div>
  );
}

export default function Tools() {
  const tags = [...new Set(formulas.map((x) => x.tag))];
  const [tag, setTag] = useState("All");
  return (
    <div className="tools-page">
      <header className="top"><div><div className="crumb">TOOLS</div><h1>Formulas &amp; calculators</h1></div></header>
      <div className="overline">QUICK CALCULATORS — CHECK YOUR NUMBERS BEFORE YOU DRAW</div>
      <div className="calc-grid"><ConeCalc /><CylCalc /><PyrCalc /></div>

      <div className="overline sp">FORMULA SHEET</div>
      <div className="seg wrapseg">{["All", ...tags].map((t) => <button key={t} className={tag === t ? "on" : ""} onClick={() => setTag(t)}>{t}</button>)}</div>
      <div className="formulas">
        {formulas.filter((x) => tag === "All" || x.tag === tag).map((x) => (
          <div className="formula" key={x.title}><span className="chip">{x.tag}</span><h3>{x.title}</h3><code>{x.formula}</code><p className="muted">{x.note}</p></div>
        ))}
      </div>
    </div>
  );
}
