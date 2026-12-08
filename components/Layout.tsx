// mono-jsx only turns a literal <html> into a Response, so routes keep <html> and wrap <Layout> inside it.
export function Layout(props: { children?: JSX.Element | JSX.Element[] }) {
  return (
    <>
      <script type="module" src={import.meta.env.DEV ? "/client/main.ts" : "/assets/main.js"}></script>
      <nav>
        <a href="/">Accueil</a> | <a href="/about">About</a>
      </nav>
      <main>{props.children}</main>
    </>
  );
}
