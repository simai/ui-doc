---
title: "Anneau intérieur"
description: "Déplacez l'anneau à l'intérieur de l'élément pour le garder visible lorsque ses clips de conteneur débordent."
---

# Anneau intérieur

`ring-inset` dessine le [bague](/fr/utilities/outline/ring/) à l'intérieur de l'élément. Utilisez-le pour lister les éléments, les cellules et les onglets à l'intérieur d'un conteneur `overflow-hidden` qui cliperait un anneau extérieur.

## Exemple

L'article 2 comporte un anneau à l'intérieur d'un conteneur qui clips débordent. L'anneau extérieur est agrafé aux bords du conteneur, tandis que l'anneau intérieur reste entièrement visible.

:::example {id="utilities/outline/ring-inset" label="ring-2 et ring-2 ring-inset"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `focus-visible:`, `focus:`, `hover:`. Exemple : `focus-visible:ring-inset`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

`ring-inset` ne change que la position. Définissez la largeur et la couleur avec `ring-{n}` et `ring-{color}`. Un préfixe d'état ne déplace l'anneau à l'intérieur que dans cet état.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">Point</li>
</ul>
```

## Limites

- Une bague encastrée couvre la marge intérieure et peut masquer le bord du contenu non rembourré.
- Cette famille prend en charge `hover:`, `focus:` et `focus-visible:`. Il n'a pas de préfixes de viewport.

## Voir aussi

- [Anneau de sélection](/fr/utilities/outline/ring/)
- [Débordement](/fr/utilities/layout/overflow/)
