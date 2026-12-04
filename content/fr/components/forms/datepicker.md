---
title: "Sélecteur de date"
description: "Mettez en forme les jours, les dates sélectionnées, les périodes, les mois et les années du calendrier."
profile: reference
---

# Sélecteur de date

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Le calendrier affiche les jours d'un mois et une date ou une plage sélectionnée. Utilisez ces classes pour dessiner un calendrier construit par votre propre code ou rendu sur le serveur. Le [Composant intelligent de sélection de date](/fr/smart/forms/datepicker/) utilise la même surface et ajoute la navigation, la sélection de la date et les contrôles de clavier.

## Exemple

:::example {id="components/datepicker/overview" label="Mois avec un jour sélectionné"}
:::

## Balisage

L'exemple ci-dessus montre le markup minimum. À l'intérieur de `sf-datepicker`, placez l'en-tête `sf-datepicker-top`, une ligne de jour de semaine `sf-datepicker-row` contenant `sf-datepicker-weekday` et `sf-datepicker-main` contenant une ligne de jours `sf-datepicker-row`.

- `sf-datepicker` fournit la surface du calendrier avec un arrière-plan surélevé, l'ombre, les coins arrondis et l'espace pour sept jours de travers. Donnez-lui `role="group"` et un `aria-label` qui nomme le mois.
- `sf-datepicker-top` avec les utilitaires `grid items-cross-center` divise l'en-tête en trois colonnes : un bouton précédent, `sf-datepicker-period` avec le nom du mois et un bouton suivant. Utilisez `sf-icon-button--size-1/2` pour les flèches, comme dans le smart date sélecteur, pour garder l'en-tête de la même hauteur qu'une rangée de jours.
- Placez les étiquettes de jour de semaine `sf-datepicker-weekday` dans une rangée `grid grid-col-7`. Masquez cette rangée de la technologie d'assistance parce que chaque bouton annonce la date complète.
- Utilisez `<button type="button" class="sf-datepicker-day">` pour chaque jour, avec son numéro en `sf-datepicker-day-date` et la date complète en `aria-label`.
- Pour sélectionner un mois ou une année, placez `sf-datepicker-context` avec les boutons `sf-datepicker-text` au cours des jours.

## Variantes

### apparition du jour

`sf-datepicker-day-off` colorie les numéros de week-end tout en les gardant sélectionnables. `sf-datepicker-another-month` dims les dates de mois adjacentes dans les premières et dernières semaines. Utilisez `sf-datepicker-day-info` en dessous du nombre pour un label court comme sièges disponibles, compte d'événements, ou le prix. Utilisez `sf-datepicker-day-special` pour un point en dessous d'un jour férié ou d'un jour avec un événement.

:::example {id="components/datepicker/day-kinds" label="apparition du jour"}
:::

### Cellules mensuelles et annuelles

Utilisez `sf-datepicker-text` pour sélectionner un mois ou une année sans afficher les jours. Ces cellules supportent les mêmes états que les jours: `active`, `disabled` et les classes de gamme `sf-datepicker-text-start`, `sf-datepicker-text-selected` et `sf-datepicker-text-end`. Utilisez une grille sans espaces (`grid grid-col-3` sans `gap-*`) de sorte que le point fort de la gamme est continu. Chaque cellule de la gamme, y compris les cellules intérieures, reçoit `aria-pressed="true"`.

:::example {id="components/datepicker/text-cells" label="Cellules mensuelles et annuelles"}
:::

## États

Classes et le bouton `disabled` natif états de contrôle d'attribut. Le composant manipule les états de survol et enfoncé automatiquement.

### Sélectionné

La classe `active` applique la couleur primaire au jour sélectionné, week-ends compris. Indiquez aussi la sélection dans `aria-pressed="true"` ou `aria-label`.

:::example {id="components/datepicker/state-active" label="Jour sélectionné"}
:::

### Échelle de date

Utilisez `sf-datepicker-day-start` le premier jour, `sf-datepicker-day-selected` les jours entre et `sf-datepicker-day-end` le dernier jour. Les paramètres utilisent le remplissage primaire et arrondi leurs extrémités extérieures. Les jours intérieurs utilisent un remplissage plus léger.

