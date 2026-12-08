import { Layout } from "../components/Layout.tsx";

export default function Home() {
  return (
    <Layout>
      <h1 class="text-2xl font-bold">Hello from Nitro + Kita</h1>
      <button class="mt-4 rounded border px-3 py-1" onclick="console.log('hello from client side')">click me</button>
    </Layout>
  );
}
