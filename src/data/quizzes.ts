export interface Mcq { q: string; options: string[]; answer: number; why: string }

/** quick concept checks — keyed by question uid */
export const quizzes: Record<string, Mcq[]> = {
  "m1-1": [
    {
      q: "Why does the top view p lie directly on the XY line?",
      options: [
        "Because end P lies in the VP (zero distance from VP)",
        "Because end P lies in the HP",
        "Because the line is parallel to the HP",
        "Because the top view length is 50 mm",
      ],
      answer: 0,
      why: "Distance from the VP determines the top view's distance from XY. Since P lies in the VP, p sits directly on XY.",
    },
    {
      q: "How is the true inclination θ with the HP calculated from TL = 60 mm and TVL = 50 mm?",
      options: [
        "cos θ = 50 / 60 ⇒ θ ≈ 33.56°",
        "sin θ = 50 / 60 ⇒ θ ≈ 56.44°",
        "cos θ = 39 / 60 ⇒ θ ≈ 49.46°",
        "tan θ = 39 / 50 ⇒ θ ≈ 37.95°",
      ],
      answer: 0,
      why: "Top view length equals TL·cos θ, so cos θ = TVL / TL = 50 / 60 ⇒ θ ≈ 33.56° (33° 33′).",
    },
    {
      q: "Why are both the top view (above XY) and front view (below XY) located where they are?",
      options: [
        "The line extends into the fourth quadrant",
        "The line lies in the first quadrant",
        "The line lies in the second quadrant",
        "The line lies in the third quadrant",
      ],
      answer: 0,
      why: "In orthographic projection, points in the fourth quadrant (below HP, in front of VP) project with the top view above XY and the front view below XY.",
    },
  ],
};
