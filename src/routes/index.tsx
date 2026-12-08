import { defineHandler } from "nitro/h3";
import { Layout } from "../components/Layout.tsx";

function Toggle(this: FC<{ on: boolean }>) {
  this.on = false;
  return (
    <div>
      <button id="toggle" onClick={() => (this.on = !this.on)}>toggle</button>
      <switch value={this.$(() => (this.on ? "on" : "off"))}>
        <span slot="on">ON</span>
        <span slot="off">OFF</span>
      </switch>
    </div>
  );
}

export default defineHandler(() => (
  <html>
    <Layout>
      <h1>Hello from Nitro + mono-jsx</h1>
      <button onClick={() => console.log("hello from client side")}>click me</button>
      <Toggle />
    </Layout>
  </html>
));
