---
title: "Facteur d’agrandissement"
description: "Contrôler si un élément flexible peut prendre de l'espace libre dans son conteneur."
---

# Facteur d’agrandissement

Les classes `grow` et `grow-none` définissent `flex-grow`, qui détermine si un élément flexible peut croître pour remplir l'espace libre le long de l'axe principal. Utilisez `grow` quand un élément doit remplir l'espace laissé par ses voisins.

## Exemple

### grow et grow-none

L'étiquette ci-dessus montre les éléments qui ont la classe.

:::example {id="utilities/flex/flex-grow" label="grow et grow-none"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. L'élément moyen pousse de `md` vers le haut.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:grow`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `grow` permet à l'élément de prendre l'espace libre. Lorsque plusieurs éléments ont `grow`, ils partagent l'espace supplémentaire également en plus de leurs propres largeurs de contenu.
- `grow-none` maintient l'élément à sa propre taille. C'est la valeur par défaut. Utilisez la classe pour surpasser `grow` à une largeur de viewport différente.

### Champ et bouton sur une ligne

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="Recherche">
  <button type="button">Rechercher</button>
</div>
```

Pour rendre les articles aussi larges, quel que soit leur contenu, utilisez [`flex-1`](/fr/utilities/flex/flexibility/). Il combine croissance avec une base de Flexbox zéro.

## Limites

- La classe ne s'applique qu'aux enfants directs d'un conteneur flexible.
- `grow` ne définit pas de limite supérieure sur la largeur. Ajoutez `max-w-*` pour capter la largeur de l'élément.

## Voir aussi

- [Propriété raccourcie flex](/fr/utilities/flex/flexibility/)
- [Facteur de réduction](/fr/utilities/flex/flex-shrink/)
- [Taille de base des éléments flexibles](/fr/utilities/flex/flex-basis/)
