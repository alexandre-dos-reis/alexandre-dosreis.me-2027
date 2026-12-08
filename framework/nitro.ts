// Nitro plugin of the framework: loads the server JSX renderer, so routes can return JSX.
import { definePlugin } from "nitro";
import "./jsx/server.ts";

export default definePlugin(() => {});
