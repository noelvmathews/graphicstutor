export interface Formula { title: string; formula: string; note: string; tag: string }

export const formulas: Formula[] = [
  { tag: "Basics", title: "First-angle projection", formula: "Front view ABOVE XY · Top view BELOW XY", note: "Height above HP = distance of the front view above XY. Distance in front of VP = distance of the top view below XY." },
  { tag: "Basics", title: "True length rule", formula: "Line ∥ plane ⇒ true length in that view", note: "If a line is parallel to the VP its front view is true length; if parallel to the HP its top view is." },
  { tag: "Basics", title: "Rotating to get true length", formula: "Swing the top view until ∥ XY, then project up", note: "Used for slant edges of pyramids: the rotated edge o′e₁′ is the true length." },
  { tag: "Polygons", title: "Regular n-gon of side s", formula: "R = s / (2·sin(180°/n))", note: "R is the circumradius (centre to corner). Pentagon s = 20 → R = 17.0. Hexagon: R = s." },
  { tag: "Prisms", title: "Prism lateral surface", formula: "Rectangle: (n × s) × H", note: "Stretch-out line = perimeter of the base. Full development adds the top and bottom bases." },
  { tag: "Cylinder", title: "Cylinder lateral surface", formula: "Rectangle: πD × H", note: "Use the DIAMETER. Divide into 8 or 12 equal parts when a cut is involved." },
  { tag: "Cone", title: "Slant height", formula: "l = √(r² + h²)", note: "The slanting side of the front view is in true length." },
  { tag: "Cone", title: "Sector angle", formula: "θ = (r / l) × 360°", note: "r is the base RADIUS. Sector radius = l (NOT the altitude)." },
  { tag: "Pyramid", title: "True length of a slant edge", formula: "TL = √(h² + R²)", note: "R = circumradius of the base. Square: R = side/√2. Hexagon: R = side." },
  { tag: "Pyramid", title: "Net of a pyramid", formula: "Arc radius = TL · chords = base edge", note: "Chord angle φ = 2·sin⁻¹(s / 2·TL). Step off n chords from any point on the arc, then join to O." },
  { tag: "Cuts", title: "Cut point on a generator / edge", formula: "distance from apex = (1 − z / h) × l", note: "z is the height of the cut point. Carry the point horizontally to the extreme generator to read the true distance." },
  { tag: "Cuts", title: "Plane at 45° to HP through height z₀", formula: "z = z₀ + x", note: "Intersect with each generator to find the cut points p′, q′, r′ …" },
  { tag: "Cuts", title: "Cut cylinder", formula: "height = z₀ + R·cos φ", note: "Plot these heights on the equal strips of the stretch-out line to get a sine-like curve." },
];
