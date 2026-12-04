---
title: "Fil d’Ariane"
description: "Situez la page courante dans la hiérarchie du site et proposez un lien vers chacune de ses rubriques parentes."
profile: reference
---

# Fil d’Ariane

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

Les fil d'Ariane tracent le chemin de la page d'accueil à la page actuelle et laissent les utilisateurs sauter à n'importe quel niveau parent. Ils complètent le [menu](/fr/components/navigation/menu/) en montrant la hiérarchie du site indépendamment de l'historique de navigation de l'utilisateur.

## Exemple

:::example {id="components/breadcrumbs/overview" label="Chemin vers la page actuelle"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. Pour le formulaire de liste, voir [Liste](#liste). Les parties sont :

1. Une racine `<nav class="sf-breadcrumbs flex items-cross-center">` avec une `aria-label`. Le bloc n'a pas de valeur CSS `display`. L'utilitaire `flex` fournit la mise en page et les poignées de bloc enveloppant et espaçant.
2. Chaque `sf-breadcrumbs-item` doit être un enfant direct de la racine pour que le script s'effondre. Utilisez `<a>` avec `sf-breadcrumbs-item--link` pour les ancêtres et un `<span>` avec `aria-current="page"` pour la page actuelle.
3. Chaque élément contient un `sf-breadcrumbs-item-container` avec l'étiquette et l'icône. Les utilitaires `flex items-cross-center` les alignent en ligne.
4. Entre les éléments, utilisez une `sf-breadcrumbs-item--separator` avec une icône `chevron_right` et `aria-hidden="true"`.

## Variantes

### Liste

Le balisage standard est une liste `nav.sf-breadcrumbs > ol > li` avec un `li` par niveau du fil d’Ariane. À partir du deuxième niveau, placez le séparateur avant le libellé dans chaque `li`. Le lecteur d’écran peut ainsi annoncer « liste, trois éléments ». Les styles et le script acceptent aussi le balisage plat présenté plus haut. Placez le libellé dans un `<span>` à l’intérieur de `sf-breadcrumbs-item-container`. Le script enveloppe automatiquement le texte isolé. Aucune classe utilitaire de disposition n’est nécessaire sur la liste.

:::example {id="components/breadcrumbs/list" label="Le chemin comme liste"}
:::

### Au-dessus du titre de la page

Au-dessus de la page, ne montrez que les niveaux parent. Le titre nomme déjà la page actuelle.

:::example {id="components/breadcrumbs/above-heading" label="Niveaux parents au-dessus du titre"}
:::

### Apparence des éléments

`sf-breadcrumbs-item--link` • [référence](#classes)

Les liens (`sf-breadcrumbs-item--link`) utilisent un gris discret et passent à la couleur principale du texte au survol. Pour un niveau sans page propre, omettez le modificateur : le niveau apparaît en texte discret sans lien. La page courante, signalée par `aria-current="page"`, utilise la couleur principale du texte et une graisse moyenne. Le `sf-breadcrumbs-item--separator` apparaît entre les éléments, jamais en début de ligne, et s’inverse dans une interface de droite à gauche.

:::example {id="components/breadcrumbs/items" label="Apparence des éléments"}
:::

### Icône

Placez l'icône avant l'étiquette à l'intérieur de `sf-breadcrumbs-item-container`. Sa hauteur correspond à la hauteur de ligne de l'article. Un lien d'accueil qui montre uniquement l'icône `home` nécessite un `aria-label`.

:::example {id="components/breadcrumbs/icon" label="Icône"}
:::

### Longs chemins

Le chemin tient sur une ligne et ne se replie que si la place manque. Les niveaux intermédiaires disparaissent d’abord derrière un bouton à points de suspension, puis le premier niveau. Le parent et la page courante restent visibles et au moins deux éléments se trouvent derrière les points de suspension. Si un libellé ne pouvait plus afficher trois lettres, le parent est également replié. Même sur téléphone, un chemin qui tient sur la ligne reste entier.

Définissez `data-max-items="4"` pour limiter le nombre d’éléments ; par défaut, il n’y a pas de limite. `data-expand-label` règle le nom du bouton à points de suspension (par défaut, « Afficher les niveaux masqués »). Ce bouton ouvre le menu des éléments masqués. Le Framework charge [menu contextuel](/fr/components/navigation/context-menu/) la première fois que le chemin se replie. Sur une page dépourvue de Loader et du menu, le chemin se déplie sur place et le focus passe au premier élément révélé.

:::example {id="components/breadcrumbs/long-path" label="Niveaux intermédiaires repliés"}
:::

### Libellés longs

La page actuelle prend la largeur restante et s'enveloppe aux limites des mots. Les ancêtres se rétrécissent et se tronquent avec une ellipse. Un bout d'outil montre l'étiquette complète des ancêtres. Sur les écrans plus étroits que 60rem, le chemin reste sur une ligne. Si les éléments en panne laissent encore trop peu de place, le plus long des deux étiquettes restantes tronque d'abord.

:::example {id="components/breadcrumbs/long-labels" label="Libellés longs"}
:::

## États

En hover ou en appuyant, le composant donne au lien et à son icône la couleur de texte primaire, `--sf-on-surface`.

### Focus

Lorsqu'un onglet utilisateur s'adresse à un lien, `:focus-visible` ajoute un contour de focus. L'exemple utilise la classe `focus-visible`, que les styles de composants comme la pseudo-classe.

:::example {id="components/breadcrumbs/state-focus" label="Lien avec le focus"}
:::

## Accessibilité

- Utilisez une racine `<nav>` avec un `aria-label` localisé, comme.Breadcrumbs,. pour l'inclure parmi les repères de page.
- Utilisez des liens natifs pour les ancêtres. Marquez la page actuelle avec `aria-current="page"` sur le texte simple.
- Donnez des liens uniquement avec des icônes `aria-label`. Masquer les icônes décoratives et les séparateurs avec `aria-hidden="true"`.
- L'ellipsie est un `<button>` natif avec `aria-expanded="false"`. Définissez son nom dans la langue de la page avec `data-expand-label`.
- La touche Tab parcourt le chemin dans l’ordre. Le composant affiche le contour de focus.

## JavaScript

Le script du composant charge automatiquement et gère chaque instance `.sf-breadcrumbs`, y compris celles ajoutées ultérieurement. Il s'effondre de longs chemins et recalcule lorsque des éléments sont ajoutés ou supprimés ou lorsque `data-max-items` ou `data-expand-label` change. Ces changements s'effondrent à nouveau un chemin élargi.

En appuyant sur l'ellipsie, un événement `sf-breadcrumb-click` ébullible et annulable est installé sur la racine. Son `detail` contient `root`, `index` (`'ellipsis'`), `items` (breadcrumbs excluant les séparateurs), `originalEvent` et `item` avec `label`, `ellipsis: true` et `hiddenItems` (les croupes cachées). Appelez `preventDefault()` pour maintenir le chemin effondré, par exemple pour afficher des niveaux cachés dans un menu personnalisé.

:::example {id="components/breadcrumbs/hidden-items" label="Niveaux cachés" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-breadcrumbs` |
| Éléments | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-breadcrumbs`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | Epaissement entre les pans et les séparateurs. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | Couleur d'un panifiable qui n'est ni un lien ni la page actuelle. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | Couleur au repos d’un lien du fil d’Ariane (gris). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | Fil d'Ariane couleur de lien sur le hover ou appuyez sur. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | Couleur de la page actuelle croûte. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | Couleur de l'icône de séparateur. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### Implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-breadcrumbs`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item` définit `transparent`. | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item` définit `none`. | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `transparent`. | `background-color` |
| `--sf-breadcrumbs-item-container--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))`. | `color` |
| `--sf-breadcrumbs-item-container--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))`. | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `var(--sf-space-1/4)`. | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-breadcrumbs-item .sf-breadcrumbs-item-container` définit `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))`. | `line-height` |

## Voir aussi

- [Menu](/fr/components/navigation/menu/)
- [Lien](/fr/components/navigation/link/)
- [Composante intelligente pour les fil d'amarrage](/fr/smart/navigation/breadcrumbs/)
