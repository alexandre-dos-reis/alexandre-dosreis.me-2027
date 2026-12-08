# alexandre-dosreis.me

Site personnel : des pages générées à l'avance, avec un minimum de JavaScript dans le navigateur.

## Language

**Page**:
Un contenu accessible par une URL du site, généré à l'avance.
_Avoid_: route, vue, écran

**Layout**:
L'enveloppe commune à toutes les **Pages** : document, navigation et zone de contenu principale.
_Avoid_: template, gabarit, shell

**Composant serveur**:
Un morceau de **Page** rendu une seule fois en HTML, sans aucun comportement dans le navigateur.
_Avoid_: composant (seul), partial

**Web component**:
Un élément interactif, utilisé dans une **Page** comme une balise et identifié par le nom de cette balise. Il est rendu avec la **Page** puis prend vie dans le navigateur.
_Avoid_: composant (seul), island, widget, custom element

**Prop**:
Une donnée qu'une **Page** transmet à un **Web component**. C'est toujours une valeur de donnée, jamais un comportement.
_Avoid_: attribut, paramètre
