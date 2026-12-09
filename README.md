# alexandre-dosreis.me-2027

Site personnel : pages prérendues (Nitro + Vite, JSX maison), Tailwind, navigation sans rechargement (Navigation API) et un minimum de JS dans le navigateur. Vocabulaire : [GLOSSARY.md](GLOSSARY.md), décisions : [docs/adr](docs/adr).

```sh
mise install       # bun épinglé
bun install
bun run dev        # http://localhost:3000
bun run build      # prérendu dans .output/public
GITHUB_TOKEN=$(gh auth token) bun run build   # au-delà de 60 appels/h, l'API GitHub exige un token (commits des Projets)
bun run preview
bun test           # runtime JSX (framework/jsx)
bunx tsc --noEmit
```

```
src/                    # le site
├── routes/             # une page = une URL (index.tsx → /, parcours.tsx → /parcours)
├── components/         # composants serveur (Layout…) : HTML seulement
├── web-components/     # web components interactifs : x-counter.tsx → <x-counter>
└── styles.css          # Tailwind
framework/              # ce qui fait tourner le site
├── jsx/runtime.ts      # @jsx : runtime JSX (nœuds, signaux, DOM dans le navigateur)
├── jsx/server.ts       # @jsx/server : rendu HTML (une route qui renvoie du JSX répond en HTML)
├── nitro.ts            # plugin Nitro : charge jsx/server.ts, ajoute le CSS/JS client au <head> des pages
├── client.ts           # routeur Navigation API + chargement des web components
├── vite.ts             # plugin Vite + module Nitro
└── generated.ts        # généré : registre et types des web components (à commiter)
```

Alias (`tsconfig.json` → `paths`) : `@jsx`, `@jsx/server`, `@/…` = `src/…`.

## Écrire une page

```tsx
// src/routes/exemple.tsx → /exemple
import { defineHandler } from "nitro/h3";
import { Layout } from "@/components/Layout.tsx";

export default defineHandler(() => (
  <Layout>
    <h1 class="text-2xl font-bold">About</h1>
    <x-counter start={0} class="mt-4 block" />
  </Layout>
));
```

Une route peut renvoyer directement du JSX : il est envoyé en HTML (avec `<!doctype html>` si c'est un `<html>`). Le CSS et le JS client sont ajoutés automatiquement à la fin du `<head>` de chaque page (créé s'il manque) : le `Layout` peut avoir son propre `<head>` (`<title>`, meta…) sans s'en occuper. Le texte est échappé par défaut. Une page liée depuis une autre est prérendue automatiquement.

## Écrire un web component

Un fichier `src/web-components/<balise>.tsx` (nom de balise en kebab-case, au moins un tiret, à plat) qui exporte une seule fonction par défaut :

```tsx
import { useComputed, useEffect, useSignal } from "@jsx";

export default function XCounter(props: { start?: number }) {
  const count = useSignal(props.start ?? 0);
  const many = useComputed(() => count.value > 2);
  useEffect(() => console.log("count =", count.value)); // navigateur seulement ; peut retourner un cleanup

  return (
    <div class="flex gap-3">
      <button class="rounded bg-blue-600 px-3 text-white" onClick={() => count.value++}>+1</button>
      <output>{count}</output>
      <p class={() => (many.value ? "" : "hidden")}>Plus de 2 clics !</p>
    </div>
  );
}
```

Puis dans une page, sans import : `<x-counter start={2} class="mt-4 block" />`. Les props sont typées par le paramètre de la fonction (`framework/generated.ts` est régénéré par le plugin Vite : à commiter).

Le web component est rendu en HTML avec la page (visible sans JS), puis son JS (un petit fichier par balise) est chargé seulement si la balise est présente, et il redessine son contenu.

### Pièges

- **`{count}` est réactif, `{count.value}` est figé** à la valeur du rendu. Pour une expression, passe une fonction : `class={() => (open.value ? "block" : "hidden")}`, `{() => count.value * 2}`.
- **Props = données JSON** (nombres, chaînes, booléens, tableaux, objets simples), jamais de fonction : elles passent par les attributs de la balise (`myProp` → `my-prop="2"`). Lues une fois, elles ne changent pas.
- **`class` et `id`** sur la balise sont pour la balise elle-même (une balise personnalisée est `inline` par défaut : ajoute `class="block"` si besoin) ; ce ne sont pas des props.
- **Pas de children**, ni de web component dans un web component.
- **Conditions et listes** (`{() => open.value ? <A /> : <B />}`, `{() => items.value.map(…)}`) sont recréées entièrement à chaque changement, et l'état d'un web component repart de zéro quand on revient sur la page.
- **Classes Tailwind en entier** dans le code (`"hidden"`, pas `"hid" + "den"`), sinon Tailwind ne les génère pas.
- Pour un clic trivial sans état, une page peut aussi utiliser `onclick="…"` (chaîne) directement.
