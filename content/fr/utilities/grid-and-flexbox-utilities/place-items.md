---
title: "Alignement des éléments sur les deux axes"
description: "Aligner les éléments de la grille horizontalement et verticalement dans leurs cellules avec une classe."
---

# Alignement des éléments sur les deux axes

Les classes `items-*` définissent `place-items`, attribuant une seule valeur à `align-items` et `justify-items` pour aligner chaque élément à l'intérieur de sa cellule de grille. Utilisez `items-center` pour centrer le contenu de la cellule.

## Exemple

### Valeurs

Cette grille de hauteur fixe comporte trois colonnes. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:items-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `items-start`, `items-center` et `items-end` placent les éléments au début, au centre ou à l'extrémité de leurs cellules le long des deux axes et conservent leurs tailles.
- `items-stretch` étire les éléments pour remplir leurs cellules. C'est la grille par défaut.

### Centrer les icônes dans les cellules

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="Première">
  <img src="2.svg" alt="Deuxième">
  <img src="3.svg" alt="Troisième">
  <img src="4.svg" alt="Quatrième">
</div>
```

Utilisez les classes [`items-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-items/) et [`items-main-*`](/fr/utilities/grid-and-flexbox-utilities/justify-items/) pour l'alignement à un axe.

## Limites

- Dans un conteneur flexible, seule la partie transversale entre en vigueur. `flex items-center` aligne les éléments le long de l'axe transversal comme `items-cross-center`. Utilisez les classes [`justify-*`](/fr/utilities/grid-and-flexbox-utilities/justify-content/) pour positionner les éléments le long de l'axe principal.

## Voir aussi

- [Alignement des éléments sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-items/)
- [Alignement des éléments de grille sur l’axe en ligne](/fr/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alignement pour un élément sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-self/)
