import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["events"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      events: "events/",
    },
  },
});
