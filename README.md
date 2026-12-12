# ORTHOS — Engineering Graphics, line by line

An offline-capable Engineering Graphics study studio: every construction is drawn **one line per click**, the camera follows the pencil, each stage explains *why*, and every problem includes an interactive **3D View** viewport, quick quizzes, notes, formula sheet, calculators, and XP/streak tracking.

## Complete Question Bank (66 Solved Problems Across 4 Modules)
* **Module 1 — Projections of Points and Lines (21 problems):** Points in all four quadrants & reference planes (`Q1 (i)–(ix)`), plus Lines `Q1–Q20` (parallel/perpendicular lines, traces `HT`/`VT`, rotating-line method, mid-point/ratio division, and fourth-quadrant Line PQ).
* **Module 2 — Projections of Solids (15 problems):** `Q1(i)`, `Q1(ii)`, and `Q2–Q14` (pyramids on slant edges/faces/corners, cubes on solid diagonals, hexagonal/square/triangular prisms, cones on generators, cylinders, and freely suspended pyramids).
* **Module 3 — Development & Sections of Surfaces (16 problems):** All 9 Development of Surfaces problems (`Q1–Q9`) plus all 7 Sections of Solids problems (`Q1–Q7`) with cutting planes, hatching, and auxiliary true-shape views (`X1Y1`).
* **Module 4 — Isometric Projection (14 problems):** `Q1(a)`, `Q1(b)`, and `Q2–Q13` (isometric scales, plane laminae, four-centre ellipses, prisms, pyramids, spheres, frustums, funnels, and composite solids).

## Run Locally & Build
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # outputs production build to dist/
```

## Deploy to GitHub Pages (`noelvmathews.github.io`)
1. Upload the contents of `orthos-app/` to the root of your `noelvmathews.github.io` repository (or run `npm run build` and upload the contents of `dist/`).
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** (the included `.github/workflows/deploy.yml` builds and publishes `dist/` automatically on push to `main`).
