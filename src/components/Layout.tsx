import { script, style } from "#client-assets";
import type { Node } from "../web-components/_runtime.ts";

export function Layout(props: { children?: Node }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href={style} />
        <script type="module" src={script}></script>
      </head>
      <body class="mx-auto max-w-2xl p-6">
        <nav class="mb-6 flex gap-4 text-blue-700 underline">
          <a href="/">Accueil</a>
          <a href="/about">About</a>
        </nav>
        <main>{props.children}</main>
      </body>
    </html>
  );
}
