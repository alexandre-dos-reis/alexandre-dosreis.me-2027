import { defineHandler } from "nitro/h3";
import { Layout } from "../components/Layout.tsx";

export default defineHandler(() => (
  <html>
    <Layout>
      <h1>Hello from Nitro + mono-jsx</h1>
    </Layout>
  </html>
));
