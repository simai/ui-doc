---
title: "Fin de ligne"
description: "Définissez la ligne de grille horizontale où un élément se termine."
---

# Fin de ligne

Les classes `row-end-*` définissent `grid-row-end`, la ligne de grille horizontale où un élément se termine. Utilisez-les avec [`row-start-*`](/fr/utilities/grid/grid-row-start/) lorsqu'il est plus facile de spécifier les lignes de démarrage et de fin qu'une hauteur.

## Exemple

### Début et fin

La grille a trois colonnes. L'élément `row-start-1 row-end-3` s'étend sur les deux premières rangées. La ligne `3` marque le bord inférieur de la deuxième rangée.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 et row-start-2 row-end-4"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:row-end-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `row-end-1` par `row-end-7` précise la ligne où l'élément se termine. Sans `row-start-*`, l'élément occupe la ligne immédiatement avant cette ligne.
- `row-end-auto` permet à la grille de choisir la ligne de fin. Utilisez-la pour surpasser `row-end-*` à une largeur de viewport différente.

### Barre latérale couvrant trois rangées

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">Barre latérale</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### Alias

Chaque classe a également un alias avec le préfixe `grid-`, comme `grid-row-end-3` ou `grid-row-end-auto`. Les valeurs sont identiques. Utilisez les noms courts dans le balisage pour correspondre aux classes de colonne `col-end-*`.

## Limites

- Un numéro de ligne au-delà des lignes dans le modèle ajoute des lignes vides jusqu'à cette ligne.

## Voir aussi

- [Début de ligne](/fr/utilities/grid/grid-row-start/)
- [Étendue sur plusieurs lignes](/fr/utilities/grid/grid-row/)
- [Fin de colonne](/fr/utilities/grid/grid-column-end/)
