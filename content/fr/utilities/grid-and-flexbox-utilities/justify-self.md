---
title: "Alignement d’un élément de grille sur l’axe en ligne"
description: "Alignez un élément de grille horizontalement dans sa cellule."
---

# Alignement d’un élément de grille sur l’axe en ligne

Les classes `self-main-*` définissent `justify-self`, qui positionne un élément de grille horizontalement dans sa cellule indépendamment du conteneur [`items-main-*`](/fr/utilities/grid-and-flexbox-utilities/justify-items/). Utilisez-les pour aligner un élément différemment de ses voisins.

## Exemple

### Valeurs

La grille a une colonne. L'élément est aussi large que son texte. L'étiquette ci-dessus montre la classe d'éléments.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:self-main-auto`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `self-main-auto` suit le réglage d'alignement du conteneur. C'est la valeur par défaut. Utilisez-le pour remplacer `self-main-*` par une largeur de viewport différente.
- `self-main-start`, `self-main-center` et `self-main-end` placez l'article au début, au centre ou à l'extrémité de sa cellule et conservez sa largeur.
- `self-main-stretch` étire l'élément pour remplir la largeur de la cellule.

### Bouton à la fin d'un formulaire

```html
<form class="grid gap-2">
  <label>Prénom <input type="text"></label>
  <button class="self-main-end" type="submit">Envoyer</button>
</form>
```

## Limites

- La classe ne s'applique qu'aux grilles. Les conteneurs Flex ignorent `justify-self`. Utilisez une marge `m-inline-start-auto` pour pousser un seul élément flex jusqu'à la fin d'une ligne.
- Le début d'une cellule suit la direction d'écriture. Avec `dir="rtl"`, `self-main-start` aligne les éléments au bord droit.

## Voir aussi

- [Alignement des éléments de grille sur l’axe en ligne](/fr/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alignement d’un élément sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-self/)
- [Alignement pour un élément sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-self/)
