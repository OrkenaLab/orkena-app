import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Runs api/playlist.js inside `npm run dev` so the proxy works locally (reads YT_API_KEY from .env.local).
function devApi(env) {
  return {
    name: "dev-api",
    configureServer(server) {
      server.middlewares.use("/api/playlist", async (req, res) => {
        process.env.YT_API_KEY = env.YT_API_KEY || process.env.YT_API_KEY || "";
        const mod = await server.ssrLoadModule("/api/playlist.js");
        req.query = Object.fromEntries(new URL(req.url, "http://x").searchParams);
        await mod.default(req, res);
      });
    },
  };
}

// base "/" is required for clean URLs like /dashboard. vercel.json rewrites unknown paths to index.html.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), devApi(loadEnv(mode, process.cwd(), ""))],
  base: "/",
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
}));
