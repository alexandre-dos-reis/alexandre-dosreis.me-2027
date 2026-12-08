import { defineConfig } from "vite";
import { nitro } from "nitro/vite";
import tailwindcss from "@tailwindcss/vite";
import { nitroKitaHtml } from "@kitajs/nitro-html-plugin";
import { webComponents } from "./plugins/web-components.ts";

const wc = webComponents();

export default defineConfig({
  plugins: [
    tailwindcss(),
    wc.vite,
    // Kita pages live in src/pages (one GET route per file).
    nitro({ serverDir: "src", modules: [nitroKitaHtml(), wc.nitro], prerender: { crawlLinks: true } }),
  ],
  // modulePreload off: no preload helper in the client bundle (chunks are tiny).
  build: { modulePreload: false },
  environments: {
    client: { build: { rollupOptions: { input: ["src/client/main.ts", "src/styles.css"] } } },
  },
});
