import { useSyncExternalStore } from "react";
import { allQuestions, modules } from "../questions";
import { quizzes } from "../data/quizzes";

/* ------------------------------------------------------------------ types */
export interface Prog {
  max: number; // furthest line reached
  seen: number; // lines reached one at a time (what earns XP)
  done: boolean; doneAt?: number; practiced?: boolean;
  quiz: Record<number, boolean>; fav?: boolean; note?: string; sec: number;
}
export interface DayLog { xp: number; sec: number; steps: number; done: number }
export interface State {
  v: 1;
  profile: { name: string; goal: number; onboarded: boolean; theme: "dark" | "light"; calm: boolean; joined: number };
  xp: number; level: number;
  progress: Record<string, Prog>;
  log: Record<string, DayLog>;
  streak: { count: number; best: number; last: string };
  badges: Record<string, number>;
  flags: Record<string, boolean>;
  goalHit: Record<string, boolean>;
  dailyDone: Record<string, boolean>;
  lastUid?: string;
}

const KEY = "orthos-state-v1";
const fresh = (): State => ({
  v: 1,
  profile: { name: "", goal: 50, onboarded: false, theme: "dark", calm: false, joined: Date.now() },
  xp: 0, level: 1, progress: {}, log: {}, streak: { count: 0, best: 0, last: "" },
  badges: {}, flags: {}, goalHit: {}, dailyDone: {},
});

/* ------------------------------------------------------------------ dates */
const pad = (n: number) => String(n).padStart(2, "0");
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => dayKey();
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };

/* ----------------------------------------------------------------- levels */
export const TITLES = ["Apprentice", "Line Tracer", "Draftsman", "Projector", "Plotter", "Constructor", "Surveyor", "Architect", "Master Drafter", "Grand Master"];
export function levelInfo(xp: number) {
  const level = Math.floor(Math.sqrt(xp / 50)) + 1;
  const base = 50 * (level - 1) ** 2, next = 50 * level ** 2;
  return { level, base, next, pct: (xp - base) / (next - base), title: TITLES[Math.min(level - 1, TITLES.length - 1)], toNext: next - xp };
}

/* --------------------------------------------------------------- badges */
export interface Badge { id: string; name: string; desc: string; icon: string; test: (s: State) => boolean }
const doneCount = (s: State) => Object.values(s.progress).filter((p) => p.done).length;
const m3 = modules.find((m) => m.id === 3) ?? modules[0];
export const BADGES: Badge[] = [
  { id: "first-line", name: "First Line", desc: "Draw your first line", icon: "✏️", test: (s) => Object.values(s.progress).some((p) => p.seen > 0) },
  { id: "first-done", name: "First Construction", desc: "Complete a question", icon: "📐", test: (s) => doneCount(s) >= 1 },
  { id: "five-done", name: "On a Roll", desc: "Complete 5 questions", icon: "🔥", test: (s) => doneCount(s) >= 5 },
  { id: "module-3", name: "Surface & Section Master", desc: "Complete every Module 3 question", icon: "🧩", test: (s) => !!m3 && m3.questions.length > 0 && m3.questions.every((q) => s.progress[q.uid]?.done) },
  { id: "streak-3", name: "Three in a Row", desc: "3-day streak", icon: "🔥", test: (s) => s.streak.best >= 3 },
  { id: "streak-7", name: "Week of Lines", desc: "7-day streak", icon: "🌟", test: (s) => s.streak.best >= 7 },
  { id: "streak-30", name: "Unstoppable", desc: "30-day streak", icon: "👑", test: (s) => s.streak.best >= 30 },
  { id: "quiz-ace", name: "Quiz Ace", desc: "Answer every quiz question of a problem correctly", icon: "🎯", test: (s) => Object.entries(s.progress).some(([uid, p]) => { const n = quizzes[uid]?.length ?? 0; return n > 0 && Object.values(p.quiz).filter(Boolean).length === n; }) },
  { id: "practitioner", name: "Hands-on", desc: "Finish a question in Practice mode", icon: "🧠", test: (s) => Object.values(s.progress).some((p) => p.practiced) },
  { id: "daily-hero", name: "Daily Hero", desc: "Beat a daily challenge", icon: "⚡", test: (s) => Object.keys(s.dailyDone).length >= 1 },
  { id: "collector", name: "Collector", desc: "Star 3 questions", icon: "⭐", test: (s) => Object.values(s.progress).filter((p) => p.fav).length >= 3 },
  { id: "level-5", name: "Plotter", desc: "Reach level 5", icon: "🏅", test: (s) => s.level >= 5 },
  { id: "xp-1000", name: "1,000 XP", desc: "Earn 1,000 XP", icon: "💎", test: (s) => s.xp >= 1000 },
  { id: "night-owl", name: "Night Owl", desc: "Study after 10 pm", icon: "🦉", test: (s) => !!s.flags.night },
  { id: "early-bird", name: "Early Bird", desc: "Study before 8 am", icon: "🌅", test: (s) => !!s.flags.early },
];

