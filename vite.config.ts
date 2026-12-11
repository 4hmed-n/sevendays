import { defineConfig } from "vite";

export default defineConfig({
  base: './',
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: "index.html",
        glass: "scenes/glass.html",
        tide: "scenes/tide.html",
        swarm: "scenes/swarm.html",
        orbit: "scenes/orbit.html",
        fold: "scenes/fold.html",
        signal: "scenes/signal.html",
        ember: "scenes/ember.html",
        hologram: "scenes/hologram.html",
        marble: "scenes/marble.html",
        anaglyph: "scenes/anaglyph.html",
        "audio-reactive": "scenes/audio-reactive.html",
        glitch: "scenes/glitch.html",
        interactive: "scenes/interactive.html",
      },
    },
  },
});
