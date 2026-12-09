import type { Node } from "@jsx";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/parcours", label: "Parcours" },
  { href: "/projets", label: "Projets" },
];

export function Layout(props: { title?: string; children?: Node }) {
  return (
    <html lang="fr">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{props.title ? `${props.title} | Alexandre Dos Reis` : "Alexandre Dos Reis"}</title>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='0.9em' font-size='90'%3E👨‍💻%3C/text%3E%3C/svg%3E"
        />
      </head>
      <body class="flex min-h-screen flex-col">
        <header class="sticky top-0 z-50 w-full border-b border-white/5 bg-fond/80 p-4 backdrop-blur-md">
          <div class="font-hand mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-between">
            <a class="text-3xl font-semibold" href="/">
              Alexandre&nbsp;Dos&nbsp;Reis
            </a>
            <nav>
              <ul class="flex gap-6 text-2xl">
                {nav.map((n) => (
                  <li>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main class="mx-auto mt-16 w-full max-w-3xl flex-1 px-8">{props.children}</main>
        <footer class="mt-24 border-t border-white/5 py-8 text-center text-sm text-discret">
          <p>
            <a href="/ce-site">Ce site</a> · <a href="https://github.com/alexandre-dos-reis/alexandre-dosreis.me-2027">Code source</a> · © 2026
          </p>
        </footer>
      </body>
    </html>
  );
}
