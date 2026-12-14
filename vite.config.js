import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Same output folder Create React App used, so existing deploy setups keep working.
  build: { outDir: "build" },
  server: { port: 3000 },
  test: { environment: "jsdom" },
});
