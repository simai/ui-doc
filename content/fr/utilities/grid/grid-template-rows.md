---
title: "Définition des lignes de la grille"
description: "Donnez à un conteneur de grille un nombre spécifié de lignes d'égal hauteur."
---

# Définition des lignes de la grille

Les classes `grid-row-*` définissent `grid-template-rows`, définissant le nombre de lignes égale-hauteur dans un conteneur de grille. Utilisez-les pour placer des éléments par colonne ( `grid-flow-col` ) ou diviser un bloc de hauteur fixe en bandes égales.

## Exemple

### Nombre de lignes

Avec `grid-flow-col`, les éléments remplissent une colonne de haut en bas. Le modèle de ligne détermine quand la colonne suivante démarre. Dans un bloc de hauteur fixe, les lignes partagent la hauteur de façon égale, même lorsqu'on contient plus de texte.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:grid-row-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `grid-row-1` par `grid-row-6` crée des lignes à hauteur égale.
- `grid-row-none` supprime le modèle. La grille crée des lignes pour s'adapter à leur contenu et les classes [`auto-rows-*`](/fr/utilities/grid/grid-auto-rows/) contrôlent leur hauteur.
- `grid-row-subgrid` permet à un bloc niché d'hériter des lignes de sa grille mère. Le bloc doit s'étaler sur plusieurs lignes dans le bloc mère.

### Liste multicolonne

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>Point 1 - Rapports sur les activités de l'Organisation mondiale du commerce</li>
  <li>Point 2 de l'ordre du jour provisoire</li>
  <li>Point 3 - Rapports sur les activités de la Commission</li>
  <li>Point 4 de l'ordre du jour provisoire</li>
  <li>Point 5 de l'ordre du jour provisoire</li>
</ul>
```

## Limites

- `grid-row-2` définit le modèle de rangée de conteneurs. Le `row-span-2` aussi appelé définit le nombre de rangées d'un élément. Voir [Étendue sur plusieurs lignes](/fr/utilities/grid/grid-row/).
- Les lignes utilisent `minmax(0, 1fr)`. Si le bloc a une hauteur fixe, le contenu qui nécessite plus de chambre déborde sa rangée.

## Voir aussi

- [Définition des colonnes de la grille](/fr/utilities/grid/grid-template-columns/)
- [Étendue sur plusieurs lignes](/fr/utilities/grid/grid-row/)
- [Placement automatique dans la grille](/fr/utilities/grid/grid-auto-flow/)
