import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";
export default defineConfig(({ command, mode }) => {
 // Local server only; never define or expose these through import.meta.env.
 if (command === "serve") {
  const local = loadEnv(mode, process.cwd(), "");
  for (const key of ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL", "CONTACT_FROM_NAME", "SITE_URL"]) {
   if (process.env[key] === undefined && local[key] !== undefined) process.env[key] = local[key];
  }
 }
 return ({
 plugins: [tsconfigPaths(), tailwindcss(), tanstackStart({ server: { entry: "server" } }), ...(command === "build" ? [nitro({ preset: "cloudflare-module" })] : []), react()],
 resolve: { dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"] },
 server: { host: "127.0.0.1", port: 5173, strictPort: true },
});
});
