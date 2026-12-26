---
title: "Position du marqueur de liste"
description: "Place un marqueur de liste à l'extérieur ou à l'intérieur de la zone de texte."
---

# Position du marqueur de liste

Utilisez `list-outside` pour placer le marqueur en dehors de la zone de texte ou `list-inside` pour le placer à l'intérieur. Choisissez `list-inside` pour une liste dans un bloc étroit sans espacement intérieur à gauche.

## Exemple

L'arrière-plan montre la zone de liste. Avec `list-inside`, le marqueur se trouve dans la première ligne et les lignes enveloppées commencent sous le marqueur.

:::example {id="utilities/typography/list-style-position" label="list-outside et list-inside"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Le marqueur par défaut est installé à l'extérieur et `ul` a espacement intérieur pour faire place à elle. Avec `list-inside`, vous pouvez supprimer ce espacement intérieur:

```html
<ul class="list-inside p-0">
  <li>Élément dans une colonne étroite</li>
</ul>
```

## Limites

- Avec `list-inside`, les lignes enveloppées commencent sous le marqueur. Gardez `list-outside` pour les éléments longs afin que le texte s'aligne.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Type de marqueur de liste](/fr/utilities/typography/list-style-type/)
