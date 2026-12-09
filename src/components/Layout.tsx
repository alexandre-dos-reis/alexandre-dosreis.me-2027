import type { Node } from "@jsx";
import { Menu, SoleilLune } from "@/components/Icones";

// Le bouton du header passe à l'autre thème que celui affiché (système par défaut) et retient le choix ; voir src/styles.css.
const basculerTheme = `const d = document.documentElement;
const t = (d.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "light" : "dark";
d.dataset.theme = t;
try { localStorage.theme = t } catch {}`;
// Avant le premier rendu, pour éviter un flash de l'autre thème. Écrit sans & < > " ' : le JSX les échapperait.
const themeRetenu = "try { if (localStorage.theme) document.documentElement.dataset.theme = localStorage.theme } catch (e) {}";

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
        <script>{themeRetenu}</script>
        <title>{props.title ? `${props.title} | Alexandre Dos Reis` : "Alexandre Dos Reis"}</title>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='0.9em' font-size='90'%3E👨‍💻%3C/text%3E%3C/svg%3E"
        />
      </head>
      <body class="flex min-h-screen flex-col">
        <header class="sticky top-0 z-50 w-full border-b border-voile/5 bg-fond/80 p-4 backdrop-blur-md">
          <div class="font-hand mx-auto flex max-w-3xl items-center justify-between gap-4">
            <a class="text-3xl font-semibold" href="/">
              Alexandre&nbsp;Dos&nbsp;Reis
            </a>
            <div class="flex items-center gap-5">
              <button type="button" onclick={basculerTheme} aria-label="Changer de thème (clair ou sombre)" title="Changer de thème" class="cursor-pointer hover:opacity-60">
                <SoleilLune />
              </button>
              <button type="button" popovertarget="menu" aria-label="Menu" title="Menu" class="cursor-pointer hover:opacity-60">
                <Menu />
              </button>
            </div>
          </div>
          {/* Popover : fermé au clic à côté et avec Échap. Le routeur client ne remplace que <main> : on le ferme aussi au clic sur un lien. Aligné sur le bord droit du contenu (max-w-3xl = 48rem). */}
          <nav
            id="menu"
            popover="auto"
            onclick="if (event.target.closest('a')) this.hidePopover()"
            class="font-hand inset-auto top-16 right-[max(1rem,calc((100vw-48rem)/2))] m-0 min-w-44 rounded-xl bg-surface p-2 text-texte shadow-lg ring-1 shadow-ombre/20 ring-voile/10"
          >
            <ul class="text-2xl">
              {nav.map((n) => (
                <li>
                  <a href={n.href} class="block rounded-lg px-4 py-2 hover:bg-voile/5 hover:opacity-100">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main class="mx-auto mt-16 w-full max-w-3xl flex-1 px-8">{props.children}</main>
        <footer class="mt-24 border-t border-voile/5 py-8 text-center text-sm text-discret">
          <p>
            <a href="/ce-site">Ce site</a> · <a href="https://github.com/alexandre-dos-reis/alexandre-dosreis.me-2027">Code source</a> · © 2026
          </p>
        </footer>
      </body>
    </html>
  );
}
