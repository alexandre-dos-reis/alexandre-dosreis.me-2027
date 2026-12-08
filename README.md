# alexandre-dosreis.me-2027

Site personnel : pages prérendues (Nitro + Vite, JSX maison), Tailwind, navigation sans rechargement (Navigation API) et un minimum de JS dans le navigateur. Vocabulaire : [GLOSSARY.md](GLOSSARY.md), décisions : [docs/adr](docs/adr).

```sh
mise install       # bun épinglé
bun install
bun run dev        # http://localhost:3000
bun run build      # prérendu dans .output/public
bun run preview
bun test           # runtime des web components
bunx tsc --noEmit
```

```
src/
├── routes/           # une page = une URL (index.tsx → /, about.tsx → /about)
├── components/       # composants serveur (Layout…) : HTML seulement
├── web-components/   # web components interactifs : x-counter.tsx → <x-counter>
│                     #   + _runtime.ts / _server.ts : le runtime JSX de tout le site
├── client/main.ts    # routeur + chargement des web components
└── styles.css        # Tailwind
```

## Écrire une page

```tsx
// src/routes/about.tsx → /about
import { defineHandler } from "nitro/h3";
import { Layout } from "../components/Layout.tsx";
import { html } from "../web-components/_server.ts";

export default defineHandler(() =>
  html(
    <Layout>
      <h1 class="text-2xl font-bold">About</h1>
      <x-counter start={0} class="mt-4 block" />
    </Layout>,
  ),
);
```

Le texte est échappé par défaut. Une page liée depuis une autre est prérendue automatiquement.

## Écrire un web component

Un fichier `src/web-components/<balise>.tsx` (nom de balise en kebab-case, au moins un tiret, à plat) qui exporte une seule fonction par défaut :

```tsx
import { useComputed, useEffect, useSignal } from "./_runtime.ts";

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

Puis dans une page, sans import : `<x-counter start={2} class="mt-4 block" />`. Les props sont typées par le paramètre de la fonction (`src/web-components/_generated.ts` est régénéré par le plugin Vite : à commiter).

Le web component est rendu en HTML avec la page (visible sans JS), puis son JS (un petit fichier par balise) est chargé seulement si la balise est présente, et il redessine son contenu.

### Pièges

- **`{count}` est réactif, `{count.value}` est figé** à la valeur du rendu. Pour une expression, passe une fonction : `class={() => (open.value ? "block" : "hidden")}`, `{() => count.value * 2}`.
- **Props = données JSON** (nombres, chaînes, booléens, tableaux, objets simples), jamais de fonction : elles passent par les attributs de la balise (`myProp` → `my-prop="2"`). Lues une fois, elles ne changent pas.
- **`class` et `id`** sur la balise sont pour la balise elle-même (une balise personnalisée est `inline` par défaut : ajoute `class="block"` si besoin) ; ce ne sont pas des props.
- **Pas de children**, ni de web component dans un web component.
- **Conditions et listes** (`{() => open.value ? <A /> : <B />}`, `{() => items.value.map(…)}`) sont recréées entièrement à chaque changement, et l'état d'un web component repart de zéro quand on revient sur la page.
- **Classes Tailwind en entier** dans le code (`"hidden"`, pas `"hid" + "den"`), sinon Tailwind ne les génère pas.
- Pour un clic trivial sans état, une page peut aussi utiliser `onclick="…"` (chaîne) directement.
