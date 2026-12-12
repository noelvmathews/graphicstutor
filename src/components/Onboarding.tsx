import { useState } from "react";
import { ArrowRight, Flame, Sparkles, Target, X } from "lucide-react";
import { BRAND } from "../brand";
import { actions } from "../state/store";

const GOALS = [
  { xp: 20, name: "Casual", sub: "≈ 1 short question" },
  { xp: 50, name: "Regular", sub: "≈ 1 full question a day" },
  { xp: 100, name: "Serious", sub: "≈ 2 questions a day" },
];

export default function Onboarding({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState(50);
  const finish = () => { actions.finishOnboarding(name, goal); onDone(); };

  return (
    <div className="modal-back" role="dialog" aria-modal="true">
      <div className="modal">
        <button className="icon-btn close" onClick={onClose} aria-label="Close"><X size={16} /></button>
        <div className="dots">{[0, 1, 2].map((i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>

        {step === 0 && (
          <>
            <div className="overline"><Sparkles size={13} /> WELCOME TO {BRAND}</div>
            <h2>What should we call you?</h2>
            <p className="muted">Your name stays on this device — no account, no sign-up.</p>
            <input className="field" autoFocus placeholder="Your first name" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && setStep(1)} />
            <div className="modal-actions"><button className="btn primary" onClick={() => setStep(1)}>Continue <ArrowRight size={16} /></button></div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="overline"><Target size={13} /> YOUR DAILY GOAL</div>
            <h2>How much will you practise?</h2>
            <p className="muted">Small and steady wins. Hit your goal each day to build a streak.</p>
            <div className="goal-pick">
              {GOALS.map((g) => (
                <button key={g.xp} className={"goal-opt" + (goal === g.xp ? " on" : "")} onClick={() => setGoal(g.xp)}>
                  <b>{g.name}</b><span>{g.xp} XP / day</span><small>{g.sub}</small>
                </button>
              ))}
            </div>
            <div className="modal-actions"><button className="btn ghost" onClick={() => setStep(0)}>Back</button><button className="btn primary" onClick={() => setStep(2)}>Continue <ArrowRight size={16} /></button></div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="overline"><Flame size={13} /> HOW IT WORKS</div>
            <h2>Hi {name.trim() || "there"} — here's the deal.</h2>
            <ul className="how">
              <li><b>1 · Watch</b><span>Every click draws one line, and the camera zooms to it. Read the “why”.</span></li>
              <li><b>2 · Practise</b><span>Switch on Practice mode, try each line on paper first, then check.</span></li>
              <li><b>3 · Earn</b><span>XP for every line, bonus for finishing, quizzes and a daily challenge. Keep your streak alive.</span></li>
            </ul>
            <div className="modal-actions"><button className="btn ghost" onClick={() => setStep(1)}>Back</button><button className="btn primary" onClick={finish}>Start drawing · +20 XP <ArrowRight size={16} /></button></div>
          </>
        )}
      </div>
    </div>
  );
}
