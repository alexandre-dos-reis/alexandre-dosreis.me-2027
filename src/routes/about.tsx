import { defineHandler } from "nitro/h3";
import { Layout } from "@/components/Layout.tsx";

export default defineHandler(() => (
  <Layout>
    <h1 class="text-2xl font-bold">About</h1>
    <x-counter start={0} class="mt-4 block" />
  </Layout>
));
