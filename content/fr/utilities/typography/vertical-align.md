---
title: "Alignement vertical"
description: "Aligne un élément en ligne avec la ligne de référence, le haut, le milieu ou le bas d'une ligne de texte."
---

# Alignement vertical

Ces classes définissent la position verticale d'un élément ou d'une cellule de tableau en ligne. Alignez-le avec la ligne de base, haut, milieu ou bas, ou utilisez le positionnement de superscript ou de subscript. Utilisez-les pour les icônes et les images en ligne ou pour les cellules de tableau.

## Exemple

### Position dans une ligne

Le carré est un élément en ligne dans une ligne de texte. Le fond montre la hauteur de ligne.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### Exposants et indices

`text-sup` soulève un élément comme un superscript. `text-sub` le réduit comme un subscript.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup et text-sub"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Appliquer la classe directement à l'élément en ligne :

```html
<p>Sauvegardé <span class="sf-icon text-middle" aria-hidden="true">vérification</span></p>
<td class="text-top">Cellule alignée sur le haut de la ligne de tableau</td>
```

Utilisez `sup` et `sub` pour des superscripts et des sous-scripts significatifs dans des formules ou des unités. Utilisez `text-sup` et `text-sub` pour le positionnement visuel.

## Limites

- Ces classes s'appliquent aux éléments en ligne et aux cellules de tableau. Utilisez `items-*` et `self-*` pour aligner les éléments dans les conteneurs flexibles et les grilles.
- `text-sup` et `text-sub` conservent la taille de la police. Ajoutez `text-1/2` pour réduire le texte.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Alignement du texte](/fr/utilities/typography/text-align/)
