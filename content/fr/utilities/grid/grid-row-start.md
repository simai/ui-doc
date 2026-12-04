---
title: "Début de ligne"
description: "Placez un élément de grille dans une rangée numérotée."
---

# Début de ligne

Les classes `row-start-*` définissent `grid-row-start`, la ligne de grille horizontale où un élément démarre. Utilisez-les pour placer un élément dans une ligne spécifique indépendamment de l'ordre de balisage.

## Exemple

### Numéro de ligne

La grille comporte trois colonnes. La ligne `1` marque le haut de la première rangée, donc `row-start-2` place l'élément dans la deuxième rangée. D'autres éléments s'y trouvent.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 et row-start-3 col-start-2"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:row-start-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `row-start-1` par `row-start-7` spécifie la ligne où l'élément commence.
- `row-start-auto` permet à la grille de choisir une position. Utilisez-la pour remplacer `row-start-*` par une largeur de viewport différente.

Utilisez `row-span-*` pour spécifier une ligne de démarrage et un espace, ou [`row-end-*`](/fr/utilities/grid/grid-row-end/) pour spécifier les lignes de démarrage et de fin. Combinez-le avec [`col-start-*`](/fr/utilities/grid/grid-column-start/) pour placer un élément dans une cellule spécifique.

### Placer un élément par ligne et par colonne

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">Deuxième rangée, troisième colonne</div>
</div>
```

### Alias

Chaque classe a également un alias avec le préfixe `grid-`, comme `grid-row-start-2` ou `grid-row-start-auto`. Les valeurs sont identiques. Utilisez les noms courts dans le balisage pour correspondre aux classes de colonne `col-start-*`.

## Limites

- Un numéro de ligne au-delà des lignes dans le modèle ajoute des lignes vides jusqu'à cette ligne.
- La grille place un élément avec une ligne explicite avant d'autres éléments. L'ordre visuel peut donc différer de l'ordre de balisage que suivent le lecteur de clavier et d'écran.

## Voir aussi

- [Fin de ligne](/fr/utilities/grid/grid-row-end/)
- [Étendue sur plusieurs lignes](/fr/utilities/grid/grid-row/)
- [Début de colonne](/fr/utilities/grid/grid-column-start/)