/* ---------------------------------------------------------------- toasts */
export interface Toast { id: number; kind: "xp" | "level" | "badge" | "goal" | "info"; title: string; body?: string }
let toastId = 1;
let toastList: Toast[] = [];
const toastSubs = new Set<() => void>();
export const pushToast = (t: Omit<Toast, "id">) => {
  const toast = { ...t, id: toastId++ };
  toastList = [...toastList, toast].slice(-4);
  toastSubs.forEach((f) => f());
  setTimeout(() => { toastList = toastList.filter((x) => x.id !== toast.id); toastSubs.forEach((f) => f()); }, 4200);
};
export const useToasts = () => useSyncExternalStore((f) => { toastSubs.add(f); return () => { toastSubs.delete(f); }; }, () => toastList);
export const confetti = () => window.dispatchEvent(new CustomEvent("orthos-confetti"));

/* ----------------------------------------------------------------- store */
function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const p = JSON.parse(raw); if (p && p.v === 1) return { ...fresh(), ...p, profile: { ...fresh().profile, ...p.profile } }; }
  } catch { /* ignore */ }
  return fresh();
}
let state: State = load();
const subs = new Set<() => void>();
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ } };
export const getState = () => state;
export const useStore = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => state);

type Pending = Omit<Toast, "id">[];
function commit(fn: (s: State, say: (t: Omit<Toast, "id">) => void, boom: () => void) => void) {
  const s: State = structuredClone(state);
  const pending: Pending = [];
  let party = false;
  fn(s, (t) => pending.push(t), () => { party = true; });
  for (const b of BADGES) if (!s.badges[b.id] && b.test(s)) { s.badges[b.id] = Date.now(); pending.push({ kind: "badge", title: `Badge: ${b.name}`, body: b.desc }); party = true; }
  state = s; persist(); subs.forEach((f) => f());
  pending.forEach(pushToast);
  if (party) confetti();
}

function touch(s: State, say: (t: Omit<Toast, "id">) => void) {
  const d = today();
  if (s.streak.last !== d) {
    s.streak.count = s.streak.last === yesterday() ? s.streak.count + 1 : 1;
    s.streak.best = Math.max(s.streak.best, s.streak.count);
    s.streak.last = d;
    if (s.streak.count > 1) say({ kind: "info", title: `🔥 ${s.streak.count}-day streak`, body: "Keep it going tomorrow." });
  }
  s.log[d] ||= { xp: 0, sec: 0, steps: 0, done: 0 };
  const h = new Date().getHours();
  if (h >= 22 || h < 4) s.flags.night = true;
  if (h >= 5 && h < 8) s.flags.early = true;
}

