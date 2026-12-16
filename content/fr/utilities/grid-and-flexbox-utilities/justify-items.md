---
title: "Alignement des éléments de grille sur l’axe en ligne"
description: "Alignez tous les éléments de la grille horizontalement dans leurs cellules."
---

# Alignement des éléments de grille sur l’axe en ligne

Les classes `items-main-*` définissent `justify-items`, qui positionne chaque élément de grille au début, au centre ou à l'extrémité de sa cellule horizontalement, ou l'étire pour remplir la largeur. Utilisez-les lorsque les éléments sont plus étroits que leurs colonnes et devraient garder leurs largeurs.

## Exemple

### Valeurs

La grille comporte trois colonnes. Chaque élément est aussi large que son texte. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:items-main-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `items-main-stretch` étire les éléments pour remplir la largeur de la cellule. C'est la valeur par défaut. Utilisez la classe pour la restaurer à une largeur de viewport différente.
- `items-main-start`, `items-main-center` et `items-main-end` placent les éléments au début, au centre ou à l'extrémité de leurs cellules et conservent leurs largeurs.

### Boutons de centrage dans les colonnes

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">Une</button>
  <button type="button">Deux</button>
  <button type="button">Trois</button>
</div>
```

Utilisez les classes [`self-main-*`](/fr/utilities/grid-and-flexbox-utilities/justify-self/) pour aligner un élément, ou [`items-*`](/fr/utilities/grid-and-flexbox-utilities/place-items/) pour aligner sur les deux axes à la fois.

## Limites

- Ces classes ne s'appliquent qu'aux grilles. Les conteneurs flexibles ignorent `justify-items`. Utilisez les classes [`justify-*`](/fr/utilities/grid-and-flexbox-utilities/justify-content/) pour positionner les éléments flexibles le long de l'axe principal.
- Le début d'une cellule suit la direction d'écriture. Avec `dir="rtl"`, `items-main-start` aligne les éléments au bord droit.

## Voir aussi

- [Alignement d’un élément de grille sur l’axe en ligne](/fr/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alignement des éléments sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-items/)
- [Alignement des éléments sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-items/)