:::example {id="components/datepicker/state-range" label="14-18 septembre"}
:::

### Désactivé

Le bouton `disabled` natif attribut ou la classe `disabled` dims le numéro de jour et l'étiquette. Un week-end désactivé perd sa couleur de week-end. Native `disabled` supprime également le jour de l'ordre de focus.

:::example {id="components/datepicker/state-disabled" label="Jours d'invalidité"}
:::

### Focus

Lorsque l'utilisateur presse Tab pour mettre au point un jour, `:focus-visible` lui donne un contour de focus. L'exemple utilise la classe `focus-visible`, que le composant est style de la même manière que `:focus-visible`.

:::example {id="components/datepicker/state-focus" label="Jour focalisé"}
:::

## Accessibilité

- Donnez au bouton jour une date complète dans `aria-label`, comme.. 15 septembre, 2026.. Un nombre seul donne aux utilisateurs de lecteur d'écran aucun mois ou année pour contexte.
- Communiquer la sélection, les plages de date, les week-ends et les états désactivés par `aria-pressed`, `disabled` et le texte dans `aria-label` ainsi que la couleur. Dans le balisage statique basé sur la classe, un jour est un bouton avec `aria-pressed`. Le [Smart Date Chocker](/fr/smart/forms/datepicker/) utilise un tableau avec `role="grid"`. Chaque jour a `role="gridcell"` et `aria-selected` et aujourd'hui a `aria-current="date"`.
- Marquez aujourd'hui avec `aria-current="date"` ou la classe `sf-datepicker-day-today`. Le calendrier dessine une bordure autour de lui.
- Pour la navigation clavier entre les jours et les mois en utilisant des flèches, Home, End et la téléphonie mensuelle, utilisez le smart date picker ou implémentez-le dans votre code. Les classes fournissent le style seulement.
- En mode couleurs forcées, les jours sélectionnés et désactivés utilisent les couleurs du système.

## Classes

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-datepicker` |
| Éléments | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| Modificateurs | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-datepicker`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-datepicker-background-color` | Surface pour le calendrier et ses listes mensuelles et annuelles. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | Couleur du numéro du jour au repos. Les jours des mois voisins, les week-ends et les jours désactivés ou sélectionnés ont chacun leur propre couleur. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | Jour et point final sélectionnés de la plage sélectionnée. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | Numéro sur un jour sélectionné. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | Jours intérieurs de la gamme sélectionnée. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | Noms de la semaine au-dessus de la grille. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | Rôle couleur Weekend. Les numéros Weekend utilisent une palette rouge séparée du rôle d'erreur. Les jours Weekend dans un mois adjacent l'utilisent à 80%. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-datepicker`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-datepicker--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker.sf-datepicker--sheet` : `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `padding-bottom` |
| `--sf-datepicker--padding-left` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | Non définie par défaut ; les modificateurs la règlent. Exemple pour `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-0)`. | `padding-top` |
| `--sf-datepicker-another-month--opacity` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)` : `1` | `opacity` |
| `--sf-datepicker-context--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-context` : `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day` : `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)` : `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)` : `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)` : `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)` : `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker.sf-datepicker--sheet` : `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-date` : `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-date` : `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-date` : `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-date` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-date` : `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-info` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-info` : `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-info` : `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-info` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day .sf-datepicker-day-info` : `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day > .sf-datepicker-day-mark` : `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day > .sf-datepicker-day-mark` : `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after` : `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-main` : `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker.sf-datepicker--presets` : `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-row` : `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-text` : `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-text.sf-datepicker-text-start` : `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-text.sf-datepicker-text-end` : `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-text.sf-datepicker-text-start` : `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-text.sf-datepicker-text-end` : `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker-text` : `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-top` : `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-top` : `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-top` : `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-top` : `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-top` : `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | désactiver; les modificateurs le définissent, par exemple `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off` : `var(--sf-datepicker--day-off-color)` | `color` |

## Voir aussi

- [Composante intelligente du sélectionneur de dates](/fr/smart/forms/datepicker/)
