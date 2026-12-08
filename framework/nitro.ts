// Nitro plugin of the framework: loads the server JSX renderer (routes can return JSX) and adds
// the client CSS/JS to every page's <head>.
import { script, style } from "#client-assets";
import { definePlugin } from "nitro";
import { setHeadTags } from "./jsx/server.ts";

export default definePlugin(() => {
  setHeadTags(`<link rel="stylesheet" href="${style}"><script type="module" src="${script}"></script>`);
});
