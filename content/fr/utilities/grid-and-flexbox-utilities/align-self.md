---
title: "Alignement d’un élément sur l’axe transversal"
description: "Alignez un élément flexible ou grid indépendamment de ses voisins le long de l'axe transversal."
---

# Alignement d’un élément sur l’axe transversal

Les classes `self-cross-*` définissent `align-self`, qui positionne un élément le long de l'axe transversal indépendamment du conteneur [`items-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-items/). Utilisez-les pour positionner un élément différemment, comme un bouton au bas d'une carte ou une icône dans un coin supérieur.

## Exemple

### Valeurs

Le conteneur utilise `items-cross-stretch`. Les éléments extérieurs s'étendent à la hauteur totale, tandis que l'élément intermédiaire utilise sa propre classe d'alignement.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:self-cross-auto`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `self-cross-auto` suit le réglage d'alignement du conteneur. C'est la valeur par défaut. Utilisez-le pour surpasser `self-cross-*` à une largeur de viewport différente.
- `self-cross-start`, `self-cross-center` et `self-cross-end` placez l'article au début, au centre ou à la fin et conservez sa hauteur.
- `self-cross-stretch` étend l'élément pour remplir la hauteur de ligne.
- `self-cross-baseline` aligne le texte de référence de l'élément avec celui de ses voisins alignés de référence.

### Bouton qui garde sa taille

```html
<div class="flex gap-2">
  <p>Description longue qui couvre plusieurs lignes.</p>
  <button class="self-cross-start" type="button">En savoir plus</button>
</div>
```

## Limites

- La classe s'applique à un enfant direct d'un conteneur flexible ou d'un conteneur à grille.
- Avec [`flex-col`](/fr/utilities/flex/flex-direction/), l'axe transversal est horizontal et la classe aligne l'élément sur la largeur.

## Voir aussi

- [Alignement des éléments sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-items/)
- [Alignement d’un élément de grille sur l’axe en ligne](/fr/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alignement pour un élément sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-self/)
