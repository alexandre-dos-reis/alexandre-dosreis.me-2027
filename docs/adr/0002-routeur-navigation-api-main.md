# Navigation côté client : Navigation API qui remplace `<main>`

Toutes les pages sont prérendues. Un petit routeur basé sur la Navigation API intercepte les liens internes, récupère le HTML de la page cible et remplace uniquement `<main>` ; les web components du nouveau `<main>` s'activent d'eux-mêmes. On garde ainsi des pages statiques (servies sans JS, sans serveur de rendu) avec une navigation sans rechargement, pour moins d'1 Ko de JS.

## Considered Options

- **Rechargements complets (MPA classique)** : zéro JS mais navigation moins fluide.
- **Router d'un framework (ex. `<router>` de mono-jsx)** : demande un serveur qui rend chaque navigation, incompatible avec le prérendu sans contournement (réécriture des `fetch` vers une route serveur).
- **Remplacer tout `<body>`** : essayé ; plus simple, mais refait la navbar et ré-exécute tous les scripts.

Le remplacement de `<main>` passe par `document.startViewTransition` quand le navigateur la connaît (animation dans `src/styles.css`, désactivée si l'utilisateur réduit les animations), et le défilement se fait dans ce remplacement (`scroll: "manual"`) pour que la transition capture la nouvelle page déjà en place.
