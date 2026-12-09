import { defineConfig } from "vite";
import { nitro } from "nitro/vite";
import tailwindcss from "@tailwindcss/vite";
import { webComponents } from "./framework/vite.ts";

const wc = webComponents();

export default defineConfig({
  plugins: [
    tailwindcss(),
    wc.vite,
    // Pages are Nitro routes in src/routes (one file = one URL).
    nitro({ serverDir: "src", modules: [wc.nitro], prerender: { crawlLinks: true, failOnError: true } }),
  ],
  // Import aliases come from tsconfig.json `paths` (@jsx, @/…).
  resolve: { tsconfigPaths: true },
  // modulePreload off: no preload helper in the client bundle (chunks are tiny).
  build: { modulePreload: false },
  environments: {
    client: { build: { rollupOptions: { input: ["framework/client.ts", "src/styles.css"] } } },
  },
});
