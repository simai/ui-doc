---
title: "Espace de travail"
description: "Créez un écran d’application dont la barre latérale, la liste, la zone principale et le panneau s’adaptent à la largeur du conteneur."
---

# Espace de travail

Un **workspace** organise un écran d'application dans un rail, une liste, une région principale et un panneau. Par exemple, un espace de travail de chat peut afficher une liste de conversation, la conversation ouverte et un aperçu de source. Il répond à la largeur de son propre conteneur, de sorte que vous pouvez l'intégrer dans une autre page ou une barre latérale. Les styles expédient dans `core.css` et le script dans `core.js`. Aucune ressource supplémentaire n'est requise.

## Exemple

:::example {id="guide/workspace/overview" label="Liste de conversation, conversation ouverte et panneau"}
:::

## Marquage

Placez les régions directement dans `.sf-workspace` dans l'ordre suivant. Toutes sont facultatives. Leur ordre dans le balisage détermine l'ordre de lecture et l'ordre Tab. L'espace de travail remplit la hauteur de son parent, et chaque région se déplace indépendamment.

- `.sf-workspace-rail` contient le rail.
- `.sf-workspace-list` contient la liste.
- `.sf-workspace-main` contient le contenu principal et son bouton `.sf-workspace-back`.
- `.sf-workspace-panel` contient le panneau.

## Comment la mise en page s'adapte

| Largeur du conteneur | Régions visibles |
|:---|:---|
| Large (64rem et haut par défaut) | Rail, liste, région principale et panneau ouvert côte à côte |
| Moyenne (40rem et plus, en dessous du grand point d'arrêt) | Rail, liste et région principale côte à côte. Un panneau ouvert recouvre le contenu. |
| Restriction (en dessous du point d'arrêt moyen) | La liste avec son rail ou la région principale. Un panneau ouvert recouvre le contenu. |

Les classes fixent les seuils de largeur, car la requête de conteneur ne peut pas lire les variables. Pour le seuil moyen, choisissez `sf-workspace--split-g6`, `-h0`, `-h2` ou `-h4` (respectivement 32, 40, 48 et 56 rem, avec `h0` par défaut). Pour le seuil large, choisissez `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0` ou `-i2` (56, 64, 72, 80 et 96 rem, avec `h6` par défaut). Le seuil moyen doit rester inférieur au seuil large.

Utiliser ces variables publiques pour tailler et modéliser les régions :

| Variable | Par défaut | Objet |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | Largeur du rail. Par défaut, le rail correspond à son contenu. |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | La largeur de la liste lorsqu'elle est affichée à côté de la région principale |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | Largeur du panneau comme colonne et comme espacement intérieur |
| `--sf-workspace-gap` | `var(--sf-0)` | Écart entre les régions |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | Couleur du séparateur entre régions |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | Fond du panneau de couverture |

La zone principale occupe l’espace restant. Dans un document écrit de droite à gauche, la barre latérale se place à droite et le panneau s’ouvre depuis la gauche.

## État

Définissez ces attributs sur `.sf-workspace` :

- `data-sf-workspace-view="list"` ou `"main"` sélectionne la région affichée dans un conteneur étroit. La liste est par défaut. À des largeurs moyennes et plus larges, l'attribut n'a aucun effet.
- `data-sf-workspace-panel="open"` ouvre le panneau. Sans lui, le panneau est caché à chaque largeur. Un panneau ouvert reste ouvert lorsque la largeur change.
- `data-sf-workspace-list="hidden"` masque la liste à chaque largeur, par exemple lorsqu'une barre latérale montre une seule conversation. Ceci masque également le bouton arrière.

## Layouts étroits et bouton arrière

Le bouton `.sf-workspace-back` n'apparaît que lorsqu'un conteneur étroit montre la région principale et qu'il y a une liste à laquelle retourner. L'activation montre automatiquement la liste. Pour gérer l'action vous-même, appelez `preventDefault()`.

Marquez l'élément de la liste ouverte avec `aria-current` afin qu'il puisse retrouver la concentration lorsque l'utilisateur retourne à la liste. Lorsque vous passez à la région principale, la concentration se déplace vers le bouton Retour. La concentration ne se déplace que si la région précédemment concentrée devient cachée.

## Panneau de couverture

Sous le large point d'arrêt, un panneau ouvert glisse sur la région principale et un scrim couvre le reste de l'espace de travail. Dans ce mode, le panneau se comporte comme un [tiroir](/fr/smart/overlays/drawer/) :

- Concentre-toi dans le panneau.
- D'autres régions deviennent `inert`, et Tab reste à l'intérieur du panneau.
- Cliquez sur le fond d’occultation pour fermer le panneau. Échap le ferme également s’il occupe le sommet de la pile.
- La fermeture du panneau permet de rétablir la concentration sur l'élément qui l'a ouvert.

Avec `prefers-reduced-motion: reduce`, le panneau apparaît sans animation.

## Scénario

```js
const workspace = SF.workspace(element);
workspace.show('main');   // ou « liste »
workspace.panel(true);    // open; panel(false) le ferme, panel() le commuta
workspace.view;           // "liste" ou "principale"
workspace.panelOpen;      // vrai ou faux
workspace.layout;         // "étroite", "fracture" ou "large"
```

Core observe ces attributs sur chaque `.sf-workspace`, donc changer un attribut a le même effet que l'appel de l'API. Un espace de travail inséré plus tard avec son panneau déjà ouvert est pris sur le premier changement d'attribut, cliquez ou appelez à `SF.workspace(element)`. Appelez-le explicitement lors de l'insertion d'un tel espace de travail. Core n'observe pas les espaces de travail dans une ombre DOM.

Les événements suivants bulle de l'élément, peu importe comment l'état a changé:

- `sf-workspace-view` transporte `detail: {view}` lorsque la vue affichée change.
- `sf-workspace-panel` transporte `detail: {open}` lorsque le panneau s'ouvre ou se ferme. Un changement de colonne à superposition seul ne le déclenche pas.

Dans l'exemple, les boutons appellent `show()` et `panel()`. La ligne sous l'espace de travail lit `view`, `panelOpen`, et `layout`, et le journal affiche les événements. Utilisez le contrôle de taille pour réduire l'exemple. À des largeurs étroites, une seule vue est visible et le panneau s'ouvre comme une superposition.

:::example {id="guide/workspace/script" label="Contrôler un espace de travail avec JavaScript" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
