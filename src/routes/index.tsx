import { defineHandler } from "nitro/h3";
import { Layout } from "../components/Layout.tsx";
import { html } from "../web-components/_server.ts";

export default defineHandler(() =>
  html(
    <Layout>
      <h1 class="text-2xl font-bold">Hello from Nitro</h1>
      <button class="mt-4 rounded border px-3 py-1" onclick="console.log('hello from client side')">
        click me
      </button>
    </Layout>,
  ),
);
