---
title: "Étiquettes"
description: "Affiche une catégorie, une valeur sélectionnée, un filtre ou un état dans une étiquette compacte."
profile: reference
---

# Étiquettes

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Une étiquette est une étiquette compacte pour une catégorie, une valeur sélectionnée, un filtre ou un statut. Utilisez un bouton pour une étiquette sélectionnable et donnez une valeur amovible un bouton de suppression séparé. Pour un compte ou un statut dans le coin d'un autre élément, utilisez un [badge](/fr/components/feedback/badges/).

## Exemple

:::example {id="components/tags/overview" label="Étiquettes de catégorie"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : un élément avec la classe de bloc `sf-tag`, une classe de contenu (`sf-tag--default`) et une classe de taille (`sf-tag--size-1`), contenant une étiquette `<span class="sf-tag-container">`.

- Utilisez les utilitaires `inline-flex flex-row flex-nowrap items-center` pour la mise en page.
- Utilisez `<div>` ou `<span>` pour une balise statique, sans rôle ou arrêt Tab.
- Utilisez un `<button type="button">` natif avec `sf-tag--interactive` et `aria-pressed` pour un filtre sélectionnable.
- Utilisez une balise statique avec `sf-tag--removable` et un seul bouton de suppression à l'intérieur pour une valeur amovible. Gardez la sélection et la suppression sur des balises séparées.
- Masquer les icônes, les marqueurs de couleur, les avatars et les marques de contrôle (`aria-hidden="true"`) lorsque l'étiquette transmet leur signification.
- Le composant n'a pas de JavaScript propre. L'application s'occupe de la sélection et de la suppression.

## Variantes

### Contenu

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [Référence](#classes)

Le modificateur de contenu détermine ce qui précède le libellé. Utilisez `sf-tag--default` pour du texte seul. Pour un filtre sélectionnable, utilisez `sf-tag--checkbox` : aucun repère au repos, une coche `sf-tag-check` après sélection. `sf-tag--icon` place une icône `sf-icon` ; `sf-tag--color` ajoute une pastille de couleur `sf-tag-color-icon` (réglez sa couleur avec une classe utilitaire de fond) ; `sf-tag--avatar` insère un avatar de taille `1/4`.

:::example {id="components/tags/types" label="Contenu de l'étiquette"}
:::

### État

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [Référence](#classes)

Utilisez `sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, ou `sf-tag--error` pour une couleur d'état. Le point [`sf-dot`](/fr/components/feedback/dot/) avant que l'étiquette ne répète cette couleur. Utilisez `sf-tag--default` pour un état neutre. Nommez l'état dans l'étiquette afin que les utilisateurs puissent l'identifier sans couleur.

Utilisez des balises pour les utilisateurs d'éléments sélectionner, ajouter ou supprimer. Pour un état en lecture seule qui ne peut être modifié en cliquant, utilisez un tonal [badge](/fr/components/feedback/badges/).

:::example {id="components/tags/statuses" label="Statuts des étiquettes"}
:::

### Apparence

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [Référence](#classes)

L’apparence est indépendante du contenu. Par défaut, le fond est neutre. Utilisez `sf-tag--appearance-outline` pour un fond léger avec un contour d’un cran plus marqué sur [échelle neutre](/fr/guide/colour/palettes/), par exemple au-dessus d’une image ou d’un fond coloré. `sf-tag--appearance-ghost` donne une étiquette transparente ; si elle est sélectionnable, un fond apparaît au survol. Ces variantes s’appliquent aux étiquettes neutres (`default`, `icon`, `color`, `avatar` et `checkbox`). Les étiquettes d’état conservent leurs couleurs d’état. Le contour `outline` utilise une ombre intérieure, ce qui préserve l’alignement en hauteur avec les étiquettes voisines.

:::example {id="components/tags/appearance" label="Aspects de l'étiquette"}
:::

### Taille

Les tailles `1/3`, `1/2`, `1`, `2` et `3` alignent la typographie et les espacements intérieurs sur l’échelle de texte. Toutes utilisent le même rayon de contrôle `--sf-radius--ui`. Hors d’un champ, une étiquette de taille N a la hauteur d’un bouton de taille N (28, 32, 40, 48 ou 56 px). Choisissez donc la même taille pour des boutons et des étiquettes voisins. Dans un champ, l’étiquette reprend la hauteur de ligne. Dans un groupe, les étiquettes et les lignes sont espacées de 4 px (`gap-1/4`).

:::example {id="components/tags/sizes" label="Taille des étiquettes"}
:::

### Hauteur

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [Référence](#classes)

La hauteur change uniquement le espacement intérieur supérieur et inférieur, comme sur les boutons. Utilisez `sf-tag--height-low` pour une étiquette plus courte, aucune classe pour la hauteur standard et `sf-tag--height-high` ou `sf-tag--height-highest` pour une étiquette plus haute. Texte et rayon suivent la taille.

:::example {id="components/tags/spacing" label="Hauteurs des étiquettes"}
:::

### Liens et points de couleur

`sf-tag--link`, `sf-tag-color-icon--hue` • [Référence](#classes)

Pour une étiquette qui mène à une autre page, utilisez un lien `<a>` avec `sf-tag--link`. Elle n’a ni coche ni bouton de retrait ; son libellé est souligné au survol. Si les données indiquent une couleur, représentez-la par une pastille avant le libellé et conservez une étiquette neutre. `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` utilise une teinte saturée de la palette dans les deux thèmes. Le diamètre de la pastille dépend de la taille de l’étiquette : 6 px pour 1/3, 8 px pour 1/2, 12 px pour 1 et 2, et 16 px pour 3.

:::example {id="components/tags/link-and-dot" label="Étiquettes cliquables et étiquettes avec une pastille de couleur"}
:::

### Compteur et suppression

`sf-tag--removable` • [Référence](#classes)

Utilisez `sf-tag-count` après l'étiquette pour un numéro secondaire, comme un compte de tâches. Utilisez `sf-tag--removable` pour une balise amovible. À l'intérieur, ajoutez un [bouton fermer](/fr/components/actions/close/) à la taille `1/3` avec un nom accessible identifiant la valeur à supprimer.

:::example {id="components/tags/actions" label="Étiquette avec compteur et étiquette amovible"}
:::

### En ligne

`sf-tag--inline`, `sf-tag--line-1/2` • [Référence](#classes)

Utilisez `sf-tag--inline` pour insérer une étiquette dans la ligne d’un autre élément, par exemple un texte, une cellule de tableau ou un champ déroulant. Cette variante supprime l’espacement vertical et ajuste le bouton de retrait à la hauteur de ligne. Une étiquette intégrée utilise généralement une taille de texte inférieure d’un cran à celle du texte environnant. Réglez la hauteur de ligne avec `sf-tag--line-1/2`, `--line-1` ou `--line-2`, ou définissez `--sf-tag--line` sur l’élément. Avec `sf-tag--height-low`, l’étiquette intégrée devient une pastille compacte de sa propre taille, comme celles des valeurs sélectionnées dans un champ déroulant.

:::example {id="components/tags/inline" label="Étiquettes dans une ligne de texte"}
:::

### Texte long

La largeur de l'étiquette est limitée à 20rem et l'espace disponible. Une longue étiquette se termine dans une ellipse sans ajouter de glissement horizontal. Une étiquette ne rétrécit pas pour accueillir ses voisins. Utilisez des utilitaires de conteneur pour l'emballage et les écarts au sein d'un groupe.

:::example {id="components/tags/wrapping" label="Texte long"}
:::

## États

Les étiquettes sélectionnables prennent automatiquement en charge les états de glissement et de pression.

### Sélectionné

Utilisez `active` avec `aria-pressed="true"` pour un filtre sélectionné. Une marque de contrôle `sf-icon sf-tag-icon sf-tag-check` apparaît devant l'étiquette. Un filtre non sélectionné ne montre aucune marque de contrôle et ne réserve aucune place pour elle. `aria-pressed` expose l'état à la technologie d'assistance.

:::example {id="components/tags/state-active" label="Sélectionné"}
:::

### Désactivé

`disabled` donne à la balise un remplissage gris et silencie l'étiquette. Sur un bouton de filtre, aussi définir l'attribut natif `disabled` pour empêcher le focus et l'activation.

:::example {id="components/tags/state-disabled" label="Étiquettes désactivées"}
:::

### Focus

Lorsque les utilisateurs onglet à une balise sélectionnable ou enlever bouton, il obtient un anneau de mise à l'accent `:focus-visible` qui reste visible en mode haute contraste. L'exemple utilise `focus-visible`, que le CSS gère comme `:focus-visible`.

:::example {id="components/tags/state-focus" label="Étiquettes avec le focus"}
:::

## Accessibilité

- Une balise statique n'a aucun rôle ou stop Tab.
- Utilisez `<button>` avec `aria-pressed` pour un filtre sélectionnable. Enroulez les filtres liés dans un élément avec `role="group"` et un nom accessible partagé.
- Précisez quelle valeur sera retirée dans le nom accessible du bouton, par exemple « Retirer l’étiquette Important ». Après le retrait, placez le focus sur une étiquette voisine ou sur le champ de saisie.
- Indiquez le statut dans l'étiquette à côté de la couleur de statut.
- Les marqueurs avant l'étiquette et le bouton de suppression utilisent le positionnement logique et le miroir dans les mises en page de droite à gauche.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-tag` |
| Éléments | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| Modificateurs | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| Tailles | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-tag`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-tag-background-color` | Fond de l’étiquette au repos. Les états de survol, de pression, de sélection et de désactivation ont chacun leur propre fond. | `var(--sf-surface-container)`, selon l'apparence et le statut |
| `--sf-tag-color` | Couleur du libellé et du compteur au repos. Les étiquettes désactivées ont leur propre couleur. | `var(--sf-on-surface)`, selon l'état |
| `--sf-tag-radius` | Rayon des angles. | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | Espacement intérieur avant et après le contenu. Les étiquettes intégrées à la ligne conservent l’espacement de l’élément hôte. | `var(--sf-ui-1--space-x)`, selon la taille |
| `--sf-tag-padding-block` | Espacement intérieur au-dessus et au-dessous du contenu. Les étiquettes intégrées à la ligne conservent l’espacement de l’élément hôte. | `var(--sf-ui-1--space-y-tightness-default)`, selon la taille et l'espacement |
| `--sf-tag-gap` | Écart entre les parties de l'étiquette. Chaque taille définit ceci à 0 parce que l'étiquette fournit son propre espacement. | `0`, selon la taille |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-tag`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-tag--background-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color` : `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)` : `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--inline.sf-tag--inline` : `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--inline.sf-tag--inline` : `0` | `padding-inline-end` |
| `--sf-tag--label-start` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--inline.sf-tag--inline` : `0` | `padding-inline-start` |
| `--sf-tag--line` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--line-1/2` : `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--size-1/3` : `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color` : `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)` : `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)` : `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color` : `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--color .sf-tag-color-icon` : `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon` : `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon` : `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon` : `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag .sf-tag-container` : `transparent` | `background-color` |
| `--sf-tag-container--color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--color .sf-tag-container` : `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container` : `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container` : `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container` : `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--default .sf-tag-count` : `transparent` | `background-color` |
| `--sf-tag-count--color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag.sf-tag--default .sf-tag-count` : `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count` : `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count` : `var(--sf-space-1/3)` | `padding-inline-end` |

## Voir aussi

- [Badges](/fr/components/feedback/badges/)
- [Avatars](/fr/components/content/avatars/)
- [Mots clés composant Smart](/fr/smart/content/tags/)
