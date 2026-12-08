import { defineHandler } from "nitro/h3";
import { app } from "../../app.tsx";

// mono-jsx <router> navigations (x-route), always server-rendered: see src/client/main.ts.
export default defineHandler((event) => {
  const url = new URL(event.req.url);
  url.pathname = url.pathname.slice("/_route".length) || "/";
  return app(new Request(url, event.req));
});
