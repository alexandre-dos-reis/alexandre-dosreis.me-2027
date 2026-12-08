import { defineConfig } from "vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [nitro({ serverDir: "src", prerender: { crawlLinks: true } })],
  environments: {
    client: {
      build: {
        rollupOptions: {
          input: "src/client/main.ts",
          // shortcut: fixed name without hash, add a hash/manifest if served with long cache
          output: { entryFileNames: "assets/[name].js" },
        },
      },
    },
  },
});
