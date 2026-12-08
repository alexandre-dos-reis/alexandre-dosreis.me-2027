import { defineConfig } from "vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [nitro({ serverDir: ".", prerender: { crawlLinks: true } })],
});
