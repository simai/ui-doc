---
title: "Alignement pour un élément sur les deux axes"
description: "Aligner un élément de grille horizontalement et verticalement dans sa cellule avec une classe."
---

# Alignement pour un élément sur les deux axes

Les classes `self-*` définissent `place-self`, attribuant une seule valeur à `align-self` et `justify-self` pour positionner un élément de grille indépendamment du conteneur [`items-*`](/fr/utilities/grid-and-flexbox-utilities/place-items/). Utilisez-les pour placer un élément dans un coin ou au centre de sa cellule.

## Exemple

### Valeurs

La grille a une seule cellule de hauteur fixe. L'étiquette ci-dessus montre la classe d'éléments.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:self-auto`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `self-auto` suit le réglage d'alignement du conteneur. C'est la valeur par défaut. Utilisez-le pour surpasser `self-*` à une largeur de viewport différente.
- `self-start`, `self-center` et `self-end` placent l'élément au début, au centre ou à la fin sur les deux axes et conservent sa taille.
- `self-stretch` étire l'élément pour remplir sa cellule.

### Étiquette dans le coin d'une carte

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="Photographie">
  <span class="row-start-1 col-start-1 self-start">Nouveau</span>
</div>
```

## Limites

- Dans un conteneur flexible, seule la partie `align-self` prend effet. La classe aligne l'élément le long de l'axe transversal comme [`self-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-self/).
- Appliquez la classe sur l'élément lui-même.

## Voir aussi

- [Alignement des éléments sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-items/)
- [Alignement d’un élément sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-self/)
- [Alignement d’un élément de grille sur l’axe en ligne](/fr/utilities/grid-and-flexbox-utilities/justify-self/)
