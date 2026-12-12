import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Grid3x3, Maximize2, Minimize2, Scan, ZoomIn, ZoomOut } from "lucide-react";
import type { Box, Compiled, Node } from "../engine/nodes";
import { DIM, INK, LABEL_FONT, PAPER, PEACH, RED, SAGE, STROKE } from "../engine/theme";

export type ZoomMode = "close" | "medium" | "wide";
interface Cam { cx: number; cy: number; w: number }

const MIN_W = { close: 60, medium: 110, wide: 210 } as const;

const fitCam = (b: Box, W: number, H: number): Cam => {
  const bw = b[2] - b[0], bh = b[3] - b[1];
  return { cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, w: Math.max(bw, (bh * W) / H) };
};

/** camera that frames the newest line(s): their box + margin, never tighter than the zoom mode allows */
const focusCam = (b: Box, mode: ZoomMode, W: number, H: number, fitW: number): Cam => {
  const m = 16;
  const bw = b[2] - b[0] + 2 * m, bh = b[3] - b[1] + 2 * m;
  const w = Math.min(Math.max(bw, (bh * W) / H, MIN_W[mode]), fitW);
  return { cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, w };
};

function useSize(ref: React.RefObject<HTMLDivElement | null>) {
  const [s, setS] = useState({ W: 900, H: 560 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      if (r.width > 10 && r.height > 10) setS({ W: r.width, H: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return s;
}

function renderNode(n: Node, j: number, latest: boolean, u: number, delay = 0, after = 0) {
  const late = latest ? { animationDelay: `${after}s` } : undefined;
  if (n.tag === "dot") {
    return <circle key={j} cx={n.x} cy={n.y} r={Math.max(0.8, 2.7 * u)} fill={latest ? RED : INK} className={latest ? "fade" : undefined} style={late} />;
  }
  if (n.tag === "text") {
    const fs = Math.min(7.5, Math.max(3.2, 12.5 * u));
    return (
      <text
        key={j} x={n.x} y={n.y} fontSize={fs} fontFamily={LABEL_FONT}
        fontStyle={n.kind === "dim" ? "normal" : "italic"}
        fontWeight={n.em ? 700 : 400}
        textAnchor={n.anchor}
        dominantBaseline={n.base === "above" ? "auto" : n.base === "below" ? "hanging" : "central"}
        transform={n.rot ? `rotate(${-n.rot} ${n.x} ${n.y})` : undefined}
        fill={n.kind === "dim" ? DIM : latest ? RED : INK}
        stroke={PAPER} strokeWidth={fs * 0.3} paintOrder="stroke" strokeLinejoin="round"
        className={latest ? "fade" : undefined} style={late}
      >
        {n.s}
      </text>
    );
  }
  if (n.kind === "tint") {
    return <path key={j} d={n.d} fill={SAGE} fillOpacity={0.3} stroke="none" className={latest ? "fade" : undefined} style={late} pointerEvents="none" />;
  }
  const st = STROKE[n.kind];
  const col = latest ? RED : st.c;
  const dash = st.dash?.map((v) => v * u).join(" ");
  const sw = (st.w + (latest ? 1 : 0)) * u;
  const pen = latest && !n.arrow;
  const timing = { animationDelay: `${delay}s` };
  const stroke = { d: n.d, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  // dashed lines keep their pattern: a solid "pen" inside a mask uncovers them from start to end
  const maskId = pen && dash ? `pen-${j}` : undefined;
  return (
    <g key={j}>
      {maskId && (
        <mask id={maskId} maskUnits="userSpaceOnUse" x={-5000} y={-5000} width={10000} height={10000}>
          <path {...stroke} stroke="#fff" strokeWidth={(st.w + 9) * u} pathLength={1} className="draw" style={timing} />
        </mask>
      )}
      {pen && <path {...stroke} stroke={PEACH} strokeWidth={(st.w + 7) * u} opacity={0.85} pathLength={1} className="draw" style={timing} />}
      <path
        {...stroke} fill={n.arrow ? col : "none"} stroke={col} strokeWidth={n.arrow ? 0 : sw} strokeDasharray={dash}
        mask={maskId && `url(#${maskId})`}
        pathLength={pen && !dash ? 1 : undefined}
        className={latest ? (n.arrow ? "fade" : dash ? undefined : "draw") : undefined}
        style={n.arrow ? late : pen && !dash ? timing : undefined}
      />
    </g>
  );
}

/** the newest step is drawn one stroke after another; arrows and labels follow the last stroke */
function renderLatest(ns: Node[], u: number) {
  const isStroke = (n: Node) => n.tag === "path" && !n.arrow && n.kind !== "tint";
  const count = ns.filter(isStroke).length;
  const gap = Math.min(0.45, 1.6 / Math.max(1, count - 1));
  const after = count ? (count - 1) * gap + 0.8 : 0;
  let i = 0;
  return ns.map((n, j) => renderNode(n, j, true, u, isStroke(n) ? i++ * gap : 0, after));
}

interface Props {
  compiled: Compiled;
  resetKey: number;
  step: number;
  follow: boolean;
  zoomMode: ZoomMode;
  grid: boolean;
  ghost: boolean;
  isFullscreen: boolean;
  onFullscreen: () => void;
  onGrid: () => void;
  title: string;
}

export default function Canvas({ compiled, resetKey, step, follow, zoomMode, grid, ghost, isFullscreen, onFullscreen, onGrid, title }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const size = useSize(wrap);
  const sizeRef = useRef(size);
  sizeRef.current = size;
  const [cam, setCam] = useState<Cam>({ cx: 0, cy: 0, w: 300 });
  const camRef = useRef(cam);
  camRef.current = cam;
  const raf = useRef(0);

  const fit = useMemo(() => fitCam(compiled.sheet, size.W, size.H), [compiled, size.W, size.H]);
  const fitRef = useRef(fit);
  fitRef.current = fit;

  const go = useCallback((to: Cam, ms: number) => {
    cancelAnimationFrame(raf.current);
    const from = camRef.current;
    if (ms <= 0) { camRef.current = to; setCam(to); return; }
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const next = { cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e, w: from.w * Math.pow(to.w / from.w, e) };
      camRef.current = next;
      setCam(next);
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  const target = useCallback((): Cam => {
    const { W, H } = sizeRef.current;
    return step > 0 && follow ? focusCam(compiled.boxes[step - 1], zoomMode, W, H, fitRef.current.w) : fitRef.current;
  }, [compiled, step, follow, zoomMode]);

  // follow the newest line (animated) — or snap to the whole sheet when the question changes
  const lastKey = useRef<number | null>(null);
  useEffect(() => {
    const fresh = lastKey.current !== resetKey;
    lastKey.current = resetKey;
    if (!fresh && !follow && step > 0) return;
    go(target(), fresh ? 0 : 750);
  }, [step, follow, zoomMode, compiled, resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // snap (no animation) when the box is resized / fullscreen toggles
  useEffect(() => { go(target(), 0); }, [size.W, size.H]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---- manual zoom / pan ---- */
  const zoomAt = useCallback((factor: number, px?: number, py?: number) => {
    cancelAnimationFrame(raf.current);
    const { W, H } = sizeRef.current, c = camRef.current;
    const w2 = Math.min(Math.max(c.w * factor, 12), fitRef.current.w * 2.5);
    const ax = px ?? W / 2, ay = py ?? H / 2;
    const wx = c.cx + ((ax - W / 2) / W) * c.w, wy = c.cy + ((ay - H / 2) / W) * c.w;
    const next = { cx: wx - ((ax - W / 2) / W) * w2, cy: wy - ((ay - H / 2) / W) * w2, w: w2 };
    camRef.current = next;
    setCam(next);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 0.85 : 1.18, e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const onDown = (e: React.PointerEvent) => {
    cancelAnimationFrame(raf.current);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onMove = (e: React.PointerEvent) => {
    const p = ptrs.current.get(e.pointerId);
    if (!p) return;
    const { W } = sizeRef.current;
    if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      const before = Math.hypot(a.x - b.x, a.y - b.y);
      p.x = e.clientX; p.y = e.clientY;
      const [c, d] = [...ptrs.current.values()];
      const after = Math.hypot(c.x - d.x, c.y - d.y);
      const r = wrap.current!.getBoundingClientRect();
      if (before > 0 && after > 0) zoomAt(before / after, (c.x + d.x) / 2 - r.left, (c.y + d.y) / 2 - r.top);
      return;
    }
    const k = camRef.current.w / W;
    const next = { ...camRef.current, cx: camRef.current.cx - (e.clientX - p.x) * k, cy: camRef.current.cy - (e.clientY - p.y) * k };
    p.x = e.clientX; p.y = e.clientY;
    camRef.current = next;
    setCam(next);
  };
  const onUp = (e: React.PointerEvent) => { ptrs.current.delete(e.pointerId); };

  const u = cam.w / size.W;
  const h = cam.w * (size.H / size.W);
  const [sx0, sy0, sx1, sy1] = compiled.sheet;
  const pct = Math.round((fit.w / cam.w) * 100);

  return (
    <div className="canvas">
      <div className="canvas-bar">
        <div className="canvas-tag"><i className="live" /> <b>{title}</b></div>
        <div className="tools">
          <button className="tool" onClick={() => zoomAt(1.25)} title="Zoom out" aria-label="Zoom out"><ZoomOut size={16} /></button>
          <span className="zoom-pct">{pct}%</span>
          <button className="tool" onClick={() => zoomAt(0.8)} title="Zoom in" aria-label="Zoom in"><ZoomIn size={16} /></button>
          <button className="tool" onClick={() => go(fitRef.current, 600)} title="Fit the whole sheet" aria-label="Fit"><Scan size={16} /></button>
          <button className={"tool" + (grid ? " on" : "")} onClick={onGrid} title="Grid (G)" aria-label="Toggle grid"><Grid3x3 size={16} /></button>
          <button className="tool" onClick={onFullscreen} title="Fullscreen (F)" aria-label="Fullscreen">{isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}</button>
        </div>
      </div>

      <div className="paper-wrap" ref={wrap} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onDoubleClick={() => go(fitRef.current, 600)}>
        <svg width="100%" height="100%" viewBox={`${cam.cx - cam.w / 2} ${cam.cy - h / 2} ${cam.w} ${h}`} role="img" aria-label="Construction drawing">
          <defs>
            <pattern id="g10" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#C9D3C6" strokeWidth={0.7 * u} /></pattern>
            <pattern id="g50" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#B3C2B0" strokeWidth={1.1 * u} /></pattern>
          </defs>
          <rect x={cam.cx - cam.w} y={cam.cy - h} width={cam.w * 2} height={h * 2} fill="#D9DDD2" />
          <rect x={sx0} y={sy0} width={sx1 - sx0} height={sy1 - sy0} fill={PAPER} stroke="#B9BFB2" strokeWidth={1.2 * u} />
          {grid && <rect x={sx0} y={sy0} width={sx1 - sx0} height={sy1 - sy0} fill="url(#g10)" />}
          {grid && <rect x={sx0} y={sy0} width={sx1 - sx0} height={sy1 - sy0} fill="url(#g50)" />}
          <text x={sx1 - 4} y={sy1 - 4} fontSize={Math.min(4.5, Math.max(2.4, 9 * u))} textAnchor="end" fill="#2A363B" opacity={0.4} fontFamily="'DM Mono', monospace">
            ORTHOS · SCALE 1:1 · ALL DIMENSIONS IN MM
          </text>

          {ghost && compiled.nodes.map((ns, i) => (i >= step ? <g key={"g" + i} opacity={0.17}>{ns.map((n, j) => renderNode(n, j, false, u))}</g> : null))}
          {compiled.nodes.map((ns, i) => (i < step ? <g key={i}>{i === step - 1 ? renderLatest(ns, u) : ns.map((n, j) => renderNode(n, j, false, u))}</g> : null))}
        </svg>

        {step === 0 && (
          <div className="empty-hint">
            <b>A blank sheet.</b>
            <span>Press <kbd>→</kbd> or “Next line” — each click draws one line and the camera zooms to it.</span>
          </div>
        )}
        <div className="legend">
          <span><i style={{ background: INK }} />Given views</span>
          <span><i style={{ background: "#86A985" }} />Projectors</span>
          <span><i style={{ background: "#F0766E" }} />Cutting plane</span>
          <span><i style={{ background: "#4E8B5F" }} />Development</span>
          <span><i style={{ background: RED }} />New line</span>
        </div>
      </div>
    </div>
  );
}
