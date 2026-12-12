import { useCallback, useEffect, useState } from "react";
import { BarChart3, BookOpen, Calculator, Flame, Home as HomeIcon, Menu, Moon, Settings as Cog, Sun, X } from "lucide-react";
import { BRAND, BRAND_SUB } from "./brand";
import { Confetti, Toaster } from "./components/Toaster";
import Onboarding from "./components/Onboarding";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Study from "./pages/Study";
import Tools from "./pages/Tools";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";
import { actions, currentStreak, levelInfo, useStore } from "./state/store";

function useHash() {
  const [h, setH] = useState(() => location.hash || "#/");
  useEffect(() => {
    const f = () => { setH(location.hash || "#/"); window.scrollTo({ top: 0 }); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  const go = useCallback((x: string) => { if (location.hash === x) window.scrollTo({ top: 0 }); else location.hash = x; }, []);
  return [h, go] as const;
}

const NAV = [
  { id: "home", label: "Home", href: "#/", icon: HomeIcon },
  { id: "library", label: "Library", href: "#/library", icon: BookOpen },
  { id: "tools", label: "Tools", href: "#/tools", icon: Calculator },
  { id: "progress", label: "Progress", href: "#/progress", icon: BarChart3 },
  { id: "settings", label: "Settings", href: "#/settings", icon: Cog },
];

export default function App() {
  const [hash, go] = useHash();
  const st = useStore();
  const [menu, setMenu] = useState(false);
  const [onboard, setOnboard] = useState(false);
  const li = levelInfo(st.xp);
  const streak = currentStreak(st);

  useEffect(() => {
    document.body.classList.toggle("light", st.profile.theme === "light");
    document.body.classList.toggle("calm", st.profile.calm);
  }, [st.profile.theme, st.profile.calm]);
  useEffect(() => { setMenu(false); }, [hash]);

  const [, route, arg] = hash.replace(/^#/, "").split("/");
  const page = route === "study" ? "library" : route || "home";

  let view: React.ReactNode;
  if (route === "study" && arg) view = <Study uid={arg} go={go} />;
  else if (route === "library") view = <Library go={go} />;
  else if (route === "tools") view = <Tools />;
  else if (route === "progress") view = <Progress />;
  else if (route === "settings") view = <Settings />;
  else view = <Home go={go} onStart={() => setOnboard(true)} />;

  return (
    <div className="app">
      <aside className={"sidebar" + (menu ? " open" : "")}>
        <a className="brand" href="#/"><div className="mark">O<span>/</span></div><div><b>{BRAND}</b><small>{BRAND_SUB}</small></div></a>
        <nav>
          {NAV.map((n) => { const I = n.icon; return <a key={n.id} href={n.href} className={"nav" + (page === n.id ? " active" : "")}><I size={18} /> {n.label}</a>; })}
        </nav>
        <div className="side-card">
          <div className="sc-row"><span className="lvl-badge">{li.level}</span><div><b>{li.title}</b><small>{st.xp} XP</small></div></div>
          <div className="bar"><i style={{ width: li.pct * 100 + "%" }} /></div>
          <div className="sc-row streak"><Flame size={16} /><span>{streak}-day streak</span></div>
        </div>
        <button className="icon-btn theme-btn" onClick={() => actions.setProfile({ theme: st.profile.theme === "light" ? "dark" : "light" })} aria-label="Toggle theme">{st.profile.theme === "light" ? <Moon size={16} /> : <Sun size={16} />}</button>
      </aside>
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}

      <main className="main">
        <div className="mobilebar">
          <button className="icon-btn" onClick={() => setMenu((m) => !m)} aria-label="Menu">{menu ? <X size={20} /> : <Menu size={20} />}</button>
          <b>{BRAND}</b>
          <span className="pill"><Flame size={14} /> {streak} · {st.xp} XP</span>
        </div>
        {view}
        <footer className="foot">{BRAND} <span>—</span> every drawing is computed from its dimensions, line by line. Always check key numbers against your own working and your instructor's conventions.</footer>
      </main>

      {onboard && <Onboarding onClose={() => setOnboard(false)} onDone={() => { setOnboard(false); go("#/library"); }} />}
      <Toaster /><Confetti />
    </div>
  );
}
