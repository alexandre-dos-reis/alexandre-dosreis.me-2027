# Un seul runtime JSX, sur mesure, pour tout le site

Pages, composants serveur et web components utilisent le même runtime JSX maison (alias `@jsx` → `framework/jsx/runtime.ts`) : le JSX construit des nœuds neutres, rendus en HTML sur le serveur (`framework/jsx/server.ts`, prérendu) et en DOM + signaux dans le navigateur (web components, re-rendu à l'activation, un chunk par balise). Raisons : le budget JS (< 1 Ko gzip sans web component, < 2 Ko avec un composant simple), qu'aucune librairie existante ne tenait, et un seul modèle d'écriture, sans pragma par fichier (comme Brisa, qui a un seul `jsxImportSource`).

## Considered Options

- **Kita pour les pages + notre runtime pour les web components** : en place un temps ; deux runtimes JSX imposaient `/** @jsxImportSource */` dans chaque web component (TypeScript n'a qu'un `jsxImportSource` par programme, et les pages importent les web components). Abandonné : on perd le typage fin des attributs HTML de Kita, Suspense et son plugin de pages, inutilisés ici.
- **Preact (+ signals)** : ~4-5 Ko gzip, au-dessus du budget.
- **Solid + solid-element** : vraie hydratation mais ~7 Ko gzip.
- **Brisa** : même modèle (fichier = balise, signaux, un seul runtime) mais impose le shadow DOM (incompatible avec Tailwind partagé), framework entier en 0.x peu maintenu.
- **mono-jsx** : essayé ; son runtime client ne peut pas être ré-exécuté après une navigation, il a fallu dépendre de ses internes (`/*!*/`).
- **nano-jsx** : essayé ; pas de vraie hydratation, 6 Ko de JS, mode custom elements plus lourd et fragile.
