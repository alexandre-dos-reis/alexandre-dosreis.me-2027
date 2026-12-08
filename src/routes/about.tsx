import { defineHandler } from "nitro/h3";
import { Layout } from "../components/Layout.tsx";

function Counter(this: FC<{ count: number }>) {
  this.count = 0;
  this.effect(() => console.log("count =", this.count));
  return (
    <div>
      <button onClick={() => this.count++}>+1</button>
      <show when={this.$(() => this.count > 2)}>
        <p>Plus de 2 clics !</p>
      </show>
    </div>
  );
}

export default defineHandler(() => (
  <html>
    <Layout>
      <h1>About</h1>
      <Counter />
    </Layout>
  </html>
));
