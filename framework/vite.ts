// Vite plugin + Nitro module of the site framework. Web components (src/web-components/x-name.tsx → <x-name>):
// - Vite: generates framework/generated.ts (server registry + typed tags in JSX),
//   validates file names, builds one client chunk per web component (it defines its tag) and
//   gives the client the tag → URL map (`virtual:web-components`), and records the hashed asset URLs.
// - Nitro: exposes those URLs to the server as `#client-assets` (dev: Vite source paths), and
//   loads framework/nitro.ts (routes can return JSX, client CSS/JS added to each page's <head>).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { NitroModule } from "nitro/types";
import type { Plugin } from "vite";

const DIR = resolve("src/web-components");
const GENERATED = resolve("framework/generated.ts");
const CLIENT_ENTRY = "framework/client.ts";
const STYLES = "src/styles.css";
const TAG_FILE = /^[a-z][a-z0-9]*(-[a-z0-9]+)+\.tsx$/;
const MAP_ID = "virtual:web-components";
const ENTRY_ID = "virtual:web-component/";

const pascal = (tag: string) => tag.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());

export function generate(): string[] {
  const tags: string[] = [];
  for (const file of readdirSync(DIR).sort()) {
    if (file.startsWith("_") || !file.endsWith(".tsx")) continue;
    if (!TAG_FILE.test(file)) {
      throw new Error(`src/web-components/${file} : le nom doit être un nom de balise en kebab-case avec au moins un tiret (ex. x-counter.tsx).`);
    }
    tags.push(file.slice(0, -".tsx".length));
  }
  const code = `// Généré par framework/vite.ts : ne pas modifier.
import type { WebComponentTag } from "@jsx";
${tags.map((t) => `import ${pascal(t)} from "@/web-components/${t}.tsx";`).join("\n")}

export const webComponents = {${tags.map((t) => `\n  "${t}": ${pascal(t)},`).join("")}
};

declare module "@jsx" {
  namespace JSX {
    interface IntrinsicElements {${tags.map((t) => `\n      "${t}": WebComponentTag<typeof ${pascal(t)}>;`).join("")}
    }
  }
}
`;
  let current = "";
  try {
    current = readFileSync(GENERATED, "utf8");
  } catch {}
  if (code !== current) writeFileSync(GENERATED, code);
  return tags;
}

export function webComponents(): { vite: Plugin; nitro: NitroModule } {
  let assets: { script: string; style: string } | undefined;
  let tags: string[] = [];
  const chunkRefs: Record<string, string> = {};

  return {
    vite: {
      name: "web-components",
      config() {
        tags = generate();
      },
      configureServer(server) {
        const regenerate = (file: string) => {
          if (!file.startsWith(DIR)) return;
          tags = generate();
          // The tag → URL map is cached by Vite: without this, a web component added while dev runs is never loaded.
          const client = server.environments.client;
          const map = client.moduleGraph.getModuleById("\0" + MAP_ID);
          if (map) client.moduleGraph.invalidateModule(map);
          client.hot.send({ type: "full-reload" });
        };
        server.watcher.on("add", regenerate).on("unlink", regenerate);
      },
      buildStart() {
        if (this.environment.name !== "client" || this.environment.mode !== "build") return;
        for (const tag of tags) chunkRefs[tag] = this.emitFile({ type: "chunk", id: ENTRY_ID + tag, name: tag });
      },
      resolveId(id) {
        return id === MAP_ID || id.startsWith(ENTRY_ID) ? "\0" + id : null;
      },
      load(id) {
        if (id.startsWith("\0" + ENTRY_ID)) {
          const tag = id.slice(ENTRY_ID.length + 1);
          return `import C from ${JSON.stringify(join(DIR, tag + ".tsx"))};
import { defineWebComponent } from ${JSON.stringify(resolve("framework/jsx/runtime.ts"))};
defineWebComponent(${JSON.stringify(tag)}, C);`;
        }
        if (id === "\0" + MAP_ID) {
          const build = this.environment.mode === "build";
          const url = (tag: string) => (build ? `import.meta.ROLLUP_FILE_URL_${chunkRefs[tag]}` : JSON.stringify(`/@id/__x00__${ENTRY_ID}${tag}`));
          return `export default {${tags.map((t) => `\n  ${JSON.stringify(t)}: ${url(t)},`).join("")}\n};`;
        }
        return null;
      },
      generateBundle(_, bundle) {
        if (this.environment.name !== "client") return;
        const files = Object.values(bundle);
        const script = files.find((f) => f.type === "chunk" && f.isEntry && f.facadeModuleId === resolve(CLIENT_ENTRY));
        const style = files.find((f) => f.type === "asset" && f.originalFileNames.includes(STYLES));
        if (!script || !style) throw new Error(`web-components : ${CLIENT_ENTRY} ou ${STYLES} absent du build client.`);
        assets = { script: "/" + script.fileName, style: "/" + style.fileName };
      },
    },
    nitro: {
      name: "web-components",
      setup(nitro) {
        nitro.options.plugins.push(resolve("framework/nitro.ts"));
        nitro.options.virtual["#client-assets"] = () => {
          const urls = nitro.options.dev ? { script: "/" + CLIENT_ENTRY, style: "/" + STYLES } : assets;
          if (!urls) throw new Error("web-components : le build client doit précéder le build serveur.");
          return `export const script = ${JSON.stringify(urls.script)};\nexport const style = ${JSON.stringify(urls.style)};`;
        };
      },
    },
  };
}
