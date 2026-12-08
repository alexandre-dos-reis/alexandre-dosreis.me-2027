import { MonoRuntime } from "./MonoRuntime.tsx";

export function Layout(props: { children?: JSX.Element | JSX.Element[] }) {
  return (
    <>
      <script type="module" src={import.meta.env.DEV ? "/src/client/main.ts" : "/assets/main.js"}></script>
      <nav>
        <a href="/">Accueil</a> | <a href="/about">About</a>
      </nav>
      <main>{props.children}</main>
      <MonoRuntime />
    </>
  );
}
