---
title: "Alignement des éléments sur l’axe transversal"
description: "Alignez les éléments flex ou grid au début, au centre, à l'extrémité ou à la ligne de base de l'axe transversal, ou étirez-les pour remplir la hauteur disponible."
---

# Alignement des éléments sur l’axe transversal

Les classes `items-cross-*` définissent `align-items`, qui aligne les éléments le long de l'axe de croisement. Dans une rangée flexible, les éléments alignent verticalement. Dans une grille, les éléments alignent verticalement à l'intérieur de leurs cellules. Utilisez ces classes pour centrer une icône à côté de son étiquette ou empêcher les cartes d'étirer à la hauteur de leurs voisins.

## Exemple

### Valeurs

Ce conteneur flexible a une hauteur fixe. Le deuxième élément contient deux lignes de texte. L'étiquette ci-dessus montre la classe du conteneur.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### Ligne de base

Le texte a des tailles de police différentes. L'alignement du centre aligne les centres des éléments. L'alignement du niveau de base aligne le texte à l'intérieur d'eux.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center et items-cross-baseline"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:items-cross-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `items-cross-stretch` étend les éléments pour remplir la hauteur de ligne. C'est la valeur par défaut. Utilisez la classe pour la restaurer à une largeur de viewport différente.
- `items-cross-start`, `items-cross-center` et `items-cross-end` placent les éléments au début, au centre ou à la fin et conservent leurs hauteurs.
- `items-cross-baseline` aligne les lignes de base du texte. Utilisez-le pour une étiquette à côté d'un grand nombre ou de champs de formulaire dont les étiquettes utilisent différentes tailles de police.

### Icône et étiquette

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  Profil
</a>
```

Utilisez les classes [`self-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-self/) pour aligner un élément. Utilisez les classes [`items-*`](/fr/utilities/grid-and-flexbox-utilities/place-items/) pour régler l'alignement sur les deux axes à la fois.

## Limites

- Avec [`flex-col`](/fr/utilities/flex/flex-direction/), l'axe transversal est horizontal et ces classes alignent les éléments sur la largeur.
- `items-cross-stretch` ne peut pas étirer un article avec une hauteur explicite.

## Voir aussi

- [Alignement d’un élément sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-self/)
- [Alignement du contenu sur l’axe principal](/fr/utilities/grid-and-flexbox-utilities/justify-content/)
- [Alignement des éléments sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-items/)
