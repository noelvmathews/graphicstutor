import { useMemo, useRef, useState } from "react";
import { RotateCcw, Eye, Box } from "lucide-react";
import type { QItem } from "../questions";

interface Vec3 { x: number; y: number; z: number }
interface Edge3D { a: Vec3; b: Vec3; kind: "main" | "hidden" | "axis" | "cut" | "plane" }
interface Face3D { pts: Vec3[]; fill: string }
interface Label3D { p: Vec3; text: string }

interface Scene3D {
  title: string;
  subtitle: string;
  edges: Edge3D[];
  faces: Face3D[];
  labels: Label3D[];
}

const rad = (d: number) => (d * Math.PI) / 180;

function rotPoint(v: Vec3, yaw: number, pitch: number): { x: number; y: number; z: number } {
  const cy = Math.cos(rad(yaw)), sy = Math.sin(rad(yaw));
  const cp = Math.cos(rad(pitch)), sp = Math.sin(rad(pitch));
  // Rotate around Z (yaw), then around X (pitch)
  const x1 = v.x * cy - v.y * sy;
  const y1 = v.x * sy + v.y * cy;
  const z1 = v.z;
  const x2 = x1;
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  return { x: x2, y: -z2, z: y2 };
}

function buildScene(q: QItem): Scene3D {
  const edges: Edge3D[] = [];
  const faces: Face3D[] = [];
  const labels: Label3D[] = [];

  // Reference planes HP (z=0) & VP (y=0) for Module 1
  if (q.module === 1) {
    const W = 55, H = 50, D = 50;
    // HP plane (z=0)
    faces.push({ pts: [{ x: -W, y: -D, z: 0 }, { x: W, y: -D, z: 0 }, { x: W, y: D, z: 0 }, { x: -W, y: D, z: 0 }], fill: "rgba(153,184,152,0.13)" });
    // VP plane (y=0)
    faces.push({ pts: [{ x: -W, y: 0, z: -H }, { x: W, y: 0, z: -H }, { x: W, y: 0, z: H }, { x: -W, y: 0, z: H }], fill: "rgba(254,206,168,0.13)" });
    edges.push(
      { a: { x: -W, y: 0, z: 0 }, b: { x: W, y: 0, z: 0 }, kind: "axis" },
      { a: { x: -W, y: -D, z: 0 }, b: { x: W, y: -D, z: 0 }, kind: "plane" },
      { a: { x: -W, y: D, z: 0 }, b: { x: W, y: D, z: 0 }, kind: "plane" },
      { a: { x: -W, y: 0, z: -H }, b: { x: W, y: 0, z: -H }, kind: "plane" },
      { a: { x: -W, y: 0, z: H }, b: { x: W, y: 0, z: H }, kind: "plane" }
    );
    labels.push({ p: { x: -W + 4, y: 0, z: 2 }, text: "X" }, { p: { x: W - 4, y: 0, z: 2 }, text: "Y" }, { p: { x: W - 8, y: 0, z: H - 5 }, text: "VP" }, { p: { x: W - 8, y: -D + 6, z: 0 }, text: "HP" });

    if (q.num === 1) {
      // 9 points in 3D space
      const pts: { p: Vec3; name: string }[] = [
        { p: { x: -36, y: -15, z: 20 }, name: "A (Q1)" },
        { p: { x: -24, y: 15, z: 20 }, name: "B (Q2)" },
        { p: { x: -12, y: -15, z: -20 }, name: "C (Q4)" },
        { p: { x: 0, y: 15, z: -20 }, name: "D (Q3)" },
        { p: { x: 10, y: -15, z: 0 }, name: "E" },
        { p: { x: 20, y: 15, z: 0 }, name: "F" },
        { p: { x: 30, y: 0, z: 15 }, name: "G" },
        { p: { x: 40, y: 0, z: -15 }, name: "H" },
        { p: { x: 48, y: 0, z: 0 }, name: "I" },
      ];
      for (const item of pts) {
        edges.push({ a: item.p, b: { x: item.p.x, y: item.p.y, z: 0 }, kind: "hidden" });
        edges.push({ a: item.p, b: { x: item.p.x, y: 0, z: item.p.z }, kind: "hidden" });
        labels.push({ p: item.p, text: item.name });
      }
      return { title: "3D Quadrant Space (HP & VP)", subtitle: "Drag to orbit · see how points sit in Q1–Q4 and project onto HP & VP", edges, faces, labels };
    }

    // General 3D line PQ / AB in space
    let P3: Vec3 = { x: -22, y: -18, z: 15 };
    let Q3: Vec3 = { x: 22, y: -38, z: 40 };
    if (q.num === 17) {
      // Q16: P in VP (y=0), 10 below HP (z=-10), Q in 4th quadrant (y<0, z<0)
      P3 = { x: -12, y: 0, z: -10 };
      Q3 = { x: 10, y: -45.6, z: -43.2 };
    } else if (q.num === 18) {
      // Q17: P in HP (z=0), 15 in front of VP (y=-15)
      P3 = { x: -22, y: -15, z: 0 };
      Q3 = { x: 22, y: -67.9, z: 46.6 };
    } else if (q.num === 11) {
      P3 = { x: -28, y: -25, z: 0 };
      Q3 = { x: 28, y: 0, z: 45 };
    } else if (q.num === 19) {
      P3 = { x: -25, y: -42, z: 0 };
      Q3 = { x: 25, y: 0, z: 32 };
    } else if (q.num === 20) {
      P3 = { x: -22, y: 0, z: 40 };
      Q3 = { x: 22, y: -28, z: 0 };
    }
    const pTop: Vec3 = { x: P3.x, y: P3.y, z: 0 }, qTop: Vec3 = { x: Q3.x, y: Q3.y, z: 0 };
    const pFr: Vec3 = { x: P3.x, y: 0, z: P3.z }, qFr: Vec3 = { x: Q3.x, y: 0, z: Q3.z };
    edges.push(
      { a: P3, b: Q3, kind: "main" },
      { a: pTop, b: qTop, kind: "cut" },
      { a: pFr, b: qFr, kind: "cut" },
      { a: P3, b: pTop, kind: "hidden" }, { a: Q3, b: qTop, kind: "hidden" },
      { a: P3, b: pFr, kind: "hidden" }, { a: Q3, b: qFr, kind: "hidden" }
    );
    labels.push(
      { p: P3, text: "P (3D)" }, { p: Q3, text: "Q (3D)" },
      { p: pTop, text: "p" }, { p: qTop, text: "q" },
      { p: pFr, text: "p′" }, { p: qFr, text: "q′" }
    );
    return { title: "3D Line & Orthographic Projections", subtitle: "True 3D segment PQ (green) with its HP top view (pq) and VP front view (p′q′)", edges, faces, labels };
  }

  // Helper to add regular prism or pyramid in 3D
  const addPrism = (n: number, R: number, H: number, rotDeg = 0, cutZ?: number) => {
    const bot: Vec3[] = Array.from({ length: n }, (_, i) => {
      const a = rad(rotDeg + (360 * i) / n);
      return { x: R * Math.cos(a), y: R * Math.sin(a), z: -H / 2 };
    });
    const top: Vec3[] = bot.map((p) => ({ x: p.x, y: p.y, z: H / 2 }));
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      edges.push({ a: bot[i], b: bot[j], kind: "main" });
      edges.push({ a: top[i], b: top[j], kind: "main" });
      edges.push({ a: bot[i], b: top[i], kind: "main" });
    }
    faces.push({ pts: top, fill: "rgba(153,184,152,0.16)" }, { pts: bot, fill: "rgba(153,184,152,0.10)" });
    if (cutZ !== undefined) {
      const sec: Vec3[] = bot.map((p) => ({ x: p.x * 1.15, y: p.y * 1.15, z: cutZ }));
      faces.push({ pts: sec, fill: "rgba(232,74,95,0.24)" });
      for (let i = 0; i < n; i++) edges.push({ a: sec[i], b: sec[(i + 1) % n], kind: "cut" });
    }
  };

  const addPyramid = (n: number, R: number, H: number, rotDeg = 0, cutFrac?: number) => {
    const bot: Vec3[] = Array.from({ length: n }, (_, i) => {
      const a = rad(rotDeg + (360 * i) / n);
      return { x: R * Math.cos(a), y: R * Math.sin(a), z: -H / 2 };
    });
    const apex: Vec3 = { x: 0, y: 0, z: H / 2 };
    edges.push({ a: { x: 0, y: 0, z: -H / 2 }, b: apex, kind: "axis" });
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      edges.push({ a: bot[i], b: bot[j], kind: "main" });
      edges.push({ a: bot[i], b: apex, kind: "main" });
    }
    faces.push({ pts: bot, fill: "rgba(153,184,152,0.14)" });
    labels.push({ p: apex, text: "O" });
    if (cutFrac !== undefined) {
      const sec: Vec3[] = bot.map((p) => ({
        x: p.x * (1 - cutFrac),
        y: p.y * (1 - cutFrac),
        z: -H / 2 + H * cutFrac,
      }));
      faces.push({ pts: sec, fill: "rgba(232,74,95,0.26)" });
      for (let i = 0; i < n; i++) edges.push({ a: sec[i], b: sec[(i + 1) % n], kind: "cut" });
    }
  };

  const txt = `${q.name} ${q.text}`.toLowerCase();
  const isTrunc = txt.includes("cut") || txt.includes("truncated") || txt.includes("section");
  if (txt.includes("sphere") && txt.includes("cylinder")) {
    addPrism(24, 24, 52, 0);
    addPrism(24, 15, 22, 0);
  } else if (txt.includes("hemisphere")) {
    addPrism(24, 28, 36, 0, 18);
  } else if (txt.includes("funnel")) {
    addPrism(24, 10, 32, 0);
    addPrism(24, 30, 32, 0, 16);
  } else if (txt.includes("co-axial hole")) {
    addPrism(6, 26, 52, 0);
    addPrism(24, 12, 52, 0);
  } else if (txt.includes("cube") && txt.includes("pyramid")) {
    addPrism(4, 32, 42, 45);
    addPyramid(4, 19, 42, 45);
  } else if (txt.includes("hexagonal pyramid")) {
    addPyramid(6, 26, 60, 0, isTrunc ? 0.5 : undefined);
  } else if (txt.includes("pentagonal pyramid")) {
    addPyramid(5, 26, 60, 0, isTrunc ? 0.5 : undefined);
  } else if (txt.includes("triangular pyramid")) {
    addPyramid(3, 28, 56, 0);
  } else if (txt.includes("square pyramid")) {
    addPyramid(4, 28, 60, 45, isTrunc ? 0.55 : undefined);
  } else if (txt.includes("cone")) {
    addPyramid(24, 25, 62, 0, isTrunc ? 0.5 : undefined);
  } else if (txt.includes("hexagonal prism")) {
    addPrism(6, 26, 62, 0, isTrunc ? 0 : undefined);
  } else if (txt.includes("pentagonal prism")) {
    addPrism(5, 24, 65, 0, isTrunc ? 0 : undefined);
  } else if (txt.includes("triangular prism")) {
    addPrism(3, 28, 60, 0);
  } else if (txt.includes("cylinder") || txt.includes("drum")) {
    addPrism(24, 24, 64, 0, isTrunc ? 4 : undefined);
  } else {
    // Cube / rectangular prism
    addPrism(4, 28, 52, 45, isTrunc ? 4 : undefined);
  }

  return {
    title: "Interactive 3D Solid Model",
    subtitle: "Drag anywhere on the 3D viewport to orbit and inspect faces, edges & section planes",
    edges, faces, labels,
  };
}

