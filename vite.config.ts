import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built site work from any sub-folder (GitHub Pages, school server, etc.)
export default defineConfig({
  base: "./",
  plugins: [react()],
});
