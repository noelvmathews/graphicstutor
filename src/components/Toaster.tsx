import { useEffect, useState } from "react";
import { useToasts } from "../state/store";

export function Toaster() {
  const list = useToasts();
  return (
    <div className="toaster" aria-live="polite">
      {list.map((t) => (
        <div key={t.id} className={"toast " + t.kind}>
          <b>{t.title}</b>{t.body && <span>{t.body}</span>}
        </div>
      ))}
    </div>
  );
}

const COLORS = ["#99B898", "#FECEA8", "#FF847C", "#E84A5F", "#ECEBE4"];
export function Confetti() {
  const [bits, setBits] = useState<{ id: number; x: number; c: string; d: number; r: number; w: number }[]>([]);
  useEffect(() => {
    let n = 0;
    const on = () => {
      if (document.body.classList.contains("calm")) return;
      const batch = Array.from({ length: 36 }, () => ({ id: n++, x: Math.random() * 100, c: COLORS[Math.floor(Math.random() * COLORS.length)], d: 1.6 + Math.random() * 1.4, r: Math.random() * 360, w: 6 + Math.random() * 6 }));
      setBits((b) => [...b, ...batch]);
      setTimeout(() => setBits((b) => b.filter((x) => !batch.includes(x))), 3400);
    };
    window.addEventListener("orthos-confetti", on);
    return () => window.removeEventListener("orthos-confetti", on);
  }, []);
  return (
    <div className="confetti" aria-hidden>
      {bits.map((b) => <i key={b.id} style={{ left: b.x + "%", background: b.c, animationDuration: b.d + "s", transform: `rotate(${b.r}deg)`, width: b.w, height: b.w * 0.5 }} />)}
    </div>
  );
}
