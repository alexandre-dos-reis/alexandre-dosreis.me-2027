import { Layout } from "./components/Layout.tsx";
import { Home } from "./pages/Home.tsx";
import { About } from "./pages/About.tsx";

const routes = { "/": Home, "/about": About };

// Called as a function (not <App />): mono-jsx only turns a literal <html> into a Response.
export function app(request: Request) {
  return (
    <html request={request} routes={routes}>
      <Layout>
        <router>
          <p>Page introuvable</p>
        </router>
      </Layout>
    </html>
  );
}
