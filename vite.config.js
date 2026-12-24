import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), githubPagesRobots()],
  base: mode === 'github-pages' ? '/gite_montrevault/' : '/',
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    hmr: {
      port: 3000,
    },
  },
}));

function githubPagesRobots() {
  return {
    name: "github-pages-robots",
    apply: (_, { mode }) => mode === "github-pages",
    transformIndexHtml() {
      return [
        { tag: "meta", attrs: { name: "robots", content: "noindex, nofollow" } },
      ];
    },
  };
}
