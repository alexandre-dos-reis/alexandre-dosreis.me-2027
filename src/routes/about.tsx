import { defineHandler } from "nitro/h3";
import { Layout } from "../components/Layout.tsx";

export default defineHandler(() => (
  <html>
    <Layout>
      <h1>About</h1>
      <button onClick={() => console.log("click sur about")}>click about</button>
    </Layout>
  </html>
));
