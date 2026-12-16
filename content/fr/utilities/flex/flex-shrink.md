---
title: "Facteur de réduction"
description: "Contrôlez si un élément flexible peut se rétrécir lorsque l'espace est serré."
---

# Facteur de réduction

Les classes `shrink` et `shrink-none` définissent `flex-shrink`, qui détermine si un élément peut se rétrécir en dessous de sa taille de base lorsque les éléments ne conviennent pas. Utilisez `shrink-none` pour les icônes, les avatars, les boutons et autres éléments qui doivent garder leur taille.

## Exemple

### shrink et shrink-none

Les trois éléments ont chacun une largeur de `w-f0` et ensemble dépassent la largeur du conteneur. Avec `shrink`, les trois rétrécir également. Un élément avec `shrink-none` garde sa largeur, laissant ses voisins à rétrécir.

:::example {id="utilities/flex/flex-shrink" label="shrink et shrink-none"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:shrink`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `shrink` permet à l'élément de rétrécir. C'est la valeur par défaut pour les éléments flex. Utilisez la classe pour restaurer le rétrécissement à une largeur de viewport différente.
- `shrink-none` empêche l'article de se rétrécir en dessous de sa taille de base.

### Icône à côté du texte long

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">Un nom d'utilisateur long qui enveloppe</span>
</div>
```

## Limites

- Par défaut, un élément flexible ne peut pas devenir plus étroit que son mot ou son image la plus large. Ajoutez `min-w-0` pour lui permettre de rétrécir au-delà de cette limite. Dans `flex-col`, utilisez `min-h-0`.
- La classe ne s'applique qu'aux enfants directs d'un conteneur flexible.

## Voir aussi

- [Facteur d’agrandissement](/fr/utilities/flex/flex-grow/)
- [Propriété raccourcie flex](/fr/utilities/flex/flexibility/)
- [Taille de base des éléments flexibles](/fr/utilities/flex/flex-basis/)