export default function Viewer3D({ q }: { q: QItem }) {
  const scene = useMemo(() => buildScene(q), [q]);
  const [yaw, setYaw] = useState(-38);
  const [pitch, setPitch] = useState(26);
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, yaw, pitch };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    setYaw(drag.current.yaw + (e.clientX - drag.current.x) * 0.65);
    setPitch(Math.max(-85, Math.min(85, drag.current.pitch + (e.clientY - drag.current.y) * 0.55)));
  };
  const onUp = () => { drag.current = null; };

  const proj = (v: Vec3) => rotPoint(v, yaw, pitch);

  return (
    <div className="viewer3d">
      <div className="v3d-head">
        <div>
          <div className="overline"><Box size={13} /> {scene.title.toUpperCase()}</div>
          <p className="muted tiny">{scene.subtitle}</p>
        </div>
        <div className="row" style={{ marginTop: 0 }}>
          <button className="btn" onClick={() => { setYaw(-38); setPitch(26); }}><RotateCcw size={14} /> Isometric</button>
          <button className="btn" onClick={() => { setYaw(0); setPitch(0); }}><Eye size={14} /> Front (VP)</button>
          <button className="btn" onClick={() => { setYaw(0); setPitch(89); }}><Eye size={14} /> Top (HP)</button>
        </div>
      </div>

      <div className="v3d-stage" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <svg viewBox="-90 -75 180 150" width="100%" height="100%" role="img" aria-label="Interactive 3D solid view">
          {scene.faces.map((f, i) => {
            const pts = f.pts.map(proj).map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
            return <polygon key={i} points={pts} fill={f.fill} stroke="none" />;
          })}
          {scene.edges.map((e, i) => {
            const a = proj(e.a), b = proj(e.b);
            const stroke = e.kind === "main" ? "#99B898" : e.kind === "cut" ? "#FF847C" : e.kind === "axis" ? "#FECEA8" : "#6c8085";
            const w = e.kind === "main" ? 1.5 : e.kind === "cut" ? 1.6 : 0.85;
            const dash = e.kind === "hidden" ? "2.5 2" : e.kind === "axis" ? "5 2 1.2 2" : undefined;
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
          })}
          {scene.labels.map((l, i) => {
            const p = proj(l.p);
            return (
              <text key={i} x={p.x + 2} y={p.y - 2} fontSize="5.2" fill="#ECEBE4" fontFamily="'DM Mono', monospace">
                {l.text}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
