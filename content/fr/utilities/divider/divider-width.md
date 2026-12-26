---
title: "Largeur du séparateur"
description: "Tracez des lignes entre des éléments adjacents dans une liste ou une ligne et définissez leur largeur."
---

# Largeur du séparateur

Appliquez `divider-y-{n}` ou `divider-x-{n}` sur un conteneur pour dessiner des lignes entre les enfants adjacents. Utilisez `divider-y-*` entre les éléments d'une colonne et `divider-x-*` entre les éléments d'une ligne. Dans les listes, menus ou groupes de boutons, cela permet d'enregistrer l'ajout de bordures à des éléments individuels.

## Exemple

### Entre les éléments d'une colonne

Chaque liste montre sa classe de largeur conteneurs dessous. La classe `divider-outline` définit la couleur.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### Entre les éléments d'une rangée

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### Ordre inversé

Dans un conteneur avec ordre inversé ( `flex-col-reverse` ), la ligne apparaît du mauvais côté, laissant une ligne supplémentaire au-dessus de l'élément supérieur. Utilisez `divider-y-reverse` pour déplacer les lignes vers le côté opposé.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## Utilisation

### Échelle

| Classe | Largeur à `1rem = 16px` |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### Placement des lignes

Chaque enfant visible après le premier obtient une bordure en haut pour `divider-y-*` ou au début en ligne pour `divider-x-*`. Les enfants avec l'attribut `hidden` sont sautés. Utilisez `divider-y-reverse` ou `divider-x-reverse` pour placer la bordure en bas ou en ligne, respectivement.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Profil</li>
  <li class="p-y-2">Notifications</li>
  <li class="p-y-2">Sécurité</li>
</ul>
```

### Couleur et style

Par défaut, la ligne utilise la couleur du texte. Utilisez les classes [Couleur du séparateur](/fr/utilities/divider/divider-color/) pour sa couleur et [style de division](/fr/utilities/divider/divider-style/) pour son style de ligne.

Chaque classe a également un alias `divide-`. Par exemple, `divide-y-1` est équivalent à `divider-y-1`. Utilisez `divider-` dans le balisage.

### Core Classes divider et divider-none

Deux classes allument ou désactivent les difenêtres sans classes de largeur et de couleur séparées. Comme les classes d'échelle, ils vont sur le conteneur et affectent chaque enfant visible après la première.

| Classe | CSS pour les articles après le premier |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` dessine une ligne d'un pixel dans la couleur du bord de surface. `divider-none` efface les largeurs des bordures des éléments, en supprimant les difenêtres. Ces classes n'ont pas de préfixes de fenêtre ou d'état.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">Profil</li>
  <li class="p-y-2">Notifications</li>
</ul>
```

## Limites

- Dans cette version, `divider-y-0` et `divider-x-0` dessinent une ligne à la largeur moyenne du navigateur (environ 3px) parce que la valeur unitaire générée est invalide. Utilisez `divider-none` pour supprimer les lignes.
- La classe centrale `divider` dessine une bordure de 1px de chaque côté de chaque élément après la première. Pour une ligne uniquement entre les éléments, utilisez `divider-y-1` ou `divider-x-1` avec une classe de couleur.
- Le difenêtre compte vers la taille de l'article.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Couleur du séparateur](/fr/utilities/divider/divider-color/)
- [Style du séparateur](/fr/utilities/divider/divider-style/)
- [Opacité du séparateur](/fr/utilities/divider/divider-opacity/)
- [Épaisseur de bordure](/fr/utilities/border/border-width/)
