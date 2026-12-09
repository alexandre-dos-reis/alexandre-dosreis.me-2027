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

**Accueil**:
La **Page** qui présente brièvement Alexandre : photo, titre, courte bio, liens vers le **Parcours**, les **Projets** et ses contacts.
_Avoid_: home, landing, about

**Parcours**:
La **Page** qui retrace la carrière d'Alexandre sous forme de **Frise**. Ce n'est jamais un document à télécharger.
_Avoid_: CV, résumé, PDF

**Frise**:
La ligne du temps du **Parcours**, dessinée comme un tronc d'où partent des branches, une par **Expérience** ou **Formation**, chacune illustrée par une photo du lieu ou un logo.
_Avoid_: arbre, timeline, chronologie

**Expérience**:
Une période de travail occupant un poste, chez une ou plusieurs entreprises, placée sur la **Frise**.
_Avoid_: job, poste, mission

**Formation**:
Une période d'études, éventuellement validée par un diplôme, placée sur la **Frise**.
_Avoid_: diplôme, cursus

**Projet**:
Un dépôt GitHub sur lequel Alexandre a travaillé, présenté sur la **Page** des projets. Il peut être public (ses informations viennent de GitHub) ou privé (décrit à la main, sans lien vers le code), et appartenir à Alexandre ou à une organisation.
_Avoid_: repo, réalisation

**Ce site**:
La **Page**, reliée depuis le pied de page, qui présente les technos et les choix techniques du site lui-même.
_Avoid_: colophon, à propos
