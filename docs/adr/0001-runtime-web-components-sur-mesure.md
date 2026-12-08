# Runtime de web components écrit sur mesure

Les web components (`src/web-components/`) reposent sur un mini-runtime maison : JSX → DOM direct, signaux `useSignal`/`useComputed`/`useEffect`, rendu serveur en chaîne, re-rendu à l'activation (pas d'hydratation fine), chargés à la demande. Raison : le budget JS (< 1 Ko gzip sans web component, < 2 Ko avec un composant simple), qu'aucune option existante ne tenait.

## Considered Options

- **Preact (+ signals)** : ~4-5 Ko gzip, au-dessus du budget.
- **Solid + solid-element** : vraie hydratation mais ~7 Ko gzip.
- **Brisa** : modèle proche (fichier = balise, signaux) mais impose le shadow DOM (incompatible avec Tailwind partagé), framework entier en 0.x peu maintenu.
- **mono-jsx** : essayé ; son runtime client ne peut pas être ré-exécuté après une navigation, il a fallu dépendre de ses internes (`/*!*/`).
- **nano-jsx** : essayé ; pas de vraie hydratation, 6 Ko de JS, mode custom elements plus lourd et fragile.
