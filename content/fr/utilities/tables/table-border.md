---
title: "Bordures du tableau"
description: "Tracer une bordure autour de chaque cellule et autour de le tableau."
---

# Bordures du tableau

`table-border` ajoute des lignes verticales entre les colonnes et une bordure autour de le tableau. Les lignes reçoivent des bordures supérieures et inférieures. Les cellules reçoivent des bordures gauche et droite. Utilisez-le dans des tables de données denses où les lecteurs doivent distinguer les colonnes adjacentes.

## Exemple

Le tableau à gauche utilise `table`, avec des lignes horizontales au-dessous de chaque rangée. Le tableau à droite ajoute `table-border`, donnant à chaque cellule une bordure.

:::example {id="utilities/tables/table-border" label="table et table table-border"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## Utilisation

Appliquer la classe sur un élément `table` à côté de `table`, qui définit la couleur de bordure et la marge intérieure des cellules :

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

Les lignes utilisent `--sf-table-border-color` depuis la classe `table`. Son rôle de couleur par défaut est `outline-variant`. Pour modifier les lignes dans un seul tableau, définissez ce qui suit :

## Limites

- Le contour de tableau combine les bordures de rangées et de cellules. Le contour complet apparaît uniquement lorsque les bordures s'effondrent, la valeur par défaut pour les tables sur une page qui utilise la classe `table`. Avec `border-separate`, les navigateurs ne tracent pas les bordures de rangées.
- La classe s'applique aux enfants directs du tableau (`thead`, `tbody` et `tfoot` ) et leurs rangées. Le `caption` n'a pas de bordure.
- Il n'y a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/)
- [Bordures et espacement des cellules](/fr/utilities/tables/table-border-spacing/)
