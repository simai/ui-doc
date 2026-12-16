---
title: "Alignement du contenu sur les deux axes"
description: "Une seule classe positionne le contenu sur les deux axes d’une grille ou d’un conteneur flexible multiligne."
---

# Alignement du contenu sur les deux axes

Les classes `content-*` définissent `place-content`, attribuant une seule valeur à `align-content` et `justify-content`. Dans une grille, ils positionnent des colonnes et des rangées. Dans un conteneur flexible d'emballage, ils positionnent les deux éléments dans une ligne et les lignes elles-mêmes. Utilisez `content-center` pour centrer le contenu dans un bloc d'hauteur fixe.

## Exemple

### Valeurs

Ce conteneur flexible de hauteur fixe utilise `flex-wrap`. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:content-center`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- Le contenu du groupe `content-start`, `content-center` et `content-end` au début, au centre ou à la fin des deux axes.
- `content-between`, `content-around` et `content-evenly` distribuer l'espace libre entre les éléments et les lignes sur les deux axes.
- `content-stretch` étire les lignes pour partager la hauteur disponible. Horizontalement, les éléments flexibles restent au départ.

### Centrer le contenu dans un bloc

```html
<div class="grid content-center h-f0">
  <p>Centrée sur les deux axes</p>
</div>
```

Utilisez les classes [`justify-*`](/fr/utilities/grid-and-flexbox-utilities/justify-content/) et [`content-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-content/) pour l'alignement à un axe.

## Limites

- Sans [`flex-wrap`](/fr/utilities/flex/flex-wrap/), la partie verticale de la classe n'a aucun effet dans un conteneur flexible.
- L'alignement vertical nécessite une hauteur supplémentaire. Sans une hauteur spécifiée, le bloc n'a pas d'espace libre pour se répartir verticalement.
- `content-*` et `content` servent à des fins différentes. Ce dernier définit `display: contents` et est documenté sous [Affichage](/fr/utilities/layout/display/).

## Voir aussi

- [Alignement du contenu sur l’axe principal](/fr/utilities/grid-and-flexbox-utilities/justify-content/)
- [Alignement du contenu sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-content/)
- [Alignement des éléments sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-items/)
