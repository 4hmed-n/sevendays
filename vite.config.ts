import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: "index.html",
        glass: "scenes/glass.html",
        tide: "scenes/tide.html",
        swarm: "scenes/swarm.html",
      },
    },
  },
});
