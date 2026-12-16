---
title: "Alignement du contenu sur l’axe transversal"
description: "Positionner les lignes dans un conteneur ou des lignes dans une grille lorsqu'il y a un espace supplémentaire le long de l'axe transversal."
---

# Alignement du contenu sur l’axe transversal

Les classes `content-cross-*` définissent `align-content`, qui positionne les lignes dans un conteneur ou des rangées d'emballage dans une grille et distribue un espace supplémentaire lorsque le conteneur est plus grand que son contenu. Utilisez-les pour les blocs de hauteur fixe avec les articles d'emballage.

## Exemple

### Valeurs

Ce conteneur flexible de hauteur fixe utilise `flex-wrap`. Cinq éléments s'enroulent sur deux lignes. L'étiquette ci-dessus montre la classe du conteneur.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:content-cross-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `content-cross-start`, `content-cross-center` et `content-cross-end` lignes de groupe au début, au centre ou à la fin.
- `content-cross-between`, `content-cross-around` et `content-cross-evenly` répartir l'espace entre les lignes de la même manière que [`justify-between`, `justify-around` et `justify-evenly`](/fr/utilities/grid-and-flexbox-utilities/justify-content/).
- `content-cross-stretch` étire les lignes pour partager la hauteur disponible. C'est le conteneur par défaut flex.

### Étiquettes dans un bloc de hauteur fixe

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>Étiquette</span>
  <span>Étiquette</span>
  <span>Étiquette</span>
</div>
```

## Limites

- Dans un conteneur flexible, la classe nécessite [`flex-wrap`](/fr/utilities/flex/flex-wrap/) ou `flex-wrap-reverse`.
- L'alignement nécessite une hauteur supplémentaire. Sans une hauteur spécifiée, le conteneur s'adapte à ses lignes sans espace libre pour la distribution.
- Les classes `content-cross-*` déplacent des lignes entières. Utilisez les classes [`items-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-items/) pour aligner les éléments dans une ligne.

## Voir aussi

- [Alignement des éléments sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-items/)
- [Alignement du contenu sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-content/)
- [Retour à la ligne des éléments flexibles](/fr/utilities/flex/flex-wrap/)
