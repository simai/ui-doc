---
title: "Fin de colonne"
description: "Définissez la ligne de grille où un élément se termine."
---

# Fin de colonne

Les classes `col-end-*` définissent `grid-column-end`, la ligne de grille où un élément se termine. Utilisez-les avec [`col-start-*`](/fr/utilities/grid/grid-column-start/) lorsqu'il est plus facile de spécifier les lignes de démarrage et de fin qu'une largeur.

## Exemple

### Numéro de ligne

La grille a six colonnes, numérotées dans la rangée supérieure. La ligne `7` marque le bord droit de la sixième colonne, donc `col-start-1 col-end-7` s'étend sur toute la rangée.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:col-end-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `col-end-1` par `col-end-13` spécifie la ligne où l'élément se termine. Sans `col-start-*`, l'élément occupe la colonne immédiatement avant cette ligne.
- `col-end-auto` permet à la grille de choisir la ligne de fin. Utilisez-la pour surpasser `col-end-*` à une largeur de viewport différente.

### Début et fin

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">Colonnes deux à cinq</div>
</div>
```

## Limites

- Un numéro de ligne au-delà du modèle ajoute des colonnes à sa droite.
- Les numéros de lignes suivent la direction d'écriture. Avec `dir="rtl"`, la dernière ligne est le bord gauche de la grille.

## Voir aussi

- [Début de colonne](/fr/utilities/grid/grid-column-start/)
- [Étendue sur plusieurs colonnes](/fr/utilities/grid/grid-column/)
- [Fin de ligne](/fr/utilities/grid/grid-row-end/)
