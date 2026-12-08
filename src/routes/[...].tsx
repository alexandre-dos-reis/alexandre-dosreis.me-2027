import { defineHandler } from "nitro/h3";
import { app } from "../app.tsx";

// Full page loads, prerendered at build time.
export default defineHandler((event) => app(event.req));