function addXp(s: State, n: number, why: string, say: (t: Omit<Toast, "id">) => void, boom: () => void, silent = false) {
  touch(s, say);
  const d = today();
  s.xp += n; s.log[d].xp += n;
  if (!silent) say({ kind: "xp", title: `+${n} XP`, body: why });
  const lv = levelInfo(s.xp).level;
  if (lv > s.level) { s.level = lv; say({ kind: "level", title: `Level ${lv} — ${levelInfo(s.xp).title}`, body: "You levelled up!" }); boom(); }
  if (!s.goalHit[d] && s.log[d].xp >= s.profile.goal) {
    s.goalHit[d] = true; s.xp += 10; s.log[d].xp += 10;
    say({ kind: "goal", title: "Daily goal reached", body: "+10 XP bonus" }); boom();
  }
}

const prog = (s: State, uid: string): Prog => (s.progress[uid] ||= { max: 0, seen: 0, done: false, quiz: {}, sec: 0 });

/* ---------------------------------------------------------- daily challenge */
export function dailyUid(day = today()): string {
  const list = allQuestions;
  let h = 0;
  for (const c of day) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return list[h % list.length].uid;
}

/* ---------------------------------------------------------------- actions */
export const actions = {
  setProfile(p: Partial<State["profile"]>) { commit((s) => { s.profile = { ...s.profile, ...p }; }); },

  finishOnboarding(name: string, goal: number) {
    commit((s, say, boom) => {
      s.profile.name = name.trim() || "Drafter"; s.profile.goal = goal; s.profile.onboarded = true;
      addXp(s, 20, "Welcome bonus", say, boom);
    });
  },

  visitStep(uid: string, step: number, total: number, practice: boolean) {
    if (step <= 0) return;
    commit((s, say, boom) => {
      const p = prog(s, uid);
      touch(s, say);
      s.lastUid = uid;
      if (step > p.max) {
        if (step === p.max + 1) { p.seen += 1; addXp(s, 1, "", say, boom, true); s.log[today()].steps += 1; }
        p.max = step;
      }
      if (step === total && !p.done && p.seen >= Math.ceil(total * 0.8)) {
        p.done = true; p.doneAt = Date.now();
        s.log[today()].done += 1;
        addXp(s, 30, "Question complete", say, boom); boom();
        if (practice) { p.practiced = true; addXp(s, 25, "Practice-mode bonus", say, boom); }
        const d = today();
        if (dailyUid(d) === uid && !s.dailyDone[d]) { s.dailyDone[d] = true; addXp(s, 40, "Daily challenge beaten", say, boom); }
      }
    });
  },

  addTime(uid: string, sec: number) {
    commit((s, say) => { touch(s, say); prog(s, uid).sec += sec; s.log[today()].sec += sec; });
  },

  answerQuiz(uid: string, i: number, correct: boolean) {
    commit((s, say, boom) => {
      const p = prog(s, uid);
      if (p.quiz[i] !== undefined) return;
      p.quiz[i] = correct;
      if (correct) addXp(s, 10, "Quiz answer", say, boom); else touch(s, say);
    });
  },

  toggleFav(uid: string) { commit((s) => { const p = prog(s, uid); p.fav = !p.fav; }); },
  setNote(uid: string, note: string) { commit((s) => { prog(s, uid).note = note; }); },

  exportJson: () => JSON.stringify(state, null, 2),
  importJson(text: string): boolean {
    try {
      const p = JSON.parse(text);
      if (!p || p.v !== 1) return false;
      state = { ...fresh(), ...p }; persist(); subs.forEach((f) => f()); return true;
    } catch { return false; }
  },
  resetAll() { state = { ...fresh(), profile: { ...fresh().profile, theme: state.profile.theme } }; persist(); subs.forEach((f) => f()); },
};

/* ---------------------------------------------------------------- helpers */
export const currentStreak = (s: State) => (s.streak.last === today() || s.streak.last === yesterday() ? s.streak.count : 0);
export const todayXp = (s: State) => s.log[today()]?.xp ?? 0;
export const questionsDone = (s: State) => Object.values(s.progress).filter((p) => p.done).length;
export const totalMinutes = (s: State) => Math.round(Object.values(s.log).reduce((a, d) => a + d.sec, 0) / 60);
