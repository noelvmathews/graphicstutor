export interface Mcq { q: string; options: string[]; answer: number; why: string }

/** Quick concept checks keyed by question uid */
export const quizzes: Record<string, Mcq[]> = {
  "m1-1": [
    { q: "Where do the projections of a point in the 4th quadrant appear?", options: ["Both front view and top view lie below XY", "Both lie above XY", "Front view above XY, top view below XY", "Top view above XY, front view below XY"], answer: 0, why: "Below HP places the front view below XY; in front of VP places the top view below XY." },
    { q: "If a point lies on the VP and 15 mm above the HP, where is its top view?", options: ["Directly on the XY line", "15 mm above XY", "15 mm below XY", "At infinity"], answer: 0, why: "Zero distance from VP means its top view sits directly on XY." },
  ],
  "m1-17": [
    { q: "Why does the top view p lie directly on the XY line?", options: ["Because end P lies in the VP", "Because end P lies in the HP", "Because TVL = 50 mm", "Because the line is in Q1"], answer: 0, why: "Distance from VP determines the top view's distance from XY; since P is in VP, p lies on XY." },
    { q: "What is the true inclination θ with HP when TL = 60 mm and TVL = 50 mm?", options: ["cos⁻¹(50/60) ≈ 33.56°", "cos⁻¹(39/60) ≈ 49.46°", "sin⁻¹(50/60) ≈ 56.44°", "45°"], answer: 0, why: "TVL = TL·cos θ ⇒ cos θ = 50 / 60 ⇒ θ ≈ 33.56°." },
  ],
  "m2-1": [
    { q: "Why is diagonal ac drawn parallel to XY in the initial plan?", options: ["So slant edge o′c′ shows its true length (63.6 mm) in elevation", "To make the base a rectangle", "Because b and d must lie on XY", "It halves the altitude"], answer: 0, why: "A line parallel to VP appears in true length in the front view." },
  ],
  "m2-3": [
    { q: "When a cube rests on a corner with a solid diagonal vertical, what is its top view?", options: ["A regular hexagon", "A square", "A rhombus", "An equilateral triangle"], answer: 0, why: "Projecting a cube along its body diagonal produces a regular hexagonal outline." },
  ],
  "m3-1": [
    { q: "How many faces does the FULL development of a rectangular prism include?", options: ["6 (4 lateral + top + bottom)", "4 lateral faces", "5 faces", "8 faces"], answer: 0, why: "Full development unfolds all 4 side faces plus both end faces." },
  ],
  "m3-5": [
    { q: "What is the sector radius for the development of a cone (Ø50 × 70 mm)?", options: ["Slant height l = 74.3 mm", "Altitude 70 mm", "Diameter 50 mm", "Radius 25 mm"], answer: 0, why: "Sector radius equals slant height l = √(25² + 70²) = 74.3 mm." },
  ],
  "m3-12": [
    { q: "How do you obtain the true shape of a section cut by an inclined plane?", options: ["Project onto an auxiliary reference line X1Y1 parallel to the cutting plane", "Measure directly in the top view", "Project onto XY", "Rotate by 90°"], answer: 0, why: "An auxiliary plane parallel to the section plane reveals the true shape." },
  ],
  "m4-1": [
    { q: "What is the ratio of Isometric length to True length?", options: ["√(2/3) ≈ 0.8165", "1 / √2 ≈ 0.707", "cos 30° ≈ 0.866", "1.22"], answer: 0, why: "Isometric projection foreshortens axes by cos 45° / cos 30° = √(2/3) ≈ 0.8165." },
  ],
  "m4-5": [
    { q: "In Isometric Projection, what radius is used to draw the outline of a sphere of radius R = 15 mm?", options: ["True radius R = 15 mm", "Iso 15 = 12.2 mm", "1.22 × 15 = 18.3 mm", "30 mm"], answer: 0, why: "A sphere always projects as a circle of its true radius R in isometric projection, while its centre height is foreshortened to Iso R." },
  ],
};
