export interface Formula { title: string; formula: string; note: string; tag: string }

export const formulas: Formula[] = [
  { tag: "Points & Lines", title: "Quadrant projection rules", formula: "Q1: a′ above, a below · Q4: both a′, a below", note: "Above HP ⇒ front view above XY; Below HP ⇒ front view below XY. In front of VP ⇒ top view below XY; Behind VP ⇒ top view above XY." },
  { tag: "Points & Lines", title: "True length & inclinations", formula: "TVL = TL·cos θ  |  FVL = TL·cos φ", note: "Rotate top view parallel to XY and project to Locus of b′ for TL & θ; rotate front view parallel to XY and project to Locus of b for TL & φ." },
  { tag: "Points & Lines", title: "Traces of a line (HT & VT)", formula: "a′b′ ∩ XY = h′ → HT  |  ab ∩ XY = v → VT", note: "Extend front view to XY (h′) and project vertically to top view for HT; extend top view to XY (v) and project vertically to front view for VT." },
  { tag: "Solids", title: "Cube solid diagonal", formula: "Face diag = a√2  |  Solid diag = a√3", note: "When a cube's solid diagonal is vertical or ⊥ VP, the orthogonal projection of the cube forms a regular hexagon." },
  { tag: "Solids", title: "Freely suspended pyramid", formula: "CG height = h / 4 from base", note: "When suspended from a corner, the line joining the suspension corner to the centre of gravity g′ (at h/4 along the axis) hangs vertically." },
  { tag: "Sections", title: "Conic sections of a cone", formula: "∥ generator → Parabola · ∥ axis → Hyperbola", note: "Horizontal cut → Circle; all generators cut → Ellipse; parallel to slant generator → Parabola; parallel to axis → Hyperbola." },
  { tag: "Sections", title: "True shape of section", formula: "Draw X1Y1 ∥ cutting plane line", note: "Project section points perpendicular to X1Y1 and transfer distances from the other view." },
  { tag: "Development", title: "Prism & Cylinder lateral surface", formula: "Prism: (n × s) × H  |  Cylinder: πD × H", note: "Stretch-out line equals the true perimeter of the base." },
  { tag: "Development", title: "Cone sector development", formula: "l = √(r² + h²)  |  θ = (r / l) × 360°", note: "Sector radius is slant height l; r is base radius (half of diameter)." },
  { tag: "Isometric", title: "Isometric scale & Sphere rule", formula: "Iso L = 0.8165 × L  |  Sphere Proj R = True R", note: "Isometric Projection uses 0.8165 scale for edges & sphere centre height, but true radius R for the sphere circle (1.22 R in Isometric View)." },
];
