import type { Compiled, Node } from "./nodes";
import { DIM, INK, LABEL_FONT, PAPER, SAGE, STROKE } from "./theme";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** the finished drawing as a standalone SVG string (paper background, 1 unit = 1 mm) */
export function svgOf(c: Compiled, title: string): string {
  const u = 0.45; // stroke widths in mm
  const [x0, y0, x1, y1] = c.sheet;
  const body = (n: Node): string => {
    if (n.tag === "dot") return `<circle cx="${n.x}" cy="${n.y}" r="1.1" fill="${INK}"/>`;
    if (n.tag === "text") {
      const fs = 3.6;
      const base = n.base === "above" ? "auto" : n.base === "below" ? "hanging" : "central";
      const tr = n.rot ? ` transform="rotate(${-n.rot} ${n.x} ${n.y})"` : "";
      return `<text x="${n.x}" y="${n.y}" font-size="${fs}" font-family="${LABEL_FONT.replace(/"/g, "'")}" font-style="${n.kind === "dim" ? "normal" : "italic"}" font-weight="${n.em ? 700 : 400}" text-anchor="${n.anchor}" dominant-baseline="${base}" fill="${n.kind === "dim" ? DIM : INK}"${tr}>${esc(n.s)}</text>`;
    }
    if (n.kind === "tint") return `<path d="${n.d}" fill="${SAGE}" fill-opacity="0.3"/>`;
    const st = STROKE[n.kind];
    const dash = st.dash ? ` stroke-dasharray="${st.dash.map((v) => (v * u).toFixed(2)).join(" ")}"` : "";
    return `<path d="${n.d}" fill="${n.arrow ? st.c : "none"}" stroke="${st.c}" stroke-width="${n.arrow ? 0 : (st.w * u).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
  };
  const W = x1 - x0, H = y1 - y0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${W} ${H}" width="${W * 4}" height="${H * 4}">
<title>${esc(title)}</title><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="${PAPER}"/>
<text x="${x1 - 3}" y="${y1 - 3}" font-size="2.6" text-anchor="end" fill="${INK}" opacity="0.45" font-family="monospace">${esc(title)} · SCALE 1:1 · ALL DIMENSIONS IN MM</text>
${c.nodes.flat().map(body).join("\n")}
</svg>`;
}

export function download(name: string, blob: Blob) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function downloadSvg(c: Compiled, title: string, file: string) {
  download(file + ".svg", new Blob([svgOf(c, title)], { type: "image/svg+xml" }));
}

export function downloadPng(c: Compiled, title: string, file: string) {
  const svg = svgOf(c, title);
  const [x0, y0, x1, y1] = c.sheet;
  const scale = 8; // px per mm
  const img = new Image();
  img.onload = () => {
    const cv = document.createElement("canvas");
    cv.width = Math.round((x1 - x0) * scale); cv.height = Math.round((y1 - y0) * scale);
    const g = cv.getContext("2d")!;
    g.drawImage(img, 0, 0, cv.width, cv.height);
    cv.toBlob((b) => b && download(file + ".png", b), "image/png");
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
